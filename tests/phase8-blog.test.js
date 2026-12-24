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
 assert.ok(page.includes("href:'/blog/'+article.slug"))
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

import {blogArticles,getBlogArticle} from '../src/lib/blogArticles.js'
const articlePage=readFileSync('src/pages/BlogArticle.jsx','utf8')

test('blog cards route to published article detail pages',()=>{
 assert.ok(page.includes("import {blogArticles} from '../lib/blogArticles.js'"))
 assert.ok(page.includes("to={item.href}"))
 assert.ok(page.includes("'/blog/"))
 assert.ok(routes.includes("const BlogArticle=lazy(()=>import('./pages/BlogArticle.jsx')"))
 assert.ok(routes.includes('<Route path="/blog/:slug" element={<BlogArticle/>}/>'))
})

test('article dataset contains complete, unique editorial content',()=>{
 assert.equal(blogArticles.length,4)
 assert.equal(new Set(blogArticles.map(item=>item.slug)).size,blogArticles.length)
 for(const article of blogArticles){
  assert.ok(article.title&&article.description&&article.author)
  assert.ok(article.sections.length>=3)
  assert.ok(article.sections.every(section=>section.id&&section.heading&&section.paragraphs.length))
  assert.equal(getBlogArticle(article.slug),article)
 }
 assert.equal(getBlogArticle('not-a-real-article'),undefined)
})

test('article detail provides accessible reading, navigation, sharing and related content',()=>{
 for(const token of ['aria-label="Makale içindekiler"','role="status"','navigator.share','navigator.clipboard','blog-article-section','blog-related-grid','/iletisim'])
  assert.ok(articlePage.includes(token),'Missing article interaction: '+token)
 assert.ok(!/dangerouslySetInnerHTML|innerHTML|eval\s*\(/.test(articlePage))
})

test('article routes receive unique title and description metadata',()=>{
 const article=blogArticles[0]
 const meta=getRouteMetadata('/blog/'+article.slug)
 assert.equal(meta.title,article.title+' | kızıl.dev Blog')
 assert.equal(meta.description,article.description)
 assert.equal(getRouteMetadata('/blog/unknown-slug').title,'Sayfa bulunamadı — kızıl.dev')
})

test('article reading layout supports responsive and reduced-motion preferences',()=>{
 for(const token of ['.blog-article-layout','.blog-toc nav','.blog-article-page a:focus-visible','@media(max-width:560px){.blog-article-hero','@media(prefers-reduced-motion:reduce){.blog-article-page'])
  assert.ok(styles.includes(token),'Missing article style: '+token)
})

import {glossaryCategories,glossaryTerms,getGlossaryTerm} from '../src/lib/glossaryTerms.js'
const glossaryPage=readFileSync('src/pages/TechnologyGlossary.jsx','utf8')

test('technology glossary is registered, discoverable and has dedicated metadata',()=>{
 assert.ok(routes.includes("const TechnologyGlossary=lazy(()=>import('./pages/TechnologyGlossary.jsx')"))
 assert.ok(routes.includes('<Route path="/teknoloji-sozlugu" element={<TechnologyGlossary/>}/>'))
 assert.ok(footer.includes('to="/teknoloji-sozlugu">Teknoloji sözlüğü</Link>'))
 const meta=getRouteMetadata('/teknoloji-sozlugu')
 assert.match(meta.title,/Teknoloji sözlüğü/)
 assert.match(meta.description,/kavramlarını/)
})

test('glossary dataset is complete, categorized and alphabetically ordered',()=>{
 assert.ok(glossaryTerms.length>=25)
 assert.equal(new Set(glossaryTerms.map(item=>item.term)).size,glossaryTerms.length)
 assert.ok(glossaryCategories.includes('Tümü'))
 for(const item of glossaryTerms){
  assert.ok(item.term&&item.letter&&item.category&&item.short&&item.definition&&item.example)
  assert.ok(glossaryCategories.includes(item.category))
  assert.ok(item.related.length>0)
  assert.equal(getGlossaryTerm(item.term),item)
 }
 assert.deepEqual([...glossaryTerms].sort((a,b)=>a.term.localeCompare(b.term,'tr')).map(item=>item.term),glossaryTerms.map(item=>item.term))
})

test('glossary page supports search, category, alphabet and related-term interactions',()=>{
 for(const token of ['aria-label="Teknoloji sözlüğünde ara"','aria-label="Sözlük kategorileri"','aria-label="Alfabetik filtre"','aria-live="polite"','setCategory(item)','setLetter(item)','active.related.map','Filtreleri temizle'])
  assert.ok(glossaryPage.includes(token),'Missing glossary interaction: '+token)
 assert.ok(!glossaryPage.includes('dangerouslySetInnerHTML'))
 assert.ok(!glossaryPage.includes('innerHTML'))
 assert.ok(!glossaryPage.includes('eval('))
})

test('glossary layout includes mobile, keyboard focus and reduced-motion support',()=>{
 for(const token of ['.glossary-results','.glossary-definition','.glossary-page button:focus-visible','@media(max-width:600px){.glossary-hero','@media(prefers-reduced-motion:reduce){.glossary-page'])
  assert.ok(styles.includes(token),'Missing glossary style: '+token)
})
