import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const home=readFileSync('src/pages/Home.jsx','utf8')
const module=readFileSync('src/components/ProductCard.jsx','utf8')

test('ProductCard is extracted and rendered by Home',()=>{
 assert.ok(home.includes("import {ProductCard} from '../components/ProductCard.jsx'"))
 assert.ok(!app.includes('function ProductCard('))
 assert.ok(module.includes('export function ProductCard('))
 assert.ok(home.includes('<ProductCard p={p}'))
})

test('ProductCard preserves product details, features and destination',()=>{
 for(const token of ['premium-product-card','product-art','p.features.map','to="/urunler"','FIELD OPERATIONS']) assert.ok(module.includes(token),token+' must remain')
})
