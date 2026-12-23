import {useEffect,useState} from 'react'

export function SiteLoader({exiting}){
 const [stage,setStage]=useState(0)
 useEffect(()=>{const timers=[window.setTimeout(()=>setStage(1),1250),window.setTimeout(()=>setStage(2),2750)];return ()=>timers.forEach(window.clearTimeout)},[])
 return <div className={`site-loader ${exiting?'is-exiting':''}`} role="status" aria-label="kızıl.dev yükleniyor">
  <div className="loader-atmosphere"><i/><i/><i/></div>
  <div className={`loader-content loader-stage-${stage}`}>
   <div className="loader-brand"><span>kızıl<span>.dev</span></span></div>
   <div className="loader-orbit"><span/><span/><span/><b><img src="/kizil-dev-logo.png" alt="" /></b><i className="loader-orbit-sweep"/></div>
   <div className="loader-copy"><span className="eyebrow"><i/> INDEPENDENT DIGITAL STUDIO</span><h2>Fikirden <span className="gradient-text">teknolojiye.</span></h2><p aria-live="polite">{['Dijital dünyanın temeli hazırlanıyor','Yazılım ve zekâ aynı noktada buluşuyor','Yeni bir deneyim başlatılıyor'][stage]}</p></div>
   <div className="loader-progress"><span style={{width:stage===0?'28%':stage===1?'67%':'100%'}}/></div>
   <div className="loader-meta"><span>CREATING THE NEXT</span><span>0{stage+1} / 03</span></div>
   <div className="loader-signature">SOFTWARE <i/> INTELLIGENCE <i/> AUTOMATION</div>
  </div>
 </div>
}
