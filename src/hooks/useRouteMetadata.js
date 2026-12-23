import {useEffect} from 'react'
import {getRouteMetadata} from '../lib/routeMetadata.js'

export function applyRouteMetadata(pathname,documentRef,origin){
 const meta=getRouteMetadata(pathname)
 documentRef.title=meta.title
 const description=documentRef.querySelector('meta[name="description"]')
 if(description)description.setAttribute('content',meta.description)
 const ogTitle=documentRef.querySelector('meta[property="og:title"]')
 if(ogTitle)ogTitle.setAttribute('content',meta.title)
 const ogDescription=documentRef.querySelector('meta[property="og:description"]')
 if(ogDescription)ogDescription.setAttribute('content',meta.description)
 const isPrivateRoute=pathname.startsWith('/panel')||pathname.startsWith('/admin')
 const robots=documentRef.querySelector('meta[name="robots"]')
 if(robots)robots.setAttribute('content',isPrivateRoute?'noindex,nofollow':'index,follow')
 let canonical=documentRef.querySelector('link[rel="canonical"]')
 if(!canonical){canonical=documentRef.createElement('link');canonical.rel='canonical';documentRef.head.appendChild(canonical)}
 canonical.href=origin+pathname
 const ogUrl=documentRef.querySelector('meta[property="og:url"]')
 if(ogUrl)ogUrl.setAttribute('content',canonical.href)
}

export function useRouteMetadata(pathname){
 useEffect(()=>applyRouteMetadata(pathname,document,window.location.origin),[pathname])
}
