import {useState} from 'react'
import {ArrowUpRight} from 'lucide-react'
import {Button,PageShell} from '../components/SitePrimitives.jsx'
import {technologyCategories,technologyItems} from '../lib/phase9Experience.js'
import {TechnologyAtmosphere} from '../components/TechnologyAtmosphere.jsx'

export function TechnologyWall(){
 const [category,setCategory]=useState('Tümü')
 const [selectedId,setSelectedId]=useState('react')
 const visibleItems=technologyItems.filter(item=>category==='Tümü'||item.category===category)
 const selected=visibleItems.find(item=>item.id===selectedId)||visibleItems[0]
 return <PageShell eyebrow="THE TECHNOLOGY WALL / KIZIL.DEV" title={<>Doğru araç,<br/><span className="gradient-text">doğru problem için.</span></>} intro="Teknolojiyi bir vitrin listesi olarak değil, çözülmesi gereken probleme göre seçilen yapı taşları olarak görüyoruz. Alanları filtreleyin ve her yaklaşımın ne işe yaradığını keşfedin.">
  <section className="phase9-section phase9-atmosphere-host">
   <TechnologyAtmosphere variant="circuit"/>
   <div className="phase9-kicker">EXPLORE OUR TOOLBOX</div>
   <div className="phase9-category-list" role="group" aria-label="Teknoloji kategorileri">{technologyCategories.map(item=><button type="button" key={item} className="phase9-category" aria-pressed={category===item} onClick={()=>setCategory(item)}>{item}</button>)}</div>
   <div className="phase9-wall-layout">
    <div className="phase9-wall-grid" aria-label="Teknoloji ve yetkinlik listesi">
     {visibleItems.map(item=><button type="button" className="phase9-tech-card" key={item.id} aria-pressed={selected?.id===item.id} onClick={()=>setSelectedId(item.id)}><small>{item.type}</small><b>{item.name}</b><span className="muted">{item.category}</span></button>)}
    </div>
    <aside className="phase9-tech-detail" aria-live="polite"><span className="phase9-detail-index">{selected?.type||'TECHNOLOGY'}</span><h3>{selected?.name||'Bir alan seçin'}</h3><p>{selected?.description||'Detayları görmek için teknoloji kartlarından birini seçin.'}</p><span className="phase9-note">Teknoloji seçimi; ürünün ihtiyacına, güvenlik gereksinimlerine ve işletim koşullarına göre yapılır.</span></aside>
   </div>
  </section>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> THE RIGHT TOOL FOR THE JOB</span><h2>Teknoloji kararını birlikte verelim.</h2></div><Button to="/iletisim">Projenizi konuşalım <ArrowUpRight size={16}/></Button></div>
 </PageShell>
}
