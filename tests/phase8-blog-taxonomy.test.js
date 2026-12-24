import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {getRouteMetadata} from '../src/lib/routeMetadata.js'
import {blogArticles} from '../src/lib/blogArticles.js'
import {blogCategories,blogTags,getBlogCategoryBySlug,getBlogTagBySlug,getBlogCollection,taxonomySlug} from '../src/lib/blogTaxonomy.js'

const page=readFileSync('src/pages/BlogCollection.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const articlePage=readFileSync('src/pages/BlogArticle.jsx','utf8')
const blogHome=readFileSync('src/pages/BlogHome.jsx','utf8')
const styles=readFileSync('src/styles.css','utf8')
const prerender=readFileSync('scripts/prerender-social.mjs','utf8')
const sitemap=readFileSync('scripts/generate-seo-assets.mjs','utf8')

test('blog category and tag taxonomies are unique, Turkish-slugged and count their articles',()=>{
 assert.equal(new Set(blogCategories.map(item=>item.slug)).size,blogCategories.length)
 assert.equal(new Set(blogTags.map(item=>item.slug)).size,blogTags.length)
 assert.equal(taxonomySlug('Yazılım & Ürün'),'yazilim-urun')
 assert.equal(taxonomySlug('Yapay Zekâ'),'yapay-zeka')
 for(const category of blogCategories)assert.equal(category.count,blogArticles.filter(article=>article.category===category.name).length)
 for(const tag of blogTags)assert.equal(tag.count,blogArticles.filter(article=>article.tags.includes(tag.name)).length)
})

test('category and tag collection lookup returns only matching articles',()=>{
 const category=getBlogCategoryBySlug('yapay-zeka')
 assert.equal(category.name,'Yapay Zekâ')
 assert.ok(getBlogCollection('category','yapay-zeka').articles.every(article=>article.category===category.name))
 const tag=getBlogTagBySlug('is-akisi')
 assert.equal(tag.name,'iş akışı')
 assert.ok(getBlogCollection('tag','is-akisi').articles.every(article=>article.tags.includes(tag.name)))
 assert.equal(getBlogCollection('category','unknown'),undefined)
})

test('category and tag pages are routed, searchable and discoverable',()=>{
 assert.ok(routes.includes('<Route path="/blog/kategori/:slug" element={<BlogCollection kind="category"/>}/>'))
 assert.ok(routes.includes('<Route path="/blog/etiket/:slug" element={<BlogCollection kind="tag"/>}/>'))
 assert.ok(page.includes('aria-label="Arşiv içeriklerinde ara"'))
 assert.ok(page.includes('blog-taxonomy-nav')&&page.includes('blog-collection-tags'))
 assert.ok(page.includes("to={'/blog/'+article.slug}"))
 assert.match(getRouteMetadata('/blog/kategori/yapay-zeka').title,/Yapay Zekâ/)
 assert.match(getRouteMetadata('/blog/etiket/is-akisi').title,/iş akışı/)
 assert.ok(prerender.includes('blogCategories')&&prerender.includes('blogTags'))
 assert.ok(sitemap.includes('blogCategories')&&sitemap.includes('blogTags'))
})

test('blog home and article details link to category and tag archives',()=>{
 assert.ok(blogHome.includes("'/blog/kategori/'+"))
 assert.ok(blogHome.includes("'/blog/etiket/'+"))
 assert.ok(articlePage.includes("'/blog/kategori/'+"))
 assert.ok(articlePage.includes("'/blog/etiket/'+"))
})

test('blog taxonomy layout is responsive and keyboard accessible',()=>{
 for(const token of ['.blog-collection-page','.blog-taxonomy-nav','.blog-collection-tags','.blog-taxonomy-nav a:focus-visible','@media(max-width:700px){.blog-taxonomy-nav','@media(prefers-reduced-motion:reduce){.blog-collection-page'])assert.ok(styles.includes(token),'Missing taxonomy style '+token)
})
