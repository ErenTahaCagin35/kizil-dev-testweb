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
 useEffect(()=>{
  document.documentElement.dataset.motionPreference=preference
  try{window.localStorage.setItem(STORAGE_KEY,preference)}catch{}
 },[preference])
 const reduced=preference==='reduced'
 return <button type="button" className="phase9-motion-toggle" aria-pressed={reduced} onClick={()=>setPreference(value=>value==='reduced'?'full':'reduced')} title="Animasyon yoğunluğunu değiştir">
  <Activity size={15}/><span>{reduced?'Azaltılmış hareket':'Animasyonlar açık'}</span>
 </button>
}
