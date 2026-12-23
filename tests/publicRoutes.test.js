import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const app=fs.readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8')
const routes=fs.readFileSync(new URL('../src/PublicRoutes.jsx',import.meta.url),'utf8')

test('public route tree is isolated from the application shell',()=>{
 assert.ok(app.includes("import {PublicRoutes} from './PublicRoutes.jsx'"))
 assert.ok(app.includes('<PublicRoutes authorizeDemo={authorizeDemo}/>'))
 assert.ok(!app.includes('<Routes>')&&!app.includes('<Route path='))
 assert.ok(routes.includes('export function PublicRoutes({authorizeDemo})'))
})

test('public pages and utility routes remain reachable after extraction',()=>{
 for(const path of ['/','/hizmetler','/calismalar','/notlar','/surec','/hizmetler/:slug','/hizmet-karsilastir','/cozum-bulucu','/proje-sihirbazi','/teklif','/verimlilik','/crm-simulatoru','/otomasyon-olusturucu','/teknoloji-mimarisi','/ai-asistan','/baslangic-merkezi','/cozumler','/urunler','/hakkimizda','/iletisim','/giris','/admin-giris','/destek','/gizlilik','/kvkk-aydinlatma','/cerezler','/kosullar','*'])
  assert.ok(routes.includes('path="'+path+'"'),'Missing public route '+path)
})

test('demo login routes preserve their role-specific authorization callbacks',()=>{
 assert.ok(routes.includes("authorizeDemo('client')"))
 assert.ok(routes.includes("authorizeDemo('admin')"))
 assert.ok(routes.includes('<Auth admin onAuthorized='))
})
