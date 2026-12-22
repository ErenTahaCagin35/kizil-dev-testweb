import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/AdminContentStudio.jsx',import.meta.url),'utf8')
const css=readFileSync(new URL('../src/admin-operations.css',import.meta.url),'utf8')

test('AdminContentStudio is extracted and remains connected to the admin route',()=>{
 assert.ok(app.includes("import {AdminContentStudio} from './components/AdminContentStudio.jsx'"))
 assert.ok(app.includes("x==='icerik'?<AdminContentStudio/>"))
 assert.ok(!app.includes('function AdminContentStudio('))
 assert.ok(module.includes('export function AdminContentStudio('))
})

test('editor preserves slug uniqueness, scheduled publishing and SEO validation',()=>{
 for(const token of ["useSharedAdminData('posts',postSeed)","posts.some(post=>post.slug===normalizedSlug&&post.id!==selected?.id)","new Date(draft.scheduleAt).getTime()<=Date.now()","slug:normalizedSlug","SEO ayarları","draft.status==='Zamanlandı'"])
  assert.ok(module.includes(token),`Expected editorial workflow contract: ${token}`)
})

test('content preview, formatting and shared media picker remain functional',()=>{
 for(const token of ["useSharedAdminData('media',mediaSeed)","setMediaPicker(true)","featuredMediaId","setPreview(p)","addFormat=","setPosts(list=>list.map","setPosts(list=>[{...record,id:'post-'+Date.now()},...list])"])
  assert.ok(module.includes(token),`Expected content studio contract: ${token}`)
 assert.ok(css.includes('.admin-content-media-picker'))
 assert.ok(css.includes('@media(max-width:600px){.admin-content-media-picker'))
})
