import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const header=await readFile(new URL('../src/components/SiteHeader.jsx',import.meta.url),'utf8')
const footer=await readFile(new URL('../src/components/SiteFooter.jsx',import.meta.url),'utf8')
const primitives=await readFile(new URL('../src/components/SitePrimitives.jsx',import.meta.url),'utf8')

test('site header exposes an accessible mobile navigation toggle',()=>{
 for(const token of ['aria-expanded={open}','aria-controls="primary-navigation"', "aria-label={open?'Menüyü kapat':'Menüyü aç'}",'id="primary-navigation"'])assert.ok(header.includes(token),token+' must remain')
})

test('site header locks background scroll and supports keyboard focus management',()=>{
 for(const token of ["document.body.style.overflow='hidden'","e.key==='Escape'","e.key==='Tab'",'e.shiftKey&&document.activeElement===first','!e.shiftKey&&document.activeElement===last','previous?.focus?.()', "window.removeEventListener('keydown',onKeyDown)"])assert.ok(header.includes(token),token+' must remain')
})

test('site header global search remains connected to the command menu event',()=>{
 assert.ok(header.includes("window.dispatchEvent(new Event('kizil:open-search'))"))
 assert.ok(header.includes('aria-label="Global aramayı aç ( / veya Ctrl + / )"'))
})

test('site footer retains its accessible brand and legal navigation',()=>{
 for(const token of ['aria-label="kızıl.dev ana sayfa"','alt=""','to="/gizlilik"','to="/kvkk-aydinlatma"','to="/cerezler"','to="/kosullar"','to="/iletisim"','new Date().getFullYear()'])assert.ok(footer.includes(token),token+' must remain')
})

test('shared site primitives preserve link and button semantics',()=>{
 assert.ok(primitives.includes('export function Brand('))
 assert.ok(primitives.includes('aria-label="kızıl.dev ana sayfa"'))
 assert.ok(primitives.includes('export function Button('))
 assert.ok(primitives.includes('return to?<Link'))
 assert.ok(primitives.includes(':<button'))
 assert.ok(primitives.includes('export function PageShell('))
})
