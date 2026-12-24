import fs from 'node:fs'
import path from 'node:path'
import {routeMetadata,getRouteMetadata} from '../src/lib/routeMetadata.js'
import {blogArticles} from '../src/lib/blogArticles.js'
import {sectorSolutions} from '../src/lib/sectorSolutions.js'
import {caseStudies} from '../src/lib/caseStudies.js'
import {getStructuredData} from '../src/lib/structuredData.js'
import {blogCategories,blogTags} from '../src/lib/blogTaxonomy.js'

const outputRoot='dist'
const siteOrigin='https://kizil.dev'
const socialImage=siteOrigin+'/kizil-dev-logo.png'
const escapeHtml=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const routes=new Set(Object.keys(routeMetadata).filter(route=>!['/giris','/admin-giris'].includes(route)))
for(const article of blogArticles)routes.add('/blog/'+article.slug)
for(const sector of sectorSolutions)routes.add('/sektorler/'+sector.slug)
for(const study of caseStudies)routes.add('/referanslar/'+study.slug)
for(const category of blogCategories)routes.add('/blog/kategori/'+category.slug)
for(const tag of blogTags)routes.add('/blog/etiket/'+tag.slug)

function replaceMeta(html,attribute,key,value){
 const escapedKey=key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
 const pattern=new RegExp("<meta\\s+"+attribute+"=[\"']"+escapedKey+"[\"'][^>]*>","gi")
 const tag='<meta '+attribute+'="'+key+'" content="'+escapeHtml(value)+'"/>'
 return pattern.test(html)?html.replace(pattern,tag):html.replace('</head>',tag+'</head>')
}

function renderSocialHtml(template,route){
 const metadata=getRouteMetadata(route)
 const canonical=siteOrigin+(route==='/'?'/':route)
 const type=route.startsWith('/blog/')?'article':'website'
 let html=template
 const titleStart=html.indexOf('<title>')
 const titleEnd=html.indexOf('</title>',titleStart)
 if(titleStart>=0&&titleEnd>=0)html=html.slice(0,titleStart)+'<title>'+escapeHtml(metadata.title)+'</title>'+html.slice(titleEnd+8)
 html=replaceMeta(html,'name','description',metadata.description)
 for(const [key,value] of Object.entries({
  'og:type':type,
  'og:site_name':'kızıl.dev',
  'og:title':metadata.title,
  'og:description':metadata.description,
  'og:url':canonical,
  'og:image':socialImage,
  'og:image:width':'1278',
  'og:image:height':'1230',
  'og:image:type':'image/png',
  'og:image:alt':'kızıl.dev marka logosu',
  'twitter:card':'summary_large_image',
  'twitter:title':metadata.title,
  'twitter:description':metadata.description,
  'twitter:image':socialImage
 }))html=replaceMeta(html,key.startsWith('og:')?'property':'name',key,value)
 html=html.replace(/<link rel="canonical"[^>]*>/i,'<link rel="canonical" href="'+canonical+'"/>')
 const schemaScript='<script type="application/ld+json">'+JSON.stringify(getStructuredData(route,siteOrigin)).replaceAll('<','\\u003c')+'</script>'
 html=html.replace('</head>',schemaScript+'</head>')
 return html
}

const template=fs.readFileSync(path.join(outputRoot,'index.html'),'utf8')
for(const route of routes){
 const html=renderSocialHtml(template,route)
 const target=route==='/'?path.join(outputRoot,'index.html'):path.join(outputRoot,route.slice(1),'index.html')
 fs.mkdirSync(path.dirname(target),{recursive:true})
 fs.writeFileSync(target,html)
}
console.log('Social metadata prerendered for '+routes.size+' public routes.')
