import {useState} from 'react'
import {Link} from 'react-router-dom'
import {LifeBuoy,Mail,LayoutDashboard,ArrowUpRight,Minus,Plus} from 'lucide-react'
import {Button,PageShell} from './SitePrimitives.jsx'

export function Support(){
 const faqs=[
  {q:"Proje sürecimi nereden takip edebilirim?",a:"Müşteri panelinizde Projelerim alanından aşamaları, paylaşılan güncellemeleri ve planlanan teslimatları takip edebilirsiniz."},
  {q:"Yeni bir destek talebi nasıl oluşturabilirim?",a:"Müşteri çalışma alanınızdaki Destek bölümünden konu ve açıklama ekleyerek talep oluşturabilirsiniz. Bu prototipte kayıt işlemi örnek olarak simüle edilir."},
  {q:"Teslimat sonrasında destek veriyor musunuz?",a:"Evet. Projenin kapsamına göre bakım, güncelleme, izleme ve teknik destek modeli ayrıca planlanabilir."},
  {q:"Proje kapsamını geliştirme sırasında değiştirebilir miyim?",a:"Yeni ihtiyaçları birlikte değerlendiririz. Etkisini, önceliğini ve takvime yansımasını netleştirerek kapsamı güncelleriz."},
  {q:"Bir projeye başlamak için neler gerekli?",a:"İlk görüşme için fikrinizi, çözmek istediğiniz problemi ve varsa mevcut sürecinizi paylaşmanız yeterli. Teknik ayrıntıları birlikte netleştiririz."},
  {q:"Hangi teknolojileri kullanıyorsunuz?",a:"Teknoloji seçimini ihtiyaca göre yaparız. Web uygulamaları, özel yazılım, API entegrasyonları, veri altyapıları ve yapay zekâ çözümleri geliştiririz."}
 ]
 const [open,setOpen]=useState(0)
 return <PageShell eyebrow="SUPPORT / KNOWLEDGE BASE" title={<>İhtiyacınız olduğunda<br/><span className="gradient-text">yanınızdayız.</span></>} intro="Proje süreci, destek modeli ve çalışma yaklaşımımızla ilgili yanıtları burada bulabilirsiniz. Aradığınız yanıt yoksa doğrudan bize ulaşın.">
  <section className="phase2-support-layout"><div className="phase2-support-aside"><span className="eyebrow"><i/> SUPPORT DESK</span><div className="phase2-support-orb"><LifeBuoy size={38}/><i/><i/></div><h2>Doğru bilgi,<br/><span className="gradient-text">doğru zamanda.</span></h2><p>Projenizin her aşamasında açık iletişim ve anlaşılır ilerleme sunmayı hedefliyoruz.</p><div className="phase2-support-links"><Link to="/iletisim"><Mail size={17}/> İletişime geçin <ArrowUpRight size={15}/></Link><Link to="/giris"><LayoutDashboard size={17}/> Müşteri paneli <ArrowUpRight size={15}/></Link></div></div><div className="phase2-faq"><div className="phase2-faq-head"><span className="eyebrow"><i/> FREQUENTLY ASKED QUESTIONS</span><span>0{faqs.length} ANSWERS</span></div>{faqs.map((f,i)=><article className={'phase2-faq-item '+(open===i?'is-open':'')} key={f.q}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}><span><small>0{i+1}</small>{f.q}</span>{open===i?<Minus size={18}/>:<Plus size={18}/>}</button>{open===i&&<p>{f.a}</p>}</article>)}</div></section>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> STILL HAVE A QUESTION?</span><h2>Projenize özel bir yanıt için bizimle konuşun.</h2></div><Button to="/iletisim">Bize ulaşın <ArrowUpRight/></Button></div>
 </PageShell>
}
