import test from 'node:test'
import assert from 'node:assert/strict'
import {renderToStaticMarkup} from 'react-dom/server'
import {NotFound} from '../src/components/NotFound.jsx'

test('not found page keeps its semantic 404 content and home navigation',()=>{
 const markup=renderToStaticMarkup(NotFound())
 assert.match(markup,/<section[^>]*class="not-found"/)
 assert.match(markup,/<span aria-hidden="true">404<\/span>/)
 assert.match(markup,/<h1>Bu sayfayı bulamadık\.<\/h1>/)
 assert.match(markup,/Ana sayfaya dön/)
 assert.match(markup,/href="\/"/)
})
