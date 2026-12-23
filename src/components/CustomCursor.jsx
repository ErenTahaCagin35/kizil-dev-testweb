import {useEffect} from 'react'

export function CustomCursor(){
 useEffect(()=>{
  if(!window.matchMedia?.('(pointer:fine)').matches||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
  const root=document.documentElement
  let raf=0
  const move=e=>{if(raf)return;raf=window.requestAnimationFrame(()=>{root.style.setProperty('--cursor-x',e.clientX+'px');root.style.setProperty('--cursor-y',e.clientY+'px');root.classList.add('has-custom-cursor');raf=0})}
  const leave=()=>root.classList.remove('has-custom-cursor')
  window.addEventListener('pointermove',move,{passive:true});document.addEventListener('pointerleave',leave)
  return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',leave);if(raf)window.cancelAnimationFrame(raf);root.classList.remove('has-custom-cursor')}
 },[])
 return <div className="custom-cursor" aria-hidden="true"><i/></div>
}
