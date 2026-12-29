import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const module=readFileSync('src/components/GlobalCommandMenu.jsx','utf8')

test('global command menu is extracted and wired into App',()=>{
 assert.ok(app.includes("import {GlobalCommandMenu} from './components/GlobalCommandMenu.jsx'"))
 assert.ok(!app.includes('function GlobalCommandMenu('))
 assert.ok(module.includes('export function GlobalCommandMenu('))
})

test('command menu preserves navigation destinations and keyboard shortcuts',()=>{
 for(const route of ["to:'/'","to:'/hizmetler'","to:'/cozumler'","to:'/urunler'","to:'/hakkimizda'","to:'/iletisim'","to:'/destek'","to:'/giris'","to:'/admin-giris'"]) assert.ok(module.includes(route),route+' must remain available')
 assert.ok(module.includes("e.key==='/'"))
 assert.ok(module.includes("e.shiftKey&&e.code==='Slash'"))
 assert.ok(module.includes("'kizil:open-search'"))
 assert.ok(module.includes("e.key==='Escape'"))
})

test('command menu retains dialog accessibility and focus management',()=>{
 for(const token of ['role="dialog"','aria-modal="true"','aria-labelledby="command-title"','role="listbox"','role="option"','input?.focus()','previous?.focus?.()','window.removeEventListener']) assert.ok(module.includes(token),token+' must remain')
})
