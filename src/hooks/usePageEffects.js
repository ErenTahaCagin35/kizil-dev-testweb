import {useEffect} from 'react'

const revealSelector='.phase9-reveal,.phase9-step,.section-head,.service-card,.split-band > div:first-child,.architecture,.product-card,.cta-inner,.page-hero .eyebrow,.page-hero h1,.page-hero p,.service-row,.solution-card,.process-item,.value-card,.contact-layout > *, .form-card,.panel-card,.stat-card,.activity-row,.file-card,.settings-grid > *'
const glowSelector='.service-card,.product-card'

export function setupPageEffects({documentRef,windowRef}){
 windowRef.scrollTo(0,0)
 const nodes=[...documentRef.querySelectorAll(revealSelector)]
 if(!('IntersectionObserver' in windowRef)){
  nodes.forEach(node=>node.classList.add('is-visible'))
  return ()=>{}
 }
 const observer=new windowRef.IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
 }),{threshold:.12,rootMargin:'0px 0px -45px 0px'})
 nodes.forEach((node,index)=>{
  node.classList.add('reveal-on-scroll')
  node.style.setProperty('--reveal-delay',`${Math.min(index%4,3)*85}ms`)
  observer.observe(node)
 })
 const glowCards=[...documentRef.querySelectorAll(glowSelector)]
 const moveGlow=event=>{
  const rect=event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx',`${event.clientX-rect.left}px`)
  event.currentTarget.style.setProperty('--my',`${event.clientY-rect.top}px`)
 }
 glowCards.forEach(card=>card.addEventListener('pointermove',moveGlow))
 return ()=>{
  observer.disconnect()
  glowCards.forEach(card=>card.removeEventListener('pointermove',moveGlow))
 }
}

export function usePageEffects(pathname){
 useEffect(()=>setupPageEffects({documentRef:document,windowRef:window}),[pathname])
}
