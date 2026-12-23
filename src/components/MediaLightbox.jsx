import {useEffect,useState} from 'react'
import {X} from 'lucide-react'

export function MediaLightbox(){
 const [media,setMedia]=useState(null)
 useEffect(()=>{
  const onClick=e=>{
   const img=e.target?.closest?.('img')
   if(!img||img.closest('a,button')||img.classList.contains('brand-logo')||img.classList.contains('footer-single-emblem')||img.closest('.site-loader'))return
   if(!img.currentSrc&&!img.src)return
   setMedia({src:img.currentSrc||img.src,alt:img.alt||'Görsel önizlemesi'})
  }
  const onKey=e=>{if(e.key==='Escape')setMedia(null)}
  document.addEventListener('click',onClick);window.addEventListener('keydown',onKey)
  return()=>{document.removeEventListener('click',onClick);window.removeEventListener('keydown',onKey)}
 },[])
 useEffect(()=>{if(!media)return;const previous=document.activeElement;const oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';const dialog=document.querySelector('.media-lightbox');const close=dialog?.querySelector('button');close?.focus();const trap=e=>{if(e.key!=='Tab')return;const items=[...(dialog?.querySelectorAll('button:not([disabled]),a[href]')||[])].filter(el=>el.offsetParent!==null);if(!items.length)return;e.preventDefault();items[0].focus()};window.addEventListener('keydown',trap);return()=>{window.removeEventListener('keydown',trap);document.body.style.overflow=oldOverflow;previous?.focus?.()}},[media])
 if(!media)return null
 return <div className="media-lightbox" role="dialog" aria-modal="true" aria-label="Tam ekran görsel görüntüleyici" onMouseDown={e=>{if(e.target===e.currentTarget)setMedia(null)}}><button className="media-lightbox-close" type="button" onClick={()=>setMedia(null)} aria-label="Görseli kapat"><X size={22}/></button><img src={media.src} alt={media.alt}/><p>{media.alt}</p></div>

}
