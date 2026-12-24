import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {getRouteMetadata} from '../src/lib/routeMetadata.js'
import {brandStory,manifestoValues,productIdentities} from '../src/lib/phase9BrandData.js'

const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const manifesto=readFileSync('src/pages/Manifesto.jsx','utf8')
const story=readFileSync('src/pages/BrandStory.jsx','utf8')
const universe=readFileSync('src/pages/ProductUniverse.jsx','utf8')
const styles=readFileSync('src/styles.css','utf8')
const siteContent=readFileSync('src/lib/siteContent.js','utf8')

test('manifesto, brand story and product universe are lazy public routes with metadata',()=>{
 for(const [path,component] of [['/manifesto','Manifesto'],['/marka-hikayemiz','BrandStory'],['/urun-ekosistemi','ProductUniverse']]){
  assert.ok(routes.includes("import('./pages/"+component+".jsx')"))
  assert.ok(routes.includes('path="'+path+'"'))
  const meta=getRouteMetadata(path)
  assert.ok(meta.title.length>10&&meta.description.length>40)
 }
})

test('digital manifesto presents five established brand values and mission/vision sections',()=>{
 assert.equal(manifestoValues.length,5)
 assert.deepEqual(manifestoValues.map(item=>item.name),['Yaratıcılık','Güven','Yenilik','Sadelik','Sürdürülebilirlik'])
 for(const token of ['OUR MISSION','OUR VISION','manifestoValues.map','Fikirleri,'])assert.ok(manifesto.includes(token))
})

test('brand story uses undated milestones and labels the next chapter as a goal',()=>{
 assert.ok(brandStory.length>=6)
 assert.equal(brandStory.at(-1).kind,'NEXT')
 assert.ok(story.includes('takvim tarihi veya tamamlanmış başarı iddiası değil'))
 assert.ok(brandStory.every(item=>item.title&&item.description))
})

test('product identities stay distinct and RENEK remains a Kızıl.dev sub-brand',()=>{
 assert.deepEqual(productIdentities.map(item=>item.name),['SahaLink','RENEK','Kızıl Intelligence'])
 const renek=productIdentities.find(item=>item.id==='renek')
 assert.equal(renek.accent,'#F59E0B')
 assert.ok(renek.palette.includes('#0B0F14')&&renek.palette.includes('#F59E0B'))
 assert.ok(renek.role.includes('alt markası'))
 assert.notEqual(productIdentities.find(item=>item.id==='sahalink').accent,'#F59E0B')
 assert.notEqual(productIdentities.find(item=>item.id==='intelligence').accent,'#F59E0B')
 assert.ok(productIdentities.find(item=>item.id==='sahalink').features.includes('SahaLink Intelligence'))
 assert.ok(!productIdentities.find(item=>item.id==='intelligence').features.includes('SahaLink Intelligence'))
 assert.ok(styles.includes('@keyframes phase9-stage-enter'))
 assert.ok(styles.includes('.phase9-stage-detail{animation:phase9-stage-enter'))
 for(const identity of productIdentities)assert.ok(identity.typography&&identity.motif,identity.name+' needs its own typographic and visual motif')
 assert.ok(universe.includes('RENEK, kızıl.dev altında konumlanan bir alt markadır'))
 assert.ok(universe.includes('aria-pressed={active===item.id}'))
})

test('homepage headline phrases rotate through the existing typewriter hook',()=>{
 assert.ok(siteContent.includes('const HERO_PHRASES='))
 assert.ok(siteContent.includes('geleceği birlikte tasarlarız.'))
 assert.ok(siteContent.includes('işinize değer katan teknoloji.'))
})

test('manifesto, timeline and product identity pages have responsive motion-aware visual systems',()=>{
 for(const token of ['.phase9-manifesto-stage','.phase9-timeline','.phase9-product-selector','.phase9-product-detail','@media(max-width:560px)','@media(prefers-reduced-motion:reduce)'])
  assert.ok(styles.includes(token),'Missing design system: '+token)
})
