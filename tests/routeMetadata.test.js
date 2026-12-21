import test from 'node:test'
import assert from 'node:assert/strict'
import {getRouteMetadata,routeMetadata} from '../src/lib/routeMetadata.js'

test('every registered public route has a non-empty title and description',()=>{
  assert.ok(Object.keys(routeMetadata).length>=20)
  for(const [path,metadata] of Object.entries(routeMetadata)){
    assert.ok(metadata.title.trim(),`Missing title for ${path}`)
    assert.ok(metadata.description.trim(),`Missing description for ${path}`)
  }
})

test('service detail routes receive service metadata instead of the not-found fallback',()=>{
  for(const path of ['/hizmetler/ozel-yazilim','/hizmetler/yapay-zeka','/hizmetler/teknik-danismanlik']){
    const metadata=getRouteMetadata(path)
    assert.match(metadata.title,/Hizmet detayları/)
    assert.match(metadata.description,/hizmetlerinin kapsamını/)
  }
})

test('unknown routes receive the not-found metadata',()=>{
  const metadata=getRouteMetadata('/olmayan-bir-sayfa')
  assert.equal(metadata.title,'Sayfa bulunamadı — kızıl.dev')
  assert.match(metadata.description,/Aradığınız sayfa bulunamadı/)
})

test('service metadata matching rejects malformed and nested paths',()=>{
  assert.equal(getRouteMetadata('/hizmetler/slug/extra').title,'Sayfa bulunamadı — kızıl.dev')
  assert.equal(getRouteMetadata('/hizmetler/').title,'Sayfa bulunamadı — kızıl.dev')
})
