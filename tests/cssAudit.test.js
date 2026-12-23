import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {collectSourceFiles,hasClassToken,collectOverrideGroups} from '../scripts/css-audit.mjs'

test('CSS audit recursively scans nested component and hook source files',()=>{
 const sources=collectSourceFiles()
 assert.ok(sources.some(file=>file.path==='src/components/SiteHeader.jsx'))
 assert.ok(sources.some(file=>file.path.startsWith('src/hooks/')))
 const sourceText=sources.map(file=>file.content).join('\n')
 assert.ok(hasClassToken(sourceText,'primary-navigation'))
})

test('CSS class matching uses complete tokens rather than partial substrings',()=>{
 const source='className="brand brand-dot footer-single-bottom"'
 assert.equal(hasClassToken(source,'brand'),true)
 assert.equal(hasClassToken(source,'brand-dot'),true)
 assert.equal(hasClassToken(source,'footer-single'),false)
 assert.equal(hasClassToken(source,'single-bottom'),false)
})

test('CSS class matching treats punctuation as a token boundary',()=>{
 assert.equal(hasClassToken('className="card card--active"','card'),true)
 assert.equal(hasClassToken('className="card card--active"','card--active'),true)
 assert.equal(hasClassToken('className="cardinal"','card'),false)
})

test('CSS override report preserves selector context and declaration details',async()=>{
 const css='.card{color:red;margin:0}\n@media(max-width:600px){.card{color:blue!important}}\n.card{color:red;margin:0}'
 const groups=collectOverrideGroups(css,'fixture.css')
 assert.equal(groups.length,1)
 assert.equal(groups[0].selector,'.card')
 assert.equal(groups[0].context,'global')
 assert.equal(groups[0].identical,true)
 assert.deepEqual(groups[0].properties,['color','margin'])
 assert.deepEqual(groups[0].entries.map(entry=>entry.line),[1,3])
 assert.equal(groups[0].entries[0].body,'color:red;margin:0')
})

test('verified admin CSS consolidations remove global duplicate selectors',()=>{
 const css=readFileSync('src/admin-operations.css','utf8')
 const groups=collectOverrideGroups(css,'src/admin-operations.css')
 const consolidated=[
  '.admin-op-form label',
  '.admin-op-form input,.admin-op-form select',
  '.admin-support-filters',
  '.admin-support-ticket',
  '.admin-project-card-top',
  '.admin-order-list article',
  '.admin-media-filters select'
 ]
 for(const selector of consolidated){
  assert.equal(groups.some(group=>group.context==='global'&&group.selector===selector),false,`Expected ${selector} to have one global rule`)
 }
 const responsiveConsolidated=[
  '.admin-op-form',
  '.admin-op-form label:first-child',
  '.admin-op-form>.btn',
  '.admin-support-filters'
 ]
 for(const selector of responsiveConsolidated){
  assert.equal(groups.some(group=>group.context==='@media (max-width:760px)'&&group.selector===selector),false,`Expected ${selector} to have one 760px rule`)
 }
})
