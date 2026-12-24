import {getRouteMetadata} from './routeMetadata.js'
import {getBlogArticle} from './blogArticles.js'
import {getSectorSolution} from './sectorSolutions.js'
import {getCaseStudy} from './caseStudies.js'
import {getBlogCategoryBySlug,getBlogTagBySlug} from './blogTaxonomy.js'
import {getBlogSources} from './blogSources.js'

const brandDescription='Özel yazılım, web, yapay zekâ ve otomasyonla işletmeler için akıllı dijital deneyimler.'
const parentLabels={blog:'Blog',sektorler:'Sektörel çözümler',referanslar:'Referanslar',hizmetler:'Hizmetlerimiz'}
const taxonomyLabels={kategori:'Kategoriler',etiket:'Etiketler'}
const serviceLabels={'ozel-yazilim':'Özel yazılım','yapay-zeka':'Yapay zekâ','otomasyon':'Otomasyon','dijital-urunler':'Dijital ürünler','web-eticaret':'Web ve e-ticaret','teknik-danismanlik':'Teknik danışmanlık'}
const cleanTitle=value=>value.replace(/\s*[|—]\s*kızıl\.dev(?:\s+Blog)?$/,'').trim()

export function getStructuredData(route,origin='https://kizil.dev'){
 const organization={
  '@context':'https://schema.org',
  '@type':'Organization',
  name:'kızıl.dev',
  url:origin+'/',
  description:brandDescription,
  email:'hello@kizil.dev',
  logo:{'@type':'ImageObject',url:origin+'/kizil-dev-logo.png'}
 }
 const crumbs=[{name:'Ana Sayfa',path:'/'}]
 const segments=route.split('/').filter(Boolean)
 if(segments.length){
  let path=''
  segments.forEach((segment,index)=>{
   path+='/'+segment
   if(index===0){
    const label=parentLabels[segment]||cleanTitle(getRouteMetadata(path).title)
    crumbs.push({name:label,path})
   }else{
    let label=serviceLabels[segment]||taxonomyLabels[segment]||decodeURIComponent(segment).replaceAll('-',' ')
    if(path.startsWith('/blog/kategori/'))label=getBlogCategoryBySlug(segment)?.name||label
    else if(path.startsWith('/blog/etiket/'))label='#'+(getBlogTagBySlug(segment)?.name||label)
    if(path.startsWith('/blog/'))label=getBlogArticle(segment)?.title||label
    else if(path.startsWith('/sektorler/'))label=getSectorSolution(segment)?.name||label
    else if(path.startsWith('/referanslar/'))label=getCaseStudy(segment)?.title||label
    crumbs.push({name:label,path})
   }
  })
 }
 const breadcrumb={
  '@context':'https://schema.org',
  '@type':'BreadcrumbList',
  itemListElement:crumbs.map((crumb,index)=>({'@type':'ListItem',position:index+1,name:crumb.name,item:new URL(crumb.path,origin).toString()}))
 }
 const result=[organization,breadcrumb]
 const articleMatch=route.match(/^\/blog\/([a-z0-9-]+)$/i)
 if(articleMatch){
  const article=getBlogArticle(articleMatch[1])
  if(article)result.push({
   '@context':'https://schema.org',
   '@type':'Article',
   headline:article.title,
   description:article.description,
   inLanguage:'tr-TR',
   datePublished:article.publishedAt,
   dateModified:article.updatedAt,
   author:{'@type':'Organization',name:article.author,url:origin+'/'},
   publisher:organization,
   image:[origin+'/kizil-dev-logo.png'],
   articleSection:article.category,
   keywords:article.tags.join(', '),
   citation:getBlogSources(article.slug).map(source=>source.url),
   mainEntityOfPage:{'@type':'WebPage','@id':origin+route}
  })
 }
 return result
}
