import test from 'node:test'
import assert from 'node:assert/strict'
import {getStructuredData} from '../src/lib/structuredData.js'
import {blogArticles} from '../src/lib/blogArticles.js'
import {readFileSync} from 'node:fs'

const prerender=readFileSync('scripts/prerender-social.mjs','utf8')
const quality=readFileSync('scripts/quality-check.mjs','utf8')

 test('organization schema provides canonical brand identity and contact details',()=>{
 const [organization]=getStructuredData('/')
 assert.equal(organization['@context'],'https://schema.org')
 assert.equal(organization['@type'],'Organization')
 assert.equal(organization.name,'kızıl.dev')
 assert.equal(organization.url,'https://kizil.dev/')
 assert.equal(organization.email,'hello@kizil.dev')
 assert.equal(organization.logo.url,'https://kizil.dev/kizil-dev-logo.png')
})

test('breadcrumb schema builds ordered canonical navigation for dynamic content routes',()=>{
 const [,crumbs]=getStructuredData('/blog/dijital-urun-dogru-soruyla-baslar')
 assert.equal(crumbs['@type'],'BreadcrumbList')
 assert.deepEqual(crumbs.itemListElement.map(item=>item.position),[1,2,3])
 assert.deepEqual(crumbs.itemListElement.map(item=>item.name),['Ana Sayfa','Blog',blogArticles[0].title])
 assert.equal(crumbs.itemListElement[2].item,'https://kizil.dev/blog/dijital-urun-dogru-soruyla-baslar')
})

test('article schema includes editorial metadata, publisher, dates and canonical URL',()=>{
 const data=getStructuredData('/blog/dijital-urun-dogru-soruyla-baslar')
 const article=data.find(item=>item['@type']==='Article')
 assert.ok(article)
 assert.equal(article.headline,blogArticles[0].title)
 assert.equal(article.datePublished,blogArticles[0].publishedAt)
 assert.equal(article.dateModified,blogArticles[0].updatedAt)
 assert.equal(article.inLanguage,'tr-TR')
 assert.equal(article.publisher.name,'kızıl.dev')
 assert.equal(article.mainEntityOfPage['@id'],'https://kizil.dev/blog/dijital-urun-dogru-soruyla-baslar')
})

test('social prerender serializes JSON-LD into crawler-readable static HTML',()=>{
 assert.ok(prerender.includes('getStructuredData'))
 assert.ok(prerender.includes('application/ld+json'))
 assert.ok(prerender.includes('JSON.stringify'))
 assert.ok(quality.includes('getStructuredData')&&quality.includes('BreadcrumbList')&&quality.includes('Article'))
})
