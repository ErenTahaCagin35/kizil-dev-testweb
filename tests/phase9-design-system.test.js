import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {getRouteMetadata} from '../src/lib/routeMetadata.js'

const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const designPage=readFileSync('src/pages/DesignSystemExplorer.jsx','utf8')
const atmosphere=readFileSync('src/components/TechnologyAtmosphere.jsx','utf8')
const interactions=readFileSync('src/components/Phase9Interactions.jsx','utf8')
const motion=readFileSync('src/components/Phase9MotionPreference.jsx','utf8')
const menu=readFileSync('src/components/GlobalCommandMenu.jsx','utf8')
const help=readFileSync('src/components/KeyboardShortcutsHelp.jsx','utf8')
const footer=readFileSync('src/components/SiteFooter.jsx','utf8')
const styles=readFileSync('src/styles.css','utf8')
const productUniverse=readFileSync('src/pages/ProductUniverse.jsx','utf8')
const typewriter=readFileSync('src/hooks/useTypewriter.js','utf8')

test('design system explorer is registered as a lazy public route with metadata',()=>{
 assert.ok(routes.includes("import('./pages/DesignSystemExplorer.jsx')"))
 assert.ok(routes.includes('path="/tasarim-sistemi"'))
 const meta=getRouteMetadata('/tasarim-sistemi')
 assert.ok(meta.title.includes('Design System'))
 assert.ok(meta.description.length>50)
})

test('design system explorer exposes brand palettes, typography, components and color copy',()=>{
 for(const token of ['SahaLink','RENEK','Kızıl Intelligence','typeSamples.map','spacingSamples.map','04 / SPACING & COMPONENT STATES','MicroAction','navigator.clipboard.writeText','aria-pressed={active===item.id}'])
  assert.ok(designPage.includes(token),'Missing design explorer feature: '+token)
})

test('technology backgrounds are decorative SVG/CSS layers with hidden accessibility semantics',()=>{
 assert.ok(atmosphere.includes('aria-hidden="true"'))
 assert.ok(atmosphere.includes('<svg'))
 for(const token of ['phase9-atmosphere-grid','phase9-atmosphere-orbit','phase9-atmosphere-circuit','phase9-atmosphere-mesh'])
  assert.ok(styles.includes(token),'Missing atmosphere style: '+token)
})

test('micro-interaction primitives provide reusable surface and action components',()=>{
 assert.ok(interactions.includes('export function InteractiveSurface'))
 assert.ok(interactions.includes('export function MicroAction'))
 assert.ok(designPage.includes('<MicroAction')&&designPage.includes('phase9-micro-action'))
 for(const token of ['phase9-interactive-surface','phase9-micro-action','focus-visible','prefers-reduced-motion'])
  assert.ok(styles.includes(token),'Missing interaction rule: '+token)
})

test('motion preference follows system default, can be overridden and persists locally',()=>{
 for(const token of ['prefers-reduced-motion: reduce','localStorage.getItem','localStorage.setItem','dataset.motionPreference','aria-pressed={reduced}'])
  assert.ok(motion.includes(token),'Missing motion preference behavior: '+token)
 assert.ok(styles.includes('html[data-motion-preference="reduced"]'))
 assert.ok(motion.indexOf("matches)return 'reduced'")<motion.indexOf("localStorage.getItem"))
 assert.ok(motion.includes("addEventListener?.('change'"))
 assert.ok(typewriter.includes("kizil:motion-preference-change"))
 assert.ok(typewriter.includes('reducedMotion'))
 assert.ok(productUniverse.includes('selected.typography')&&productUniverse.includes('selected.motif'))
})

test('quick navigation exposes slash shortcut and keyboard help documents it',()=>{
 assert.ok(menu.includes("e.key==='/'"))
 assert.ok(menu.includes("e.preventDefault();openMenu()"))
 assert.ok(help.includes("keys:['/']"))
})

test('animated footer closure respects reduced motion',()=>{
 assert.ok(footer.includes('premium-footer'))
 assert.ok(footer.includes('MotionPreferenceControl'))
 assert.ok(styles.includes('@keyframes phase9-footer-orbit'))
 assert.ok(styles.includes('@keyframes phase9-footer-glow'))
 assert.ok(styles.includes('.footer-single-orbit,.footer-single-emblem{animation:none!important}'))
})
