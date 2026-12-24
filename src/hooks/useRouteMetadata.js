import {useEffect} from 'react'
import {getRouteMetadata} from '../lib/routeMetadata.js'

const socialImage='/kizil-dev-logo.png'

function setMeta(documentRef,selector,attribute,value){
 let element=documentRef.querySelector(selector)
 if(!element){element=documentRef.createElement('meta');const [key,name]=attribute;element.setAttribute(key,name);documentRef.head.appendChild(element)}
 element.setAttribute('content',value)
}

export function applyRouteMetadata(pathname,documentRef,origin){
 const meta=getRouteMetadata(pathname)
 const canonicalUrl=origin+pathname
 const imageUrl=origin+socialImage
 const isPrivateRoute=pathname==='/giris'||pathname.startsWith('/panel')||pathname.startsWith('/admin')
 const isArticle=pathname.startsWith('/blog/')
 documentRef.title=meta.title
 setMeta(documentRef,'meta[name="description"]',['name','description'],meta.description)
 setMeta(documentRef,'meta[property="og:title"]',['property','og:title'],meta.title)
 setMeta(documentRef,'meta[property="og:description"]',['property','og:description'],meta.description)
 setMeta(documentRef,'meta[property="og:type"]',['property','og:type'],isArticle?'article':'website')
 setMeta(documentRef,'meta[property="og:url"]',['property','og:url'],canonicalUrl)
 setMeta(documentRef,'meta[property="og:image"]',['property','og:image'],imageUrl)
 setMeta(documentRef,'meta[property="og:image:alt"]',['property','og:image:alt'],'kızıl.dev marka logosu')
 setMeta(documentRef,'meta[name="twitter:card"]',['name','twitter:card'],'summary_large_image')
 setMeta(documentRef,'meta[name="twitter:title"]',['name','twitter:title'],meta.title)
 setMeta(documentRef,'meta[name="twitter:description"]',['name','twitter:description'],meta.description)
 setMeta(documentRef,'meta[name="twitter:image"]',['name','twitter:image'],imageUrl)
 setMeta(documentRef,'meta[name="robots"]',['name','robots'],isPrivateRoute?'noindex,nofollow':'index,follow')
 let canonical=documentRef.querySelector('link[rel="canonical"]')
 if(!canonical){canonical=documentRef.createElement('link');canonical.rel='canonical';documentRef.head.appendChild(canonical)}
 canonical.href=canonicalUrl
}

export function useRouteMetadata(pathname){
 useEffect(()=>applyRouteMetadata(pathname,document,window.location.origin),[pathname])
}
