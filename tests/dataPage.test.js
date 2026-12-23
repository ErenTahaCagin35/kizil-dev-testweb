import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/DataPage.jsx',import.meta.url),'utf8')

test('generic data page is extracted and imported by the application router',()=>{
 assert.ok(app.includes("import {DataPage} from './components/DataPage.jsx'"))
 assert.ok(!app.includes('function DataPage('))
 assert.ok(!app.includes('function downloadDemoFile('))
 assert.ok(module.includes('export function DataPage({type,admin=false})'))
})

test('data page retains search, detail modal, demo records and local file downloads',()=>{
 for(const token of ['aria-label={`${title} listesinde ara`}','setSelectedRecord(r)','setAddedRows(current=>[record,...current])','URL.createObjectURL','Sunucuya gönderilmez.','<ContentManager/>'])assert.ok(module.includes(token),token+' must remain')
})
