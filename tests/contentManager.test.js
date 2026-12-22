import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/components/DataPage.jsx','utf8')
const module=readFileSync('src/components/ContentManager.jsx','utf8')

test('ContentManager is extracted and remains wired into the extracted data workspace',()=>{
 assert.ok(app.includes("import {ContentManager} from './components/ContentManager.jsx'"))
 assert.ok(!app.includes('function ContentManager('))
 assert.ok(module.includes('export function ContentManager('))
 assert.ok(app.includes('<ContentManager/>'))
})

test('ContentManager preserves required-field validation and local-only demo behavior',()=>{
 for(const token of ['Bu liste yalnızca demo oturumunda tutulur','draft.title.trim()','draft.description.trim()','setItems','<Modal title="İçerik düzenle"']) assert.ok(module.includes(token),token+' must remain')
})
