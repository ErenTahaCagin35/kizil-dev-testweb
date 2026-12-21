import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const module=readFileSync('src/components/BackToTop.jsx','utf8')

test('BackToTop is extracted and wired into App',()=>{
 assert.ok(app.includes("import {BackToTop} from './components/BackToTop.jsx'"))
 assert.ok(!app.includes('function BackToTop('))
 assert.ok(module.includes('export function BackToTop('))
})

test('BackToTop preserves scroll threshold, listener lifecycle and action',()=>{
 for(const token of ['window.scrollY>650',"addEventListener('scroll',update,{passive:true})","removeEventListener('scroll',update)","window.scrollTo({top:0,behavior:'smooth'})",'aria-label="Yukarı çık"','back-to-top','is-visible']) assert.ok(module.includes(token),token+' must remain')
})
