import {useEffect,useState} from 'react'
import {Activity} from 'lucide-react'

const STORAGE_KEY='kizil.motion-preference'

function initialPreference(){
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
  const onChange=event=>setSystemReduced(event.matches)
  media.addEventListener?.('change',onChange)
  return()=>media.removeEventListener?.('change',onChange)
 },[])
 useEffect(()=>{
  document.documentElement.dataset.motionPreference=preference
  window.dispatchEvent(new Event('kizil:motion-preference-change'))
  try{window.localStorage.setItem(STORAGE_KEY,preference)}catch{}
 },[preference])
 const reduced=preference==='reduced'
 return <button type="button" className="phase9-motion-toggle" aria-pressed={reduced} onClick={()=>setPreference(value=>value==='reduced'?'full':'reduced')} title={systemReduced?'Sistem hareket azaltmayı tercih ediyor; bu ayarı buradan değiştirebilirsiniz':'Animasyon yoğunluğunu değiştir'}>
  <Activity size={15}/><span>{reduced?'Azaltılmış hareket':'Animasyonlar açık'}</span>
 </button>
}
