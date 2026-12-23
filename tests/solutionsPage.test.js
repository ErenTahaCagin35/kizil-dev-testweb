import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const module=readFileSync('src/pages/Solutions.jsx','utf8')

test('Solutions page is extracted and wired to its route',()=>{
 assert.ok(routes.includes("import {Solutions} from './pages/Solutions.jsx'"))
 assert.ok(routes.includes('<Route path="/cozumler" element={<Solutions/>}/>'))
 assert.ok(!app.includes('function Solutions('))
 assert.ok(module.includes('export function Solutions('))
})

test('Solutions page preserves selectable business use cases and solution content',()=>{
 for(const token of ['Saha operasyonları','Yönetim ve raporlama','Yapay zekâ ve otomasyon','Müşteri deneyimi','setActive','THE BUSINESS CHALLENGE','OUR APPROACH']) assert.ok(module.includes(token),token+' must remain')
})
