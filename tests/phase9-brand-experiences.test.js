import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {getRouteMetadata} from '../src/lib/routeMetadata.js'
import {buildStages,technologyCategories,technologyItems} from '../src/lib/phase9Experience.js'

const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const developer=readFileSync('src/pages/DeveloperMode.jsx','utf8')
const wall=readFileSync('src/pages/TechnologyWall.jsx','utf8')
const processPage=readFileSync('src/pages/HowWeBuild.jsx','utf8')
const effects=readFileSync('src/hooks/usePageEffects.js','utf8')
const styles=readFileSync('src/styles.css','utf8')

test('phase 9 experience pages are lazy-loaded and registered with unique metadata',()=>{
 for(const [path,component] of [['/developer-mode','DeveloperMode'],['/teknoloji-duvari','TechnologyWall'],['/how-we-build','HowWeBuild']]){
  assert.ok(routes.includes(`import('./pages/${component}.jsx')`),`Missing lazy route import: ${component}`)
  assert.ok(routes.includes(`path="${path}"`),`Missing route: ${path}`)
  const meta=getRouteMetadata(path)
  assert.ok(meta.title.length>10&&meta.description.length>40)
 }
})

test('technology wall contains unique entries with valid categories and descriptions',()=>{
 assert.equal(new Set(technologyItems.map(item=>item.id)).size,technologyItems.length)
 assert.ok(technologyItems.length>=12)
 assert.ok(technologyCategories.includes('Tümü'))
 for(const item of technologyItems){
  assert.ok(item.id&&item.name&&item.type&&item.description.length>40)
  assert.ok(technologyCategories.includes(item.category))
 }
})

test('technology wall filters categories and exposes a selected detail panel accessibly',()=>{
 for(const token of ['technologyCategories.map','aria-pressed={category===item}','visibleItems.map','aria-live="polite"','setSelectedId'])assert.ok(wall.includes(token),`Missing interaction: ${token}`)
})

test('developer mode reports verified frontend tooling and avoids fake live telemetry',()=>{
 for(const token of ['React 18','Vite 6','React Router 7','Playwright','GitHub Actions','frontend teknik turudur','src/PublicRoutes.jsx'])assert.ok(developer.includes(token),`Missing developer detail: ${token}`)
 assert.ok(!/fetch\s*\(|axios|WebSocket|navigator\.connection|performance\.now/.test(developer))
})

test('How We Build has six selectable stages, current output and accessible progress feedback',()=>{
 assert.equal(buildStages.length,6)
 for(const token of ['buildStages.map','aria-pressed={active===index}','aria-controls="phase9-stage-detail"','role="progressbar"','aria-valuenow={active+1}','stage.output'])assert.ok(processPage.includes(token),`Missing process interaction: ${token}`)
})

test('phase 9 experiences support responsive layout, focus and reduced motion',()=>{
 for(const token of ['.phase9-wall-layout','.phase9-stage-button:focus-visible','@media(max-width:820px){.phase9-wall-layout','@media(max-width:620px){.phase9-panel-grid','@media(prefers-reduced-motion:reduce)'])assert.ok(styles.includes(token),`Missing style: ${token}`)
 assert.ok(effects.includes('.phase9-reveal,.phase9-step'))
})
