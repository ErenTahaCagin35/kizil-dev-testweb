import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {getRouteMetadata} from '../src/lib/routeMetadata.js'
import {blogArticles} from '../src/lib/blogArticles.js'
import {sectorSolutions} from '../src/lib/sectorSolutions.js'
import {caseStudies} from '../src/lib/caseStudies.js'

const hook=readFileSync('src/hooks/useRouteMetadata.js','utf8')
const prerender=readFileSync('scripts/prerender-social.mjs','utf8')
const seoGenerator=readFileSync('scripts/generate-seo-assets.mjs','utf8')
const html=readFileSync('index.html','utf8')
const packageJson=JSON.parse(readFileSync('package.json','utf8'))

test('root document contains Open Graph and Twitter Card defaults',()=>{
 for(const token of ['property="og:title"','property="og:description"','property="og:url"','property="og:image"','name="twitter:card"','name="twitter:image"','rel="canonical"'])assert.ok(html.includes(token),'Missing social metadata: '+token)
})

test('route metadata hook updates social fields and canonical URL on navigation',()=>{
 for(const token of ['og:title','og:description','og:type','og:url','og:image','twitter:card','twitter:title','twitter:description','twitter:image','canonical.href=canonicalUrl'])assert.ok(hook.includes(token),'Missing dynamic metadata field: '+token)
 assert.ok(hook.includes("isArticle?'article':'website'"))
})

test('known dynamic content routes are prerendered to crawler-readable HTML',()=>{
 assert.ok(prerender.includes('blogArticles')&&prerender.includes('sectorSolutions')&&prerender.includes('caseStudies'))
 assert.ok(prerender.includes('fs.writeFileSync')&&prerender.includes('fs.mkdirSync'))
 assert.ok(prerender.includes('og:image')&&prerender.includes('twitter:card'))
 assert.ok(packageJson.scripts.build.includes('prerender-social.mjs'))
 assert.equal(getRouteMetadata('/blog/'+blogArticles[0].slug).title,blogArticles[0].title+' | kızıl.dev Blog')
 assert.ok(getRouteMetadata('/sektorler/'+sectorSolutions[0].slug).title.includes(sectorSolutions[0].name))
 assert.ok(getRouteMetadata('/referanslar/'+caseStudies[0].slug).title.includes(caseStudies[0].title))
})

test('private sign-in routes are excluded from static public social prerender',()=>{
 assert.ok(prerender.includes("!['/giris','/admin-giris'].includes(route)"))
})


test('robots and sitemap expose canonical public URLs while excluding private routes',()=>{
 const robots=readFileSync('public/robots.txt','utf8')
 const sitemap=readFileSync('public/sitemap.xml','utf8')
 for(const token of ['User-agent: *','Disallow: /giris','Disallow: /admin-giris','Disallow: /panel','Sitemap: https://kizil.dev/sitemap.xml'])assert.ok(robots.includes(token),'Missing robots directive: '+token)
 assert.ok(sitemap.includes('https://kizil.dev/demo-randevu')&&sitemap.includes('https://kizil.dev/blog'),'Sitemap must include the current public content routes')
 assert.ok(!sitemap.includes('https://kizil.dev/giris')&&!sitemap.includes('https://kizil.dev/admin-giris'),'Sitemap must not index authentication routes')
 assert.ok(seoGenerator.includes("fs.writeFileSync('public/sitemap.xml',sitemap)"))
 assert.ok(seoGenerator.includes('const urls=[...publicRoutes].sort()'))
})
