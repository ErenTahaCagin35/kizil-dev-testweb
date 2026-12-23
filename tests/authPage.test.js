import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const module=readFileSync('src/pages/Auth.jsx','utf8')

test('Auth page is extracted and both demo routes remain wired',()=>{
 assert.ok(routes.includes("import {Auth} from './pages/Auth.jsx'"))
 assert.ok(!app.includes('function Auth('))
 assert.ok(module.includes('export function Auth('))
 assert.ok(routes.includes('path="/giris" element={<Auth onAuthorized='))
 assert.ok(routes.includes('path="/admin-giris" element={<Auth admin onAuthorized='))
})

test('Auth preserves safe demo-only access and user disclosures',()=>{
 for(const token of ['sessionStore.setItem(roleKey,\'1\')','onAuthorized?.()','Sunucu doğrulaması yapılmaz','Girilen e-posta ve şifre doğrulanmaz','autoComplete="email"','autoComplete="current-password"']) assert.ok(module.includes(token),token+' must remain')
})

test('client demo access supports selectable seeded customer personas',()=>{
 for(const token of ["useState('studio')","localStore.setItem('cw_customer_id',customerId)",'name="demoCustomer"','value="studio"','value="nova"','value="atlas"','value="mavi"','Seçiminiz müşteri panelindeki örnek proje ve görev kapsamını değiştirir.'])
  assert.ok(module.includes(token),token+' must be available')
 assert.ok(module.includes("import {localStore,sessionStore} from '../lib/demoStorage.js'"))
})
