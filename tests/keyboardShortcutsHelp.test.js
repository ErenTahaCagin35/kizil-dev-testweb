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

test('help keeps the question-mark label but opens with the asterisk key',()=>{
 for(const token of ['keyboard-help-trigger',"event.key==='*'","event.code==='NumpadMultiply'","keys:['*']","keys:['Shift','/']",'kizil:open-shortcuts','isEditable(event.target)']) assert.ok(module.includes(token),token+' must be supported')
 assert.ok(module.includes('<kbd>?</kbd>'),'The visible trigger label remains ?')
 assert.ok(!module.includes("event.key==='?'"),'Question mark must not be the activation key')
})

test('help dialog is accessible and documents existing navigation shortcut',()=>{
 for(const token of ['role="dialog"','aria-modal="true"','aria-labelledby="keyboard-help-title"','Shift','K','Esc','Shift','Tab','closeRef.current?.focus()','previousFocus.current?.focus?.()']) assert.ok(module.includes(token),token+' must remain')
 assert.ok(styles.includes('.keyboard-help-dialog'))
 assert.ok(styles.includes('.keyboard-shortcut-row'))
})
