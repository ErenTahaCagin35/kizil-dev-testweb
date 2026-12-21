import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const module=readFileSync('src/components/Modal.jsx','utf8')

test('shared portal Modal is extracted and wired into App',()=>{
 assert.ok(app.includes("import {Modal} from './components/Modal.jsx'"))
 assert.ok(!app.includes('function Modal('))
 assert.ok(module.includes('export function Modal('))
})

test('Modal preserves dialog semantics, close actions and listener cleanup',()=>{
 for(const token of ['role="dialog"','aria-modal="true"','aria-labelledby="portal-modal-title"','autoFocus',"e.key==='Escape'","e.target===e.currentTarget","removeEventListener('keydown',onKeyDown)",'aria-label="Pencereyi kapat"']) assert.ok(module.includes(token),token+' must remain')
})
