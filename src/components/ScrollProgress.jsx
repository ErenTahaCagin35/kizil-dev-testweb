import {useEffect,useState} from 'react'

export function ScrollProgress(){
 const [progress,setProgress]=useState(0)
 const [sections,setSections]=useState([])
 const [active,setActive]=useState(0)
 useEffect(()=>{
  const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?Math.min(100,Math.max(0,(window.scrollY/max)*100)):0)}
  update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update)
  const collect=()=>{const nodes=[...document.querySelectorAll('main section[id],main section[data-section]')].filter(n=>n.id||n.dataset.section);setSections(nodes.map((n,i)=>({id:n.id||n.dataset.section,label:n.dataset.label||n.getAttribute('aria-label')||`Bölüm ${i+1}` })))}
  collect();const observer=new MutationObserver(collect);observer.observe(document.body,{childList:true,subtree:true})
  const onSection=()=>{const nodes=[...document.querySelectorAll('main section[id],main section[data-section]')];let current=0;nodes.forEach((n,i)=>{if(n.getBoundingClientRect().top<window.innerHeight*.45)current=i});setActive(current)}
  window.addEventListener('scroll',onSection,{passive:true});onSection()
  return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);window.removeEventListener('scroll',onSection);observer.disconnect()}
 },[])
 return <><div className="scroll-progress" role="progressbar" aria-label="Sayfa ilerlemesi" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><span style={{transform:`scaleX(${progress/100})`}}/></div>{sections.length>1&&<nav className="section-indicator" aria-label="Sayfa bölümleri">{sections.map((s,i)=><a key={s.id} href={`#${s.id}`} className={active===i?'is-active':''} aria-label={s.label} aria-current={active===i?'location':undefined} title={s.label}/>)}</nav>}</>

}
