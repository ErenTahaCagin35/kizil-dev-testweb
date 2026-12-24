import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {getRouteMetadata} from '../src/lib/routeMetadata.js'

const page=readFileSync('src/pages/DemoBooking.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const footer=readFileSync('src/components/SiteFooter.jsx','utf8')
const styles=readFileSync('src/styles.css','utf8')
const prerender=readFileSync('scripts/prerender-social.mjs','utf8')

test('demo booking route is lazy-loaded, discoverable and has metadata',()=>{
 assert.ok(routes.includes("const DemoBooking=lazy(()=>import('./pages/DemoBooking.jsx')"))
 assert.ok(routes.includes('<Route path="/demo-randevu" element={<DemoBooking/>}/>'))
 assert.ok(footer.includes('to="/demo-randevu">Demo görüşmesi</Link>'))
 assert.match(getRouteMetadata('/demo-randevu').title,/Demo görüşmesi/)
 assert.ok(prerender.includes('Object.keys(routeMetadata)'))
})

test('booking demo supports date, time, topic and contact selection with live summary',()=>{
 for(const token of ['type="date"','min={today()}','timeSlots.map','aria-pressed={time===slot}','role="group" aria-label="Görüşme saati"','summary.date','summary.time','summary.topic','type="email"','role="alert"','role="status"'])assert.ok(page.includes(token),'Missing booking interaction: '+token)
 assert.ok(page.includes('Hafta içi bir gün seçin'))
 assert.ok(page.includes('Geçmiş bir tarih seçilemez'))
 assert.ok(page.includes('Geçerli bir e-posta adresi girin'))
})

test('booking remains a transparent frontend-only prototype',()=>{
 assert.ok(page.includes('Takvime kayıt yapılmadı'))
 assert.ok(page.includes('e-posta gönderilmedi'))
 assert.ok(page.includes('henüz gerçek takvim rezervasyonu veya e-posta gönderimi yapmaz'))
 assert.ok(!/fetch\s*\(|axios|localStorage|sessionStorage/.test(page))
})

test('booking layout is responsive and supports visible keyboard focus',()=>{
 for(const token of ['.demo-booking-layout','.demo-time-grid button:focus-visible','@media(max-width:760px){.demo-booking-layout','@media(prefers-reduced-motion:reduce){.demo-booking-layout'])assert.ok(styles.includes(token),'Missing booking style: '+token)
})
