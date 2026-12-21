import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const module=readFileSync('src/pages/Products.jsx','utf8')

test('Products page is extracted and wired to its route',()=>{
 assert.ok(app.includes("import {Products} from './pages/Products.jsx'"))
 assert.ok(app.includes('<Route path="/urunler" element={<Products/>}/>'))
 assert.ok(!app.includes('function Products('))
 assert.ok(module.includes('export function Products('))
})

test('Products page preserves SahaLink overview and capability content',()=>{
 for(const token of ['SahaLink','phase2-product-hero','phase2-product-feature-grid','SahaLink Intelligence','products[0]']) assert.ok(module.includes(token),token+' must remain')
})
