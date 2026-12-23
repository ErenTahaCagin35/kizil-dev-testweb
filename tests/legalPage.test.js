import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const module=readFileSync('src/components/Legal.jsx','utf8')

test('Legal page is extracted and remains wired to all legal routes',()=>{
 assert.ok(routes.includes("import {Legal} from './components/Legal.jsx'"))
 assert.ok(!app.includes('function Legal('))
 assert.ok(module.includes('export function Legal('))
 for(const route of ['/gizlilik','/kvkk-aydinlatma','/cerezler','/kosullar']) assert.ok(routes.includes(route),route+' must remain registered')
})

test('Legal page preserves all document variants and draft disclosure',()=>{
 for(const token of ['privacy:','kvkk:','cookies:','terms:','phase2-legal-content','Yayına hazırlık taslağı']) assert.ok(module.includes(token),token+' must remain')
})
