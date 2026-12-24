import {useEffect,useState} from 'react'
import {Activity} from 'lucide-react'

const STORAGE_KEY='kizil.motion-preference'

function initialPreference(){
 // A system-level reduced-motion request takes precedence over a saved "full" preference.
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return 'reduced'
 try{
  const saved=window.localStorage.getItem(STORAGE_KEY)
  if(saved==='reduced'||saved==='full')return saved
 }catch{}
 return 'full'
}

export function MotionPreferenceControl(){
 const [preference,setPreference]=useState(initialPreference)
 const [systemReduced,setSystemReduced]=useState(()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false)
 useEffect(()=>{
  const media=window.matchMedia?.('(prefers-reduced-motion: reduce)')
  if(!media)return
  const onChange=event=>{setSystemReduced(event.matches);if(event.matches)setPreference('reduced')}
  media.addEventListener?.('change',onChange)
  return()=>media.removeEventListener?.('change',onChange)
 },[])
 useEffect(()=>{
  document.documentElement.dataset.motionPreference=preference
  window.dispatchEvent(new Event('kizil:motion-preference-change'))
  try{window.localStorage.setItem(STORAGE_KEY,preference)}catch{}
 },[preference])
 const reduced=preference==='reduced'||systemReduced
 return <button type="button" className="phase9-motion-toggle" aria-pressed={reduced} disabled={systemReduced} onClick={()=>setPreference(value=>value==='reduced'?'full':'reduced')} title={systemReduced?'İşletim sisteminiz hareket azaltmayı zorunlu tutuyor':'Animasyon yoğunluğunu değiştir'}>
  <Activity size={15}/><span>{systemReduced?'Sistem tercihi: hareket azaltıldı':reduced?'Azaltılmış hareket':'Animasyonlar açık'}</span>
 </button>
}
