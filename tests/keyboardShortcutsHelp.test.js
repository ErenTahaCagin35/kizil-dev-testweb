import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const module=readFileSync('src/components/KeyboardShortcutsHelp.jsx','utf8')
const styles=readFileSync('src/styles.css','utf8')

test('keyboard shortcuts help is globally mounted',()=>{
 assert.ok(app.includes("import {KeyboardShortcutsHelp} from './components/KeyboardShortcutsHelp.jsx'"))
 assert.ok(app.includes('<KeyboardShortcutsHelp/>'))
})

test('help supports discoverable trigger, question mark and Ctrl slash shortcuts',()=>{
 for(const token of ['keyboard-help-trigger',"event.key==='?'","keys:['Ctrl','/']",'kizil:open-shortcuts','isEditable(event.target)']) assert.ok(module.includes(token),token+' must be supported')
})

test('help dialog is accessible and documents existing navigation shortcut',()=>{
 for(const token of ['role="dialog"','aria-modal="true"','aria-labelledby="keyboard-help-title"','Ctrl','K','Esc','Shift','Tab','closeRef.current?.focus()','previousFocus.current?.focus?.()']) assert.ok(module.includes(token),token+' must remain')
 assert.ok(styles.includes('.keyboard-help-dialog'))
 assert.ok(styles.includes('.keyboard-shortcut-row'))
})
