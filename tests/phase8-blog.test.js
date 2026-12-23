import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {getRouteMetadata} from '../src/lib/routeMetadata.js'

const page=readFileSync('src/pages/BlogHome.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const header=readFileSync('src/components/SiteHeader.jsx','utf8')
const footer=readFileSync('src/components/SiteFooter.jsx','utf8')
const styles=readFileSync('src/styles.css','utf8')

test('blog homepage is registered and discoverable from site navigation',()=>{
 assert.ok(routes.includes("import {BlogHome} from './pages/BlogHome.jsx'"))
 assert.ok(routes.includes('<Route path="/blog" element={<BlogHome/>}/>'))
 assert.ok(header.includes('to="/blog">Blog</NavLink>'))
 assert.ok(footer.includes('to="/blog">Blog</Link>'))
})

test('blog homepage exposes featured content, categories, search and empty state',()=>{
 for(const token of ["EDITOR'S PICK",'THE KNOWLEDGE LIBRARY','blog-featured-card','blog-filters','blog-search','Aramanızla eşleşen içerik bulunamadı','aria-pressed={category===item}','role="status"'])
  assert.ok(page.includes(token),'Missing blog experience: '+token)
})

test('blog filters use local editorial data and links stay within known routes',()=>{
 assert.ok(page.includes('useMemo')&&page.includes('useState'))
 assert.ok(page.includes("to={item.href}"))
 assert.ok(page.includes("href:'/notlar'"))
 assert.ok(!/dangerouslySetInnerHTML|innerHTML|eval\s*\(/.test(page))
})

test('blog route has unique Turkish metadata',()=>{
 const meta=getRouteMetadata('/blog')
 assert.match(meta.title,/Blog/)
 assert.match(meta.description,/yapay zekâ/i)
 assert.equal(getRouteMetadata('/blog').title,meta.title)
})

test('blog styles include mobile, focus and reduced-motion support',()=>{
 for(const token of ['@media(max-width:680px){.blog-hero','@media(prefers-reduced-motion:reduce){.blog-card','.blog-page a:focus-visible'])
  assert.ok(styles.includes(token),'Missing responsive/accessibility style: '+token)
})
