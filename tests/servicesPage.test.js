import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const module=readFileSync('src/pages/Services.jsx','utf8')

test('Services page is extracted and wired to its route',()=>{
 assert.ok(routes.includes("import {Services} from './pages/Services.jsx'"))
 assert.ok(routes.includes('<Route path="/hizmetler" element={<Services/>}/>'))
 assert.ok(!app.includes('function Services('))
 assert.ok(module.includes('export function Services('))
})

test('Services page preserves interactive capability selection and process content',()=>{
 for(const token of ['serviceDetails','setActive','active===i','PageShell','Process','ArrowUpRight']) assert.ok(module.includes(token),token+' must remain')
})
