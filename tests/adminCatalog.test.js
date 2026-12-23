import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/AdminCatalog.jsx',import.meta.url),'utf8')
const css=readFileSync(new URL('../src/admin-operations.css',import.meta.url),'utf8')

test('AdminCatalog is extracted and remains connected to its admin route',()=>{
 assert.ok(app.includes("import {AdminCatalog} from './components/AdminCatalog.jsx'"))
 assert.ok(app.includes("x==='hizmetler'?<AdminCatalog/>"))
 assert.ok(!app.includes('function AdminCatalog('))
 assert.ok(module.includes('export function AdminCatalog('))
})

test('catalog CRUD, search, filters and publication controls retain shared demo state',()=>{
 for(const token of ["useSharedAdminData('catalog',catalogSeed)","const filtered=items.filter(","const toggleVisibility=x=>setItems","setItems(list=>[{...record,id:'catalog-'+Date.now()},...list])","setItems(list=>list.filter(x=>x.id!==confirm.id))",'aria-label="Katalogda ara"','aria-label="Yayın durumu"'])
  assert.ok(module.includes(token),`Expected catalog workflow contract: ${token}`)
})

test('catalog package validation and pricing display remain available to the offer workflow',()=>{
 for(const token of ["packages:[]","Paket seçenekleri","Number.isFinite(Number(fields[1]))","fields.length>3","filter(Boolean),packages}","item.packages.map((pack,index)","Paketleri “Ad | fiyat | özellik 1; özellik 2” biçiminde girin."])
  assert.ok(module.includes(token),`Expected catalog package contract: ${token}`)
 assert.ok(css.includes('.admin-catalog-grid'))
 assert.ok(css.includes('.admin-catalog-package-list'))
 assert.ok(css.includes('@media(max-width:600px){.admin-catalog'))
})
