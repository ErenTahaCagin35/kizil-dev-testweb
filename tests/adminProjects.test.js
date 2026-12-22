import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/AdminProjects.jsx',import.meta.url),'utf8')
const css=readFileSync(new URL('../src/admin-operations.css',import.meta.url),'utf8')

test('AdminProjects is extracted and receives the existing notification handler from its route',()=>{
 assert.ok(app.includes("import {AdminProjects} from './components/AdminProjects.jsx'"))
 assert.ok(app.includes("x==='projeler'?<AdminProjects notify={addAdminNotification}/>"))
 assert.ok(!app.includes('function AdminProjects('))
 assert.ok(module.includes('export function AdminProjects({notify})'))
 assert.equal(module.split('notify(').length-1,4)
})

test('project create/edit/archive preserves customer links and hides archived projects by default',()=>{
 for(const token of ["useSharedAdminData('projects',projectSeed)","useSharedAdminData('customers',customerSeed)","syncCustomerProjects=","Arşivlenmiş müşteriye yeni proje bağlanamaz.","status:'Arşivlendi',archivedAt:new Date().toISOString()","Proje arşivlendi. Dosyalar, müşteri bağlantısı ve aktivite geçmişi korundu.","status==='Tümü'?p.status!=='Arşivlendi':p.status===status","const activeProjects=items.filter(p=>p.status!=='Arşivlendi')"])
  assert.ok(module.includes(token),`Expected project lifecycle contract: ${token}`)
})

test('project files enforce demo upload limits and activity remains scoped to its project',()=>{
 for(const token of ["useSharedAdminData('media',mediaSeed)","useSharedAdminData('activity',activitySeed)","file.size>800*1024","reader.readAsDataURL(file)","projectId:detail.id","activity.filter(item=>item.projectId===detail.id)","Proje dosyaları ve aktivite geçmişi","media.filter(file=>file.projectId===detail.id)"])
  assert.ok(module.includes(token),`Expected project detail contract: ${token}`)
 assert.ok(css.includes('.admin-project-board'))
 assert.ok(css.includes('.admin-project-files'))
 assert.ok(css.includes('@media(max-width:600px){.admin-projects'))
})
