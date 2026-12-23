import React,{useState} from 'react'
import {ArrowUpRight,Check} from 'lucide-react'
import {Button,PageShell,Process} from '../components/SitePrimitives.jsx'
import {services} from '../lib/siteContent.js'

export function Services(){
 const [active,setActive]=useState(0)
 const serviceDetails=[
  {fit:"İşletmeye özel süreçler",items:["Yönetim ve müşteri panelleri","İş akışı ve veri yönetimi","API ve üçüncü taraf entegrasyonları"]},
  {fit:"Bilgiyle güçlenen kararlar",items:["Kuruma özel AI asistanları","Doküman ve veri üzerinde akıllı arama","Raporlama ve karar destek akışları"]},
  {fit:"Daha az manuel iş",items:["Tekrarlayan görevlerin otomasyonu","Uygulamalar arası veri senkronizasyonu","Bildirim ve onay süreçleri"]},
  {fit:"Fikirden çalışan ürüne",items:["SaaS ürün mimarisi","Kullanıcı deneyimi ve arayüz","Ürün geliştirme ve iyileştirme"]},
  {fit:"Dijitalde güçlü bir deneyim",items:["Kurumsal web siteleri","E-ticaret deneyimleri","Performans ve arama görünürlüğü"]},
  {fit:"Doğru teknik kararlar",items:["Altyapı ve mimari değerlendirme","Güvenlik ve performans iyileştirme","Yayın ve ölçeklenme planı"]}
 ]
 return <PageShell eyebrow="CAPABILITIES / 01—06" title={<>İşinizi ileri taşıyan<br/><span className="gradient-text">teknoloji yetkinlikleri.</span></>} intro="Tek bir teknolojiye değil, çözülmesi gereken probleme odaklanıyoruz. Stratejiden tasarıma, yazılımdan otomasyona kadar ihtiyacınız olan parçaları birlikte kurguluyoruz.">
  <section className="phase2-intro-strip"><div><span className="eyebrow"><i/> HOW WE CREATE VALUE</span><h2>Her ihtiyaç için doğru araç.<br/><span className="gradient-text">Her çözüm için net bir amaç.</span></h2></div><p>Hazır paketleri dayatmak yerine mevcut işleyişinizi anlıyor, size uygun dijital altyapıyı tasarlıyoruz.</p></section>
  <div className="phase2-service-layout"><div className="phase2-service-nav">{services.map((s,i)=><button key={s.n} className={active===i?'active':''} onClick={()=>setActive(i)}><span>0{i+1}</span><s.icon size={19}/><b>{s.n}</b><ArrowUpRight size={17}/></button>)}</div><article className="phase2-service-detail"><div className="phase2-detail-top"><span>CAPABILITY PROFILE / 0{active+1}</span><span className="phase2-live-dot">AVAILABLE</span></div><div className="phase2-detail-icon">{React.createElement(services[active].icon,{size:30})}</div><h2>{services[active].n}<span>.</span></h2><p>{services[active].d}</p><div className="phase2-detail-fit">{serviceDetails[active].fit}</div><ul>{serviceDetails[active].items.map(item=><li key={item}><Check size={16}/>{item}</li>)}</ul><div className="tag-row">{services[active].tags.map(t=><span key={t}>{t}</span>)}</div><Button to={'/hizmetler/'+['ozel-yazilim','yapay-zeka','otomasyon','dijital-urunler','web-eticaret','teknik-danismanlik'][active]}>Hizmet detayını incele <ArrowUpRight size={17}/></Button></article></div>
  <Process/>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> START WITH A CONVERSATION</span><h2>İhtiyacınızın nereden başlayacağını birlikte bulalım.</h2></div><Button to="/baslangic-merkezi">İnteraktif araçları keşfedin <ArrowUpRight/></Button></div>
 </PageShell>
}
