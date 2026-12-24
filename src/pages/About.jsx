import {Search,Layers,Code2,Workflow,ArrowUpRight,Code,PanelsTopLeft} from 'lucide-react'
import {Button,PageShell} from '../components/SitePrimitives.jsx'

export function About(){
 const principles=[
  {n:"01",t:"Önce anlamak",d:"İşe teknoloji seçerek değil, problemi ve hedefi anlayarak başlarız.",ic:Search},
  {n:"02",t:"Sade tasarlamak",d:"Karmaşık süreçleri anlaşılır, erişilebilir ve kullanışlı deneyimlere dönüştürürüz.",ic:Layers},
  {n:"03",t:"Sağlam inşa etmek",d:"Güvenilir mimari, temiz mühendislik ve sürdürülebilir geliştirme yaklaşımı benimseriz.",ic:Code2},
  {n:"04",t:"Birlikte geliştirmek",d:"Ürünü teslim edilen bir dosya değil, gelişmeye devam eden bir iş ortağı olarak görürüz.",ic:Workflow}
 ]
 return <PageShell eyebrow="ABOUT KIZIL.DEV / OUR STORY" title={<>İki farklı bakış açısı,<br/><span className="gradient-text">tek bir ortak vizyon.</span></>} intro="2019 yılında bir yazılım forumunda başlayan tanışıklığımız, bugün birlikte inşa ettiğimiz Kızıl.dev'e dönüştü.">
  <section className="phase2-about-story" aria-labelledby="about-story-title">
   <div className="phase2-about-index"><span>01 / OUR STORY</span><i/></div>
   <div className="phase2-about-story-copy">
    <span className="eyebrow"><i/> FROM 2019 TO TODAY</span>
    <h2 id="about-story-title">Bir forumda başlayan tanışıklık, <span className="gradient-text">ortak bir üretim yolculuğu.</span></h2>
    <p>Kızıl.dev, 2019 yılında bir yazılım forumunda başlayan tanışıklığın, zamanla güçlü bir dostluğa ve ortak bir üretim tutkusuna dönüşmesinin sonucudur.</p>
    <p>Ali Bartu, yazılım geliştirmeye amatör olarak adım attığı dönemde; Eren ise tasarım alanındaki ilgisi ve yeteneğiyle aynı forumda yollarımızı kesiştirdi. Başlangıçta yalnızca ortak bir ilgi alanında buluşan iki kişiyken, zaman içerisinde birbirimizin güçlü yönlerini keşfettik ve birlikte üretmenin çok daha fazlasını başarabileceğimizi gördük.</p>
    <p>Geçen yıllar boyunca farklı projelerde bir araya geldik. Yaşımız, eğitimimiz ve günlük sorumluluklarımız nedeniyle bazı fikirlerimizi tamamlayamasak da her proje bize yeni bir şey öğretti. Teknik becerilerimizi geliştirdik, birbirimizi daha iyi tanıdık ve birlikte çalışmanın kendimize özgü bir uyumunu oluşturduk.</p>
   </div>
   <div className="phase2-about-story-quote">
    <span>THE IDEA THAT CONNECTS US</span>
    <blockquote>“Bizi bir araya getiren şey aynı alanlarda iyi olmamız değil, farklı alanlarda birbirimizi tamamlamamızdı.”</blockquote>
    <b>KIZIL.DEV — OUR STORY</b>
   </div>
   <div className="phase2-about-founders">
    <article className="phase2-founder-card">
     <div className="phase2-founder-top"><span>01 / BACKEND</span><Code size={19}/></div>
     <div className="phase2-founder-monogram">AB</div>
     <h3>Ali Bartu Uzuner</h3>
     <span className="phase2-founder-role">BACKEND DEVELOPMENT</span>
     <p>Yazılımın teknik tarafına odaklanır; problem çözme, sistem geliştirme, backend mimarisi ve işlevsel çözümler üretir.</p>
    </article>
    <article className="phase2-founder-card">
     <div className="phase2-founder-top"><span>02 / FRONTEND</span><PanelsTopLeft size={19}/></div>
     <div className="phase2-founder-monogram">ET</div>
     <h3>Eren Taha Çağın</h3>
     <span className="phase2-founder-role">FRONTEND &amp; DESIGN</span>
     <p>Tasarım, kullanıcı deneyimi ve frontend geliştirmeye odaklanır; ürünün görünümünü, akışını ve kullanıcıda bıraktığı hissi şekillendirir.</p>
    </article>
   </div>
   <div className="phase2-about-story-closing">
    <span className="eyebrow"><i/> TODAY: KIZIL.DEV</span>
    <p>Birimiz bir problemin nasıl çözüleceğine odaklanırken diğerimiz ortaya çıkacak ürünün nasıl görüneceğini ve nasıl hissettireceğini düşünüyor. Kızıl.dev, yıllar içerisinde biriktirdiğimiz deneyimi, fikirleri ve birlikte üretme isteğimizi daha ciddi ve sürdürülebilir bir yapıya dönüştürme kararımızın sonucudur.</p>
    <p>Bizim için yazılım yalnızca çalışan bir koddan, tasarım ise yalnızca güzel görünen bir arayüzden ibaret değil. Bir ürünün hem işlevsel hem estetik hem de kullanıcıya gerçekten değer katan bir bütün olması gerektiğine inanıyoruz.</p>
    <p>Bugün Kızıl.dev çatısı altında; fikirleri gerçek ürünlere dönüştürmek, problemlere yaratıcı çözümler geliştirmek ve her projede kendimizden bir şeyler katmak için çalışıyoruz.</p>
    <p className="phase2-about-last-line">2019’da bir forumda başlayan hikâyemiz, bugün birlikte inşa ettiğimiz bir markaya dönüşüyor. <strong>Ve bu, bizim için henüz başlangıç.</strong></p>
   </div>
  </section>
  <section className="phase2-about-manifesto"><div className="phase2-about-index"><span>02 / OUR BELIEF</span><i/></div><div><span className="eyebrow"><i/> THE WAY WE THINK</span><h2>İyi teknoloji, daha fazla özellik değil; <span className="gradient-text">doğru etki</span> üretir.</h2><p>Her işletmenin işleyişi, hedefi ve ihtiyacı farklı. Bu yüzden tek tip çözümler sunmak yerine önce dinler, sonra stratejiyi, deneyimi ve mühendisliği aynı hedefte buluştururuz.</p></div><div className="phase2-about-signature"><b>kızıl.dev</b><span>FİKİRDEN TEKNOLOJİYE.</span></div></section>
  <section className="phase2-principles"><div className="phase2-principles-head"><span className="eyebrow"><i/> OUR PRINCIPLES</span><h2>Nasıl düşündüğümüz,<br/><span className="gradient-text">nasıl ürettiğimizi belirler.</span></h2></div><div className="phase2-principles-grid">{principles.map(item=>{const Icon=item.ic;return <article key={item.n}><div className="phase2-principle-top"><span>{item.n} / PRINCIPLE</span><Icon size={20}/></div><h3>{item.t}</h3><p>{item.d}</p><i className="phase2-principle-line"/></article>})}</div></section>
  <section className="phase2-about-model"><div><span className="eyebrow"><i/> OUR MODEL</span><h2>Küçük ve odaklı.<br/><span className="gradient-text">Uçtan uca sorumluluk.</span></h2><p>Strateji, tasarım ve yazılımı birbirinden kopuk süreçler olarak görmeyiz. İhtiyaç duyulan uzmanlıkları tek bir ürün vizyonu etrafında bir araya getiririz.</p></div><div className="phase2-model-stack"><div><span>01</span><b>STRATEJİ</b><small>İhtiyaç · Hedef · Yol haritası</small></div><div><span>02</span><b>TASARIM</b><small>Deneyim · Arayüz · Mimari</small></div><div><span>03</span><b>MÜHENDİSLİK</b><small>Yazılım · Entegrasyon · Gelişim</small></div></div></section>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> LET'S BUILD WITH PURPOSE</span><h2>Bir fikriniz veya çözmek istediğiniz gerçek bir problem mi var?</h2></div><Button to="/iletisim">Birlikte konuşalım <ArrowUpRight/></Button></div>
 </PageShell>
}
