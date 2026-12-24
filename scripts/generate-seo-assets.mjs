import fs from 'node:fs'
import {routeMetadata} from '../src/lib/routeMetadata.js'
import {blogArticles} from '../src/lib/blogArticles.js'
import {sectorSolutions} from '../src/lib/sectorSolutions.js'
import {caseStudies} from '../src/lib/caseStudies.js'
import {blogCategories,blogTags} from '../src/lib/blogTaxonomy.js'

const siteOrigin='https://kizil.dev'
const publicRoutes=new Set(Object.keys(routeMetadata).filter(route=>!['/giris','/admin-giris'].includes(route)&&!route.startsWith('/admin')&&!route.startsWith('/panel')))
for(const article of blogArticles)publicRoutes.add('/blog/'+article.slug)
for(const sector of sectorSolutions)publicRoutes.add('/sektorler/'+sector.slug)
for(const study of caseStudies)publicRoutes.add('/referanslar/'+study.slug)
for(const category of blogCategories)publicRoutes.add('/blog/kategori/'+category.slug)
for(const tag of blogTags)publicRoutes.add('/blog/etiket/'+tag.slug)
for(const slug of ['ozel-yazilim','yapay-zeka','otomasyon','dijital-urunler','web-eticaret','teknik-danismanlik'])publicRoutes.add('/hizmetler/'+slug)
const escapeXml=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;')
const urls=[...publicRoutes].sort().map(route=>new URL(route,siteOrigin).toString())
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+escapeXml(url)+'</loc></url>').join('\n')+'\n</urlset>\n'
const robots='User-agent: *\nAllow: /\nDisallow: /giris\nDisallow: /admin\nDisallow: /admin-giris\nDisallow: /panel\n\nSitemap: '+siteOrigin+'/sitemap.xml\n'
fs.mkdirSync('public',{recursive:true})
fs.writeFileSync('public/sitemap.xml',sitemap)
fs.writeFileSync('public/robots.txt',robots)
console.log('SEO assets generated: '+urls.length+' canonical public URLs; private routes excluded.')
