import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/AdminDashboard.jsx',import.meta.url),'utf8')
const css=readFileSync(new URL('../src/admin-operations.css',import.meta.url),'utf8')
const helpers=readFileSync(new URL('../src/lib/adminDashboard.js',import.meta.url),'utf8')

test('AdminDashboard is extracted and remains connected to the admin dashboard wrapper',()=>{
 assert.ok(app.includes("import {AdminDashboard} from './components/AdminDashboard.jsx'"))
 assert.ok(app.includes('<Route path="/admin" element={<AdminDashboard/>}/>'))
 assert.ok(!app.includes('function Dashboard('))
 assert.ok(module.includes('export function AdminDashboard('))
})

test('dashboard metrics, activity, project filtering and operational alerts use shared demo records',()=>{
 for(const token of ["useSharedAdminData('customers',customerSeed)","useSharedAdminData('projects',projectSeed)","useSharedAdminData('support',[{id:'TK-1042'", "useSharedAdminData('offers',offerSeed)","useSharedAdminData('activity',activitySeed)",'const criticalAlerts=','getDashboardCriticalAlerts','filterDashboardProjects(activeProjects,query)','aria-label="Projelerde ara"','ATTENTION REQUIRED','Son 7 gün','Son 30 gün','Son 90 gün'])
  assert.ok(module.includes(token),'Expected dashboard contract: '+token)
 assert.ok(helpers.includes('overdueProjects')&&helpers.includes('urgentTickets')&&helpers.includes('expiredOffers'))
 assert.ok(css.includes('.admin-home-alert-list')&&css.includes('.admin-home-metrics'))
})

test('dashboard sample trend charts expose their values to assistive technology',()=>{
 assert.ok(module.includes('role="img" aria-label={"Örnek trend değerleri: "+item.bars.join(", ")}'))
 assert.ok(module.includes("detail:'demo dönem verisi'"))
 assert.ok(module.includes('Son 7 gün')&&module.includes('Son 30 gün')&&module.includes('Son 90 gün'))
 assert.ok(module.includes('mini trendler örnek veridir'))
})
