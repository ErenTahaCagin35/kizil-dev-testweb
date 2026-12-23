import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const home=readFileSync('src/pages/Home.jsx','utf8')
const module=readFileSync('src/components/ProductPreview.jsx','utf8')

test('ProductPreview is extracted and rendered by Home',()=>{
 assert.ok(home.includes("import {ProductPreview} from '../components/ProductPreview.jsx'"))
 assert.ok(home.includes('<ProductPreview/>'))
 assert.ok(!app.includes('function ProductPreview('))
 assert.ok(module.includes('export function ProductPreview('))
})

test('ProductPreview preserves SahaLink dashboard concept and metrics',()=>{
 for(const token of ['SAHALINK / PRODUCT EXPERIENCE','preview-saha','Haftalık performans','Son aktiviteler','INTERACTIVE PRODUCT CONCEPT']) assert.ok(module.includes(token),token+' must remain')
})
