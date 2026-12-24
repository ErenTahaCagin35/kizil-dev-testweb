import test from 'node:test'
import assert from 'node:assert/strict'
import {blogArticles} from '../src/lib/blogArticles.js'
import {getBlogSources} from '../src/lib/blogSources.js'
import {getStructuredData} from '../src/lib/structuredData.js'
import {readFileSync} from 'node:fs'

const articlePage=readFileSync('src/pages/BlogArticle.jsx','utf8')
const styles=readFileSync('src/styles.css','utf8')
const schema=getStructuredData('/blog/dijital-urun-dogru-soruyla-baslar').find(item=>item['@type']==='Article')

test('each editorial article has verified primary-source references',()=>{
 for(const article of blogArticles){
  const sources=getBlogSources(article.slug)
  assert.ok(sources.length>=2,'Missing sources for '+article.slug)
  for(const source of sources){assert.ok(source.url.startsWith('https://'));assert.ok(source.publisher);assert.ok(source.title);assert.ok(source.note)}
 }
})

test('article UI exposes a reading progress indicator and accessible source links',()=>{
 assert.ok(articlePage.includes('role="progressbar"')&&articlePage.includes('aria-valuenow={readingProgress}'))
 assert.ok(articlePage.includes('Kaynaklar ve ileri okuma'))
 assert.ok(articlePage.includes('target="_blank" rel="noopener noreferrer"'))
 assert.ok(articlePage.includes('Son güncelleme:')&&articlePage.includes('article.readMinutes'))
 for(const token of ['.blog-reading-progress','.blog-article-sources','@media(max-width:600px){.blog-article-sources','@media(prefers-reduced-motion:reduce){.blog-reading-progress'])assert.ok(styles.includes(token),'Missing article reading style '+token)
})

test('Article JSON-LD exposes source citations and canonical page identity',()=>{
 assert.equal(schema['@type'],'Article')
 assert.ok(schema.citation.length>=2)
 assert.equal(schema.mainEntityOfPage['@id'],'https://kizil.dev/blog/dijital-urun-dogru-soruyla-baslar')
})
