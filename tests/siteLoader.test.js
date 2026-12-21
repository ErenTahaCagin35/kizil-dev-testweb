import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=await readFile(new URL('../src/components/SiteLoader.jsx',import.meta.url),'utf8')

test('site loader preserves staged progress and accessible loading status',()=>{
 assert.match(source,/export function SiteLoader\(\{exiting\}\)/)
 assert.match(source,/role="status" aria-label="kızıl\.dev yükleniyor"/)
 assert.match(source,/loader-stage-\$\{stage\}/)
 assert.match(source,/window\.setTimeout\(\(\)=>setStage\(1\),1250\)/)
 assert.match(source,/window\.setTimeout\(\(\)=>setStage\(2\),2750\)/)
 assert.match(source,/aria-live="polite"/)
 assert.match(source,/window\.clearTimeout/)
})
