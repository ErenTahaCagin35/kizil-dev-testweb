import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const module=readFileSync('src/components/CustomCursor.jsx','utf8')

test('CustomCursor is extracted and wired into App',()=>{
 assert.ok(app.includes("import {CustomCursor} from './components/CustomCursor.jsx'"))
 assert.ok(!app.includes('function CustomCursor('))
 assert.ok(module.includes('export function CustomCursor('))
})

test('CustomCursor respects pointer and reduced-motion preferences',()=>{
 for(const token of ["'(pointer:fine)'","'(prefers-reduced-motion: reduce)'",'window.requestAnimationFrame','window.cancelAnimationFrame',"addEventListener('pointermove',move,{passive:true})","removeEventListener('pointermove',move)",'--cursor-x','--cursor-y','has-custom-cursor','aria-hidden="true"']) assert.ok(module.includes(token),token+' must remain')
})
