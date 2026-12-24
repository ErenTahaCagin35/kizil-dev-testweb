import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const generator=readFileSync('scripts/generate-seo-assets.mjs','utf8')
const robots=readFileSync('public/robots.txt','utf8')
const sitemap=readFileSync('public/sitemap.xml','utf8')
const headers=readFileSync('public/_headers','utf8')
const hook=readFileSync('src/hooks/useRouteMetadata.js','utf8')
const packageJson=JSON.parse(readFileSync('package.json','utf8'))

test('robots.txt and sitemap use the canonical production domain',()=>{
 assert.ok(robots.includes('Sitemap: https://kizil.dev/sitemap.xml'))
 assert.ok(!robots.includes('pages.dev'))
 assert.ok(sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'))
 assert.ok(sitemap.includes('https://kizil.dev/'))
 assert.ok(!sitemap.includes('pages.dev'))
})

test('sitemap includes public content and excludes authentication and private portal routes',()=>{
 for(const route of ['/blog','/blog/dijital-urun-dogru-soruyla-baslar','/sektorler/perakende-e-ticaret','/referanslar/perakende-operasyon-paneli','/hizmetler/ozel-yazilim','/dokumanlar','/demo-randevu'])assert.ok(sitemap.includes('https://kizil.dev'+route),'Missing sitemap route '+route)
 for(const route of ['/giris','/admin-giris','/admin','/panel'])assert.ok(!sitemap.includes('https://kizil.dev'+route),'Private route must not be indexed: '+route)
 assert.ok(generator.includes("!['/giris','/admin-giris'].includes(route)"))
 assert.ok(generator.includes("!route.startsWith('/admin')&&!route.startsWith('/panel')"))
})

test('private routes carry noindex signals at both document and hosting layers',()=>{
 for(const path of ['/giris','/admin*','/panel*'])assert.ok(headers.includes(path),'Missing X-Robots header path '+path)
 assert.ok(headers.includes('X-Robots-Tag: noindex, nofollow'))
 assert.ok(hook.includes("pathname==='/giris'"))
 assert.ok(hook.includes("'noindex,nofollow'"))
})

test('production build regenerates sitemap and robots assets before Vite copies public files',()=>{
 assert.ok(packageJson.scripts.build.startsWith('node scripts/generate-seo-assets.mjs && vite build'))
 assert.ok(generator.includes("writeFileSync('public/sitemap.xml'"))
 assert.ok(generator.includes("writeFileSync('public/robots.txt'"))
})
