import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=await readFile(new URL('../src/components/NotFound.jsx',import.meta.url),'utf8')

test('not found component preserves semantic 404 content and home navigation',()=>{
 assert.match(source,/<section className="not-found">/)
 assert.match(source,/<span aria-hidden="true">404<\/span>/)
 assert.match(source,/<h1>Bu sayfayı bulamadık\.<\/h1>/)
 assert.match(source,/<Button to="\/">Ana sayfaya dön/)
 assert.match(source,/<ArrowRight\s*\/>/)
})
