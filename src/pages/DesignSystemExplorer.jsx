import {useState} from 'react'
import {ArrowUpRight,Check,Palette,Type} from 'lucide-react'
import {Button,PageShell} from '../components/SitePrimitives.jsx'
import {InteractiveSurface,MicroAction} from '../components/Phase9Interactions.jsx'

const systems=[
 {id:'kizil',name:'kızıl.dev',label:'CORE BRAND',colors:[['Coal Navy','#0B1020'],['Deep Navy','#111A32'],['Electric Blue','#6E8CFF'],['Violet','#9A83F4'],['Soft Magenta','#D68BCF']]},
 {id:'sahalink',name:'SahaLink',label:'FIELD OPERATIONS',colors:[['Night Blue','#0B1425'],['Slate Blue','#172A46'],['Signal Blue','#69A9FF'],['Cobalt','#2F6FC4']]},
 {id:'renek',name:'RENEK',label:'KIZIL.DEV SUB-BRAND',colors:[['Coal Black','#0B0F14'],['Deep Slate','#1F2937'],['Amber','#F59E0B'],['Bronze','#B45309'],['Sage Teal','#0F766E']]},
 {id:'intelligence',name:'Kızıl Intelligence',label:'AI ASSISTANT',colors:[['Deep Ink','#0B0B1B'],['Violet Slate','#211C3E'],['Soft Violet','#A58BFF'],['Iris','#6C5ACD']]}
]
const spacingSamples=[4,8,12,16,24,32,48,64]

const typeSamples=[
 {name:'Display / H1',size:'clamp(38px,6vw,64px)',weight:700,tracking:'-2px'},
 {name:'Heading / H2',size:'clamp(28px,4vw,42px)',weight:650,tracking:'-1.2px'},
 {name:'Title / H3',size:'22px',weight:650,tracking:'-.5px'},
 {name:'Body',size:'14px',weight:400,tracking:'0'},
 {name:'Eyebrow / Mono',size:'10px',weight:600,tracking:'1.7px'}
]

export function DesignSystemExplorer(){
 const [active,setActive]=useState('kizil')
 const [copied,setCopied]=useState('')
 const system=systems.find(item=>item.id===active)||systems[0]
 const copyColor=async color=>{
  try{await navigator.clipboard.writeText(color);setCopied(color);window.setTimeout(()=>setCopied(''),1500)}catch{setCopied('')}
 }
 return <PageShell eyebrow="DESIGN SYSTEM EXPLORER / KIZIL.DEV" title={<>Tutarlı bir dil.<br/><span className="gradient-text">Sınırsız ifade alanı.</span></>} intro="Kızıl.dev ve ürün ailesinin renk, tipografi ve arayüz ilkelerini canlı örneklerle inceleyin. Her marka kendi karakterini korurken ortak bir tasarım disiplinini paylaşır.">
  <section className="phase9-section">
   <div className="phase9-kicker">01 / BRAND COLOR SYSTEMS</div>
   <div className="phase9-category-list" role="group" aria-label="Tasarım sistemi markaları">
    {systems.map(item=><button key={item.id} type="button" className="phase9-category" aria-pressed={active===item.id} onClick={()=>setActive(item.id)}>{item.name}</button>)}
   </div>
   <div className="phase9-design-system-head"><div><span className="phase9-kicker">{system.label}</span><h2>{system.name}</h2><p className="muted">Renk kimliği ve kullanım örnekleri</p></div><span className="phase9-design-system-index">0{systems.findIndex(item=>item.id===active)+1} / 04</span></div>
   <div className="phase9-swatch-grid">
    {system.colors.map(([name,color])=><InteractiveSurface as="article" className="phase9-swatch-card" key={color}>
     <button type="button" className="phase9-swatch-color" style={{backgroundColor:color}} onClick={()=>copyColor(color)} aria-label={name+' rengini kopyala'}><span>{copied===color?<Check size={18}/>:<Palette size={18}/>}</span></button>
     <div><b>{name}</b><code>{color}</code></div>
    </InteractiveSurface>)}
   </div>
   <p className="phase9-note" aria-live="polite">{copied?'Renk kodu panoya kopyalandı.':'Renk örneğine dokunarak HEX kodunu kopyalayabilirsiniz.'}</p>
  </section>
  <section className="phase9-section phase9-type-showcase">
   <div className="phase9-kicker">02 / TYPOGRAPHY SCALE</div>
   <div className="phase9-type-header"><div><Type size={20}/><h2>Tipografi sistemi</h2></div><p>Görsel hiyerarşi; ölçü, ağırlık ve boşluk dengesiyle kurulur.</p></div>
   <div className="phase9-type-list">
    {typeSamples.map(item=><div className="phase9-type-row" key={item.name}><small>{item.name}</small><b style={{fontSize:item.size,fontWeight:item.weight,letterSpacing:item.tracking}}>Fikirden teknolojiye.</b><code>{item.size} / {item.weight}</code></div>)}
   </div>
  </section>
  <section className="phase9-section">
   <div className="phase9-kicker">03 / INTERFACE COMPONENTS</div>
   <div className="phase9-component-grid">
    <InteractiveSurface className="phase9-component-card"><small>PRIMARY ACTION</small><h3>Birlikte üretelim.</h3><p>Yüksek öncelikli eylemler için güçlü vurgu.</p><MicroAction to="/iletisim" aria-label="Projenizi konuşalım">Projenizi konuşalım <ArrowUpRight size={16}/></MicroAction></InteractiveSurface>
    <InteractiveSurface className="phase9-component-card"><small>SECONDARY ACTION</small><h3>Keşfetmeye devam edin.</h3><p>İkincil yollar için sade ve kontrollü görünüm.</p><MicroAction to="/how-we-build" aria-label="Süreci inceleyin">Süreci inceleyin <ArrowUpRight size={16}/></MicroAction></InteractiveSurface>
    <InteractiveSurface className="phase9-component-card"><small>STATUS / INFORMATION</small><h3>Deneyim ilkeleri</h3><p>Durum ve bilgi kartları, dikkat çekmeden netlik sağlar.</p><div className="phase9-component-status"><i/> Responsive · Accessible · Motion-aware</div></InteractiveSurface>
   </div>
  </section>
  <section className="phase9-section phase9-spacing-showcase">
   <div className="phase9-kicker">04 / SPACING & COMPONENT STATES</div>
   <h2>Boşluk ve durum sistemi</h2>
   <p className="muted">Tekrarlanabilir aralık ölçeği ve etkileşim durumları, arayüzün tümünde tutarlı davranır.</p>
   <div className="phase9-spacing-list">{spacingSamples.map(value=><div className="phase9-spacing-row" key={value}><code>{value}px</code><span style={{width:value*2+'px'}}/><small>SPACE / {value}</small></div>)}</div>
   <div className="phase9-state-samples"><span className="phase9-state-chip">Default</span><span className="phase9-state-chip is-selected">Selected</span><span className="phase9-state-chip is-disabled" aria-disabled="true">Disabled</span><span className="phase9-state-chip is-success">Success</span></div>
  </section>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> ONE SYSTEM / DISTINCT IDENTITIES</span><h2>Birlikte tutarlı, ayrı ayrı karakterli.</h2></div><Button to="/urun-ekosistemi">Ürün kimliklerini keşfedin <ArrowUpRight size={16}/></Button></div>
 </PageShell>
}
