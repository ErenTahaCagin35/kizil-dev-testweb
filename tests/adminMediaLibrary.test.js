import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/AdminMediaLibrary.jsx',import.meta.url),'utf8')
const css=readFileSync(new URL('../src/admin-operations.css',import.meta.url),'utf8')

test('AdminMediaLibrary is extracted and remains connected to the admin route',()=>{
 assert.ok(app.includes("import {AdminMediaLibrary} from './components/AdminMediaLibrary.jsx'"))
 assert.ok(app.includes("x==='medya'?<AdminMediaLibrary/>"))
 assert.ok(!app.includes('function AdminMediaLibrary('))
 assert.ok(module.includes('export function AdminMediaLibrary('))
})

test('media uploads retain size limits, local image previews and shared demo data',()=>{
 for(const token of ["useSharedAdminData('media',mediaSeed)","reader.readAsDataURL(file)","file.size>800*1024","setMedia(list=>[record,...list])","file.type.startsWith('image/')"])
  assert.ok(module.includes(token),`Expected media upload contract: ${token}`)
})

test('linked media cannot be deleted and library filters remain available',()=>{
 for(const token of ["useSharedAdminData('projects',projectSeed)","useSharedAdminData('posts',postSeed)","linkedProject||linkedPost","usage==='Kullanımda'","usageCount(preview)>0","disabled={usageCount(preview)>0}",'aria-label="Medyada ara"','aria-label="Klasöre göre filtrele"'])
  assert.ok(module.includes(token),`Expected media library contract: ${token}`)
 assert.ok(css.includes('.admin-media-grid'))
 assert.ok(css.includes('@media(max-width:600px){.admin-media-stats'))
})
