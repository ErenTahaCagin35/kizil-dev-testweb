import React,{useMemo,useState} from 'react'
import {Activity,ArrowRight,Check,ChevronRight,Code2,Database,Layers3,Lock,Network,Server,ShieldCheck,Sparkles,Workflow,Zap} from 'lucide-react'
import {Link} from 'react-router-dom'
import './phase4plus.css'

const productViews=[
 {id:'overview',label:'Operasyon paneli',title:'Günün operasyonu tek bakışta.',desc:'Servis talepleri, ekip yoğunluğu ve bekleyen işler için örnek yönetim görünümü.',stats:[['Açık iş emri','24'],['Sahadaki ekip','08'],['Bekleyen talep','06']],bars:[58,82,44,72,91,64,77]},
 {id:'intelligence',label:'SahaLink Intelligence',title:'Veriden aksiyona, anlaşılır içgörü.',desc:'Yönetici ile yapay zekâ asistanı arasında kurulabilecek raporlama deneyiminin arayüz prototipi.',stats:[['Haftalık talep','128'],['Tamamlanan','104'],['İnceleme gerekli','07']],bars:[38,54,67,49,84,73,92]},
 {id:'workflow',label:'Otomasyon akışı',title:'Tekrarlanan adımlar, tanımlı akışlar.',desc:'Yeni talep geldiğinde atanması, bilgilendirilmesi ve takip edilmesi için örnek süreç.',stats:[['Tetikleyici','01'],['Koşul','02'],['Aksiyon','03']],bars:[35,55,75,95]}
]
const stacks=[
 {id:'frontend',name:'Frontend',icon:Code2,tools:['React','TypeScript','Vite'],purpose:'Kullanıcı arayüzü, etkileşimler ve mobil uyumlu deneyim.',decision:'Ürün arayüzünü bileşenlere ayırır; tekrar kullanılabilir ve bakımı kolay bir yapı sağlar.'},
 {id:'backend',name:'Backend & API',icon:Server,tools:['Laravel','REST API','Queue'],purpose:'İş kuralları, kimlik doğrulama, entegrasyonlar ve arka plan işleri.',decision:'Arayüz ile veriyi kontrollü bir API katmanında buluşturur.'},
 {id:'data',name:'Veri katmanı',icon:Database,tools:['PostgreSQL','Redis','Backups'],purpose:'İlişkisel kayıtlar, hızlı geçici veriler ve güvenilir yedekleme.',decision:'Veri modelini iş ihtiyaçlarına göre tasarlar; erişim ve saklama politikalarını tanımlar.'},
 {id:'ops',name:'Altyapı & güvenlik',icon:ShieldCheck,tools:['Cloudflare','CI/CD','Monitoring'],purpose:'Dağıtım, trafik yönetimi, gözlemlenebilirlik ve güvenlik kontrolleri.',decision:'Yayın sürecini tekrarlanabilir hale getirir; kritik hataların görünür olmasını sağlar.'}
]
const qaItems=['Mobil görünüm ve farklı ekran genişlikleri','Klavye ile kullanım ve görünür odak','Form doğrulama ve hata durumları','Yükleniyor, boş ve başarı durumları','Bağlantıların ve gezinme rotalarının kontrolü','Görsel optimizasyonu ve sayfa metaverileri','Reduced-motion tercihi ve animasyon davranışı','Yayın öncesi derleme ve dağıtım kontrolü']
export function Phase4Expansion(){
 const [view,setView]=useState('overview')
 const [stack,setStack]=useState('frontend')
 const [checked,setChecked]=useState([])
 const current=productViews.find(x=>x.id===view)||productViews[0]
 const layer=stacks.find(x=>x.id===stack)||stacks[0]
 const progress=Math.round(checked.length/qaItems.length*100)
 return <section className="p4x-shell">
  <div className="p4x-heading"><div><span className="eyebrow"><i/> PRODUCT EXPERIENCE LAB</span><h2>Arayüzün arkasındaki<br/><span className="gradient-text">ürün mantığını keşfedin.</span></h2></div><p>Bu alan, ürün yaklaşımımızı yalnızca anlatmak yerine küçük ve etkileşimli örneklerle gösterir. Ekranlardaki tüm kayıtlar temsili demo verisidir.</p></div>
  <div className="p4x-product">
   <div className="p4x-product-copy"><span className="p4x-kicker">01 / PRODUCT INTERACTION</span><h3>{current.title}</h3><p>{current.desc}</p><div className="p4x-tabs" role="tablist" aria-label="Ürün ekranı seçimi">{productViews.map(x=><button key={x.id} role="tab" aria-selected={view===x.id} className={view===x.id?'active':''} onClick={()=>setView(x.id)}>{x.label}</button>)}</div><small className="p4x-disclaimer">ÖNİZLEME · GERÇEK HESAP VE CANLI VERİ BAĞLANTISI YOKTUR</small></div>
   <div className="p4x-screen" aria-label={current.label+' demo ekranı'}><div className="p4x-screen-top"><span><i/> SAHALINK / WORKSPACE</span><b>DEMO MODE</b></div><div className="p4x-screen-title"><div><small>GENEL BAKIŞ / BUGÜN</small><strong>{current.label}</strong></div><span className="p4x-avatar">S</span></div><div className="p4x-stat-grid">{current.stats.map(([k,v])=><div key={k}><small>{k}</small><b>{v}</b><i>Örnek veri</i></div>)}</div><div className="p4x-chart"><div className="p4x-chart-head"><b>Haftalık hareket</b><small>temsili görünüm</small></div><div className="p4x-bars">{current.bars.map((v,i)=><span key={i} style={{height:v+'%'}}/>)}</div><div className="p4x-chart-days"><span>PZT</span><span>SAL</span><span>ÇAR</span><span>PER</span><span>CUM</span><span>CMT</span><span>PAZ</span></div></div><div className="p4x-screen-foot"><span><Activity size={13}/> Sistem görünümü</span><span><Check size={13}/> Etkileşimli prototip</span></div></div>
  </div>
  <div className="p4x-engineering">
   <div className="p4x-subhead"><span className="p4x-kicker">02 / ENGINEERING STACK</span><h3>Teknoloji seçimi,<br/><span className="gradient-text">ihtiyaçla başlar.</span></h3><p>Her projeye aynı araçları dayatmayız. Aşağıdaki katmanlar örnek bir modern web ürünü mimarisini açıklar.</p></div>
   <div className="p4x-stack-layout"><div className="p4x-stack-list" role="tablist" aria-label="Teknoloji katmanları">{stacks.map(x=>{const Icon=x.icon;return <button key={x.id} role="tab" aria-selected={stack===x.id} className={stack===x.id?'active':''} onClick={()=>setStack(x.id)}><Icon size={18}/><span>{x.name}</span><ChevronRight size={15}/></button>})}</div><article className="p4x-stack-detail"><span className="p4x-kicker">LAYER / {stacks.findIndex(x=>x.id===stack)+1}</span><h4>{layer.name}</h4><p>{layer.purpose}</p><div className="p4x-tool-tags">{layer.tools.map(t=><span key={t}>{t}</span>)}</div><div className="p4x-decision"><b>Bu katman ne sağlar?</b><p>{layer.decision}</p></div></article></div>
   <div className="p4x-architecture" aria-label="Örnek sistem mimarisi"><div><Layers3/><b>Kullanıcı arayüzü</b><small>Web / Mobil</small></div><i/><div><Network/><b>API katmanı</b><small>Kimlik · İş kuralları</small></div><i/><div><Database/><b>Veri & servisler</b><small>SQL · Cache · Queue</small></div></div>
  </div>
  <div className="p4x-quality">
   <div className="p4x-quality-copy"><span className="p4x-kicker">03 / RELEASE QUALITY GATE</span><h3>Yayın öncesi<br/><span className="gradient-text">kalite kontrolü.</span></h3><p>Kontrol listesini işaretleyerek örnek bir yayın hazırlık değerlendirmesi yapın. Bu liste gerçek projelerde kapsam ve risklere göre uyarlanır.</p><div className="p4x-progress"><span><b>{checked.length} / {qaItems.length}</b> kontrol tamamlandı</span><i><em style={{width:progress+'%'}}/></i></div></div>
   <div className="p4x-checklist">{qaItems.map((x,i)=><label key={x} className={checked.includes(i)?'done':''}><input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(old=>e.target.checked?[...old,i]:old.filter(v=>v!==i))}/><span><Check size={13}/></span>{x}</label>)}<button type="button" onClick={()=>setChecked([])}>Listeyi sıfırla</button></div>
  </div>
  <div className="p4x-next"><div><Sparkles size={20}/><span><b>Bir sonraki adım</b><small>Fikrinizi kapsam, öncelik ve teknik ihtiyaçlara dönüştürelim.</small></span></div><Link className="btn primary" to="/proje-sihirbazi">Proje sihirbazına geç <ArrowRight size={16}/></Link></div>
 </section>
}
