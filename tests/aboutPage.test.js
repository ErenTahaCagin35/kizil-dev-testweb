import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const module=readFileSync('src/pages/About.jsx','utf8')

test('About page is extracted and wired to its route',()=>{
 assert.ok(routes.includes("import {About} from './pages/About.jsx'"))
 assert.ok(routes.includes('<Route path="/hakkimizda" element={<About/>}/>'))
 assert.ok(!app.includes('function About('))
 assert.ok(module.includes('export function About('))
})

test('About page preserves the four principles and studio model',()=>{
 for(const token of ['OUR PRINCIPLES','Önce anlamak','Sade tasarlamak','Sağlam inşa etmek','Birlikte geliştirmek','phase2-model-stack']) assert.ok(module.includes(token),token+' must remain')
})
