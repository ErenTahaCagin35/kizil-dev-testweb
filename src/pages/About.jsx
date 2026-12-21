import {Search,Layers,Code2,Workflow,ArrowUpRight} from 'lucide-react'
import {Button,PageShell} from '../components/SitePrimitives.jsx'

export function About(){
 const principles=[
  {n:"01",t:"Önce anlamak",d:"İşe teknoloji seçerek değil, problemi ve hedefi anlayarak başlarız.",ic:Search},
  {n:"02",t:"Sade tasarlamak",d:"Karmaşık süreçleri anlaşılır, erişilebilir ve kullanışlı deneyimlere dönüştürürüz.",ic:Layers},
  {n:"03",t:"Sağlam inşa etmek",d:"Güvenilir mimari, temiz mühendislik ve sürdürülebilir geliştirme yaklaşımı benimseriz.",ic:Code2},
  {n:"04",t:"Birlikte geliştirmek",d:"Ürünü teslim edilen bir dosya değil, gelişmeye devam eden bir iş ortağı olarak görürüz.",ic:Workflow}
 ]
 return <PageShell eyebrow="ABOUT KIZIL.DEV / OUR APPROACH" title={<>Teknolojiyle değil,<br/><span className="gradient-text">anladığımız ihtiyaçla başlarız.</span></>} intro="kızıl.dev; özel yazılım, yapay zekâ ve otomasyon odağında işletmelerin gerçek ihtiyaçlarını dijital ürünlere ve sürdürülebilir sistemlere dönüştüren bağımsız bir teknoloji stüdyosudur.">
  <section className="phase2-about-manifesto"><div className="phase2-about-index"><span>01 / OUR BELIEF</span><i/></div><div><span className="eyebrow"><i/> THE WAY WE THINK</span><h2>İyi teknoloji, daha fazla özellik değil; <span className="gradient-text">doğru etki</span> üretir.</h2><p>Her işletmenin işleyişi, hedefi ve ihtiyacı farklı. Bu yüzden tek tip çözümler sunmak yerine önce dinler, sonra stratejiyi, deneyimi ve mühendisliği aynı hedefte buluştururuz.</p></div><div className="phase2-about-signature"><b>kızıl.dev</b><span>FİKİRDEN TEKNOLOJİYE.</span></div></section>
  <section className="phase2-principles"><div className="phase2-principles-head"><span className="eyebrow"><i/> OUR PRINCIPLES</span><h2>Nasıl düşündüğümüz,<br/><span className="gradient-text">nasıl ürettiğimizi belirler.</span></h2></div><div className="phase2-principles-grid">{principles.map(item=>{const Icon=item.ic;return <article key={item.n}><div className="phase2-principle-top"><span>{item.n} / PRINCIPLE</span><Icon size={20}/></div><h3>{item.t}</h3><p>{item.d}</p><i className="phase2-principle-line"/></article>})}</div></section>
  <section className="phase2-about-model"><div><span className="eyebrow"><i/> OUR MODEL</span><h2>Küçük ve odaklı.<br/><span className="gradient-text">Uçtan uca sorumluluk.</span></h2><p>Strateji, tasarım ve yazılımı birbirinden kopuk süreçler olarak görmeyiz. İhtiyaç duyulan uzmanlıkları tek bir ürün vizyonu etrafında bir araya getiririz.</p></div><div className="phase2-model-stack"><div><span>01</span><b>STRATEJİ</b><small>İhtiyaç · Hedef · Yol haritası</small></div><div><span>02</span><b>TASARIM</b><small>Deneyim · Arayüz · Mimari</small></div><div><span>03</span><b>MÜHENDİSLİK</b><small>Yazılım · Entegrasyon · Gelişim</small></div></div></section>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> LET'S BUILD WITH PURPOSE</span><h2>Bir fikriniz veya çözmek istediğiniz gerçek bir problem mi var?</h2></div><Button to="/iletisim">Birlikte konuşalım <ArrowUpRight/></Button></div>
 </PageShell>
}
