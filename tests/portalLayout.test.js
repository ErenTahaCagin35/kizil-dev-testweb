import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/PortalLayout.jsx',import.meta.url),'utf8')
const primitives=readFileSync(new URL('../src/components/SitePrimitives.jsx',import.meta.url),'utf8')
const phase8=readFileSync(new URL('../src/components/Phase8Enhancements.jsx',import.meta.url),'utf8')

test('PortalLayout is extracted and used by the application',()=>{
 assert.match(app,/import \{PortalLayout\} from '\.\/components\/PortalLayout\.jsx'/)
 assert.doesNotMatch(app,/function PortalLayout\(/)
 assert.match(app,/<PortalLayout admin=\{admin\}>/)
 assert.match(module,/export function PortalLayout/)
})

test('PortalLayout preserves separate admin/client navigation and session logout',()=>{
 for(const token of ["'/admin-giris'","'/giris'","'kizil_demo_admin'","'kizil_demo_client'","sideItems","/admin/musteriler","/panel/destek"])
  assert.ok(module.includes(token),`Expected PortalLayout contract: ${token}`)
})

test('PortalLayout preserves accessible menu state and demo notice',()=>{
 for(const token of ['aria-expanded={notifications}','aria-haspopup="true"','aria-label="Bildirimleri aç"','role="region"','demo-workspace-notice','portal-footer'])
  assert.ok(module.includes(token),`Expected accessible UI contract: ${token}`)
})


test('shared sidebar expands from the brand and has no separate restore control',()=>{
 assert.match(primitives,/export function Brand\(\{light=false,onClick\}\)/)
 assert.match(module,/<Brand onClick=\{event=>\{if\(collapsed\)\{event\.preventDefault\(\);setCollapsed\(false\)\}\}\}\/>/)
 assert.ok(module.includes('onClick={()=>setCollapsed(true)}'))
 assert.doesNotMatch(module,/PanelLeftOpen|Menüyü genişlet/)
})
test('privacy preference launcher is not mounted anywhere in the application shell',()=>{
 assert.doesNotMatch(app,/CookiePreferenceCenter|phase8-cookie-center/)
 assert.doesNotMatch(phase8,/CookiePreferenceCenter|phase8-cookie-reopen|Gizlilik tercihleri/)
})
