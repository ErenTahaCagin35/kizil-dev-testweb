import {ArrowUpRight,Check,Layers,Target} from 'lucide-react'
import {Link,useParams} from 'react-router-dom'
import {Button,PageShell} from '../components/SitePrimitives.jsx'
import {getSectorSolution,sectorSolutions} from '../lib/sectorSolutions.js'

function SectorCard({sector,index}){return <Link className="sector-card" to={'/sektorler/'+sector.slug}><span className="sector-card-index">0{index+1} / SECTOR</span><span className="sector-card-icon"><Layers size={22}/></span><h2>{sector.name}</h2><p>{sector.summary}</p><span className="sector-card-link">Çözümü incele <ArrowUpRight size={16}/></span></Link>}

export function SectorSolutions(){
 const {slug}=useParams()
 const sector=slug?getSectorSolution(slug):null
 if(slug&&!sector)return <PageShell eyebrow="SECTOR NOT FOUND" title="Bu sektör sayfasını bulamadık." intro="Tüm sektörel çözüm alanlarına dönerek size uygun yaklaşımı keşfedebilirsiniz."><Button to="/sektorler">Tüm sektörleri görüntüle <ArrowUpRight size={17}/></Button></PageShell>
 if(sector)return <PageShell eyebrow={sector.eyebrow} title={<>{sector.name}<br/><span className="gradient-text">için dijital çözümler.</span></>} intro={sector.summary}>
  <div className="sector-detail-grid"><section className="sector-detail-panel"><span className="eyebrow"><Target size={14}/> THE CHALLENGE</span><h2>İşin içindeki gerçek ihtiyacı anlayın.</h2><p>{sector.challenge}</p></section><section className="sector-detail-panel sector-detail-approach"><span className="eyebrow"><Layers size={14}/> OUR APPROACH</span><h2>İşleyişinize uyum sağlayan bir sistem.</h2><p>{sector.approach}</p></section></div>
  <section className="sector-workflows"><span className="eyebrow"><i/> SOLUTION BUILDING BLOCKS</span><h2>Birlikte kurgulayabileceğimiz akışlar</h2><div className="sector-workflow-list">{sector.workflows.map(item=><div key={item}><Check size={17}/>{item}</div>)}</div></section>
  <section className="sector-services"><span className="eyebrow"><i/> RELATED CAPABILITIES</span><h2>İlgili hizmet alanları</h2><div>{sector.services.map(item=><span key={item}>{item}</span>)}</div></section>
  <div className="sector-outcome"><span>HEDEF DENEYİM</span><p>{sector.outcome}</p><Button to="/iletisim">İhtiyacınızı konuşalım <ArrowUpRight size={17}/></Button></div>
  <div className="sector-back-link"><Link to="/sektorler">← Tüm sektörlere dön</Link></div>
 </PageShell>
 return <PageShell eyebrow="INDUSTRIES / SOLUTION AREAS" title={<>Sektörünüzü anlayan,<br/><span className="gradient-text">işinize uyumlanan teknoloji.</span></>} intro="Her sektörün işleyişi ve öncelikleri farklı. Çözüm yaklaşımını operasyonunuza, müşterilerinize ve hedeflerinize göre birlikte şekillendiriyoruz.">
  <section className="sector-intro"><span className="eyebrow"><i/> SOLUTIONS BY INDUSTRY</span><h2>Önce süreci anlıyoruz.<br/><span className="gradient-text">Sonra doğru sistemi tasarlıyoruz.</span></h2><p>Bu sayfalar, farklı sektörlerde karşılaşılabilecek ihtiyaçlara yönelik çözüm çerçeveleridir. Belirli bir müşteriye ait uygulama veya doğrulanmış başarı iddiası içermez.</p></section>
  <div className="sector-grid">{sectorSolutions.map((item,index)=><SectorCard key={item.slug} sector={item} index={index}/>)}</div>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> YOUR BUSINESS, YOUR CONTEXT</span><h2>Sektörünüz listede yok mu? İhtiyacınıza göre farklı bir çözüm tasarlayabiliriz.</h2></div><Button to="/iletisim">Projenizi konuşalım <ArrowUpRight size={17}/></Button></div>
 </PageShell>
}
