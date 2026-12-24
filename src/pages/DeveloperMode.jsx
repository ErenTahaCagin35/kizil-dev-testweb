import {useState} from 'react'
import {ArrowUpRight,Code2,ShieldCheck,Terminal,Workflow} from 'lucide-react'
import {Button,PageShell} from '../components/SitePrimitives.jsx'
import {TechnologyAtmosphere} from '../components/TechnologyAtmosphere.jsx'

const panels={
 stack:{label:'TECH STACK',title:'Kullandığımız yapı taşları',description:'Bu sayfa, mevcut kızıl.dev frontend projesinin doğrulanmış araç zincirini gösterir.',items:[['React 18','Bileşen tabanlı arayüz katmanı'],['Vite 6','Geliştirme ve production build'],['React Router 7','İstemci tarafı sayfa yönlendirmesi'],['Lucide React','Arayüz ikon sistemi'],['Playwright','Tarayıcı tabanlı E2E kontrolleri'],['GitHub Actions','Otomatik CI doğrulaması']]},
 architecture:{label:'ARCHITECTURE',title:'Arayüz nasıl organize ediliyor?',description:'Sayfa, bileşen, hook ve veri katmanları birbirinden ayrılır; public ve portal rotaları farklı akışlarda tutulur.',items:[['src/pages','Sayfa seviyesindeki deneyimler'],['src/components','Tekrar kullanılabilir UI parçaları'],['src/hooks','Rota, etkileşim ve arayüz davranışları'],['src/lib','İçerik, veri ve yardımcı fonksiyonlar'],['src/PublicRoutes.jsx','Herkese açık sayfa rotaları'],['src/PortalRoutes.jsx','Demo müşteri ve yönetim rotaları']]},
 principles:{label:'ENGINEERING',title:'Geliştirme ilkelerimiz',description:'Teknik seçimleri gösteriş için değil, ürünün anlaşılır, erişilebilir ve sürdürülebilir olması için yaparız.',items:[['Mobile first','Küçük ekranlarda gerçek kullanım önceliği'],['Accessible by default','Klavye ve reduced-motion desteği'],['Performance aware','Lazy loading ve ölçülebilir bundle sınırları'],['Testable UI','Birim, kalite ve tarayıcı testleri'],['Honest demos','Temsili veriyi gerçek sistem gibi sunmama'],['Frontend prototype','Bu fazda sunucu veya veritabanı yok']]}
}
const panelKeys=Object.keys(panels)

export function DeveloperMode(){
 const [active,setActive]=useState('stack')
 const panel=panels[active]
 return <PageShell eyebrow="DEVELOPER MODE / KIZIL.DEV" title={<>Merak edenler için,<br/><span className="gradient-text">perdenin arkasına bakın.</span></>} intro="Arayüzün nasıl kurulduğunu, hangi araçlarla geliştirildiğini ve hangi mühendislik ilkelerini izlediğimizi keşfedin. Bu alan canlı sunucu telemetrisi değil, şeffaf bir frontend teknik turudur.">
  <section className="phase9-hero phase9-section">
   <TechnologyAtmosphere variant="mesh"/>
   <span className="phase9-kicker">INTERACTIVE ENGINEERING TOUR</span>
   <div className="phase9-panel-grid">
    <article className="phase9-panel-card"><Terminal size={22}/><small>01 / EXPLORE</small><h3>Kaynağı tanıyın</h3><p>Arayüzün gerçek proje yapısı ve kullanılan teknoloji seti.</p></article>
    <article className="phase9-panel-card"><Workflow size={22}/><small>02 / UNDERSTAND</small><h3>Akışı görün</h3><p>Rota, bileşen ve yardımcı fonksiyonların birlikte çalışma biçimi.</p></article>
    <article className="phase9-panel-card"><ShieldCheck size={22}/><small>03 / TRUST</small><h3>İlkeleri inceleyin</h3><p>Erişilebilirlik, performans ve test edilebilirlik yaklaşımı.</p></article>
   </div>
  </section>
  <section className="phase9-section phase9-reveal">
   <div className="phase9-kicker">BEHIND THE INTERFACE</div>
   <div className="phase9-tab-list" role="group" aria-label="Developer Mode panelleri">
    {panelKeys.map(key=><button type="button" key={key} className="phase9-tab" aria-pressed={active===key} onClick={()=>setActive(key)}>{panels[key].label}</button>)}
   </div>
   <div className="phase9-wall-layout">
    <div><h2>{panel.title}</h2><p className="muted">{panel.description}</p>
     <div className="phase9-panel-grid">{panel.items.map(([title,description],index)=><article className="phase9-panel-card" key={title}><small>0{index+1} / {panel.label}</small><h3>{title}</h3><p>{description}</p></article>)}</div>
    </div>
    <aside className="phase9-code-window">
     <div className="phase9-code-head"><div className="phase9-code-dots"><i/><i/><i/></div><small>src/main.jsx</small><Code2 size={15}/></div>
     <pre><code>{"import React from 'react'\nimport { createRoot } from 'react-dom/client'\nimport { BrowserRouter } from 'react-router-dom'\nimport App from './App.jsx'\n\ncreateRoot(document.getElementById('root')).render(\n  <React.StrictMode>\n    <BrowserRouter>\n      <App />\n    </BrowserRouter>\n  </React.StrictMode>\n)"}</code></pre>
    </aside>
   </div>
   <p className="phase9-note">Not: Gösterilen teknoloji ve mimari bilgileri proje dosyalarından alınmıştır. Gerçek zamanlı sunucu, kullanıcı veya performans ölçümü yapılmaz.</p>
  </section>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> BUILD WITH CLARITY</span><h2>İyi teknoloji, nasıl çalıştığını anlatabilmelidir.</h2></div><Button to="/iletisim">Birlikte üretelim <ArrowUpRight size={16}/></Button></div>
 </PageShell>
}
