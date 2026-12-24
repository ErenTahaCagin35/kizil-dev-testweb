import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {faqCategories,faqItems,getFaqItem} from '../src/lib/faqItems.js'
import {getRouteMetadata} from '../src/lib/routeMetadata.js'

const page=readFileSync('src/pages/FAQCenter.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const footer=readFileSync('src/components/SiteFooter.jsx','utf8')
const styles=readFileSync('src/styles.css','utf8')

test('FAQ center is registered, discoverable and has dedicated metadata',()=>{
 assert.ok(routes.includes("const FAQCenter=lazy(()=>import('./pages/FAQCenter.jsx')"))
 assert.ok(routes.includes('<Route path="/sss" element={<FAQCenter/>}/>'))
 assert.ok(footer.includes('to="/sss">Sık sorulan sorular</Link>'))
 const meta=getRouteMetadata('/sss')
 assert.match(meta.title,/Sık sorulan sorular/)
 assert.match(meta.description,/yanıtlar/)
})

test('FAQ dataset has unique ids, valid categories and useful answers',()=>{
 assert.ok(faqItems.length>=15)
 assert.equal(new Set(faqItems.map(item=>item.id)).size,faqItems.length)
 assert.ok(faqCategories.includes('Tümü'))
 for(const item of faqItems){
  assert.ok(item.id&&item.question&&item.answer.length>50)
  assert.ok(faqCategories.includes(item.category))
  assert.equal(getFaqItem(item.id),item)
 }
 assert.equal(getFaqItem('unknown-question'),undefined)
})

test('FAQ page supports category filters, search, accessible accordion and empty state',()=>{
 for(const token of ['aria-label="SSS kategorileri"','aria-pressed={category===item}','aria-label="Sık sorulan sorularda ara"','aria-expanded={isOpen}','aria-controls={panelId}','role="region"','role="status"','Filtreleri temizle','/iletisim'])
  assert.ok(page.includes(token),'Missing FAQ interaction: '+token)
 assert.ok(page.includes('useMemo')&&page.includes('useState'))
 assert.ok(!/dangerouslySetInnerHTML|innerHTML|eval\s*\(/.test(page))
})

test('FAQ page has responsive, keyboard focus and reduced-motion styling',()=>{
 for(const token of ['.faq-center-item h2 button:focus-visible','@media(max-width:700px){.faq-center-hero-grid','@media(prefers-reduced-motion:reduce){.faq-center-page'])
  assert.ok(styles.includes(token),'Missing FAQ accessibility style: '+token)
})
