import test from 'node:test'
import assert from 'node:assert/strict'
import {applyRouteMetadata} from '../src/hooks/useRouteMetadata.js'

function createDocument(){
 const elements=new Map()
 for(const selector of ['meta[name="description"]','meta[property="og:title"]','meta[property="og:description"]','meta[property="og:type"]','meta[property="og:image"]','meta[property="og:image:alt"]','meta[name="twitter:card"]','meta[name="twitter:title"]','meta[name="twitter:description"]','meta[name="twitter:image"]','meta[name="robots"]','meta[property="og:url"]','link[rel="canonical"]']){
  elements.set(selector,{attributes:{},setAttribute(name,value){this.attributes[name]=value}})
 }
 return {title:'',head:{appended:[],appendChild(element){this.appended.push(element)}},elements,querySelector(selector){return this.elements.get(selector)||null},createElement(tag){return {tag,rel:'',href:''}}}
}

test('route metadata updates title, descriptions and canonical URL',()=>{
 const documentRef=createDocument()
 applyRouteMetadata('/iletisim',documentRef,'https://kizil.dev')
 assert.equal(documentRef.title,'İletişim — kızıl.dev')
 assert.match(documentRef.elements.get('meta[name="description"]').attributes.content,/ekibiyle konuşun/)
 assert.equal(documentRef.elements.get('meta[property="og:title"]').attributes.content,documentRef.title)
 assert.equal(documentRef.elements.get('meta[property="og:description"]').attributes.content,documentRef.elements.get('meta[name="description"]').attributes.content)
 assert.equal(documentRef.elements.get('link[rel="canonical"]').href,'https://kizil.dev/iletisim')
 assert.equal(documentRef.elements.get('meta[property="og:url"]').attributes.content,'https://kizil.dev/iletisim')
 assert.equal(documentRef.elements.get('meta[property="og:type"]').attributes.content,'website')
 assert.equal(documentRef.elements.get('meta[name="twitter:card"]').attributes.content,'summary_large_image')
 assert.equal(documentRef.elements.get('meta[name="twitter:title"]').attributes.content,documentRef.title)
 assert.equal(documentRef.head.appended.length,0)
})

test('private portal routes are excluded from indexing',()=>{
 for(const path of ['/panel','/panel/projeler','/admin','/admin/musteriler']){
  const documentRef=createDocument()
  applyRouteMetadata(path,documentRef,'https://kizil.dev')
  assert.equal(documentRef.elements.get('meta[name="robots"]').attributes.content,'noindex,nofollow')
 }
})

test('public routes remain indexable and missing canonical tags are created',()=>{
 const documentRef=createDocument()
 documentRef.elements.delete('link[rel="canonical"]')
 applyRouteMetadata('/',documentRef,'https://kizil.dev')
 assert.equal(documentRef.elements.get('meta[name="robots"]').attributes.content,'index,follow')
 assert.equal(documentRef.head.appended.length,1)
 assert.equal(documentRef.head.appended[0].href,'https://kizil.dev/')
})
