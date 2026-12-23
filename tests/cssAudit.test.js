import test from 'node:test'
import assert from 'node:assert/strict'
import {collectSourceFiles,hasClassToken} from '../scripts/css-audit.mjs'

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
 const {collectOverrideGroups}=await import('../scripts/css-audit.mjs')
 const css='.card{color:red;margin:0}\\n@media(max-width:600px){.card{color:blue!important}}\\n.card{color:red;margin:0}'
 const groups=collectOverrideGroups(css,'fixture.css')
 assert.equal(groups.length,1)
 assert.equal(groups[0].selector,'.card')
 assert.equal(groups[0].context,'global')
 assert.equal(groups[0].identical,true)
 assert.deepEqual(groups[0].properties,['color','margin'])
 assert.deepEqual(groups[0].entries.map(entry=>entry.line),[1,3])
 assert.equal(groups[0].entries[0].body,'color:red;margin:0')
})
