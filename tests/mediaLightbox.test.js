import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const module=readFileSync('src/components/MediaLightbox.jsx','utf8')

test('MediaLightbox is extracted and rendered by App',()=>{
 assert.ok(app.includes("import {MediaLightbox} from './components/MediaLightbox.jsx'"))
 assert.ok(!app.includes('function MediaLightbox('))
 assert.ok(module.includes('export function MediaLightbox('))
 assert.ok(app.includes('<MediaLightbox/>'))
})

test('MediaLightbox preserves click exclusions and accessible dialog behavior',()=>{
 for(const token of ["e.target?.closest?.('img')","img.closest('a,button')","img.classList.contains('brand-logo')","img.classList.contains('footer-single-emblem')","img.closest('.site-loader')","e.key==='Escape'",'role="dialog"','aria-modal="true"','aria-label="Tam ekran görsel görüntüleyici"','aria-label="Görseli kapat"']) assert.ok(module.includes(token),token+' must remain')
})

test('MediaLightbox preserves focus, keyboard and scroll cleanup',()=>{
 for(const token of ['previous?.focus?.()','document.body.style.overflow','oldOverflow','window.addEventListener(\'keydown\',trap)','window.removeEventListener(\'keydown\',trap)','dialog?.querySelectorAll']) assert.ok(module.includes(token),token+' must remain')
})
