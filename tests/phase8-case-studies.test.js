import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {caseStudies,getCaseStudy} from '../src/lib/caseStudies.js'
import {getRouteMetadata} from '../src/lib/routeMetadata.js'

const page=readFileSync('src/pages/CaseStudies.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const footer=readFileSync('src/components/SiteFooter.jsx','utf8')
const styles=readFileSync('src/styles.css','utf8')

test('case study hub and details have discoverable routes and metadata',()=>{
 assert.ok(routes.includes("const CaseStudies=lazy(()=>import('./pages/CaseStudies.jsx')"))
 assert.ok(routes.includes('<Route path="/referanslar" element={<CaseStudies/>}/>'))
 assert.ok(routes.includes('<Route path="/referanslar/:slug" element={<CaseStudies/>}/>'))
 assert.ok(footer.includes('to="/referanslar">Referanslar</Link>'))
 assert.match(getRouteMetadata('/referanslar').title,/Referanslar/)
 assert.match(getRouteMetadata('/referanslar/perakende-operasyon-paneli').title,/Perakende/)
})

test('case study content is explicitly illustrative and contains no fabricated client identity',()=>{
 assert.equal(caseStudies.length,3)
 assert.equal(new Set(caseStudies.map(item=>item.slug)).size,caseStudies.length)
 for(const item of caseStudies){
  assert.equal(item.type,'Konsept ürün senaryosu')
  assert.ok(item.context&&item.challenge&&item.approach.length>=3&&item.experience)
  assert.equal(getCaseStudy(item.slug),item)
 }
 assert.equal(getCaseStudy('unknown-case'),undefined)
 assert.ok(page.includes('Gerçek müşteri projesi')&&page.includes('ölçülmüş sonuç'))
 assert.ok(!/testimonial|müşteri adı|\b\d+%\b/i.test(page))
})

test('case study page provides accessible disclosure, navigation and responsive styling',()=>{
 for(const token of ['role="note"','role="note"','/iletisim','/referanslar','case-study-approach','case-study-capabilities'])
  assert.ok(page.includes(token),'Missing case study feature: '+token)
 for(const token of ['.case-study-card:focus-within','@media(max-width:700px){','.case-study-grid,.case-study-detail-grid{grid-template-columns:1fr}','@media(prefers-reduced-motion:reduce){.case-study-grid'])
  assert.ok(styles.includes(token),'Missing case study style: '+token)
})
