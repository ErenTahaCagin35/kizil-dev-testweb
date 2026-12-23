import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/AdminCustomers.jsx',import.meta.url),'utf8')
const css=readFileSync(new URL('../src/admin-operations.css',import.meta.url),'utf8')

test('AdminCustomers is extracted and receives the existing notification handler',()=>{
 assert.ok(app.includes("import {AdminCustomers} from './components/AdminCustomers.jsx'"))
 assert.ok(app.includes("x==='musteriler'?<AdminCustomers notify={addAdminNotification}/>"))
 assert.ok(!app.includes('function AdminCustomers('))
 assert.ok(module.includes('export function AdminCustomers({notify})'))
 assert.ok(module.includes("notify('newCustomer'"))
})

test('customer CRM preserves shared records, edit, archive and restore lifecycle',()=>{
 for(const token of ["useSharedAdminData('customers',customerSeed)","useSharedAdminData('activity',activitySeed)","useSharedAdminData('support',", "useSharedAdminData('offers',offerSeed)","useSharedAdminData('orders',[])","setCustomers(list=>list.map(c=>c.id===selected.id", "status:'Arşivlendi'", "Müşteri yeniden aktifleştirildi",'aria-label="Müşteri ara"','Teklif geçmişi','Sipariş ve sözleşmeler'])
  assert.ok(module.includes(token),'Expected CRM contract: '+token)
 assert.ok(css.includes('.admin-customer-table')&&css.includes('@media(max-width:600px){.admin-customers'))
})
