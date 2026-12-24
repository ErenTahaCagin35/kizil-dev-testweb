import {useState} from 'react'
import {ArrowUpRight} from 'lucide-react'
import {Button,PageShell} from '../components/SitePrimitives.jsx'
import {TechnologyAtmosphere} from '../components/TechnologyAtmosphere.jsx'
import {productIdentities} from '../lib/phase9BrandData.js'

export function ProductUniverse(){
 const [active,setActive]=useState('sahalink')
 const selected=productIdentities.find(item=>item.id===active)||productIdentities[0]
 return <PageShell eyebrow="THE KIZIL.DEV PRODUCT UNIVERSE" title={<>Farklı ürünler.<br/><span className="gradient-text">Ayrı kimlikler, ortak vizyon.</span></>} intro="Her ürün kendi ihtiyacına ve karakterine göre tasarlanır. Kızıl.dev ise onları ortak bir mühendislik ve üretim yaklaşımı etrafında bir araya getirir.">
  <section className="phase9-product-universe phase9-section phase9-atmosphere-host">
   <TechnologyAtmosphere variant="orbit"/>
   <div className="phase9-universe-core"><span>THE STUDIO</span><b>kızıl.dev</b><small>ONE VISION / DISTINCT PRODUCTS</small></div>
   <div className="phase9-universe-connectors" aria-hidden="true"><i/><i/><i/></div>
   <div className="phase9-product-selector" role="group" aria-label="Ürün kimlikleri">
    {productIdentities.map(item=><button key={item.id} type="button" className={active===item.id?'phase9-product-identity is-active':'phase9-product-identity'} style={{'--identity-accent':item.accent,'--identity-soft':item.accentSoft,'--identity-surface':item.surface}} aria-pressed={active===item.id} onClick={()=>setActive(item.id)}><span>{item.descriptor}</span><b>{item.name}</b><small>{item.role}</small></button>)}
   </div>
   <article className={'phase9-product-detail identity-type-'+selected.id} style={{'--identity-accent':selected.accent,'--identity-soft':selected.accentSoft,'--identity-surface':selected.surface}} aria-live="polite">
    <div><span className="phase9-kicker">{selected.descriptor}</span><h2>{selected.headline}</h2><p>{selected.description}</p><div className="phase9-product-features">{selected.features.map(feature=><span key={feature}><i/> {feature}</span>)}</div></div>
    <aside className="phase9-product-meta">
     <div className="phase9-product-signature">
      <div><small>TYPOGRAPHIC CHARACTER</small><p>{selected.typography}</p></div>
      <div><small>VISUAL MOTIF</small><p>{selected.motif}</p></div>
     </div>
     <div className="phase9-palette"><small>VISUAL IDENTITY / COLOR PALETTE</small>{selected.palette.map(color=><span key={color}><i style={{backgroundColor:color}}/><code>{color}</code></span>)}</div>
    </aside>
   </article>
  </section>
  <p className="phase9-note">RENEK, kızıl.dev altında konumlanan bir alt markadır. SahaLink ve Kızıl Intelligence kendi ürün kimlikleriyle sunulur; birbirlerinin özellikleriyle karıştırılmaz.</p>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> PRODUCT THINKING</span><h2>Her fikre kendi karakterini kazandıralım.</h2></div><Button to="/iletisim">Ürün fikrinizi konuşalım <ArrowUpRight size={16}/></Button></div>
 </PageShell>
}
