import test from 'node:test'
import assert from 'node:assert/strict'
import {renderToStaticMarkup} from 'react-dom/server'
import {PageSkeleton} from '../src/components/PageSkeleton.js'

test('page skeleton exposes an accessible loading status',()=>{
 const markup=renderToStaticMarkup(PageSkeleton())
 assert.match(markup,/<div[^>]*class="page-skeleton"[^>]*role="status"/)
 assert.match(markup,/aria-label="Sayfa içeriği yükleniyor"/)
 assert.match(markup,/İçerik yükleniyor\.\.\./)
})

test('page skeleton retains the established visual placeholder structure',()=>{
 const markup=renderToStaticMarkup(PageSkeleton())
 assert.equal((markup.match(/class="skeleton-line/g)||[]).length,4)
 assert.match(markup,/class="skeleton-grid"/)
 assert.equal((markup.match(/<i><\/i>/g)||[]).length,3)
})
