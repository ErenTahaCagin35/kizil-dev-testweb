import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const module=readFileSync('src/components/Support.jsx','utf8')

test('Support page is extracted and remains on its public route',()=>{
 assert.ok(routes.includes("import {Support} from './components/Support.jsx'"))
 assert.ok(routes.includes('<Route path="/destek" element={<Support/>}/>'))
 assert.ok(!app.includes('function Support('))
 assert.ok(module.includes('export function Support('))
})

test('Support page preserves FAQ interaction and contact routes',()=>{
 for(const token of ['SUPPORT / KNOWLEDGE BASE','FREQUENTLY ASKED QUESTIONS','aria-expanded={open===i}','/iletisim','/giris']) assert.ok(module.includes(token),token+' must remain')
})
