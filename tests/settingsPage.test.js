import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/components/DataPage.jsx','utf8')
const module=readFileSync('src/components/SettingsPage.jsx','utf8')

test('SettingsPage is extracted and wired into the extracted data workspace',()=>{
 assert.ok(app.includes("import {SettingsPage} from './components/SettingsPage.jsx'"))
 assert.ok(!app.includes('function SettingsPage('))
 assert.ok(module.includes('export function SettingsPage('))
 assert.ok(app.includes('<SettingsPage/>'))
})

test('SettingsPage preserves safe session persistence and demo disclosures',()=>{
 for(const token of ['sessionStore.getJSON','sessionStore.setJSON','kizil_demo_profile','backend gerektirir','type="password"']) assert.ok(module.includes(token),token+' must remain')
})
