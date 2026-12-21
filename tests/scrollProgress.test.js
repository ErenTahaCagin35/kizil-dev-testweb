import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const module=readFileSync('src/components/ScrollProgress.jsx','utf8')

test('ScrollProgress is extracted and rendered by App',()=>{
 assert.ok(app.includes("import {ScrollProgress} from './components/ScrollProgress.jsx'"))
 assert.ok(!app.includes('function ScrollProgress('))
 assert.ok(module.includes('export function ScrollProgress('))
 assert.ok(app.includes('<ScrollProgress/>'))
})

test('ScrollProgress preserves progress calculation and accessible semantics',()=>{
 for(const token of ['document.documentElement.scrollHeight-window.innerHeight','Math.min(100,Math.max(0,','role="progressbar"','aria-label="Sayfa ilerlemesi"','aria-valuemin={0}','aria-valuemax={100}','aria-valuenow={Math.round(progress)}']) assert.ok(module.includes(token),token+' must remain')
})

test('ScrollProgress preserves section discovery and observer cleanup',()=>{
 for(const token of ["addEventListener('scroll',update,{passive:true})","addEventListener('resize',update)",'new MutationObserver(collect)','observer.observe(document.body,{childList:true,subtree:true})',"addEventListener('scroll',onSection,{passive:true})",'observer.disconnect()','aria-label="Sayfa bölümleri"']) assert.ok(module.includes(token),token+' must remain')
})
