import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {getRouteMetadata} from '../src/lib/routeMetadata.js'
import {getSectorSolution,sectorSolutions} from '../src/lib/sectorSolutions.js'

const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const page=readFileSync('src/pages/SectorSolutions.jsx','utf8')
const footer=readFileSync('src/components/SiteFooter.jsx','utf8')
const styles=readFileSync('src/styles.css','utf8')

test('sector solution hub and detail routes are registered and discoverable',()=>{
 assert.ok(routes.includes("import {SectorSolutions} from './pages/SectorSolutions.jsx'"))
 assert.ok(routes.includes('<Route path="/sektorler" element={<SectorSolutions/>}/>'))
 assert.ok(routes.includes('<Route path="/sektorler/:slug" element={<SectorSolutions/>}/>'))
 assert.ok(footer.includes('to="/sektorler">Sektörel çözümler</Link>'))
})

test('sector dataset has unique, complete solution profiles without fabricated metrics',()=>{
 assert.equal(sectorSolutions.length,4)
 assert.equal(new Set(sectorSolutions.map(item=>item.slug)).size,4)
 for(const item of sectorSolutions){
  assert.ok(item.slug&&item.name&&item.summary&&item.challenge&&item.approach&&item.outcome)
  assert.equal(item.workflows.length,3)
  assert.ok(item.services.length>=2)
  assert.equal(getSectorSolution(item.slug),item)
  assert.ok(!/\b\d+%|\b\d+x|müşteri referansı|garantili sonuç/i.test(JSON.stringify(item)))
 }
 assert.equal(getSectorSolution('unknown-sector'),undefined)
})

test('sector detail pages expose challenge, approach, workflows, services and CTA',()=>{
 for(const token of ['THE CHALLENGE','OUR APPROACH','sector.workflows.map','sector.services.map','sector.outcome','/iletisim','Tüm sektörlere dön'])
  assert.ok(page.includes(token),'Missing sector experience: '+token)
 assert.ok(!/dangerouslySetInnerHTML|innerHTML|eval\s*\(/.test(page))
})

test('sector routes provide unique SEO metadata for known slugs',()=>{
 const hub=getRouteMetadata('/sektorler')
 assert.match(hub.title,/Sektörel çözümler/)
 for(const item of sectorSolutions){
  const meta=getRouteMetadata('/sektorler/'+item.slug)
  assert.match(meta.title,new RegExp(item.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')))
  assert.ok(meta.description.length>40)
 }
 assert.equal(getRouteMetadata('/sektorler/unknown-sector').title,'Sayfa bulunamadı — kızıl.dev')
})

test('sector solution pages include responsive, focus and reduced-motion styles',()=>{
 for(const token of ['.sector-grid','.sector-detail-grid','.sector-card:focus-visible','@media(max-width:680px){.sector-grid','@media(prefers-reduced-motion:reduce){.sector-card'])
  assert.ok(styles.includes(token),'Missing sector style: '+token)
})
