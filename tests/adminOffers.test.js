import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/AdminOffers.jsx',import.meta.url),'utf8')
const css=readFileSync(new URL('../src/admin-operations.css',import.meta.url),'utf8')

test('AdminOffers is extracted and receives the existing notification handler from its route',()=>{
 assert.ok(app.includes("import {AdminOffers} from './components/AdminOffers.jsx'"))
 assert.ok(app.includes("x==='teklifler'?<AdminOffers notify={addAdminNotification}/>"))
 assert.ok(!app.includes('function AdminOffers('))
 assert.ok(module.includes('export function AdminOffers({notify})'))
 assert.equal(module.split('notify(').length-1,3)
})

test('offer editing retains shared records, catalog packages and linked record synchronization',()=>{
 for(const token of ["useSharedAdminData('offers',offerSeed)","useSharedAdminData('catalog',catalogSeed)","useSharedAdminData('orders',[])","useSharedAdminData('projects',projectSeed)","useSharedAdminData('customers',customerSeed)","selectCatalogItem","selectCatalogPackage","const linkedOrder=orders.find(order=>order.offerId===selected.id)","const linkedProject=projectsData.find(project=>project.offerId===selected.id)","Müşteri bağlantısını değiştirmek için önce ilişkili kayıtları ayrı bir işlemle taşıyın."])
  assert.ok(module.includes(token),`Expected offer editor contract: ${token}`)
})

test('accepted offers convert idempotently to orders/projects and preserve contract lifecycle',()=>{
 for(const token of ["const orderId='order-'+o.id","const projectId='project-offer-'+o.id","list.some(x=>x.offerId===o.id)?list:[order,...list]","list.some(p=>p.offerId===o.id)?list:[project,...list]","contractStates=['Hazırlanıyor','İmzaya gönderildi','İmzalandı','Gerekli değil']","window.print()","Resmî sözleşme veya tahsilat belgesi değildir",'aria-label="Teklif ara"'])
  assert.ok(module.includes(token),`Expected offer conversion contract: ${token}`)
 assert.ok(css.includes('.admin-offer-row'))
 assert.ok(css.includes('@media(max-width:600px){.admin-offers'))
})
