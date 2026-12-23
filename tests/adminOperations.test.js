import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/AdminOperations.jsx',import.meta.url),'utf8')
const css=readFileSync(new URL('../src/admin-operations.css',import.meta.url),'utf8')
const modal=readFileSync(new URL('../src/components/Modal.jsx',import.meta.url),'utf8')

test('AdminOperations is extracted and all three routes use the shared module',()=>{
 assert.ok(app.includes("import {AdminOperations} from './components/AdminOperations.jsx'"))
 for(const type of ['tasks','events','timeline'])assert.ok(app.includes('<AdminOperations type="'+type+'"/>'))
 assert.ok(!app.includes('function AdminOperations({type})'))
 assert.ok(module.includes('export function AdminOperations({type})'))
})

test('task, event and timeline records remain scoped to the selected customer',()=>{
 for(const token of ["useSharedAdminData('customers',customerSeed)","useSharedAdminData('tasks',tasksSeed)","useSharedAdminData('calendar',eventsSeed)","useSharedAdminData('timeline',planSeed)",'const scopedTasks=tasks.filter','const scopedEvents=events.filter',"localStore.setItem('cw_customer_id',next)"])
  assert.ok(module.includes(token),'Expected admin operations contract: '+token)
})

test('timeline initialization and destructive actions retain safe interaction patterns',()=>{
 assert.ok(module.includes("if(type==='timeline'&&project&&!plans[project])"))
 assert.ok(module.includes('role="alertdialog"'))
 assert.ok(module.includes('role="alertdialog"'))
 assert.ok(modal.includes('aria-modal="true"'))
 assert.ok(modal.includes('last.focus({preventScroll:true})')&&modal.includes('first.focus({preventScroll:true})'))
 assert.ok(module.includes('Kaydı silmek istiyor musunuz?'))
 assert.ok(css.includes('.admin-op-form'))
 assert.ok(css.includes('@media(max-width:680px)'))
})

test('task, calendar and timeline changes are recorded in the shared activity feed',()=>{
 for(const token of ["useSharedAdminData('activity',activitySeed)","createAdminActivity({id:'act-op-'+Date.now()","logActivity('Yeni görev oluşturuldu'","logActivity('Takvim etkinliği oluşturuldu'","logActivity('Proje çizelgesi güncellendi'","logActivity(confirm.kind==='task'?'Görev silindi':'Takvim etkinliği silindi'","changeTaskStatus(t,e.target.value)"])
  assert.ok(module.includes(token),'Expected activity logging contract: '+token)
})
