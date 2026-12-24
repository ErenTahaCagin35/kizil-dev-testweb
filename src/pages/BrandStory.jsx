import {ArrowUpRight} from 'lucide-react'
import {Button,PageShell} from '../components/SitePrimitives.jsx'
import {brandStory} from '../lib/phase9BrandData.js'

export function BrandStory(){
 return <PageShell eyebrow="THE STORY OF KIZIL.DEV" title={<>Bir fikirden doğdu.<br/><span className="gradient-text">Bir ekosisteme dönüşüyor.</span></>} intro="kızıl.dev'in hikâyesi; bağımsız bir teknoloji stüdyosu fikrinden, farklı ihtiyaçlara odaklanan ürün ve marka kimliklerine uzanan bir yolculuk.">
  <section className="phase9-story-intro phase9-section"><div><span className="phase9-kicker">OUR JOURNEY / THE CHAPTERS</span><h2>Her yeni bölüm,<br/><span className="gradient-text">aynı üretim inancından.</span></h2></div><p>Bu çizelge takvim tarihi veya tamamlanmış başarı iddiası değil; marka ve ürün kararlarının kavramsal kilometre taşlarıdır. Sonraki adımlar hedef olarak gösterilir.</p></section>
  <section className="phase9-timeline" aria-label="Kızıl.dev marka hikâyesi">
   <div className="phase9-timeline-line" aria-hidden="true"/>
   {brandStory.map((item,index)=><article className={item.kind==='NEXT'?'phase9-timeline-item is-next':'phase9-timeline-item phase9-reveal'} key={item.id}><div className="phase9-timeline-marker">{item.number}</div><div className="phase9-timeline-card"><span className="phase9-kicker">{item.phase}</span><h3>{item.title}</h3><p>{item.description}</p><small>{item.kind==='NEXT'?'NEXT CHAPTER':'MILESTONE '+String(index+1).padStart(2,'0')}</small></div></article>)}
  </section>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> THE NEXT CHAPTER</span><h2>Hikâyenin devamını birlikte yazalım.</h2></div><Button to="/iletisim">Fikrinizi paylaşın <ArrowUpRight size={16}/></Button></div>
 </PageShell>
}
