import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const routes=fs.readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const app=fs.readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8')

test('portal route tree is isolated from the application shell',()=>{
 assert.ok(app.includes("import {PortalRoutes} from './PortalRoutes.jsx'"))
 assert.ok(app.includes('<PortalRoutes/>'))
 assert.ok(!app.includes('AdminDashboard')&&!app.includes('CustomerWorkspace'))
 assert.ok(routes.includes('export function PortalRoutes()'))
})

test('customer and admin portal routes remain available after extraction',()=>{
 for(const path of ['/panel','/panel/zaman-cizelgesi','/panel/gorevler','/panel/dosya-merkezi','/panel/destek','/panel/aktiviteler','/panel/hizmetlerim','/panel/takvim','/panel/faturalar','/panel/ayarlar','/panel/projeler','/panel/dosyalar','/admin','/admin/gorevler','/admin/etkinlikler','/admin/cizelge'])
  assert.ok(routes.includes('path="'+path+'"'),'Missing portal route '+path)
 for(const segment of ['musteriler','projeler','teklifler','hizmetler','talepler','leadler','icerik','medya','aktivite-merkezi','ayarlar'])
  assert.ok(routes.includes("'"+segment+"'"),'Missing admin route '+segment)
})

test('admin notifications and not-found handling stay connected',()=>{
 assert.ok(routes.includes("import {addAdminNotification} from './lib/adminNotificationService.js'"))
 assert.ok(routes.includes('notify={addAdminNotification}'))
 assert.ok(routes.includes('<Route path="*" element={<NotFound/>}/>'))
})
