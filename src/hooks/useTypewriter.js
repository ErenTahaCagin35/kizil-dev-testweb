import {useEffect,useState} from 'react'

export function useTypewriter(phrases){
 const [text,setText]=useState('')
 const [phraseIndex,setPhraseIndex]=useState(0)
 const [deleting,setDeleting]=useState(false)
 const [reducedMotion,setReducedMotion]=useState(()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motionPreference==='reduced')
 useEffect(()=>{
  const update=()=>setReducedMotion(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motionPreference==='reduced')
  const media=window.matchMedia?.('(prefers-reduced-motion: reduce)')
  media?.addEventListener?.('change',update)
  window.addEventListener('kizil:motion-preference-change',update)
  return()=>{media?.removeEventListener?.('change',update);window.removeEventListener('kizil:motion-preference-change',update)}
 },[])
 useEffect(()=>{
  if(reducedMotion){setText(phrases[0]||'');setDeleting(false);return}
  const phrase=phrases[phraseIndex]
  const next=deleting?phrase.slice(0,Math.max(0,text.length-1)):phrase.slice(0,text.length+1)
  const delay=deleting?34:(next===phrase?1450:78)
  const timer=window.setTimeout(()=>{
   setText(next)
   if(!deleting&&next===phrase)setDeleting(true)
   else if(deleting&&next===''){setDeleting(false);setPhraseIndex(i=>(i+1)%phrases.length)}
  },delay)
  return ()=>window.clearTimeout(timer)
 },[text,deleting,phraseIndex,phrases,reducedMotion])
 return text
}
