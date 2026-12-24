import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {getRouteMetadata} from '../src/lib/routeMetadata.js'

const page=readFileSync('src/pages/CompanyDocuments.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const footer=readFileSync('src/components/SiteFooter.jsx','utf8')
const html=readFileSync('public/dokumanlar/kizil-dev-kurumsal-tanitim.html','utf8')
const markdown=readFileSync('public/dokumanlar/kizil-dev-kurumsal-tanitim.md','utf8')
const styles=readFileSync('src/styles.css','utf8')

test('company document hub is routed, discoverable and has page metadata',()=>{
 assert.ok(routes.includes("const CompanyDocuments=lazy(()=>import('./pages/CompanyDocuments.jsx')"))
 assert.ok(routes.includes('<Route path="/dokumanlar" element={<CompanyDocuments/>}/>'))
 assert.ok(footer.includes('to="/dokumanlar">Kurumsal dokümanlar</Link>'))
 assert.match(getRouteMetadata('/dokumanlar').title,/Kurumsal dokümanlar/)
})

test('downloadable documents are real local assets and offer print-ready HTML plus Markdown',()=>{
 assert.ok(page.includes('/dokumanlar/kizil-dev-kurumsal-tanitim.html'))
 assert.ok(page.includes('/dokumanlar/kizil-dev-kurumsal-tanitim.md'))
 assert.ok(page.includes('PDF olarak kaydet'))
 assert.ok(html.includes('<html lang="tr">')&&html.includes('@media print')&&html.includes('window.print')===false)
 assert.ok(html.includes('Özel yazılım')&&html.includes('Yapay zekâ')&&html.includes('İş akışı otomasyonu'))
 assert.ok(markdown.includes('# kızıl.dev — Kurumsal Tanıtım')&&markdown.includes('## Hizmet alanları'))
 assert.ok(!/müşteri logosu|%\s*başarı|müşteri yorumu/i.test(html+markdown))
})

test('document cards and disclosure remain accessible and responsive',()=>{
 assert.ok(page.includes('company-documents-note')&&page.includes('role="note"'))
 assert.ok(page.includes('target:\'_blank\',rel:\'noopener noreferrer\''))
 for(const token of ['.company-documents-grid','.company-document-card:focus-within','@media(max-width:700px){','.company-documents-grid{grid-template-columns:1fr}'])assert.ok(styles.includes(token),'Missing responsive document style: '+token)
})
