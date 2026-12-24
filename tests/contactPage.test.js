import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const module=readFileSync('src/pages/Contact.jsx','utf8')

test('Contact page is extracted and wired to its route',()=>{
 assert.ok(routes.includes("const Contact=lazy(()=>import('./pages/Contact.jsx')"))
 assert.ok(routes.includes('<Route path="/iletisim" element={<Contact/>}/>'))
 assert.ok(!app.includes('function Contact('))
 assert.ok(module.includes('export function Contact('))
})

test('Contact form retains validation, privacy links and frontend-only disclosure',()=>{
 for(const token of ['reportValidity()','minLength="20"','maxLength="2000"','autoComplete="email"','Talebiniz hazır.','frontend prototipidir','KVKK aydınlatma metni','Gizlilik Politikası']) assert.ok(module.includes(token),token+' must remain')
})
