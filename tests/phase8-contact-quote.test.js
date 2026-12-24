import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const contact=readFileSync('src/pages/Contact.jsx','utf8')
const phase3=readFileSync('src/Phase3.jsx','utf8')
const styles=readFileSync('src/styles.css','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')

test('contact form groups fields and provides native validation and accessible feedback',()=>{
 for(const token of ['<fieldset className="phase2-form-group">','<legend>İletişim bilgileriniz</legend>','type="email"','minLength="20"','maxLength="2000"','reportValidity()','aria-live="polite"','role="status"','contact-message-count'])assert.ok(contact.includes(token),'Missing contact form feature: '+token)
 assert.ok(contact.includes('setSent(true)')&&contact.includes('Bilgileriniz sunucuya gönderilmez')===false)
 assert.ok(contact.includes('herhangi bir veri göndermez'))
})

test('quote configurator collects contact details and creates a frontend-only summary',()=>{
 const start=phase3.indexOf('export function QuoteConfigurator()')
 const end=phase3.indexOf('export function EfficiencyCalculator()',start)
 const quote=phase3.slice(start,end)
 for(const token of ['İletişim bilgileriniz','type="email"','minLength="20"','maxLength="1200"','reportValidity','role="status"','role="alert"','aria-live="polite"','Ön talep özetini oluştur','herhangi bir API, e-posta veya veritabanına gönderilmez'])assert.ok(quote.includes(token),'Missing quote flow: '+token)
 assert.ok(quote.includes('setSubmitted(true)')&&quote.includes('setSubmitted(false)'))
 assert.ok(routes.includes('<Route path="/teklif" element={<QuoteConfigurator/>}/>'))
})

test('contact and quote forms preserve responsive layout and visible keyboard focus',()=>{
 for(const token of ['.phase2-form-group','.phase2-message-meta','.p3-quote-layout','.p3-quote-fields','.p3-quote-form-panel input:focus-visible','@media(max-width:800px){.p3-quote-layout'])assert.ok(styles.includes(token),'Missing form style: '+token)
})
