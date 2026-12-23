import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/components/DataPage.jsx','utf8')
const module=readFileSync('src/components/Modal.jsx','utf8')

test('shared portal Modal is extracted and wired into the extracted data page',()=>{
 assert.ok(app.includes("import {Modal} from './Modal.jsx'"))
 assert.ok(!app.includes('function Modal('))
 assert.ok(module.includes('export function Modal('))
})

test('Modal preserves dialog semantics, close actions and listener cleanup',()=>{
 for(const token of ["role='dialog'",'role={role}','aria-modal="true"','aria-labelledby={titleId}',"event.key==='Escape'","event.key!=='Tab'","e.target===e.currentTarget","removeEventListener('keydown',onKeyDown)",'aria-label="Pencereyi kapat"','dialog?.focus({preventScroll:true})','last.focus({preventScroll:true})','first.focus({preventScroll:true})','previous?.focus?.({preventScroll:true})']) assert.ok(module.includes(token),token+' must remain')
})
