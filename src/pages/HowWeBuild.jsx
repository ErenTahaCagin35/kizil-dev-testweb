import {useState} from 'react'
import {ArrowUpRight,Code2,Compass,Layers,Rocket,ShieldCheck,Target} from 'lucide-react'
import {Button,PageShell} from '../components/SitePrimitives.jsx'
import {buildStages} from '../lib/phase9Experience.js'
import {TechnologyAtmosphere} from '../components/TechnologyAtmosphere.jsx'

const icons=[Compass,Target,Layers,Code2,ShieldCheck,Rocket]

export function HowWeBuild(){
 const [active,setActive]=useState(0)
 const stage=buildStages[active]
 const Icon=icons[active]
 return <PageShell eyebrow="HOW WE BUILD / OUR PROCESS" title={<>Fikirden ürüne,<br/><span className="gradient-text">her adımda netlik.</span></>} intro="İyi bir dijital ürün tek bir kod satırıyla başlamaz. Doğru problemi anlamak, kararları birlikte vermek ve her aşamada kaliteyi korumakla başlar.">
  <section className="phase9-section phase9-atmosphere-host">
   <TechnologyAtmosphere variant="orbit"/>
   <div className="phase9-kicker">THE BUILD JOURNEY / 06 STAGES</div>
   <div className="phase9-build-layout">
    <div className="phase9-stage-list" role="group" aria-label="Ürün geliştirme aşamaları">
     {buildStages.map((item,index)=><button type="button" className="phase9-stage-button" key={item.id} aria-pressed={active===index} aria-controls="phase9-stage-detail" onClick={()=>setActive(index)}><span className="phase9-stage-number">{item.number}</span><span><b>{item.title}</b><small>{item.label}</small></span><ArrowUpRight size={15}/></button>)}
    </div>
    <article key={stage.id} className="phase9-stage-detail" id="phase9-stage-detail" aria-live="polite">
     <div><span className="phase9-kicker">{stage.label}</span><div className="phase9-stage-icon"><Icon size={28}/></div><h3>{stage.title}</h3><p>{stage.detail}</p><div className="phase9-progress-track" aria-label="Aşama ilerlemesi" role="progressbar" aria-valuemin="1" aria-valuemax={buildStages.length} aria-valuenow={active+1}><div className="phase9-progress-value" style={{width:((active+1)/buildStages.length*100)+'%'}}/></div></div>
     <div className="phase9-stage-output"><small>BU AŞAMANIN ÇIKTISI</small><b>{stage.output}</b></div>
    </article>
   </div>
   <p className="phase9-note">Süreç, projenin kapsamına göre uyarlanır. Buradaki aşamalar standart bir teslimat vaadi veya sabit takvim değildir.</p>
  </section>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> FROM DISCOVERY TO DELIVERY</span><h2>Bir sonraki ürün yolculuğuna nereden başlayalım?</h2></div><Button to="/iletisim">İlk adımı atalım <ArrowUpRight size={16}/></Button></div>
 </PageShell>
}
