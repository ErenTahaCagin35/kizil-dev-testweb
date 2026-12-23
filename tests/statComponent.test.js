import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=await readFile(new URL('../src/components/Stat.jsx',import.meta.url),'utf8')

test('dashboard stat component keeps its data, icon and styling contract',()=>{
 assert.match(source,/export function Stat\(\{label,value,change,ic:Icon\}\)/)
 assert.match(source,/className="stat-card"/)
 assert.match(source,/className="stat-top"/)
 assert.match(source,/<Icon size=\{18\}\/>/)
 assert.match(source,/<strong>\{value\}<\/strong>/)
 assert.match(source,/className="stat-change"/)
})
