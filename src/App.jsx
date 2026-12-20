import React, {Suspense, useEffect, useState} from 'react'
import CustomerWorkspace from './CustomerWorkspace.jsx'
import {WorkShowcase,InsightsPage,ProcessPage} from './Phase4.jsx'
import {ServiceDetail,ServiceCompare,SolutionFinder,ProjectWizard,QuoteConfigurator,EfficiencyCalculator,CRMSimulator,WorkflowBuilder,ArchitectureMap,AIAssistant,ConversionHub} from './Phase3.jsx'
import './admin-operations.css'

import {Routes,Route,Link,NavLink,Navigate,useNavigate,useLocation} from 'react-router-dom'
import {ArrowUpRight,ArrowRight,ArrowUp,Menu,X,Code2,Sparkles,Workflow,ShieldCheck,Layers,Activity,ChevronDown,Check,Play,Plus,Minus,Search,Bell,Settings,LayoutDashboard,Users,FolderKanban,Ticket,Receipt,LogOut,Command,Globe2,Zap,MonitorSmartphone,Database,Mail,Phone,MapPin,Clock,Download,MoreHorizontal,Send,MessageSquare,CalendarDays,BarChart3,LifeBuoy,FileText,Lock,Info,Eye,EyeOff,Image as ImageIcon,ExternalLink,CheckCircle2,AlertCircle,PanelLeftClose,FolderOpen} from 'lucide-react'

const HERO_PHRASES=['dijital sistemler.','akıllı deneyimler.','güçlü ürünler.']
function useTypewriter(phrases){
 const [text,setText]=useState('')
 const [phraseIndex,setPhraseIndex]=useState(0)
 const [deleting,setDeleting]=useState(false)
 useEffect(()=>{
  const reduceMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if(reduceMotion){setText(phrases[0]||'');setDeleting(false);return}
  const phrase=phrases[phraseIndex]
  const next=deleting?phrase.slice(0,Math.max(0,text.length-1)):phrase.slice(0,text.length+1)
  const delay=deleting?34:(next===phrase?1450:78)
  const timer=window.setTimeout(()=>{
   setText(next)
   if(!deleting&&next===phrase)setDeleting(true)
   else if(deleting&&next===''){setDeleting(false);setPhraseIndex(i=>(i+1)%phrases.length)}
  },delay)
  return ()=>window.clearTimeout(timer)
 },[text,deleting,phraseIndex,phrases])
 return text
}

const services=[
 {icon:Code2,n:"Özel Yazılım",d:"İş süreçlerinize uyum sağlayan, ölçeklenebilir web ve iş yazılımları.",tags:["Laravel","React","API"]},
 {icon:Sparkles,n:"Yapay Zekâ",d:"Verinizi anlamlandıran, karar süreçlerini hızlandıran akıllı sistemler.",tags:["AI Agents","LLM","RAG"]},
 {icon:Workflow,n:"Otomasyon",d:"Tekrarlayan işleri ortadan kaldıran entegre iş akışları.",tags:["Workflow","Integration","Bot"]},
 {icon:Layers,n:"Dijital Ürünler",d:"Fikirden yayına, güçlü deneyimlerle hayata geçen SaaS ürünleri.",tags:["SaaS","Dashboard","Mobile"]},
 {icon:MonitorSmartphone,n:"Web & E-ticaret",d:"Markanızı ileri taşıyan hızlı, erişilebilir ve dönüşüm odaklı deneyimler.",tags:["UX/UI","Commerce","SEO"]},
 {icon:ShieldCheck,n:"Teknik Danışmanlık",d:"Altyapı, güvenlik ve mimari kararlarında uçtan uca destek.",tags:["Cloud","Security","DevOps"]}
]
const products=[{name:"SahaLink",type:"Field operations platform",desc:"Saha ekipleri, servis operasyonları ve yönetim süreçleri tek merkezde.",status:"Ürün ailesi",color:"blue",features:["Canlı görev takibi","Ekip & müşteri yönetimi","Servis ve iş emirleri","SahaLink Intelligence"]},]
const projects=[{name:"SahaLink Platform",client:"kızıl.dev Product Studio",status:"Devam ediyor",progress:78,date:"24 Ara 2026"},{name:"Kurumsal web deneyimi",client:"Nova Teknoloji",status:"İncelemede",progress:92,date:"28 Ara 2026"},{name:"Operasyon otomasyonu",client:"Atlas Servis",status:"Planlandı",progress:18,date:"12 Oca 2027"}]
const money=n=>new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0}).format(n)
function Brand({light=false}){return <Link to="/" className={'brand '+(light?'brand-light':'')} aria-label="kızıl.dev ana sayfa"><img className="brand-logo" src="/kizil-dev-logo.png" alt="" /><span>kızıl<span className="brand-dot">.dev</span></span></Link>}
function Button({children,to,onClick,variant='primary',className='',...p}){return to?<Link className={`btn ${variant} ${className}`} to={to} onClick={onClick} {...p}>{children}</Link>:<button className={`btn ${variant} ${className}`} onClick={onClick} {...p}>{children}</button>}
function Orb({className=''}){return <div className={'orb '+className}/>}
function GlowLine(){return <div className="glow-line"/>}
function Header(){const [open,setOpen]=useState(false);const close=()=>setOpen(false);useEffect(()=>{if(!open)return;const previous=document.activeElement;const oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';const nav=document.getElementById('primary-navigation');const focusables=()=>[...(nav?.querySelectorAll('a,button:not([disabled])')||[])].filter(el=>el.offsetParent!==null);focusables()[0]?.focus();const onKeyDown=e=>{if(e.key==='Escape'){close();previous?.focus?.();return}if(e.key==='Tab'){const items=focusables();if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};window.addEventListener('keydown',onKeyDown);return()=>{window.removeEventListener('keydown',onKeyDown);document.body.style.overflow=oldOverflow}},[open]);return <header className="header"><div className="nav-wrap"><Brand/><nav id="primary-navigation" className={open?'nav nav-open':'nav'}><NavLink onClick={close} to="/cozumler">Çözümler</NavLink><NavLink onClick={close} to="/urunler">Ürünler</NavLink><NavLink onClick={close} to="/hizmetler">Hizmetler</NavLink><NavLink onClick={close} to="/calismalar">Çalışmalar</NavLink><NavLink onClick={close} to="/hakkimizda">Hakkımızda</NavLink><NavLink onClick={close} to="/iletisim">İletişim</NavLink><div className="mobile-actions"><Button to="/giris" onClick={close} variant="ghost">Giriş yap</Button><Button to="/iletisim" onClick={close}>Projenizi konuşalım <ArrowUpRight size={16}/></Button></div></nav><button type="button" className="global-search-trigger" onClick={()=>window.dispatchEvent(new Event('kizil:open-search'))} aria-label="Global aramayı aç (Ctrl+K)"><Search size={16}/><span>Ara</span><kbd>⌘ K</kbd></button><div className="nav-actions"><Button to="/giris" variant="ghost">Müşteri girişi</Button><Button to="/iletisim">Projenizi konuşalım <ArrowUpRight size={16}/></Button></div><button className="menu-btn" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls="primary-navigation" aria-label={open?'Menüyü kapat':'Menüyü aç'}>{open?<X/>:<Menu/>}</button></div></header>}
function Footer(){return <footer className="footer premium-footer"><div className="container footer-single"><div className="footer-single-main"><div><span className="eyebrow"><i/> THE NEXT CHAPTER STARTS HERE</span><h2>Bir sonraki fikriniz,<br/><span className="gradient-text">bir sonraki ürünümüz.</span></h2><p>Bir ihtiyacınız, geliştirmek istediğiniz bir fikriniz veya dönüştürmek istediğiniz bir süreciniz varsa konuşalım.</p><Button to="/iletisim">Projenizi konuşalım <ArrowUpRight size={17}/></Button></div><div className="footer-single-mark"><div className="footer-single-orbit orbit-one"/><div className="footer-single-orbit orbit-two"/><img className="footer-single-emblem" src="/kizil-dev-logo.png" alt=""/></div></div><div className="footer-single-bottom"><Link to="/" className="brand footer-wordmark" aria-label="kızıl.dev ana sayfa"><span>kızıl<span className="brand-dot">.dev</span></span></Link><span>FİKİRDEN TEKNOLOJİYE.</span><span>© {new Date().getFullYear()} kızıl.dev · Tüm hakları saklıdır.</span><div><Link to="/calismalar">Çalışmalar</Link><Link to="/notlar">Notlar</Link><Link to="/surec">Çalışma süreci</Link><Link to="/gizlilik">Gizlilik</Link><Link to="/kvkk-aydinlatma">KVKK aydınlatma</Link><Link to="/cerezler">Çerezler</Link><Link to="/kosullar">Kullanım koşulları</Link><Link to="/iletisim">İletişim</Link></div></div></div></footer>}
function SectionHead({eyebrow,title,desc,center=false}){return <div className={`section-head ${center?'center':''}`}><span className="eyebrow"><i/> {eyebrow}</span><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>}
function ServiceEcosystem(){const [active,setActive]=useState(0);const items=[{name:'Özel Yazılım',label:'SOFTWARE ENGINEERING',desc:'İşletmenizin çalışma biçimine göre tasarlanan web uygulamaları, özel paneller ve ölçeklenebilir yazılım altyapıları.',stack:'Laravel · React · API',icon:Code2},{name:'Yapay Zekâ',label:'ARTIFICIAL INTELLIGENCE',desc:'Veriyi anlamlandıran, ekiplerin karar alma süreçlerini destekleyen ve doğal dille çalışan akıllı çözümler.',stack:'AI Agents · LLM · RAG',icon:Sparkles},{name:'Otomasyon',label:'CONNECTED WORKFLOWS',desc:'Tekrarlayan operasyonları birbirine bağlayan, manuel işleri azaltan ve süreçleri hızlandıran otomasyonlar.',stack:'Workflow · Integration · Bots',icon:Workflow},{name:'Dijital Ürünler',label:'PRODUCT DEVELOPMENT',desc:'Gerçek ihtiyaçlardan doğan SaaS platformları, yönetim panelleri ve mobil deneyimler.',stack:'SaaS · Dashboard · Mobile',icon:Layers},{name:'Web & E-ticaret',label:'DIGITAL EXPERIENCE',desc:'Markanız için hızlı, erişilebilir ve dönüşüm odaklı web siteleri ve satış deneyimleri.',stack:'UX/UI · Commerce · SEO',icon:MonitorSmartphone},{name:'Teknik Danışmanlık',label:'TECH & ARCHITECTURE',desc:'Doğru altyapı, güvenlik ve mimari kararlarıyla sürdürülebilir teknoloji yatırımları.',stack:'Cloud · Security · DevOps',icon:ShieldCheck}];const item=items[active];return <section className="service-ecosystem"><div className="container"><div className="ecosystem-intro"><div><span className="eyebrow"><i/> WHAT WE BUILD / 06</span><h2>Yetkinliklerimiz,<br/><span className="gradient-text">işinize göre şekillenir.</span></h2><p>İhtiyacınıza en yakın uzmanlık alanını seçin; yaklaşımımızı ve kullandığımız teknolojileri keşfedin.</p></div><div className="ecosystem-note"><span>01 — 06</span><b>EXPLORE CAPABILITIES</b><i/></div></div><div className="capability-layout"><nav className="capability-list" aria-label="Hizmet alanları">{items.map((x,i)=>{const Icon=x.icon;return <button key={x.name} className={active===i?'active':''} onClick={()=>setActive(i)} aria-pressed={active===i}><span>0{i+1}</span><Icon size={19}/><b>{x.name}</b><ArrowUpRight size={16}/></button>})}</nav><article className="capability-detail" key={active}><div className="capability-detail-top"><span>CAPABILITY PROFILE / 0{active+1}</span><span>KIZIL.DEV</span></div><div className="capability-detail-icon">{React.createElement(item.icon,{size:28})}</div><small>{item.label}</small><h3>{item.name}<span>.</span></h3><p>{item.desc}</p><div className="capability-stack"><span>CORE TECHNOLOGIES</span><b>{item.stack}</b></div><div className="capability-detail-bottom"><span>DESIGNED AROUND YOUR BUSINESS</span><Link to="/iletisim">Bu alanda projenizi konuşalım <ArrowUpRight size={16}/></Link></div></article></div></div></section>}
function Home(){return <><section id="hero" data-label="Giriş" className="hero"><div className="hero-grid"/><Orb className="orb-one"/><Orb className="orb-two"/><div className="container hero-inner"><div className="hero-copy"><div className="eyebrow"><i/> INDEPENDENT DIGITAL STUDIO <span className="eyebrow-line"/></div><h1 className="hero-title">İşinizi geleceğe<br/>taşıyan <span className="gradient-text typewriter-text">{useTypewriter(HERO_PHRASES)}<i className="typing-caret" aria-hidden="true"/></span></h1><p>Yazılımı, yapay zekâyı ve otomasyonu tek bir vizyonda buluşturuyoruz. İşletmelerin karmaşık süreçlerini sadeleştiren, büyümeye hazır dijital ürünler ve akıllı sistemler geliştiriyoruz.</p><div className="hero-capabilities"><span>SOFTWARE ENGINEERING</span><i/><span>ARTIFICIAL INTELLIGENCE</span><i/><span>SMART AUTOMATION</span></div><div className="hero-buttons"><Button to="/iletisim">Birlikte üretelim <ArrowUpRight size={17}/></Button><Button to="/cozumler" variant="outline"><Play size={15}/> Neler yapıyoruz?</Button></div><div className="hero-proof"><div className="proof-avatars"><span>K</span><span>D</span><span>+</span></div><div><b>Fikirden çalışan ürüne</b><small>Strateji · Tasarım · Mühendislik</small></div></div></div><div className="hero-visual"><div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/><div className="core"><div className="core-symbol"><img src="/kizil-dev-logo.png" alt="kızıl.dev" /></div><small>kızıl.dev</small><b>Digital Core</b><div className="core-pulse"/></div><div className="float-card fc-top"><span className="mini-icon"><Sparkles size={15}/></span><div><small>INTELLIGENCE</small><b>Akıllı sistemler</b></div><span className="live-dot"/></div><div className="float-card fc-bottom"><Activity size={17}/><div><small>SYSTEM STATUS</small><b>All systems evolving</b></div><span className="status-bars"><i/><i/><i/><i/><i/></span></div><div className="node node-a"><Code2 size={16}/></div><div className="node node-b"><Workflow size={16}/></div><div className="node node-c"><Database size={16}/></div></div></div><div className="hero-bottom container"><span>BUILT FOR WHAT'S NEXT</span><div className="hero-bottom-line"/><span>SOFTWARE · AI · AUTOMATION</span><span className="scroll-cue"><i/> SCROLL TO EXPLORE</span></div></section><section className="ticker"><div className="ticker-track">{Array.from({length:2}).map((_,i)=><React.Fragment key={i}>{["STRATEGY","✳","ENGINEERING","✳","INTELLIGENCE","✳","AUTOMATION","✳","DIGITAL PRODUCTS","✳"].map((x,j)=><span key={j}>{x}</span>)}</React.Fragment>)}</div></section><section id="manifesto" data-label="Manifesto" className="manifesto-section"><div className="manifesto-noise"/><div className="container manifesto-inner"><div className="manifesto-top"><span className="eyebrow"><i/> OUR MANIFESTO</span><span>02 — 05 / THE WAY WE THINK</span></div><p className="manifesto-kicker">BİZCE GELECEK, BEKLENEN BİR ŞEY DEĞİL.</p><h2>Gelecek,<br/> <span className="manifesto-muted">tasarlanır.</span> <span className="manifesto-gradient">Kodlanır.</span><br/><span className="manifesto-outline">Hayata geçirilir.</span></h2><div className="manifesto-bottom"><p>Fikirleri yalnızca konuşmakla yetinmiyoruz. Onları anlaşılır deneyimlere, akıllı sistemlere ve gerçek değer üreten dijital ürünlere dönüştürüyoruz.</p><div className="manifesto-sign"><span>kızıl.dev</span><i/> FİKİRDEN TEKNOLOJİYE.</div></div><div className="manifesto-watermark" aria-hidden="true">K</div></div></section><ScrollStory/><section id="hizmet-ekosistemi" data-label="Hizmet ekosistemi" className="section container"><SectionHead eyebrow="NE YAPIYORUZ?" title={<>Teknoloji, doğru<br/><span className="gradient-text">kurgulandığında</span> fark yaratır.</>} desc="Sadece kod yazmıyoruz. İş hedeflerinizi anlayıp, doğru teknolojiyle sürdürülebilir sistemlere dönüştürüyoruz."/><div className="service-grid premium-service-grid">{services.map((s,i)=><article className="service-card premium-service-card" key={s.n} style={{"--service-index":i}}><div className="premium-card-top"><span className="card-index">0{i+1}</span><span className="premium-card-type">{["ENGINEERING","INTELLIGENCE","WORKFLOW","PRODUCT","EXPERIENCE","ARCHITECTURE"][i]}</span></div><div className="service-icon"><s.icon size={21}/></div><h3>{s.n}</h3><p>{s.d}</p><div className="tag-row">{s.tags.map(t=><span key={t}>{t}</span>)}</div><Link to="/hizmetler" className="premium-card-link">Çözümü keşfet <ArrowUpRight size={15}/></Link><div className="premium-card-watermark">0{i+1}</div></article>)}</div><div className="section-cta"><Button to="/hizmetler" variant="text">Tüm yetkinliklerimizi keşfedin <ArrowRight size={17}/></Button></div></section><section id="digital-universe" data-label="Digital Universe" className="universe-section universe-constellation"><div className="container"><div className="universe-heading"><div><span className="eyebrow"><i/> THE KIZIL.DEV ECOSYSTEM</span><h2>Bir fikirden,<br/><span className="gradient-text">bağlantılı bir evrene.</span></h2><p>Ürünler, yazılım ve akıllı sistemler; tek bir vizyonun etrafında birlikte çalışır.</p></div><div className="universe-index"><span>01 / CONNECTED ECOSYSTEM</span><b>ONE VISION<br/>CONNECTED IMPACT</b><i/></div></div><div className="constellation-stage"><div className="constellation-grid"/><div className="constellation-orbit orbit-wide"/><div className="constellation-orbit orbit-tall"/><div className="constellation-orbit orbit-diagonal"/><div className="constellation-core"><span className="constellation-core-ring"/><b>kızıl.dev</b><small>FİKİRDEN TEKNOLOJİYE.</small><i/></div><article className="constellation-node node-product"><span>01 / PRODUCT</span><Workflow/><b>SahaLink</b><small>Saha operasyonları</small><i/></article><article className="constellation-node node-engineering"><span>02 / ENGINEERING</span><Code2/><b>Özel yazılım</b><small>İşletmeye özel sistemler</small><i/></article><article className="constellation-node node-intelligence"><span>03 / INTELLIGENCE</span><Sparkles/><b>AI & otomasyon</b><small>Akıllı iş akışları</small><i/></article><div className="constellation-data data-one"/><div className="constellation-data data-two"/><div className="constellation-caption"><span><i/> LIVE CONNECTION MAP</span><span>IDEAS → SYSTEMS → IMPACT</span></div></div></div></section><section id="yaklasim" data-label="Yaklaşımımız" className="dark-band"><div className="container split-band"><div><span className="eyebrow"><i/> PRODUCT THINKING</span><h2>Teknoloji üretmekten<br/>öte, <span className="gradient-text">geleceği tasarlıyoruz.</span></h2><p>Her proje; doğru sorular, sağlam mimari ve iyi düşünülmüş bir deneyimle başlar. Fikirlerinizi ölçeklenebilir dijital ürünlere dönüştürürüz.</p><Button to="/hakkimizda" variant="outline">Yaklaşımımızı keşfedin <ArrowUpRight size={16}/></Button></div><div className="architecture"><div className="arch-ring r1"/><div className="arch-ring r2"/><div className="arch-ring r3"/><div className="arch-center"><Command size={28}/><b>CORE</b></div><div className="arch-label al1">STRATEGY</div><div className="arch-label al2">DESIGN</div><div className="arch-label al3">ENGINEERING</div><div className="arch-label al4">INTELLIGENCE</div></div></div></section><ProductPreview/><section id="urun-vitrini" data-label="Ürün vitrini" className="section container"><div className="portfolio-intro"><div><span className="eyebrow"><i/> KIZIL.DEV PRODUCT STUDIO</span><h2>Fikirden doğan,<br/><span className="gradient-text">gerçek dünyaya dokunan</span><br/>ürünler.</h2><p>Kendi ürün ekosistemimizi geliştiriyor; işletmelerin günlük işleyişini daha bağlantılı, ölçülebilir ve akıllı hale getiriyoruz.</p></div><div className="portfolio-aside"><span className="portfolio-count">01</span><span>PRODUCT IN<br/>OUR ECOSYSTEM</span><i/></div></div><div className="product-grid premium-product-grid">{products.map((p,i)=><ProductCard p={p} key={p.name} i={i}/>)}</div><div className="section-cta"><Button to="/urunler" variant="text">Ürün ailesini inceleyin <ArrowRight size={17}/></Button></div></section></>}

function ScrollStory(){const steps=[{n:"01",k:"THE IDEA",t:"Her şey doğru soruyla başlar.",d:"İş hedefini, kullanıcıyı ve gerçek ihtiyacı anlarız. Çünkü iyi teknoloji, doğru problemi çözmekle başlar.",tags:["Keşif","Strateji","Fikir"]},{n:"02",k:"THE DESIGN",t:"Karmaşıklığı sade bir deneyime dönüştürürüz.",d:"Akışı, arayüzü ve teknik mimariyi birlikte tasarlarız. Her kararın arkasında bir amaç, her detayın içinde bir işlev olur.",tags:["Deneyim","Mimari","Tasarım"]},{n:"03",k:"THE BUILD",t:"Fikri yaşayan bir ürüne dönüştürürüz.",d:"Yazılımı, yapay zekâyı ve otomasyonu bir araya getirir; test edilen, gelişebilen ve gerçek değer üreten sistemler kurarız.",tags:["Mühendislik","Entegrasyon","Gelişim"]}];return <section className="scroll-story-section"><div className="container scroll-story-layout"><div className="scroll-story-intro"><span className="eyebrow"><i/> FROM IDEA TO IMPACT</span><h2>Bir fikirden<br/><span className="gradient-text">gerçek etkiye.</span></h2><p>Her güçlü dijital ürünün arkasında düşünülmüş bir yolculuk var. Biz o yolculuğu birlikte tasarlıyoruz.</p><div className="story-progress-label"><span>OUR PROCESS</span><span>03 / 03</span></div><div className="story-progress-track"><i/></div><div className="story-signature">kızıl.dev <span>— FİKİRDEN TEKNOLOJİYE.</span></div></div><div className="scroll-story-steps">{steps.map((step,i)=><article className="story-step" key={step.n}><div className="story-step-head"><span>{step.n}</span><i /><small>{step.k}</small></div><div className="story-step-content"><h3>{step.t}</h3><p>{step.d}</p><div className="story-tags">{step.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div><div className="story-step-watermark">{step.n}</div></article>)}</div></div></section>}
function ProductPreview(){return <section className="product-preview-section"><div className="container"><div className="preview-heading"><div><span className="eyebrow"><i/> SAHALINK / PRODUCT EXPERIENCE</span><h2>Saha operasyonları,<br/><span className="gradient-text">tek merkezde.</span></h2><p>SahaLink'in yönetim deneyiminden bir önizleme.</p></div><span className="preview-single-label"><Workflow size={16}/> SAHALINK PLATFORM</span></div><div className="preview-window preview-saha"><div className="preview-window-top"><div className="preview-dots"><i/><i/><i/></div><span>app.sahalink.app</span><div className="preview-live"><i/> PRODUCT PREVIEW</div></div><div className="preview-app"><aside className="preview-sidebar"><div className="preview-brandmark"><Workflow size={18}/><b>SahaLink</b></div><div className="preview-workspace">OPERASYON MERKEZİ</div>{['Genel Bakış','Görevler','Servis Emirleri','Ekipler','Müşteriler'].map((x,i)=><div className={'preview-nav-item '+(i===0?'selected':'')} key={x}><span>{i===0?<LayoutDashboard size={13}/>:i===1?<CheckCircle2 size={13}/>:i===2?<FolderKanban size={13}/>:i===3?<Users size={13}/>:<BarChart3 size={13}/>}</span>{x}</div>)}<div className="preview-sidebar-bottom"><span className="preview-avatar">KD</span><div><b>Demo Yönetici</b><small>Yönetici hesabı</small></div></div></aside><div className="preview-main"><div className="preview-topbar"><div><small>OPERASYON ÖZETİ</small><b>Haftalık performans</b></div><div className="preview-top-actions"><span><Search size={13}/></span><span><Bell size={13}/></span><span className="preview-avatar">E</span></div></div><div className="preview-welcome"><div><h3>Merhaba, ekip 👋</h3><p>Bugünkü saha operasyonlarınızın özeti.</p></div><span className="preview-date">BU HAFTA</span></div><div className="preview-metrics">{[['Aktif görev','24','+12%'],['Sahadaki ekip','08','+2 ekip'],['Tamamlanan','18','+8%'],['Bekleyen servis','06','-3']].map((m,i)=><div className="preview-metric" key={m[0]}><span>{m[0]}</span><b>{m[1]}</b><small>{m[2]} <em>bu hafta</em></small><i className={'metric-spark spark-'+i}/></div>)}</div><div className="preview-lower"><div className="preview-panel preview-chart"><div className="preview-panel-head"><b>Haftalık servis performansı</b><span>SON 7 GÜN <ChevronDown size={11}/></span></div><div className="preview-chart-area"><div className="preview-ylabels"><i>100</i><i>50</i><i>0</i></div><div className="preview-chart-lines"><i/><i/><i/><svg viewBox="0 0 440 112" preserveAspectRatio="none"><defs><linearGradient id="preview-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8e8bff" stopOpacity=".28"/><stop offset="1" stopColor="#8e8bff" stopOpacity="0"/></linearGradient></defs><path d="M0 88 C35 80 40 58 76 65 S120 80 150 52 S205 60 225 38 S270 55 300 30 S350 42 370 18 S415 27 440 8 L440 112 L0 112Z" fill="url(#preview-fill)"/><path d="M0 88 C35 80 40 58 76 65 S120 80 150 52 S205 60 225 38 S270 55 300 30 S350 42 370 18 S415 27 440 8" fill="none" stroke="#a99aff" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/></svg></div></div><div className="preview-xlabels"><span>PZT</span><span>SAL</span><span>ÇAR</span><span>PER</span><span>CUM</span><span>CMT</span><span>PAZ</span></div></div><div className="preview-panel preview-activity"><div className="preview-panel-head"><b>Son aktiviteler</b><span>TÜMÜ <ArrowUpRight size={11}/></span></div>{[['Servis tamamlandı','Teknik ekip · 12 dk önce'],['Yeni görev atandı','Ahmet Y. · 28 dk önce'],['Planlanan ziyaret','Müşteri lokasyonu · 1 sa önce']].map((x,i)=><div className="preview-activity-row" key={x[0]}><span className={'activity-icon activity-'+i}>{i===0?<Check size={12}/>:i===1?<Users size={12}/>:<Clock size={12}/>}</span><div><b>{x[0]}</b><small>{x[1]}</small></div><i/></div>)}</div></div></div></div><div className="preview-caption"><span><i/> INTERACTIVE PRODUCT CONCEPT</span><span>FIELD OPERATIONS PLATFORM</span></div></div></div></section>}
function ProductCard({p,i}){return <article className={`product-card premium-product-card ${p.color}`}><div className="product-top"><span className="product-label"><i/> {p.status}</span><span className="product-no">0{i+1} / PRODUCT</span></div><div className="product-art premium-product-art"><div className="product-art-grid"/><div className="product-orbit product-orbit-one"/><div className="product-orbit product-orbit-two"/><div className="product-emblem">{p.name==="SahaLink"?<Workflow size={38}/>:<Layers size={38}/>}</div><div className="product-spark">✳</div><span className="product-art-caption">{p.name==="SahaLink"?"FIELD OPERATIONS":"BUSINESS SYSTEMS"}</span><span className="product-art-index">0{i+1}</span></div><div className="product-content"><small>{p.type}</small><h3>{p.name}<span>.</span></h3><p>{p.desc}</p><ul>{p.features.map(f=><li key={f}><Check size={14}/>{f}</li>)}</ul><Link to="/urunler" className="product-link">Ürünü keşfet <ArrowUpRight size={17}/></Link></div></article>}
function Services(){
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
function Process(){return <section className="process-block"><SectionHead eyebrow="NASIL ÇALIŞIYORUZ?" title="Net bir süreç. Sağlam sonuçlar."/><div className="process-grid">{[{n:"01",t:"Keşif & strateji",d:"İhtiyacı, hedefleri ve mevcut süreci birlikte analiz ederiz."},{n:"02",t:"Tasarım & mimari",d:"Kullanıcı deneyimini ve teknik altyapıyı birlikte kurgularız."},{n:"03",t:"Geliştirme",d:"Şeffaf ilerleme ve düzenli geri bildirimle ürünü inşa ederiz."},{n:"04",t:"Yayın & büyüme",d:"Test eder, yayına alır ve ürününüzü birlikte geliştiririz."}].map(x=><div className="process-item" key={x.n}><span>{x.n}</span><h3>{x.t}</h3><p>{x.d}</p></div>)}</div></section>}
function PageShell({eyebrow,title,intro,children}){return <><section className="page-hero"><div className="container"><span className="eyebrow"><i/> {eyebrow}</span><h1>{title}</h1><p>{intro}</p></div><Orb className="page-orb"/></section><div className="container page-content">{children}</div></>}
function Solutions(){
 const [active,setActive]=useState(0)
 const cases=[
  {name:"Saha operasyonları",tag:"FIELD OPERATIONS",icon:Workflow,problem:"Dağınık ekipler, takip edilmesi zor işler ve geciken bilgi akışı.",answer:"Görev, servis, ekip ve müşteri süreçlerini tek bir operasyon merkezinde birleştirin.",steps:["İş emri ve görev akışı","Ekip ve müşteri görünürlüğü","Performans ve servis raporları"],product:"SahaLink ile operasyonlarınızı tek merkezden yönetin."},
  {name:"Yönetim ve raporlama",tag:"BUSINESS INTELLIGENCE",icon:BarChart3,problem:"Farklı kaynaklardaki veriler karar almayı yavaşlatıyor.",answer:"İşletmenizin kritik verilerini anlaşılır paneller ve düzenli raporlarla bir araya getirin.",steps:["Canlı yönetim panelleri","Rol bazlı raporlama","Veri odaklı karar desteği"],product:"İhtiyacınıza göre tasarlanmış özel yönetim paneli."},
  {name:"Yapay zekâ ve otomasyon",tag:"INTELLIGENT WORKFLOWS",icon:Sparkles,problem:"Tekrarlayan işler ve bilgiye ulaşmak için harcanan zaman.",answer:"Yapay zekâyı gerçek iş akışlarına bağlayarak ekiplerin işini kolaylaştırın.",steps:["Kuruma özel AI asistanı","Otomatik görev ve bildirimler","Doküman ve veri analizi"],product:"Süreçlerinize entegre akıllı otomasyon katmanı."},
  {name:"Müşteri deneyimi",tag:"CUSTOMER EXPERIENCE",icon:Globe2,problem:"Müşteriler bilgiye ve hizmetlere farklı kanallardan ulaşmaya çalışıyor.",answer:"Müşterilerinize tek ve tutarlı bir dijital deneyim sunan portal ve platformlar geliştirin.",steps:["Müşteri portalı","Talep ve destek yönetimi","Bildirim ve iletişim akışları"],product:"Markanıza özel müşteri deneyimi platformu."}
 ]
 const current=cases[active],Icon=current.icon
 return <PageShell eyebrow="SOLUTION ARCHITECTURE" title={<>Teknoloji değil,<br/><span className="gradient-text">işiniz için doğru çözüm.</span></>} intro="İşletmenizin karşılaştığı gerçek sorunlardan yola çıkıyoruz. Her çözüm; süreçlerinize, ekibinize ve büyüme hedefinize göre şekilleniyor.">
  <section className="phase2-solution-stage"><div className="phase2-solution-heading"><span className="eyebrow"><i/> EXPLORE USE CASES</span><h2>Bir ihtiyaç seçin.<br/><span className="gradient-text">Çözümün nasıl şekillendiğini görün.</span></h2></div><div className="phase2-solution-tabs">{cases.map((item,i)=><button key={item.name} className={active===i?'active':''} onClick={()=>setActive(i)}><span>0{i+1}</span><item.icon size={19}/><b>{item.name}</b><ArrowUpRight size={16}/></button>)}</div><article className="phase2-solution-detail"><div className="phase2-solution-visual"><div className="phase2-solution-orbit orbit-a"/><div className="phase2-solution-orbit orbit-b"/><div className="phase2-solution-core"><Icon size={38}/></div><span className="phase2-solution-code">{current.tag}</span><span className="phase2-solution-index">0{active+1}</span></div><div className="phase2-solution-copy"><span className="eyebrow"><i/> THE BUSINESS CHALLENGE</span><h3>{current.name}</h3><p>{current.problem}</p><div className="phase2-solution-answer"><small>OUR APPROACH</small><p>{current.answer}</p></div><ul>{current.steps.map(step=><li key={step}><Check size={15}/>{step}</li>)}</ul><div className="phase2-solution-product">{current.product}</div><Button to="/iletisim">Bu çözümü konuşalım <ArrowUpRight size={17}/></Button></div></article></section>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> BUILT AROUND YOUR BUSINESS</span><h2>İşinizin ihtiyacı bir kategoriye sığmıyorsa, çözümü birlikte tasarlayalım.</h2></div><Button to="/iletisim">Bize ulaşın <ArrowUpRight/></Button></div>
 </PageShell>
}
function Products(){
 const p=products[0]
 return <PageShell eyebrow="KIZIL.DEV PRODUCT STUDIO" title={<>Fikirlerimizi ürüne,<br/><span className="gradient-text">ürünleri etkiye dönüştürüyoruz.</span></>} intro="kızıl.dev bünyesinde geliştirdiğimiz ürünler, gerçek iş ihtiyaçlarından doğar. İlk ürünümüz SahaLink ile saha operasyonlarını daha görünür, bağlantılı ve yönetilebilir hale getiriyoruz.">
  <section className="phase2-product-hero"><div className="phase2-product-copy"><span className="phase2-product-status"><i/> {p.status} / 01</span><small>FIELD OPERATIONS PLATFORM</small><h2>SahaLink<span>.</span></h2><p>{p.desc}</p><div className="phase2-product-tags"><span>OPERATIONS</span><span>WORKFORCE</span><span>INTELLIGENCE</span></div><div className="phase2-product-actions"><Button to="/iletisim">Ürün hakkında görüşelim <ArrowUpRight/></Button><Link to="/cozumler" className="text-link">Çözüm alanlarını incele <ArrowRight size={16}/></Link></div></div><div className="phase2-product-visual"><div className="phase2-product-window"><div className="phase2-window-top"><span/><span/><span/><b>SAHALINK / OVERVIEW</b></div><div className="phase2-window-body"><aside><i/><i/><i/><i/><i/></aside><div className="phase2-window-main"><div className="phase2-window-greeting">Operasyon merkezi <span>● LIVE VIEW</span></div><div className="phase2-window-metrics"><div><small>AKTİF GÖREVLER</small><b>24</b><i/></div><div><small>SAHA EKİPLERİ</small><b>08</b><i/></div><div><small>SERVİS AKIŞI</small><b>12</b><i/></div></div><div className="phase2-window-chart"><div><b>Haftalık operasyon</b><span>ÖRNEK ARAYÜZ</span></div><div className="phase2-chart-bars">{[38,62,48,78,56,88,68,96,72,84,58,76].map((v,i)=><i key={i} style={{height:v+'%'}}/>)}</div></div><div className="phase2-window-feed"><i/><span>Yeni servis kaydı oluşturuldu</span><small>ŞİMDİ</small></div></div></div></div><div className="phase2-product-orbit orbit-one"/><div className="phase2-product-orbit orbit-two"/></div></section>
  <section className="phase2-product-capabilities"><div><span className="eyebrow"><i/> ONE CONNECTED WORKSPACE</span><h2>Saha operasyonunun<br/><span className="gradient-text">ihtiyaç duyduğu her şey.</span></h2><p>Modüler yapı; ekiplerin, yöneticilerin ve müşterilerin aynı süreç üzerinde buluşmasına yardımcı olur.</p></div><div className="phase2-product-feature-grid">{[{ic:Users,t:"Ekip yönetimi",d:"Saha ekiplerini, rolleri ve sorumlulukları düzenleyin."},{ic:FolderKanban,t:"Görev & servis",d:"İş emirlerini ve servis süreçlerini tek akışta izleyin."},{ic:BarChart3,t:"Operasyon analizi",d:"Süreçlerin durumunu raporlarla görünür hale getirin."},{ic:Sparkles,t:"SahaLink Intelligence",d:"Verilerden özetler ve akıllı iş akışları üretin."}].map((f,i)=><article key={f.t}><span>0{i+1}</span><f.ic size={23}/><h3>{f.t}</h3><p>{f.d}</p></article>)}</div></section>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> BUILT FOR REAL OPERATIONS</span><h2>SahaLink'i işletmenizin ihtiyaçlarıyla birlikte değerlendirelim.</h2></div><Button to="/iletisim">SahaLink hakkında bilgi alın <ArrowUpRight/></Button></div>
 </PageShell>
}
function About(){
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
function Contact(){
 const [sent,setSent]=useState(false)
 const [topic,setTopic]=useState("")
 return <PageShell eyebrow="LET'S BUILD SOMETHING / CONTACT" title={<>İyi bir iş,<br/><span className="gradient-text">doğru bir konuşmayla başlar.</span></>} intro="Bize hedefinizi, karşılaştığınız problemi veya hayata geçirmek istediğiniz fikri anlatın. Birlikte en doğru başlangıç noktasını belirleyelim.">
  <section className="phase2-contact-intro"><div><span className="eyebrow"><i/> START A CONVERSATION</span><h2>Önce sizi<br/><span className="gradient-text">dinleyelim.</span></h2><p>İlk görüşmenin amacı hemen bir ürün satmak değil; ihtiyacı anlamak, olası yaklaşımı belirlemek ve gerçekçi bir sonraki adımı birlikte netleştirmek.</p><div className="phase2-contact-points"><div><CheckCircle2/><span><b>İhtiyaç odaklı</b><small>Önce hedefinizi ve sürecinizi anlarız.</small></span></div><div><CheckCircle2/><span><b>Şeffaf yaklaşım</b><small>Kapsamı ve olası adımları açıkça konuşuruz.</small></span></div><div><CheckCircle2/><span><b>Uçtan uca bakış</b><small>Strateji, tasarım ve mühendisliği birlikte değerlendiririz.</small></span></div></div><div className="phase2-contact-channel"><span className="phase2-contact-channel-icon"><Mail/></span><span><small>DOĞRUDAN İLETİŞİM</small><b>hello@kizil.dev</b></span><span className="phase2-contact-response">1–2 iş günü içinde yanıt hedefi</span></div></div>
   <form className="form-card phase2-contact-form" onSubmit={e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;setSent(true)}}>
    {sent?<div className="success-state"><CheckCircle2 size={42}/><h3>Talebiniz hazır.</h3><p>Bu sürüm bir frontend prototipidir. Form gönderimi sunucuya veya e-postaya iletilmez; gerçek gönderim için backend entegrasyonu gerekir.</p><Button onClick={()=>setSent(false)} variant="outline">Yeni mesaj oluştur</Button></div>:<>
     <div className="form-head"><div><b>Projenizi anlatın</b><small>Size ulaşabilmemiz için birkaç bilgi yeterli.</small></div><span>* Zorunlu alanlar</span></div>
     <div className="field-row"><label>Adınız<input required minLength="2" maxLength="80" name="name" autoComplete="name" placeholder="Adınız Soyadınız"/></label><label>İş e-postanız<input required maxLength="120" name="email" type="email" autoComplete="email" placeholder="ornek@firma.com"/></label></div>
     <label>Şirket / marka <span className="phase2-optional">(İsteğe bağlı)</span><input name="company" maxLength="100" autoComplete="organization" placeholder="Şirketinizin adı"/></label>
     <label>Hangi konuda görüşelim?<select required value={topic} onChange={e=>setTopic(e.target.value)}><option value="" disabled>Size en yakın alanı seçin</option><option>Özel yazılım</option><option>Yapay zekâ ve otomasyon</option><option>Web sitesi ve e-ticaret</option><option>SahaLink</option><option>Teknik danışmanlık</option><option>Henüz emin değilim</option></select></label>
     <label>Projeniz veya ihtiyacınız<textarea required minLength="20" maxLength="2000" name="message" rows="5" placeholder="Şu anda nasıl ilerliyorsunuz, neyi iyileştirmek istiyorsunuz?"/></label>
     <p className="phase2-form-note">Bu önizleme formu herhangi bir veri göndermez. Canlı başvuru kanalı açıldığında veri işleme amaçları ve hukuki sebepler <Link to="/kvkk-aydinlatma">KVKK aydınlatma metninde</Link> açıklanacaktır. Ayrıca <Link to="/gizlilik">Gizlilik Politikası</Link>'nı inceleyebilirsiniz.</p>
     <button className="btn primary full" type="submit">Talep oluştur <Send size={16}/></button><small className="phase2-form-note">Demo form · Gönderim şu anda yalnızca arayüzde simüle edilir.</small>
    </>}
   </form>
  </section>
  <section className="phase2-contact-next"><span className="eyebrow"><i/> WHAT HAPPENS NEXT</span><div><article><b>01</b><h3>Talebinizi inceleriz</h3><p>Paylaştığınız ihtiyacı ve hedefi değerlendiririz.</p></article><article><b>02</b><h3>İlk görüşmeyi planlarız</h3><p>Doğru sorularla kapsamı ve öncelikleri netleştiririz.</p></article><article><b>03</b><h3>Yol haritasını çıkarırız</h3><p>Uygun yaklaşımı ve sonraki adımları birlikte belirleriz.</p></article></div></section>
 </PageShell>
}
function Auth({admin=false,onAuthorized}){
 const [show,setShow]=useState(false)
 const [err,setErr]=useState(false)
 const nav=useNavigate()
 const roleKey=admin?'kizil_demo_admin':'kizil_demo_client'
 const submitDemo=e=>{
  e.preventDefault()
  const form=e.currentTarget
  if(!form.reportValidity())return
  try{sessionStorage.setItem(roleKey,'1')}catch{}
  onAuthorized?.()
  nav(admin?'/admin':'/panel',{replace:true})
 }
 return <div className="auth-page">
  <div className="auth-art"><Brand/><div className="auth-art-inner"><div className="auth-cube"><div/><div/><div/></div><span className="eyebrow"><i/> KIZIL.DEV PORTAL</span><h2>{admin?'Sistemin kontrolü.':'Projeleriniz, tek merkezde.'}</h2><p>{admin?'Operasyonları, müşterileri ve ürün ekosistemini yönetin.':'Projelerinizi takip edin, ekibimizle iletişimde kalın ve tüm süreçleri yönetin.'}</p><div className="auth-art-foot">DEMO WORKSPACE <span>✳</span></div></div></div>
  <div className="auth-form-wrap">
   <Link to="/" className="back-link">← Ana sayfaya dön</Link>
   <form className="auth-form" onSubmit={submitDemo}>
    <span className="eyebrow"><i/> {admin?'ADMIN DEMO ACCESS':'CLIENT DEMO PORTAL'}</span>
    <h1>{admin?'Yönetici önizlemesi':'Müşteri paneli önizlemesi'}</h1>
    <p>{admin?'Yönetim arayüzünün örnek görünümünü açın.':'Müşteri çalışma alanının örnek görünümünü açın.'}</p>
    <div className="demo-settings-note"><Info size={16}/> Bu ekran gerçek bir giriş sistemi değildir. Sunucu doğrulaması yapılmaz; yalnızca seçtiğiniz demo paneli açılır.</div>
    <label>E-posta adresi<input required type="email" name="email" autoComplete="email" placeholder="ornek@kizil.dev"/></label>
    <label>Şifre<div className="password-input"><input required minLength="1" name="password" autoComplete="current-password" type={show?'text':'password'} placeholder="Demo için herhangi bir şifre"/><button type="button" onClick={()=>setShow(!show)} aria-label={show?'Şifreyi gizle':'Şifreyi göster'}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>
    {err&&<div className="inline-alert"><AlertCircle size={15}/> Bu tarayıcı oturumunda demo erişimi başlatılamadı. Tarayıcı depolama izinlerini kontrol edin.</div>}
    <button className="btn primary full" type="submit"> {admin?'Yönetici demosunu aç':'Müşteri demosunu aç'} <ArrowRight size={16}/></button>
    <p className="auth-foot">{admin?'Müşteri görünümünü mü incelemek istiyorsunuz?':'Yönetim görünümünü mü incelemek istiyorsunuz?'} <Link to={admin?'/giris':'/admin-giris'}>{admin?'Müşteri demosuna geç':'Yönetici demosuna geç'}</Link></p>
    <small className="demo-note">Girilen e-posta ve şifre doğrulanmaz, sunucuya gönderilmez ve saklanmaz. Demo erişimi yalnızca bu tarayıcı oturumu boyunca sürer.</small>
   </form>
  </div>
 </div>
}
const sideItems=[{t:"Genel bakış",to:"/panel",ic:LayoutDashboard},{t:"Projelerim",to:"/panel/projeler",ic:FolderKanban},{t:"Zaman çizelgesi",to:"/panel/zaman-cizelgesi",ic:CalendarDays},{t:"Görev yönetimi",to:"/panel/gorevler",ic:CheckCircle2},{t:"Dosya merkezi",to:"/panel/dosya-merkezi",ic:FileText},{t:"Destek talepleri",to:"/panel/destek",ic:Ticket},{t:"Aktivite akışı",to:"/panel/aktiviteler",ic:Activity},{t:"Hizmetlerim",to:"/panel/hizmetlerim",ic:Layers},{t:"Takvim",to:"/panel/takvim",ic:CalendarDays},{t:"Faturalar",to:"/panel/faturalar",ic:Receipt},{t:"Profil & ayarlar",to:"/panel/ayarlar",ic:Settings}]
function PortalLayout({admin=false,children}){const [collapsed,setCollapsed]=useState(false);const [profile,setProfile]=useState(false);const [notifications,setNotifications]=useState(false);const navigate=useNavigate();const logout=()=>{try{sessionStorage.removeItem(admin?'kizil_demo_admin':'kizil_demo_client')}catch{}navigate(admin?'/admin-giris':'/giris',{replace:true})};const items=admin?[{t:"Genel bakış",to:"/admin",ic:LayoutDashboard},{t:"Müşteriler",to:"/admin/musteriler",ic:Users},{t:"Projeler",to:"/admin/projeler",ic:FolderKanban},{t:"Teklifler & siparişler",to:"/admin/teklifler",ic:Receipt},{t:"Hizmet & ürünler",to:"/admin/hizmetler",ic:Layers},{t:"Görevler",to:"/admin/gorevler",ic:CheckCircle2},{t:"Etkinlikler",to:"/admin/etkinlikler",ic:CalendarDays},{t:"Proje çizelgesi",to:"/admin/cizelge",ic:Activity},{t:"Talepler",to:"/admin/talepler",ic:Ticket},{t:"Potansiyel müşteriler",to:"/admin/leadler",ic:Activity},{t:"İçerik yönetimi",to:"/admin/icerik",ic:FileText},{t:"Medya kütüphanesi",to:"/admin/medya",ic:ImageIcon},{t:"Bildirim & aktiviteler",to:"/admin/aktivite-merkezi",ic:Bell},{t:"Ayarlar",to:"/admin/ayarlar",ic:Settings}]:sideItems;return <div className="portal-shell"><aside className={`sidebar ${collapsed?'sidebar-small':''}`}><div className="sidebar-brand"><Brand/><button onClick={()=>setCollapsed(!collapsed)} aria-label={collapsed?"Tam menüyü göster":"Menüyü daralt"} aria-expanded={!collapsed}><PanelLeftClose size={17}/></button></div><div className="workspace-label">{admin?'WORKSPACE / ADMIN':'WORKSPACE / CLIENT'}</div><nav className="side-nav" aria-label={admin?"Yönetim menüsü":"Müşteri paneli menüsü"}>{items.map(x=><NavLink end={x.to==='/panel'||x.to==='/admin'} to={x.to} key={x.to} className={({isActive})=>'side-link '+(isActive?'active':'')}><x.ic size={18}/><span>{x.t}</span></NavLink>)}</nav><div className="sidebar-bottom"><div className="help-box"><LifeBuoy size={18}/><b>Yardıma mı ihtiyacınız var?</b><small>Ekibimiz size yardımcı olmaya hazır.</small><Link to={admin?"/admin/talepler":"/panel/destek"}>Destek merkezine git <ArrowUpRight size={13}/></Link></div><button className="side-link logout" onClick={logout}><LogOut size={17}/><span>Oturumu kapat</span></button></div></aside><main className="portal-main"><header className="portal-top"><div><span className="portal-crumb">KIZIL.DEV <span>/</span> {admin?'ADMIN':'CLIENT PORTAL'}</span><h2>{admin?'Yönetim merkezi':'Müşteri Portalı'}</h2></div><div className="portal-top-actions"><button className="icon-btn" title="Bildirimler" aria-label="Bildirimleri aç" aria-expanded={notifications} onClick={()=>{setNotifications(!notifications);setProfile(false)}}><Bell size={18}/><i/></button>{notifications&&<div className="notification-menu" role="region" aria-label="Demo bildirimleri"><div className="notification-menu-head"><b>Bildirimler</b><span>DEMO</span></div><Link to={admin?"/admin/talepler":"/panel/destek"} onClick={()=>setNotifications(false)}><span className="notification-dot"/><span><b>Yeni destek güncellemesi</b><small>Destek taleplerinizi kontrol edin.</small></span></Link><Link to={admin?"/admin/projeler":"/panel/projeler"} onClick={()=>setNotifications(false)}><span className="notification-dot"/><span><b>Proje durumu güncellendi</b><small>Proje ilerlemesini görüntüleyin.</small></span></Link><p>Bu bildirimler önizleme amaçlı örnek içeriktir.</p></div>}<button className="profile-btn" type="button" aria-expanded={profile} aria-haspopup="true" aria-label="Hesap menüsünü aç" onClick={()=>{setProfile(!profile);setNotifications(false)}}><span className="avatar">{admin?'K':'E'}</span><span><b>{admin?'Kızıl Admin':'Demo Müşteri'}</b><small>{admin?'Administrator':'Müşteri hesabı'}</small></span><ChevronDown size={15}/></button>{profile&&<div className="profile-menu" role="group" aria-label="Hesap işlemleri"><Link to={admin?'/admin/ayarlar':'/panel/ayarlar'}>Hesap ayarları</Link><button type="button" onClick={logout}>Oturumu kapat</button></div>}</div></header><div className="portal-content"><div className="demo-workspace-notice"><Info size={15}/><span>Önizleme modu · Paneldeki kayıtlar, kullanıcılar ve istatistikler örnek veridir; gerçek sisteme bağlı değildir.</span></div>{children}</div><footer className="portal-footer">© 2026 kızıl.dev <span>Secure workspace · v1.0.0</span></footer></main></div>}

function useSharedAdminData(key,initial){
 const [value,setValue]=useState(()=>{
  try{
   const raw=localStorage.getItem('cw_'+key)
   const stored=raw?JSON.parse(raw):null
   if(key==='calendar'&&!localStorage.getItem('cw_calendar_seed_v2')){
    const merged=new Map((Array.isArray(initial)?initial:[]).map(item=>[item.id,item]))
    ;(Array.isArray(stored)?stored:[]).forEach(item=>merged.set(item.id,item))
    const migrated=[...merged.values()]
    localStorage.setItem('cw_calendar',JSON.stringify(migrated))
    localStorage.setItem('cw_calendar_seed_v2','1')
    return migrated
   }
   return stored??initial
  }catch{return initial}
 })
 const save=next=>setValue(old=>{const value=typeof next==='function'?next(old):next;try{localStorage.setItem('cw_'+key,JSON.stringify(value))}catch{}return value})
 return [value,save]
}
const demoCustomers=[
 {id:'studio',name:'kızıl.dev Product Studio',projects:['SahaLink Platform']},
 {id:'nova',name:'Nova Teknoloji',projects:['Kurumsal web deneyimi']},
 {id:'atlas',name:'Atlas Servis',projects:['Operasyon otomasyonu']},
 {id:'mavi',name:'Mavi Lojistik',projects:['Lojistik operasyon portalı']}
]

const customerSeed=[
 {id:'studio',name:'kızıl.dev Product Studio',contact:'Eren Çağın',email:'hello@kizil.dev',phone:'+90 555 000 00 01',sector:'Teknoloji',segment:'İç ekip',status:'Aktif',createdAt:'2026-12-01',projects:['SahaLink Platform'],notes:'Ürün geliştirme ve operasyon takibi.'},
 {id:'nova',name:'Nova Teknoloji',contact:'Mert Yılmaz',email:'mert@novateknoloji.example',phone:'+90 555 000 00 02',sector:'Teknoloji',segment:'Kurumsal',status:'Aktif',createdAt:'2026-12-20',projects:['Kurumsal web deneyimi'],notes:'Kurumsal web projesi.'},
 {id:'atlas',name:'Atlas Servis',contact:'Ada Demir',email:'ada@atlasservis.example',phone:'+90 555 000 00 03',sector:'Servis & bakım',segment:'KOBİ',status:'Aktif',createdAt:'2026-12-18',projects:['Operasyon otomasyonu'],notes:'Operasyon süreçlerinin dijitalleştirilmesi.'},
 {id:'mavi',name:'Mavi Lojistik',contact:'Can Kaya',email:'can@mavilojistik.example',phone:'+90 555 000 00 04',sector:'Lojistik',segment:'Kurumsal',status:'Teklif aşamasında',createdAt:'2026-12-16',projects:['Lojistik operasyon portalı'],notes:'Lojistik operasyon portalı değerlendirmesi.'}
]
const projectCustomer={'SahaLink Platform':'studio','Kurumsal web deneyimi':'nova','Operasyon otomasyonu':'atlas','Lojistik operasyon portalı':'mavi'}
const projectSeed=projects.map((p,i)=>({id:'project-'+(i+1),name:p.name,client:p.client,customerId:projectCustomer[p.name]||'studio',status:p.status,progress:p.progress,dueDate:p.date,owner:['Ürün ekibi','Web ekibi','Geliştirme'][i]||'Proje ekibi',priority:i===0?'Yüksek':'Orta',description:'Proje kapsamı, teslimat adımları ve ekip koordinasyonu.'}))
const adminSettingsSeed={profile:{name:'Kızıl Admin',email:'admin@kizil.dev',phone:'+90 555 000 00 00',title:'Sistem yöneticisi'},team:[{id:'team-01',name:'Deniz Yılmaz',email:'deniz@kizil.dev',role:'Destek',status:'Aktif'},{id:'team-02',name:'Mert Kaya',email:'mert@kizil.dev',role:'Proje yöneticisi',status:'Aktif'}],permissions:{'Yönetici':['Müşteriler','Projeler','Teklifler','Destek','İçerik','Ayarlar'],'Proje yöneticisi':['Müşteriler','Projeler','Teklifler'],'Destek':['Müşteriler','Destek'],'İçerik editörü':['İçerik','Medya']},preferences:{theme:'dark',compact:false,weeklySummary:true,desktopNotifications:true},security:{session:'8 saat',confirmDelete:true,loginAlerts:true},audit:[{id:'audit-01',action:'Yönetim paneli açıldı',actor:'Kızıl Admin',createdAt:'Bugün · 09:30'},{id:'audit-02',action:'Müşteri portföyü görüntülendi',actor:'Kızıl Admin',createdAt:'Bugün · 09:42'}]}
const notificationSeed=[{id:'ntf-01',title:'Yeni müşteri kaydı oluşturuldu',detail:'Nova Teknoloji · Müşteri yönetimi',category:'Müşteri',createdAt:'12 dk önce',read:false,link:'/admin/musteriler'},{id:'ntf-02',title:'Proje aşaması güncellendi',detail:'SahaLink Platform · Geliştirme',category:'Proje',createdAt:'48 dk önce',read:false,link:'/admin/projeler'},{id:'ntf-03',title:'Destek talebine yanıt verildi',detail:'TK-1042 · Destek merkezi',category:'Destek',createdAt:'2 sa önce',read:true,link:'/admin/talepler'},{id:'ntf-04',title:'Teklif taslağı hazırlandı',detail:'Atlas Servis · Teklif yönetimi',category:'Teklif',createdAt:'Dün',read:true,link:'/admin/teklifler'}]
const activitySeed=[{id:'act-01',title:'Yeni müşteri kaydı oluşturuldu',detail:'Nova Teknoloji',actor:'Yönetim',createdAt:'12 dk önce',category:'Müşteri'},{id:'act-02',title:'Proje aşaması güncellendi',detail:'SahaLink Platform',actor:'Proje ekibi',createdAt:'48 dk önce',category:'Proje'},{id:'act-03',title:'Destek talebine yanıt verildi',detail:'TK-1042',actor:'Deniz Yılmaz',createdAt:'2 sa önce',category:'Destek'}]
const mediaSeed=[{id:'media-01',name:'kizil-dev-logo.png',type:'image/png',size:184320,folder:'Marka',uploadedAt:'2026-12-18',dataUrl:''},{id:'media-02',name:'sahalink-cover.pdf',type:'application/pdf',size:524288,folder:'Projeler',uploadedAt:'2026-12-17',dataUrl:''},{id:'media-03',name:'blog-hero.webp',type:'image/webp',size:312000,folder:'Blog',uploadedAt:'2026-12-16',dataUrl:''}]
const postSeed=[{id:'post-01',title:'Dijital dönüşümde doğru başlangıç',slug:'dijital-donusumde-dogru-baslangic',excerpt:'İşletmeler için sürdürülebilir dijital dönüşümün temel adımları.',content:'Dijital dönüşüm, yalnızca yeni bir teknoloji satın almak değildir.\n\nÖnce gerçek ihtiyacı tanımlamak, sonra doğru süreçleri ve deneyimi tasarlamak gerekir.',category:'Strateji',tags:['Dijital dönüşüm','İş stratejisi'],status:'Yayında',seoTitle:'Dijital dönüşümde doğru başlangıç | kızıl.dev',seoDescription:'İşletmeler için dijital dönüşüm yol haritası ve doğru başlangıç adımları.',updatedAt:'2026-12-18'},{id:'post-02',title:'Yapay zekâ ve iş süreçleri',slug:'yapay-zeka-ve-is-surecleri',excerpt:'Yapay zekâyı günlük operasyonlara anlamlı şekilde entegre etmek.',content:'Yapay zekâ, doğru veri ve net iş hedefleriyle birleştiğinde güçlü bir yardımcıya dönüşür.',category:'Yapay Zekâ',tags:['AI','Otomasyon'],status:'Taslak',seoTitle:'',seoDescription:'',updatedAt:'2026-12-19'}]
const catalogSeed=[{id:'svc-web',type:'Hizmet',name:'Web tasarım ve geliştirme',category:'Yazılım',price:35000,status:'Yayında',tags:['React','UX/UI'],features:['Kurumsal web sitesi','Responsive arayüz','Temel SEO']},{id:'svc-ai',type:'Hizmet',name:'Yapay zekâ ve otomasyon',category:'AI & Otomasyon',price:28000,status:'Yayında',tags:['AI','Workflow'],features:['Süreç analizi','AI asistanı','Otomasyon akışları']},{id:'prd-sahalink',type:'Ürün',name:'SahaLink',category:'SaaS',price:0,status:'Taslak',tags:['Saha operasyonu','SaaS'],features:['Görev yönetimi','Servis takibi','SahaLink Intelligence']}]
const offerSeed=[{id:'offer-2026-018',number:'TKL-2026-018',customerId:'nova',title:'Kurumsal web deneyimi',status:'Gönderildi',validUntil:'2027-01-05',createdAt:'2026-12-18',items:[{name:'UX/UI tasarım',qty:1,unitPrice:18000},{name:'Web geliştirme',qty:1,unitPrice:42000}],notes:'Kapsam ve teslimat planı teklif dokümanında belirtilmiştir.'},{id:'offer-2026-016',number:'TKL-2026-016',customerId:'atlas',title:'Operasyon otomasyonu',status:'Kabul edildi',validUntil:'2027-01-10',createdAt:'2026-12-16',items:[{name:'Süreç analizi',qty:1,unitPrice:12000},{name:'Otomasyon kurulumu',qty:1,unitPrice:28000}],notes:'İlk faz kapsamı.'},{id:'offer-2026-014',number:'TKL-2026-014',customerId:'mavi',title:'Lojistik operasyon portalı',status:'Taslak',validUntil:'2027-01-15',createdAt:'2026-12-14',items:[{name:'Portal tasarımı ve geliştirme',qty:1,unitPrice:65000}],notes:''}]
function addAdminNotification(ruleKey,category,title,detail,link,eventId){
 try{
  const defaults={newCustomer:true,projectUpdates:true,supportTickets:true,offerChanges:true}
  const storedRules=JSON.parse(localStorage.getItem('cw_notificationRules')||'null')
  const rules=storedRules&&typeof storedRules==='object'?{...defaults,...storedRules}:defaults
  if(rules[ruleKey]!==false){
   const stored=JSON.parse(localStorage.getItem('cw_notifications')||'null')
   const notifications=Array.isArray(stored)?stored:notificationSeed
   const record={id:eventId?'ntf-'+eventId:'ntf-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),title,detail,category,createdAt:'Şimdi',read:false,link}
   if(!notifications.some(item=>item.id===record.id))localStorage.setItem('cw_notifications',JSON.stringify([record,...notifications].slice(0,100)))
  }
  if(ruleKey!=='projectUpdates'){
   const storedActivity=JSON.parse(localStorage.getItem('cw_activity')||'null')
   const activities=Array.isArray(storedActivity)?storedActivity:activitySeed
   const event={id:eventId?'act-ntf-'+eventId:'act-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),title,detail,actor:'Yönetim',createdAt:'Şimdi',category}
   if(!activities.some(item=>item.id===event.id))localStorage.setItem('cw_activity',JSON.stringify([event,...activities].slice(0,100)))
  }
 }catch{}
}
function AdminOperations({type}){
 const routeLocation=useLocation()
 const [customers]=useSharedAdminData('customers',customerSeed)
 useEffect(()=>{setToast('')},[routeLocation.pathname])
 const tasksSeed=[
  {id:1,title:'SahaLink dashboard son düzenlemeleri',project:'SahaLink Platform',customerId:'studio',owner:'Eren',date:'23 Ara',status:'doing',priority:'Yüksek'},
  {id:2,title:'Mobil görünüm kontrolü',project:'SahaLink Platform',customerId:'studio',owner:'Tasarım ekibi',date:'24 Ara',status:'review',priority:'Orta'},
  {id:3,title:'API dokümantasyon taslağı',project:'Operasyon otomasyonu',customerId:'atlas',owner:'Geliştirme',date:'27 Ara',status:'todo',priority:'Orta'},
  {id:4,title:'İçerik son kontrolü',project:'Kurumsal web deneyimi',customerId:'nova',owner:'Web ekibi',date:'28 Ara',status:'todo',priority:'Orta'}
 ]
 const eventsSeed=[
  {id:'ev-1',date:'2026-12-22',time:'14:00',title:'Haftalık proje değerlendirmesi',kind:'Toplantı',customerId:'studio'},
  {id:'ev-2',date:'2026-12-24',time:'11:30',title:'Mobil arayüz incelemesi',kind:'İnceleme',customerId:'studio'},
  {id:'ev-3',date:'2026-12-28',time:'15:00',title:'Teslimat öncesi kontrol',kind:'Kontrol',customerId:'nova'},
  {id:'ev-4',date:'2027-01-05',time:'10:00',title:'Ocak planlama toplantısı',kind:'Toplantı',customerId:'atlas'}
 ]
 const planSeed={
  'SahaLink Platform':{customerId:'studio',progress:78,steps:[['Keşif ve analiz','Tamamlandı','01 Ara 2026','İhtiyaçlar ve kapsam netleştirildi.',100],['UX/UI tasarım','Tamamlandı','08 Ara 2026','Temel ekran akışları ve görsel dil onaylandı.',100],['Frontend geliştirme','Devam ediyor','15 Ara 2026','Responsive arayüzler ve etkileşimler geliştiriliyor.',78],['Entegrasyon ve test','Planlandı','26 Ara 2026','Senaryolar, hata kontrolleri ve kabul testleri.',20],['Teslim ve yayın','Planlandı','05 Oca 2027','Son kontrollerin ardından teslim planlanıyor.',0]]},
  'Kurumsal web deneyimi':{customerId:'nova',progress:92,steps:[['Keşif ve içerik','Tamamlandı','02 Ara 2026','İçerik ve sayfa kapsamı netleştirildi.',100],['Arayüz tasarımı','Tamamlandı','09 Ara 2026','Sayfa tasarımları onaylandı.',100],['Frontend geliştirme','Tamamlandı','16 Ara 2026','Responsive sayfalar tamamlandı.',100],['Son inceleme','Devam ediyor','24 Ara 2026','Son içerik ve mobil kontroller yapılıyor.',92],['Yayın ve teslim','Planlandı','28 Ara 2026','Yayın öncesi son kontroller.',0]]},
  'Operasyon otomasyonu':{customerId:'atlas',progress:18,steps:[['Süreç analizi','Tamamlandı','12 Ara 2026','Mevcut operasyon akışı incelendi.',100],['Akış tasarımı','Devam ediyor','22 Ara 2026','Otomasyon senaryoları tasarlanıyor.',35],['Geliştirme','Planlandı','29 Ara 2026','Entegrasyon ve otomasyon adımları.',0],['Test','Planlandı','06 Oca 2027','Senaryo testleri ve doğrulama.',0],['Teslim','Planlandı','12 Oca 2027','Kullanıma hazırlık ve devir.',0]]},
  'Lojistik operasyon portalı':{customerId:'mavi',progress:12,steps:[['İhtiyaç analizi','Devam ediyor','22 Ara 2026','Operasyon gereksinimleri toplanıyor.',12],['UX/UI tasarım','Planlandı','30 Ara 2026','Arayüz akışları hazırlanacak.',0],['Geliştirme','Planlandı','12 Oca 2027','Portal modülleri geliştirilecek.',0]]}
 }
 const [tasks,setTasks]=useSharedAdminData('tasks',tasksSeed)
 const [events,setEvents]=useSharedAdminData('calendar',eventsSeed)
 const [plans,setPlans]=useSharedAdminData('timeline',planSeed)
 const [customerId,setCustomerId]=useState('studio')
 const [project,setProject]=useState('SahaLink Platform')
 const [title,setTitle]=useState('')
 const [owner,setOwner]=useState('Proje ekibi')
 const [priority,setPriority]=useState('Orta')
 const [date,setDate]=useState('2026-12-28')
 const [time,setTime]=useState('14:00')
 const [kind,setKind]=useState('Toplantı')
 const [toast,setToast]=useState('')
 const [confirm,setConfirm]=useState(null)
 const taskMode=type==='tasks'
 const selectedCustomer=customers.find(c=>c.id===customerId)||customers[0]
 const customerProjects=selectedCustomer.projects
 const scopedTasks=tasks.filter(t=>(t.customerId||projectCustomer[t.project]||'studio')===customerId)
 const scopedEvents=events.filter(e=>(e.customerId||'studio')===customerId)
 const scopedPlanNames=Object.keys(plans).filter(name=>(plans[name].customerId||projectCustomer[name]||'studio')===customerId)
 useEffect(()=>{if(!customerProjects.includes(project))setProject(customerProjects[0]||'')},[customerId])
 useEffect(()=>{if(type==='timeline'&&project&&!plans[project])setPlans(current=>({...current,[project]:{customerId,progress:0,steps:[['Keşif ve analiz','Planlandı','','Kapsam ve gereksinimler netleştirilecek.',0],['Tasarım','Planlandı','','Arayüz ve deneyim tasarlanacak.',0],['Geliştirme','Planlandı','','Proje kapsamındaki geliştirmeler yapılacak.',0],['Test ve teslim','Planlandı','','Kontroller tamamlanıp teslim edilecek.',0]]}}))},[type,project,customerId,plans,setPlans])
 const changeCustomer=e=>{const next=e.target.value;setCustomerId(next);try{localStorage.setItem('cw_customer_id',next)}catch{}setToast('')}
 const submit=e=>{e.preventDefault();if(!title.trim()||!customerId)return
  if(taskMode){setTasks(a=>[{id:Date.now(),title:title.trim(),project,customerId,owner:owner.trim()||'Proje ekibi',date:new Date(date+'T12:00:00').toLocaleDateString('tr-TR',{day:'2-digit',month:'short'}),status:'todo',priority},...a]);setToast('Görev seçilen müşterinin portalına eklendi.')}
  else{setEvents(a=>[{id:'ev-'+Date.now(),date,time,title:title.trim(),kind,customerId},...a]);setToast('Etkinlik seçilen müşterinin takvimine eklendi.')}
  setTitle('')
 }
 const updateStep=(index,field,value)=>setPlans(a=>({...a,[project]:{...a[project],customerId,steps:a[project].steps.map((step,i)=>i===index?step.map((v,j)=>j===field?value:v):step)}}))
 const removeRecord=()=>{if(!confirm)return;if(confirm.kind==='task')setTasks(a=>a.filter(t=>t.id!==confirm.id));else setEvents(a=>a.filter(ev=>ev.id!==confirm.id));setConfirm(null);setToast('Kayıt demo listesinden silindi.')}
 return <><div className="page-title-row"><div><span className="eyebrow"><i/> ADMIN OPERATIONS / DEMO</span><h1>{type==='timeline'?'Proje çizelgesi':taskMode?'Görev yönetimi':'Etkinlik ve toplantılar'}</h1><p>Seçilen müşterinin proje ve operasyon kayıtlarını yönetin.</p></div></div>
 <div className="admin-sync-note"><ShieldCheck size={17}/> Demo senkronizasyonu aktif · Değişiklikler yalnızca bu tarayıcıda saklanır.</div>
 <div className="admin-op-form admin-op-scope"><label>Müşteri seçimi<select value={customerId} onChange={changeCustomer}>{customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>{type==='timeline'&&<label>Proje seçimi<select value={project} onChange={e=>setProject(e.target.value)}>{customerProjects.map(p=><option key={p}>{p}</option>)}</select></label>}</div>
 {type==='timeline'?<><div className="admin-op-form admin-op-timeline"><label>Genel ilerleme (%)<input type="number" min="0" max="100" value={plans[project]?.progress??0} onChange={e=>setPlans(a=>({...a,[project]:{...a[project],customerId,progress:Math.max(0,Math.min(100,Number(e.target.value)))}}))}/></label><div className="admin-op-hint">Bu çizelge yalnızca <b>{selectedCustomer.name}</b> müşterisine aittir.</div></div><div className="panel-card table-panel"><div className="table-scroll"><table><thead><tr><th>Proje aşaması</th><th>Durum</th><th>Hedef tarih</th><th>İlerleme (%)</th></tr></thead><tbody>{(plans[project]?.steps||[]).map((step,i)=><tr key={i}><td><input aria-label="Aşama adı" value={step[0]} onChange={e=>updateStep(i,0,e.target.value)}/></td><td><select value={step[1]} onChange={e=>updateStep(i,1,e.target.value)}><option>Planlandı</option><option>Devam ediyor</option><option>İncelemede</option><option>Tamamlandı</option></select></td><td><input value={step[2]} aria-label="Hedef tarih" onChange={e=>updateStep(i,2,e.target.value)}/></td><td><input type="number" min="0" max="100" value={step[4]} aria-label="Aşama ilerlemesi" onChange={e=>updateStep(i,4,Math.max(0,Math.min(100,Number(e.target.value))))}/></td></tr>)}</tbody></table></div><p className="muted">Kaydedilen aşamalar yalnızca seçili müşterinin müşteri portalında görünür.</p></div></>:<><form className="admin-op-form" onSubmit={submit}><label>{taskMode?'Görev başlığı':'Etkinlik / toplantı adı'}<input value={title} onChange={e=>setTitle(e.target.value)} placeholder={taskMode?'Görev başlığı':'Toplantı başlığı'} required/></label>{taskMode?<><label>Proje<select value={project} onChange={e=>setProject(e.target.value)}>{customerProjects.map(p=><option key={p}>{p}</option>)}</select></label><label>Sorumlu<input value={owner} onChange={e=>setOwner(e.target.value)}/></label><label>Öncelik<select value={priority} onChange={e=>setPriority(e.target.value)}><option>Düşük</option><option>Orta</option><option>Yüksek</option></select></label></>:<><label>Tarih<input type="date" value={date} onChange={e=>setDate(e.target.value)} required/></label><label>Saat<input type="time" value={time} onChange={e=>setTime(e.target.value)} required/></label><label>Tür<select value={kind} onChange={e=>setKind(e.target.value)}><option>Toplantı</option><option>İnceleme</option><option>Kontrol</option><option>Teslimat</option></select></label></>}<button className="btn primary" type="submit"><Plus size={16}/>{taskMode?'Görev oluştur':'Takvime ekle'}</button></form>
 <div className="panel-card table-panel"><div className="table-toolbar"><div><h3>{taskMode?'Görev kayıtları':'Etkinlik kayıtları'}</h3><p>{selectedCustomer.name} · {taskMode?scopedTasks.length:scopedEvents.length} kayıt</p></div></div><div className="admin-event-cards">{!taskMode&&scopedEvents.map(ev=><article key={ev.id}><div><b>{ev.title}</b><small>{ev.date} · {ev.time} · {ev.kind}</small></div><button type="button" className="more-btn" onClick={()=>setConfirm({kind:'event',id:ev.id,label:ev.title})}>Sil</button></article>)}</div><div className={taskMode?'table-scroll':'table-scroll admin-event-table'}><table><thead><tr>{taskMode?<><th>Görev</th><th>Proje</th><th>Sorumlu</th><th>Öncelik</th><th>Durum</th><th>İşlem</th></>:<><th>Tarih</th><th>Saat</th><th>Etkinlik</th><th>Tür</th><th>İşlem</th></>}</tr></thead><tbody>{taskMode?scopedTasks.map(t=><tr key={t.id}><td>{t.title}</td><td>{t.project}</td><td>{t.owner}</td><td>{t.priority}</td><td><select value={t.status} onChange={e=>setTasks(a=>a.map(x=>x.id===t.id?{...x,status:e.target.value}:x))}><option value="todo">Yapılacak</option><option value="doing">Devam ediyor</option><option value="review">İncelemede</option><option value="done">Tamamlandı</option></select></td><td><button type="button" className="more-btn" onClick={()=>setConfirm({kind:'task',id:t.id,label:t.title})}>Sil</button></td></tr>):scopedEvents.map(ev=><tr key={ev.id}><td>{ev.date}</td><td>{ev.time}</td><td>{ev.title}</td><td>{ev.kind}</td><td><button type="button" className="more-btn" onClick={()=>setConfirm({kind:'event',id:ev.id,label:ev.title})}>Sil</button></td></tr>)}</tbody></table></div></div></>}
 {toast&&<p className="admin-op-toast" role="status">{toast}</p>}
 {confirm&&<div className="admin-confirm-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setConfirm(null)}}><section className="admin-confirm" role="alertdialog" aria-modal="true" aria-labelledby="admin-confirm-title"><h2 id="admin-confirm-title">Kaydı silmek istiyor musunuz?</h2><p><b>{confirm.label}</b> kaydı silinecek. Bu işlem demo verisinde geri alınamaz.</p><div><button type="button" className="btn" onClick={()=>setConfirm(null)}>Vazgeç</button><button type="button" className="btn danger" onClick={removeRecord}>Evet, sil</button></div></section></div>}
 </>
}








function AdminSettingsCenter(){
 const [settings,setSettings]=useSharedAdminData('adminSettings',adminSettingsSeed)
 const [tab,setTab]=useState('profile')
 const [memberModal,setMemberModal]=useState(false)
 const [memberConfirm,setMemberConfirm]=useState(null)
 const [toast,setToast]=useState('')
 const [memberDraft,setMemberDraft]=useState({name:'',email:'',role:'Destek'})
 const [profileDraft,setProfileDraft]=useState(settings.profile)
 const roles=['Yönetici','Proje yöneticisi','Destek','İçerik editörü']
 const permissions=['Müşteriler','Projeler','Teklifler','Destek','İçerik','Medya','Ayarlar','Raporlar']
 const tabs=[['profile','Profil'],['team','Ekip'],['roles','Yetkiler'],['system','Sistem'],['security','Güvenlik'],['audit','İşlem kayıtları']]
 const audit=action=>setSettings(s=>({...s,audit:[{id:'audit-'+Date.now(),action,actor:s.profile.name||'Yönetici',createdAt:'Şimdi'},...(s.audit||[])].slice(0,40)}))
 const saveProfile=e=>{e.preventDefault();setSettings(s=>({...s,profile:{...profileDraft}}));audit('Yönetici profil bilgileri güncellendi');setToast('Profil bilgileri kaydedildi.')}
 const addMember=e=>{e.preventDefault();if(!memberDraft.name.trim()||!memberDraft.email.trim())return;setSettings(s=>({...s,team:[...s.team,{...memberDraft,id:'team-'+Date.now(),status:'Aktif'}],audit:[{id:'audit-'+Date.now(),action:'Ekip üyesi eklendi: '+memberDraft.name,actor:s.profile.name,createdAt:'Şimdi'},...(s.audit||[])]}));setMemberDraft({name:'',email:'',role:'Destek'});setMemberModal(false);setToast('Ekip üyesi demo listesine eklendi.')}
 const updateMember=(id,patch)=>setSettings(s=>({...s,team:s.team.map(m=>m.id===id?{...m,...patch}:m)}))
 const removeMember=()=>{if(!memberConfirm)return;setSettings(s=>({...s,team:s.team.filter(m=>m.id!==memberConfirm.id),audit:[{id:'audit-'+Date.now(),action:'Ekip üyesi kaldırıldı: '+memberConfirm.name,actor:s.profile.name,createdAt:'Şimdi'},...(s.audit||[])]}));setMemberConfirm(null);setToast('Ekip üyesi listeden kaldırıldı.')}
 const togglePermission=(role,permission)=>setSettings(s=>({...s,permissions:{...s.permissions,[role]:(s.permissions[role]||[]).includes(permission)?s.permissions[role].filter(x=>x!==permission):[...(s.permissions[role]||[]),permission]}}))
 const updatePreference=(key,value)=>setSettings(s=>({...s,preferences:{...s.preferences,[key]:value}}))
 const updateSecurity=(key,value)=>setSettings(s=>({...s,security:{...s.security,[key]:value}}))
 return <div className="admin-settings-center">
  <div className="page-title-row"><div><span className="eyebrow"><i/> CONFIGURATION / CONTROL</span><h1>Yönetici profili ve sistem ayarları</h1><p>Profilinizi, ekip erişimlerini, çalışma tercihlerini ve yönetim kayıtlarını düzenleyin.</p></div></div>
  <div className="admin-settings-layout"><nav className="admin-settings-tabs" aria-label="Ayar kategorileri">{tabs.map(([key,label])=><button type="button" key={key} className={tab===key?'active':''} onClick={()=>setTab(key)}>{label}</button>)}</nav>
   <section className="panel-card admin-settings-content">
    {tab==='profile'&&<><div className="admin-settings-head"><div><h3>Yönetici profili</h3><p>Yönetim alanında görüntülenen profil bilgileri.</p></div></div><form className="admin-settings-form" onSubmit={saveProfile}><label>Ad soyad<input required maxLength="80" value={profileDraft.name||''} onChange={e=>setProfileDraft(s=>({...s,name:e.target.value}))}/></label><label>E-posta<input required type="email" value={profileDraft.email||''} onChange={e=>setProfileDraft(s=>({...s,email:e.target.value}))}/></label><label>Telefon<input value={profileDraft.phone||''} onChange={e=>setProfileDraft(s=>({...s,phone:e.target.value}))}/></label><label>Görev unvanı<input value={profileDraft.title||''} onChange={e=>setProfileDraft(s=>({...s,title:e.target.value}))}/></label><Button type="submit"><Check size={15}/> Profili kaydet</Button></form></>}
    {tab==='team'&&<><div className="admin-settings-head"><div><h3>Ekip üyeleri</h3><p>{settings.team.length} demo kullanıcı · Erişim rolleri</p></div><Button onClick={()=>setMemberModal(true)}><Plus size={15}/> Üye ekle</Button></div><div className="admin-team-list">{settings.team.map(m=><article key={m.id}><span className="admin-team-avatar">{m.name.slice(0,1)}</span><div><b>{m.name}</b><small>{m.email}</small></div><select value={m.role} onChange={e=>updateMember(m.id,{role:e.target.value})} aria-label={m.name+' rolü'}>{roles.map(r=><option key={r}>{r}</option>)}</select><select value={m.status} onChange={e=>updateMember(m.id,{status:e.target.value})} aria-label={m.name+' durumu'}><option>Aktif</option><option>Pasif</option></select><button type="button" onClick={()=>setMemberConfirm(m)} aria-label={m.name+' ekipten kaldır'}><X size={15}/></button></article>)}</div><p className="admin-settings-note"><Info size={14}/> Ekip üyeleri ve roller demo arayüz verisidir. Gerçek kullanıcı daveti, oturum açma ve yetkilendirme backend gerektirir.</p></>}
    {tab==='roles'&&<><div className="admin-settings-head"><div><h3>Rol ve yetki matrisi</h3><p>Her rolün erişebileceği yönetim alanlarını belirleyin.</p></div></div><div className="admin-permission-table"><div className="admin-permission-row header"><b>Rol</b>{permissions.map(p=><span key={p}>{p}</span>)}</div>{roles.map(role=><div className="admin-permission-row" key={role}><b>{role}</b>{permissions.map(permission=><label key={permission}><input type="checkbox" checked={(settings.permissions[role]||[]).includes(permission)} onChange={()=>togglePermission(role,permission)} aria-label={role+' - '+permission}/></label>)}</div>)}</div><p className="admin-settings-note"><ShieldCheck size={14}/> Bu matris yalnızca görsel prototip ayarıdır; sunucu tarafında güvenlik sağlamaz.</p></>}
    {tab==='system'&&<><div className="admin-settings-head"><div><h3>Genel sistem tercihleri</h3><p>Yönetim deneyiminin görünüm ve bildirim tercihleri.</p></div></div><div className="admin-setting-options"><label><span><b>Arayüz teması</b><small>Yönetim alanı görünümü.</small></span><select value={settings.preferences.theme} onChange={e=>updatePreference('theme',e.target.value)}><option value="dark">Koyu</option><option value="light">Açık (tercih kaydı)</option><option value="system">Sistem tercihi</option></select></label>{[['compact','Kompakt görünüm','Daha yoğun bilgi yerleşimi.'],['weeklySummary','Haftalık özet','Haftalık performans özeti tercihi.'],['desktopNotifications','Masaüstü bildirim tercihi','Tarayıcı bildirimi tercih kaydı.']].map(([key,title,desc])=><label key={key}><span><b>{title}</b><small>{desc}</small></span><input type="checkbox" checked={!!settings.preferences[key]} onChange={e=>updatePreference(key,e.target.checked)}/></label>)}</div><Button onClick={()=>{audit('Sistem tercihleri güncellendi');setToast('Sistem tercihleri kaydedildi.')}}><Check size={15}/> Tercihleri kaydet</Button></>}
    {tab==='security'&&<><div className="admin-settings-head"><div><h3>Güvenlik ve oturum</h3><p>Demo oturum tercihleri ve hassas işlem onayları.</p></div></div><div className="admin-setting-options"><label><span><b>Oturum süresi</b><small>Demo oturum arayüz tercihi.</small></span><select value={settings.security.session} onChange={e=>updateSecurity('session',e.target.value)}><option>1 saat</option><option>4 saat</option><option>8 saat</option><option>24 saat</option></select></label>{[['confirmDelete','Silme işlemlerinde onay','Kayıt silme öncesi onay penceresi.'],['loginAlerts','Giriş uyarıları','Şüpheli giriş bildirimi tercihi.']].map(([key,title,desc])=><label key={key}><span><b>{title}</b><small>{desc}</small></span><input type="checkbox" checked={!!settings.security[key]} onChange={e=>updateSecurity(key,e.target.checked)}/></label>)}</div><div className="admin-settings-note"><Lock size={14}/> Gerçek şifre değişimi, MFA, oturum iptali ve giriş denetimi için güvenli backend kimlik doğrulaması gerekir.</div><Button onClick={()=>{audit('Güvenlik tercihleri güncellendi');setToast('Güvenlik tercihleri kaydedildi.')}}><Check size={15}/> Güvenlik tercihlerini kaydet</Button></>}
    {tab==='audit'&&<><div className="admin-settings-head"><div><h3>Yönetici işlem kayıtları</h3><p>Bu tarayıcıdaki demo yönetim işlemlerinin geçmişi.</p></div><span>{settings.audit.length} kayıt</span></div><div className="admin-audit-list">{settings.audit.map(a=><article key={a.id}><span><Activity size={15}/></span><div><b>{a.action}</b><small>{a.actor}</small></div><time>{a.createdAt}</time></article>)}</div></>}
   </section>
  </div>
  <div className="admin-settings-note"><Info size={15}/> Bu ayarlar frontend demo depoda saklanır. Gerçek rol bazlı erişim, güvenlik politikaları ve kullanıcı yönetimi sunucu tarafında uygulanmalıdır.</div>
  {toast&&<div className="toast" role="status"><CheckCircle2 size={16}/>{toast}</div>}
  {memberModal&&<Modal title="Ekip üyesi ekle" close={()=>setMemberModal(false)}><form className="admin-member-form" onSubmit={addMember}><label>Ad soyad<input required value={memberDraft.name} onChange={e=>setMemberDraft(s=>({...s,name:e.target.value}))}/></label><label>E-posta<input required type="email" value={memberDraft.email} onChange={e=>setMemberDraft(s=>({...s,email:e.target.value}))}/></label><label>Rol<select value={memberDraft.role} onChange={e=>setMemberDraft(s=>({...s,role:e.target.value}))}>{roles.map(r=><option key={r}>{r}</option>)}</select></label><div><Button type="button" variant="outline" onClick={()=>setMemberModal(false)}>Vazgeç</Button><Button type="submit"><Plus size={15}/> Ekle</Button></div></form></Modal>}
  {memberConfirm&&<Modal title="Ekip üyesini kaldır" close={()=>setMemberConfirm(null)}><p><b>{memberConfirm.name}</b> ekip listesinden kaldırılacak.</p><div className="admin-member-form-actions"><Button variant="outline" onClick={()=>setMemberConfirm(null)}>Vazgeç</Button><Button className="danger" onClick={removeMember}>Kaldır</Button></div></Modal>}
 </div>
}

function AdminActivityCenter(){
 const [notifications,setNotifications]=useSharedAdminData('notifications',notificationSeed)
 const [activities]=useSharedAdminData('activity',activitySeed)
 const [rules,setRules]=useSharedAdminData('notificationRules',{newCustomer:true,projectUpdates:true,supportTickets:true,offerChanges:true})
 const [filter,setFilter]=useState('Tümü')
 const [query,setQuery]=useState('')
 const unread=notifications.filter(n=>!n.read).length
 const rows=notifications.filter(n=>(filter==='Tümü'||(filter==='Okunmadı'?!n.read:n.category===filter))&&[n.title,n.detail,n.category].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr')))
 const markRead=id=>setNotifications(list=>list.map(n=>n.id===id?{...n,read:true}:n))
 const markAll=()=>setNotifications(list=>list.map(n=>({...n,read:true})))
 const toggleRule=key=>setRules(current=>({...current,[key]:!current[key]}))
 const ruleItems=[['newCustomer','Yeni müşteri kayıtları','Müşteri oluşturulduğunda bildirim üret.'],['projectUpdates','Proje güncellemeleri','Proje durumu ve teslim tarihi değişikliklerini bildir.'],['supportTickets','Destek talepleri','Yeni talep ve yanıtları bildir.'],['offerChanges','Teklif ve sipariş hareketleri','Teklif durumları ve sipariş dönüşümlerini bildir.']]
 return <div className="admin-activity-center">
  <div className="page-title-row"><div><span className="eyebrow"><i/> SYSTEM / ACTIVITY CENTER</span><h1>Bildirim ve aktivite merkezi</h1><p>Yönetim alanındaki önemli olayları takip edin ve bildirim tercihlerini yönetin.</p></div><Button variant="outline" onClick={markAll}><CheckCircle2 size={15}/> Tümünü okundu işaretle</Button></div>
  <div className="admin-activity-stats"><article><span>Toplam bildirim</span><b>{notifications.length}</b><small>Tüm sistem olayları</small></article><article><span>Okunmamış</span><b>{unread}</b><small>İncelenmeyi bekleyen</small></article><article><span>Aktivite kaydı</span><b>{activities.length}</b><small>Son hareketler</small></article><article><span>Aktif kurallar</span><b>{Object.values(rules).filter(Boolean).length}</b><small>Bildirim tercihleri</small></article></div>
  <div className="admin-activity-layout"><section className="panel-card admin-notification-panel"><div className="admin-activity-panel-head"><div><h3>Bildirimler</h3><p>{rows.length} kayıt · {unread} okunmamış</p></div><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Bildirimlerde ara..." aria-label="Bildirimlerde ara"/></label></div><div className="admin-activity-filter">{['Tümü','Okunmadı','Müşteri','Proje','Destek','Teklif'].map(x=><button type="button" key={x} className={filter===x?'active':''} onClick={()=>setFilter(x)}>{x}</button>)}</div><div className="admin-notification-list">{rows.map(n=><article key={n.id} className={!n.read?'unread':''}><span className="admin-notification-dot"/><div><b>{n.title}</b><small>{n.detail}</small><time>{n.createdAt} · {n.category}</time></div><div className="admin-notification-actions"><button type="button" disabled={n.read} onClick={()=>markRead(n.id)}>{n.read?'Okundu':'Okundu işaretle'}</button><Link to={n.link} onClick={()=>markRead(n.id)}>Kaydı aç <ArrowUpRight size={13}/></Link></div></article>)}{!rows.length&&<div className="admin-activity-empty">Bu filtrede bildirim bulunamadı.</div>}</div></section>
   <div className="admin-activity-side"><section className="panel-card"><div className="admin-activity-panel-head"><div><h3>Bildirim kuralları</h3><p>Hangi olaylarda uyarı üretileceğini seçin.</p></div></div><div className="admin-notification-rules">{ruleItems.map(([key,title,desc])=><label key={key}><span><b>{title}</b><small>{desc}</small></span><input type="checkbox" checked={!!rules[key]} onChange={()=>toggleRule(key)}/></label>)}</div><small className="admin-activity-demo-note">Tercihler bu tarayıcıda saklanır; gerçek e-posta/push bildirimi gönderilmez.</small></section>
    <section className="panel-card admin-activity-feed"><div className="admin-activity-panel-head"><div><h3>Aktivite akışı</h3><p>Son yönetim hareketleri.</p></div></div>{activities.map(a=><article key={a.id}><i/><div><b>{a.title}</b><small>{a.detail} · {a.actor}</small><time>{a.createdAt}</time></div></article>)}</section></div>
  </div>
 </div>
}

function AdminMediaLibrary(){
 const [media,setMedia]=useSharedAdminData('media',mediaSeed)
 const [projects]=useSharedAdminData('projects',projectSeed)
 const [posts]=useSharedAdminData('posts',postSeed)
 const [query,setQuery]=useState('')
 const [folder,setFolder]=useState('Tümü')
 const [kind,setKind]=useState('Tümü')
 const [preview,setPreview]=useState(null)
 const [confirm,setConfirm]=useState(null)
 const [uploadFolder,setUploadFolder]=useState('Marka')
 const [toast,setToast]=useState('')
 const [error,setError]=useState('')
 const folders=['Marka','Projeler','Blog','Diğer']
 const filtered=media.filter(m=>(folder==='Tümü'||m.folder===folder)&&(kind==='Tümü'||(kind==='Görsel'?m.type?.startsWith('image/'):!m.type?.startsWith('image/')))&&[m.name,m.folder,m.type].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr')))
 const totalSize=media.reduce((sum,m)=>sum+(Number(m.size)||0),0)
 const formatSize=size=>size<1024*1024?(size/1024).toFixed(0)+' KB':(size/1024/1024).toFixed(1)+' MB'
 const upload=e=>{
  const file=e.target.files?.[0]
  if(!file)return
  setError('')
  if(file.size>800*1024){setError('Demo kütüphanesinde dosya başına 800 KB sınırı vardır.');e.target.value='';return}
  const finish=dataUrl=>{
   const record={id:'media-'+Date.now(),name:file.name,type:file.type||'application/octet-stream',size:file.size,folder:uploadFolder,uploadedAt:new Date().toISOString().slice(0,10),dataUrl:dataUrl||''}
   setMedia(list=>[record,...list]);setToast('Dosya demo medya kütüphanesine eklendi.');e.target.value=''
  }
  if(file.type.startsWith('image/')){
   const reader=new FileReader()
   reader.onload=()=>finish(typeof reader.result==='string'?reader.result:'')
   reader.onerror=()=>setError('Görsel okunamadı. Lütfen yeniden deneyin.')
   reader.readAsDataURL(file)
  }else finish('')
 }
 const remove=()=>{if(!confirm)return;const linkedProject=projects.find(p=>p.id===confirm.projectId);const linkedPost=posts.find(p=>p.featuredMediaId===confirm.id);if(linkedProject||linkedPost){setError(linkedProject?'Bu dosya bir projeye bağlı. Önce proje detayından kaldırın.':'Bu görsel bir içerikte kullanılıyor. Önce içerikten kaldırın.');setConfirm(null);return}setMedia(list=>list.filter(x=>x.id!==confirm.id));setConfirm(null);setPreview(null);setToast('Medya kaydı silindi.')}
 const isImage=item=>item.type?.startsWith('image/')&&item.dataUrl
 return <div className="admin-media">
  <div className="page-title-row"><div><span className="eyebrow"><i/> ASSETS / MEDIA LIBRARY</span><h1>Medya kütüphanesi</h1><p>Görselleri ve dosyaları klasörlere ayırın, arayın, önizleyin ve içerik üretiminde kullanın.</p></div><div className="admin-media-upload-area"><select value={uploadFolder} onChange={e=>setUploadFolder(e.target.value)} aria-label="Yükleme klasörü">{folders.map(x=><option key={x}>{x}</option>)}</select><label className="btn primary"><Plus size={15}/> Dosya ekle<input type="file" accept="image/*,.pdf,.txt,.doc,.docx" onChange={upload} hidden/></label></div></div>
  <div className="admin-media-stats"><article><span>Toplam dosya</span><b>{media.length}</b><small>Kütüphane öğeleri</small></article><article><span>Görseller</span><b>{media.filter(x=>x.type?.startsWith('image/')).length}</b><small>Görsel varlıklar</small></article><article><span>Diğer dosyalar</span><b>{media.filter(x=>!x.type?.startsWith('image/')).length}</b><small>Dokümanlar ve ekler</small></article><article><span>Demo depolama</span><b>{formatSize(totalSize)}</b><small>Tarayıcı içi örnek veri</small></article></div>
  <section className="panel-card admin-media-panel"><div className="admin-media-toolbar"><div><h3>Dosya arşivi</h3><p>{filtered.length} dosya görüntüleniyor</p></div><div className="admin-media-filters"><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Dosya adı veya tür ara..." aria-label="Medyada ara"/></label><select value={folder} onChange={e=>setFolder(e.target.value)} aria-label="Klasöre göre filtrele"><option>Tümü</option>{folders.map(x=><option key={x}>{x}</option>)}</select><select value={kind} onChange={e=>setKind(e.target.value)} aria-label="Dosya türüne göre filtrele"><option>Tümü</option><option>Görsel</option><option>Dosya</option></select></div></div>
   <div className="admin-media-grid">{filtered.map(item=><article key={item.id} className="admin-media-card"><button type="button" className="admin-media-preview" onClick={()=>setPreview(item)}>{isImage(item)?<img src={item.dataUrl} alt={item.name}/>:<span><FileText size={32}/><small>{item.type?.split('/')[1]?.toUpperCase()||'FILE'}</small></span>}</button><div className="admin-media-card-copy"><b title={item.name}>{item.name}</b><small>{item.folder} · {formatSize(item.size)}</small><small>{item.uploadedAt}</small></div><div className="admin-media-card-actions"><button type="button" onClick={()=>setPreview(item)}><Eye size={14}/> Önizle</button><button type="button" onClick={()=>setConfirm(item)} aria-label={item.name+' sil'}><X size={14}/></button></div></article>)}{!filtered.length&&<div className="admin-media-empty">Bu filtrelerle eşleşen dosya bulunamadı.</div>}</div>
  </section>
  <div className="admin-media-note"><Info size={15}/><span>Dosyalar bu tarayıcıdaki demo depoda saklanır. Görseller 800 KB ile sınırlıdır; PDF ve diğer dokümanlarda yalnızca metadata tutulur. Kalıcı bulut depolama, gerçek dosya erişimi ve CDN için backend/storage entegrasyonu gerekir.</span><Link to="/admin/icerik">İçerik editörüne git <ArrowUpRight size={14}/></Link></div>
  {error&&<div className="inline-alert"><AlertCircle size={15}/>{error}</div>}{toast&&<div className="toast" role="status"><CheckCircle2 size={16}/>{toast}</div>}
  {preview&&<Modal title="Medya ayrıntıları" close={()=>setPreview(null)}><div className="admin-media-detail">{isImage(preview)?<img src={preview.dataUrl} alt={preview.name}/>:<div className="admin-media-file-preview"><FileText size={36}/><b>{preview.name}</b><small>Bu demo kaydında dosya içeriği saklanmamıştır.</small></div>}<dl><div><dt>Dosya adı</dt><dd>{preview.name}</dd></div><div><dt>Tür</dt><dd>{preview.type}</dd></div><div><dt>Boyut</dt><dd>{formatSize(preview.size)}</dd></div><div><dt>Klasör</dt><dd>{preview.folder}</dd></div><div><dt>Eklenme</dt><dd>{preview.uploadedAt}</dd></div></dl><Button className="danger" onClick={()=>setConfirm(preview)}>Dosyayı sil</Button></div></Modal>}
  {confirm&&<Modal title="Medyayı sil" close={()=>setConfirm(null)}><p><b>{confirm.name}</b> kütüphaneden kaldırılacak.</p><div className="admin-media-confirm"><Button variant="outline" onClick={()=>setConfirm(null)}>Vazgeç</Button><Button className="danger" onClick={remove}>Sil</Button></div></Modal>}
 </div>
}

function AdminContentStudio(){
 const [posts,setPosts]=useSharedAdminData('posts',postSeed)
 const [media]=useSharedAdminData('media',mediaSeed)
 const [mediaPicker,setMediaPicker]=useState(false)
 const [query,setQuery]=useState('')
 const [status,setStatus]=useState('Tümü')
 const [editor,setEditor]=useState(false)
 const [preview,setPreview]=useState(null)
 const [confirm,setConfirm]=useState(null)
 const [selected,setSelected]=useState(null)
 const [error,setError]=useState('')
 const [toast,setToast]=useState('')
 const blank={title:'',slug:'',excerpt:'',content:'',category:'Genel',tags:'',status:'Taslak',scheduleAt:'',seoTitle:'',seoDescription:'',featuredMediaId:''}
 const [draft,setDraft]=useState(blank)
 const filtered=posts.filter(p=>(status==='Tümü'||p.status===status)&&[p.title,p.category,p.slug,(p.tags||[]).join(' ')].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr')))
 const slugify=value=>value.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
 const openNew=()=>{setSelected(null);setDraft({...blank});setError('');setEditor(true)}
 const openEdit=p=>{setSelected(p);setDraft({...blank,...p,tags:(p.tags||[]).join(', ')});setError('');setEditor(true)}
 const save=e=>{
  e.preventDefault()
  if(!draft.title.trim()||!draft.content.trim()){setError('Başlık ve içerik alanları zorunludur.');return}
  if(draft.status==='Zamanlandı'&&!draft.scheduleAt){setError('Zamanlanmış yayın için tarih ve saat seçin.');return}
  const record={...draft,title:draft.title.trim(),slug:draft.slug.trim()||slugify(draft.title),tags:draft.tags.split(',').map(x=>x.trim()).filter(Boolean),updatedAt:new Date().toISOString()}
  if(selected){setPosts(list=>list.map(p=>p.id===selected.id?{...p,...record}:p));setToast('İçerik güncellendi.')}
  else{setPosts(list=>[{...record,id:'post-'+Date.now()},...list]);setToast('Yeni içerik taslağı oluşturuldu.')}
  setEditor(false);setError('')
 }
 const remove=()=>{if(!confirm)return;setPosts(list=>list.filter(p=>p.id!==confirm.id));setConfirm(null);setToast('İçerik silindi.')}
 const addFormat=(before,after)=>setDraft(d=>({...d,content:d.content+(d.content?'\n':'')+before+'metin'+after}))
 return <div className="admin-content-studio">
  <div className="page-title-row"><div><span className="eyebrow"><i/> PUBLISHING / CONTENT STUDIO</span><h1>Blog ve içerik editörü</h1><p>İçeriklerinizi taslak, yayın ve zamanlama durumlarıyla yönetin; SEO alanlarını düzenleyin.</p></div><Button onClick={openNew}><Plus size={16}/> İçerik oluştur</Button></div>
  <div className="admin-content-stats"><article><span>Toplam içerik</span><b>{posts.length}</b><small>Yazı ve sayfalar</small></article><article><span>Yayında</span><b>{posts.filter(p=>p.status==='Yayında').length}</b><small>Yayınlanmış içerik</small></article><article><span>Taslak</span><b>{posts.filter(p=>p.status==='Taslak').length}</b><small>Hazırlanan içerikler</small></article><article><span>Zamanlandı</span><b>{posts.filter(p=>p.status==='Zamanlandı').length}</b><small>Planlı yayınlar</small></article></div>
  <section className="panel-card admin-content-panel"><div className="admin-content-toolbar"><div><h3>İçerik arşivi</h3><p>{filtered.length} kayıt görüntüleniyor</p></div><div className="admin-content-filters"><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Başlık, kategori veya etiket ara..." aria-label="İçerikte ara"/></label><select value={status} onChange={e=>setStatus(e.target.value)} aria-label="Yayın durumuna göre filtrele"><option>Tümü</option><option>Taslak</option><option>Yayında</option><option>Zamanlandı</option></select></div></div>
   <div className="admin-content-list">{filtered.map(p=><article key={p.id}><div><span>{p.category} · {p.updatedAt?.slice(0,10)}</span><b>{p.title}</b><small>/{p.slug}</small><p>{p.excerpt}</p></div><em className={'status '+(p.status==='Yayında'?'done':'ongoing')}>{p.status}</em><div className="admin-content-actions"><button type="button" onClick={()=>setPreview(p)} aria-label={p.title+' önizleme'}><Eye size={15}/></button><button type="button" onClick={()=>openEdit(p)} aria-label={p.title+' düzenle'}><MoreHorizontal size={16}/></button><button type="button" onClick={()=>setConfirm(p)} aria-label={p.title+' sil'}><X size={15}/></button></div></article>)}{!filtered.length&&<div className="admin-content-empty">Aramanızla eşleşen içerik bulunamadı.</div>}</div>
  </section>
  <div className="admin-content-note"><Info size={15}/> Bu editörün içerikleri demo depoda saklanır. Gerçek blog yayınlama, zamanlanmış sunucu görevi ve sitemap güncellemesi backend/CMS entegrasyonu gerektirir.</div>
  {toast&&<div className="toast" role="status"><CheckCircle2 size={16}/>{toast}</div>}
  {editor&&<Modal title={selected?'İçeriği düzenle':'Yeni içerik oluştur'} close={()=>setEditor(false)}><form className="admin-content-form" onSubmit={save}><label>Başlık *<input required maxLength="140" value={draft.title} onChange={e=>setDraft(d=>({...d,title:e.target.value,slug:selected?d.slug:slugify(e.target.value)}))} placeholder="İçerik başlığı"/></label><div className="admin-content-form-grid"><label>Slug<input value={draft.slug} onChange={e=>setDraft(d=>({...d,slug:slugify(e.target.value)}))} placeholder="icerik-url-adresi"/></label><label>Kategori<input value={draft.category} onChange={e=>setDraft(d=>({...d,category:e.target.value}))} placeholder="Kategori"/></label><label>Durum<select value={draft.status} onChange={e=>setDraft(d=>({...d,status:e.target.value}))}><option>Taslak</option><option>Yayında</option><option>Zamanlandı</option></select></label>{draft.status==='Zamanlandı'&&<label>Yayın tarihi<input type="datetime-local" value={draft.scheduleAt} onChange={e=>setDraft(d=>({...d,scheduleAt:e.target.value}))}/></label>}</div><label>Kısa açıklama<textarea rows="2" maxLength="240" value={draft.excerpt} onChange={e=>setDraft(d=>({...d,excerpt:e.target.value}))} placeholder="Liste ve arama motoru açıklaması..."/></label><div className="admin-content-editor-head"><b>İçerik gövdesi *</b><div><button type="button" onClick={()=>addFormat('**','**')}>Kalın</button><button type="button" onClick={()=>addFormat('## ','')}>Başlık</button><button type="button" onClick={()=>addFormat('- ','')}>Liste</button></div></div><textarea className="admin-content-body" rows="10" required value={draft.content} onChange={e=>setDraft(d=>({...d,content:e.target.value}))} placeholder="İçeriğinizi yazın..."/><label>Etiketler<input value={draft.tags} onChange={e=>setDraft(d=>({...d,tags:e.target.value}))} placeholder="Yazılım, Teknoloji, AI"/></label><section className="admin-content-featured"><div><b>Kapak görseli</b><small>Medya kütüphanesinden görsel seçin.</small></div>{draft.featuredMediaId&&media.find(m=>m.id===draft.featuredMediaId)?.dataUrl?<img src={media.find(m=>m.id===draft.featuredMediaId).dataUrl} alt="Seçilen kapak görseli"/>:<p>{draft.featuredMediaId?'Seçilen görsel yerel önizleme içermiyor.':'Henüz kapak görseli seçilmedi.'}</p>}<div><Button type="button" variant="outline" onClick={()=>setMediaPicker(true)}>Kütüphaneden seç</Button>{draft.featuredMediaId&&<Button type="button" variant="outline" onClick={()=>setDraft(d=>({...d,featuredMediaId:''}))}>Görseli kaldır</Button>}</div></section><div className="admin-content-seo"><b>SEO ayarları</b><label>SEO başlığı <small>{draft.seoTitle.length}/60</small><input maxLength="60" value={draft.seoTitle} onChange={e=>setDraft(d=>({...d,seoTitle:e.target.value}))} placeholder="Arama sonuçlarında görünecek başlık"/></label><label>SEO açıklaması <small>{draft.seoDescription.length}/160</small><textarea rows="2" maxLength="160" value={draft.seoDescription} onChange={e=>setDraft(d=>({...d,seoDescription:e.target.value}))} placeholder="Arama sonuçlarında görünecek açıklama"/></label></div>{error&&<div className="inline-alert"><AlertCircle size={15}/>{error}</div>}<div className="admin-content-form-actions"><Button type="button" variant="outline" onClick={()=>setEditor(false)}>Vazgeç</Button><Button type="submit"><Check size={15}/> Kaydet</Button></div></form></Modal>}
  {mediaPicker&&<Modal title="Kapak görseli seç" close={()=>setMediaPicker(false)}><div className="admin-content-media-picker">{media.filter(m=>m.type?.startsWith('image/')).map(m=><button type="button" key={m.id} onClick={()=>{setDraft(d=>({...d,featuredMediaId:m.id}));setMediaPicker(false)}}>{m.dataUrl?<img src={m.dataUrl} alt={m.name}/>:<ImageIcon size={24}/>}<span>{m.name}</span></button>)}{!media.some(m=>m.type?.startsWith('image/'))&&<p>Henüz görsel bulunmuyor. Önce Medya Kütüphanesi'nden görsel ekleyin.</p>}</div></Modal>}
  {preview&&<Modal title="İçerik önizlemesi" close={()=>setPreview(null)}><article className="admin-content-preview">{media.find(m=>m.id===preview.featuredMediaId)?.dataUrl&&<img src={media.find(m=>m.id===preview.featuredMediaId).dataUrl} alt={preview.title}/>}<span>{preview.category} · {preview.status}</span><h2>{preview.title}</h2><p>{preview.excerpt}</p><div>{preview.content}</div><small>SEO: {preview.seoTitle||preview.title}</small></article></Modal>}
  {confirm&&<Modal title="İçeriği sil" close={()=>setConfirm(null)}><p><b>{confirm.title}</b> içeriği silinecek.</p><div className="admin-content-form-actions"><Button variant="outline" onClick={()=>setConfirm(null)}>Vazgeç</Button><Button className="danger" onClick={remove}>Sil</Button></div></Modal>}
 </div>
}

function AdminCatalog(){
 const [items,setItems]=useSharedAdminData('catalog',catalogSeed)
 const [type,setType]=useState('Tümü')
 const [query,setQuery]=useState('')
 const [visibility,setVisibility]=useState('Tümü')
 const [editor,setEditor]=useState(false)
 const [selected,setSelected]=useState(null)
 const [confirm,setConfirm]=useState(null)
 const [error,setError]=useState('')
 const [toast,setToast]=useState('')
 const blank={type:'Hizmet',name:'',category:'',price:0,status:'Taslak',tags:[],features:[]}
 const [draft,setDraft]=useState(blank)
 const filtered=items.filter(x=>(type==='Tümü'||x.type===type)&&(visibility==='Tümü'||x.status===visibility)&&[x.name,x.category,(x.tags||[]).join(' ')].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr')))
 const published=items.filter(x=>x.status==='Yayında').length
 const servicesCount=items.filter(x=>x.type==='Hizmet').length
 const productsCount=items.filter(x=>x.type==='Ürün').length
 const openCreate=()=>{setSelected(null);setDraft({...blank});setError('');setEditor(true)}
 const openEdit=x=>{setSelected(x);setDraft({...blank,...x,tags:(x.tags||[]).join(', '),features:(x.features||[]).join('\n')});setError('');setEditor(true)}
 const save=e=>{
  e.preventDefault()
  if(!draft.name.trim()||!draft.category.trim()){setError('Ad ve kategori alanları zorunludur.');return}
  const record={...draft,name:draft.name.trim(),category:draft.category.trim(),price:Math.max(0,Number(draft.price)||0),tags:(Array.isArray(draft.tags)?draft.tags:draft.tags.split(',')).map(x=>x.trim()).filter(Boolean),features:(Array.isArray(draft.features)?draft.features:draft.features.split('\n')).map(x=>x.trim()).filter(Boolean)}
  if(selected){setItems(list=>list.map(x=>x.id===selected.id?{...x,...record}:x));setToast('Katalog kaydı güncellendi.')}
  else{setItems(list=>[{...record,id:'catalog-'+Date.now()},...list]);setToast('Yeni katalog kaydı oluşturuldu.')}
  setEditor(false);setError('')
 }
 const toggleVisibility=x=>setItems(list=>list.map(item=>item.id===x.id?{...item,status:item.status==='Yayında'?'Taslak':'Yayında'}:item))
 const remove=()=>{if(!confirm)return;setItems(list=>list.filter(x=>x.id!==confirm.id));setConfirm(null);setToast('Katalog kaydı silindi.')}
 const moneyValue=n=>n?new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0}).format(n):'Özel fiyatlandırma'
 return <div className="admin-catalog">
  <div className="page-title-row"><div><span className="eyebrow"><i/> CATALOG / SERVICES & PRODUCTS</span><h1>Hizmet ve ürün yönetimi</h1><p>Hizmetlerinizi, ürün paketlerinizi, fiyatlandırma ve yayın görünürlüğünü düzenleyin.</p></div><Button onClick={openCreate}><Plus size={16}/> Yeni kayıt</Button></div>
  <div className="admin-catalog-stats"><article><span>Toplam kayıt</span><b>{items.length}</b><small>Katalog varlıkları</small></article><article><span>Hizmetler</span><b>{servicesCount}</b><small>Hizmet portföyü</small></article><article><span>Ürünler</span><b>{productsCount}</b><small>Dijital ürünler</small></article><article><span>Yayında</span><b>{published}</b><small>Görünür katalog öğeleri</small></article></div>
  <section className="panel-card admin-catalog-panel"><div className="admin-catalog-toolbar"><div><h3>Katalog</h3><p>{filtered.length} kayıt listeleniyor</p></div><div className="admin-catalog-filters"><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Hizmet veya ürün ara..." aria-label="Katalogda ara"/></label><select value={type} onChange={e=>setType(e.target.value)} aria-label="Kayıt türü"><option>Tümü</option><option>Hizmet</option><option>Ürün</option></select><select value={visibility} onChange={e=>setVisibility(e.target.value)} aria-label="Yayın durumu"><option>Tümü</option><option>Yayında</option><option>Taslak</option></select></div></div>
   <div className="admin-catalog-grid">{filtered.map(item=><article key={item.id} className="admin-catalog-card"><div className="admin-catalog-card-top"><span>{item.type}</span><em className={item.status==='Yayında'?'published':'draft'}>{item.status}</em></div><h3>{item.name}</h3><small>{item.category}</small><b className="admin-catalog-price">{moneyValue(item.price)}</b><div className="admin-catalog-tags">{(item.tags||[]).map(tag=><span key={tag}>{tag}</span>)}</div><ul>{(item.features||[]).slice(0,3).map(feature=><li key={feature}><Check size={13}/>{feature}</li>)}</ul><div className="admin-catalog-actions"><button type="button" onClick={()=>openEdit(item)}>Düzenle</button><button type="button" onClick={()=>toggleVisibility(item)}>{item.status==='Yayında'?'Taslağa al':'Yayınla'}</button><button type="button" onClick={()=>setConfirm(item)} aria-label={item.name+' sil'}><X size={14}/></button></div></article>)}{!filtered.length&&<div className="admin-catalog-empty">Aramanızla eşleşen katalog kaydı bulunamadı.</div>}</div>
  </section>
  <div className="admin-catalog-note"><Info size={15}/> Yayın durumu bu prototipin katalog kaydını etkiler. Canlı web sitesi içeriklerine yayınlama için CMS/backend bağlantısı gerekir.</div>
  {toast&&<div className="toast" role="status"><CheckCircle2 size={16}/>{toast}</div>}
  {editor&&<Modal title={selected?'Katalog kaydını düzenle':'Yeni hizmet veya ürün'} close={()=>setEditor(false)}><form className="admin-catalog-form" onSubmit={save}><div className="admin-catalog-form-grid"><label>Tür<select value={draft.type} onChange={e=>setDraft(d=>({...d,type:e.target.value}))}><option>Hizmet</option><option>Ürün</option></select></label><label>Yayın durumu<select value={draft.status} onChange={e=>setDraft(d=>({...d,status:e.target.value}))}><option>Taslak</option><option>Yayında</option></select></label><label>Ad *<input required maxLength="100" value={draft.name} onChange={e=>setDraft(d=>({...d,name:e.target.value}))} placeholder="Kayıt adı"/></label><label>Kategori *<input required maxLength="60" value={draft.category} onChange={e=>setDraft(d=>({...d,category:e.target.value}))} placeholder="Kategori"/></label><label>Fiyat (₺)<input type="number" min="0" value={draft.price} onChange={e=>setDraft(d=>({...d,price:e.target.value}))}/></label><label>Etiketler<input value={Array.isArray(draft.tags)?draft.tags.join(', '):draft.tags} onChange={e=>setDraft(d=>({...d,tags:e.target.value}))} placeholder="React, SaaS, AI"/></label></div><label>Özellikler (her satıra bir özellik)<textarea rows="4" value={Array.isArray(draft.features)?draft.features.join('\n'):draft.features} onChange={e=>setDraft(d=>({...d,features:e.target.value}))} placeholder="Özellik 1&#10;Özellik 2"/></label>{error&&<div className="inline-alert"><AlertCircle size={15}/>{error}</div>}<div className="admin-catalog-form-actions"><Button type="button" variant="outline" onClick={()=>setEditor(false)}>Vazgeç</Button><Button type="submit"><Check size={15}/> Kaydet</Button></div></form></Modal>}
  {confirm&&<Modal title="Katalog kaydını sil" close={()=>setConfirm(null)}><p><b>{confirm.name}</b> kaydı silinecek.</p><div className="admin-catalog-form-actions"><Button variant="outline" onClick={()=>setConfirm(null)}>Vazgeç</Button><Button className="danger" onClick={remove}>Sil</Button></div></Modal>}
 </div>
}

function AdminOffers(){
 const [offers,setOffers]=useSharedAdminData('offers',offerSeed)
 const [orders,setOrders]=useSharedAdminData('orders',[])
 const [projectsData,setProjects]=useSharedAdminData('projects',projectSeed)
 const [customers,setCustomers]=useSharedAdminData('customers',customerSeed)
 const [activity,setActivity]=useSharedAdminData('activity',activitySeed)
 const [query,setQuery]=useState('')
 const [status,setStatus]=useState('Tümü')
 const [selected,setSelected]=useState(null)
 const [editor,setEditor]=useState(false)
 const [error,setError]=useState('')
 const [toast,setToast]=useState('')
 const [draft,setDraft]=useState({customerId:'nova',title:'',status:'Taslak',validUntil:'2027-01-15',notes:'',items:[{name:'',qty:1,unitPrice:0}]})
 const states=['Taslak','Gönderildi','Kabul edildi','Reddedildi','Süresi doldu']
 const contractStates=['Hazırlanıyor','İmzaya gönderildi','İmzalandı','Gerekli değil']
 const total=o=>(o.items||[]).reduce((sum,item)=>sum+(Number(item.qty)||0)*(Number(item.unitPrice)||0),0)
 const moneyValue=n=>new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0}).format(n||0)
 const customerName=id=>customers.find(c=>c.id===id)?.name||'Müşteri kaydı bulunamadı'
 const availableCustomers=customers.filter(c=>c.status!=='Arşivlendi')
 const filtered=offers.filter(o=>(status==='Tümü'||o.status===status)&&[o.number,o.title,customerName(o.customerId)].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr')))
 const openNew=()=>{setSelected(null);setDraft({customerId:availableCustomers[0]?.id||'',title:'',status:'Taslak',validUntil:'2027-01-15',notes:'',items:[{name:'',qty:1,unitPrice:0}]});setError('');setEditor(true)}
 const openEdit=o=>{setSelected(o);setDraft({...o,items:(o.items||[]).map(x=>({...x}))});setError('');setEditor(true)}
 const updateItem=(index,key,value)=>setDraft(d=>({...d,items:d.items.map((item,i)=>i===index?{...item,[key]:value}:item)}))
 const saveOffer=e=>{
  e.preventDefault()
  if(!draft.title.trim()){setError('Teklif başlığı zorunludur.');return}
  if(!draft.customerId||!customers.some(c=>c.id===draft.customerId)){setError('Geçerli bir müşteri seçin.');return}
  const linkedCustomer=customers.find(c=>c.id===draft.customerId)
  if(linkedCustomer.status==='Arşivlendi'&&(!selected||selected.customerId!==draft.customerId)){setError('Arşivlenmiş müşteriye yeni teklif bağlanamaz. Önce müşteriyi yeniden aktifleştirin.');return}
  if(!draft.items.length||draft.items.some(x=>!x.name.trim()||Number(x.qty)<1||Number(x.unitPrice)<0)){setError('Her teklif kalemi için açıklama, adet ve geçerli tutar girin.');return}
  const record={...draft,title:draft.title.trim(),items:draft.items.map(x=>({...x,qty:Number(x.qty),unitPrice:Number(x.unitPrice)})),updatedAt:new Date().toISOString()}
  if(selected){setOffers(list=>list.map(o=>o.id===selected.id?{...o,...record}:o));setToast('Teklif güncellendi.')}
  else{const id='offer-'+Date.now();setOffers(list=>[{...record,id,number:'TKL-'+new Date().getFullYear()+'-'+String(list.length+19).padStart(3,'0'),createdAt:new Date().toISOString().slice(0,10)},...list]);setToast('Teklif taslağı oluşturuldu.')}
  setEditor(false);setError('')
 }
 const updateStatus=(o,next)=>{setOffers(list=>list.map(x=>x.id===o.id?{...x,status:next}:x));setSelected(current=>current?.id===o.id?{...current,status:next}:current);addAdminNotification('offerChanges','Teklif','Teklif durumu güncellendi',o.number+' · '+next,'/admin/teklifler');setToast('Teklif durumu güncellendi.')}
 const updateContractStatus=(order,next)=>{setOrders(list=>list.map(item=>item.id===order.id?{...item,contractStatus:next,contractUpdatedAt:new Date().toISOString()}:item));setActivity(list=>[{id:'act-contract-'+order.id+'-'+next,title:'Sözleşme durumu güncellendi',detail:order.number+' · '+next,actor:'Yönetim',createdAt:'Şimdi',category:'Sipariş',customerId:order.customerId,offerId:order.offerId,orderId:order.id},...list].slice(0,100));setToast('Sözleşme durumu güncellendi.')}
 const convertToOrder=o=>{
  if(o.status!=='Kabul edildi')return
  const existingOrder=orders.find(x=>x.offerId===o.id)
  if(existingOrder){setToast('Bu teklif daha önce siparişe dönüştürülmüş.');return}
  const orderId='order-'+o.id
  const order={id:orderId,offerId:o.id,number:'SIP-'+new Date().getFullYear()+'-'+String(orders.length+1).padStart(3,'0'),customerId:o.customerId,title:o.title,total:total(o),status:'Onaylandı',contractStatus:'Hazırlanıyor',createdAt:new Date().toISOString().slice(0,10)}
  setOrders(list=>list.some(x=>x.offerId===o.id)?list:[order,...list])
  setActivity(list=>[{id:'act-ntf-order-'+o.id,title:'Sipariş oluşturuldu',detail:o.number+' · '+o.title,actor:'Yönetim',createdAt:'Şimdi',category:'Sipariş',customerId:o.customerId,offerId:o.id,orderId},...list].slice(0,100))
  addAdminNotification('offerChanges','Sipariş','Teklif siparişe dönüştürüldü',o.number+' · '+o.title,'/admin/teklifler','order-'+o.id)
  setToast('Teklif sipariş kaydına dönüştürüldü.')
 }
 const convertToProject=o=>{
  if(o.status!=='Kabul edildi')return
  const orderId='order-'+o.id
  const existingProject=projectsData.find(p=>p.offerId===o.id)
  const customer=customers.find(c=>c.id===o.customerId)
  if(!existingProject&&(!customer||customer.status==='Arşivlendi')){setToast('Arşivlenmiş veya bulunamayan müşteri için yeni proje oluşturulamaz. Müşteriyi aktifleştirin.');return}
  const existingOrder=orders.find(x=>x.offerId===o.id)
  if(!existingOrder){
   const order={id:orderId,offerId:o.id,number:'SIP-'+new Date().getFullYear()+'-'+String(orders.length+1).padStart(3,'0'),customerId:o.customerId,title:o.title,total:total(o),status:'Onaylandı',contractStatus:'Hazırlanıyor',createdAt:new Date().toISOString().slice(0,10)}
   setOrders(list=>list.some(x=>x.offerId===o.id)?list:[order,...list])
  }
  if(existingProject){
   setProjects(list=>list.map(p=>p.id===existingProject.id?{...p,offerId:o.id,orderId:p.orderId||orderId}:p))
   setToast('İlişkili proje zaten mevcut; teklif ve sipariş bağlantısı eşitlendi.')
   return
  }
  const projectId='project-offer-'+o.id
  const project={id:projectId,offerId:o.id,orderId,name:o.title,client:customer.name,customerId:o.customerId,status:'Planlandı',progress:0,dueDate:o.validUntil,owner:'Proje ekibi',priority:'Orta',description:'Kabul edilen '+o.number+' teklifinden oluşturuldu.'}
  setProjects(list=>list.some(p=>p.offerId===o.id)?list:[project,...list])
  setCustomers(list=>list.map(c=>c.id===o.customerId?{...c,projects:[...new Set([...(c.projects||[]),o.title])]}:c))
  setActivity(list=>list.some(item=>item.id==='act-ntf-project-'+o.id)?list:[{id:'act-ntf-project-'+o.id,title:'Proje oluşturuldu',detail:o.number+' · '+o.title,actor:'Yönetim',createdAt:'Şimdi',category:'Proje',customerId:o.customerId,offerId:o.id,orderId,projectId},...list].slice(0,100))
  addAdminNotification('projectUpdates','Proje','Kabul edilen tekliften proje oluşturuldu',o.number+' · '+o.title,'/admin/projeler','project-'+o.id)
  setToast('Teklif, sipariş ve proje kayıtları birbirine bağlandı.')
 }
 const accepted=offers.filter(o=>o.status==='Kabul edildi')
 const pending=offers.filter(o=>o.status==='Gönderildi')
 const draftCount=offers.filter(o=>o.status==='Taslak').length
 const acceptedValue=accepted.reduce((sum,o)=>sum+total(o),0)
 return <div className="admin-offers">
  <div className="page-title-row"><div><span className="eyebrow"><i/> COMMERCIAL / QUOTES & ORDERS</span><h1>Teklif ve sipariş yönetimi</h1><p>Teklifleri hazırlayın, durumlarını takip edin ve kabul edilen işleri siparişe veya projeye dönüştürün.</p></div><Button onClick={openNew}><Plus size={16}/> Teklif oluştur</Button></div>
  <div className="admin-offer-stats"><article><span>Toplam teklifler</span><b>{offers.length}</b><small>Tüm durumlar</small></article><article><span>Yanıt bekleyen</span><b>{pending.length}</b><small>Gönderilmiş teklifler</small></article><article><span>Taslaklar</span><b>{draftCount}</b><small>Henüz gönderilmedi</small></article><article><span>Kabul edilen tutar</span><b>{moneyValue(acceptedValue)}</b><small>Demo teklif toplamı</small></article></div>
  <section className="panel-card admin-offer-workspace"><div className="admin-offer-toolbar"><div><h3>Teklif kayıtları</h3><p>{filtered.length} kayıt listeleniyor · {orders.length} sipariş</p></div><div className="admin-offer-controls"><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Teklif veya müşteri ara..." aria-label="Teklif ara"/></label><select value={status} onChange={e=>setStatus(e.target.value)} aria-label="Teklif durumuna göre filtrele"><option>Tümü</option>{states.map(x=><option key={x}>{x}</option>)}</select></div></div>
   <div className="admin-offer-list">{filtered.map(o=><article key={o.id} className="admin-offer-row"><div className="admin-offer-number"><span>{o.number}</span><b>{o.title}</b><small>{customerName(o.customerId)} · {o.createdAt||'Tarih yok'}</small></div><div className="admin-offer-total"><small>TEKLİF TOPLAMI</small><b>{moneyValue(total(o))}</b></div><div className="admin-offer-status"><select value={o.status} onChange={e=>updateStatus(o,e.target.value)} aria-label={o.number+' durumunu değiştir'}>{states.map(x=><option key={x}>{x}</option>)}</select><small>Son geçerlilik: {o.validUntil||'—'}</small></div><div className="admin-offer-actions"><button type="button" onClick={()=>setSelected(o)} aria-label={o.number+' detaylarını aç'}><Eye size={15}/></button><button type="button" onClick={()=>openEdit(o)} aria-label={o.number+' düzenle'}><MoreHorizontal size={16}/></button></div></article>)}{!filtered.length&&<div className="admin-offer-empty">Aramanızla eşleşen teklif bulunamadı.</div>}</div>
  </section>
  <section className="panel-card admin-order-panel"><div><span className="eyebrow"><i/> ORDER REGISTER</span><h3>Sipariş ve sözleşme takibi</h3><p>{orders.length} sipariş · Sözleşme hazırlık ve imza durumları.</p></div>{orders.length?<div className="admin-order-list">{orders.map(o=><article key={o.id}><span>{o.number}</span><b>{o.title}</b><small>{customerName(o.customerId)}</small><strong>{moneyValue(o.total)}</strong><em>{o.status}</em><label className="admin-order-contract"><small>SÖZLEŞME</small><select aria-label={o.number+' sözleşme durumu'} value={o.contractStatus||'Hazırlanıyor'} onChange={e=>updateContractStatus(o,e.target.value)}>{contractStates.map(x=><option key={x}>{x}</option>)}</select></label></article>)}</div>:<div className="admin-offer-empty">Henüz sipariş kaydı yok. Kabul edilen bir teklifi siparişe dönüştürebilirsiniz.</div>}</section>
  <div className="admin-offer-disclaimer"><Info size={15}/> Teklif, sipariş ve tutarlar yalnızca bu tarayıcıdaki demo verileridir. PDF/sözleşme çıktısı, e-posta gönderimi, faturalama ve tahsilat gerçek servis entegrasyonu gerektirir.</div>
  {toast&&<div className="toast" role="status" aria-live="polite"><CheckCircle2 size={16}/>{toast}</div>}
  {selected&&!editor&&<Modal title="Teklif detayları" close={()=>setSelected(null)}><div className="admin-offer-detail admin-offer-printable"><div className="admin-offer-print-brand"><img src="/kizil-dev-logo.png" alt=""/><span>kızıl.dev</span><small>FİKİRDEN TEKNOLOJİYE.</small></div><div className="admin-offer-print-heading"><small>TEKLİF BELGESİ · {selected.number}</small><h2>{selected.title}</h2><p>{customerName(selected.customerId)}</p><div><span>Düzenlenme: {selected.createdAt||'—'}</span><span>Geçerlilik: {selected.validUntil||'—'}</span><span>Durum: {selected.status}</span></div><p className="admin-offer-print-contact">{customers.find(c=>c.id===selected.customerId)?.contact||''}{customers.find(c=>c.id===selected.customerId)?.email?' · '+customers.find(c=>c.id===selected.customerId).email:''}{customers.find(c=>c.id===selected.customerId)?.phone?' · '+customers.find(c=>c.id===selected.customerId).phone:''}</p></div><div className="admin-offer-detail-items">{(selected.items||[]).map((x,i)=><div key={i}><span>{x.name} × {x.qty}</span><b>{moneyValue(x.qty*x.unitPrice)}</b></div>)}</div><div className="admin-offer-detail-total"><span>Genel toplam</span><b>{moneyValue(total(selected))}</b></div>{selected.notes&&<p className="muted">{selected.notes}</p>}<p className="admin-offer-print-footnote">Bu çıktı, kızıl.dev frontend prototipinde oluşturulmuş demo teklif belgesidir. Resmî sözleşme veya tahsilat belgesi değildir.</p><div className="admin-offer-detail-actions no-print"><Button variant="outline" onClick={()=>window.print()}><Download size={15}/> PDF olarak kaydet / yazdır</Button><Button variant="outline" onClick={()=>{setSelected(null);openEdit(selected)}}>Teklifi düzenle</Button><Button variant="outline" onClick={()=>convertToOrder(selected)} disabled={selected.status!=='Kabul edildi'}>Siparişe dönüştür</Button><Button onClick={()=>convertToProject(selected)} disabled={selected.status!=='Kabul edildi'}>Projeye dönüştür</Button></div></div></Modal>}
  {editor&&<Modal title={selected?'Teklifi düzenle':'Yeni teklif oluştur'} close={()=>setEditor(false)}><form className="admin-offer-form" onSubmit={saveOffer}><label>Teklif başlığı *<input required maxLength="120" value={draft.title} onChange={e=>setDraft(d=>({...d,title:e.target.value}))} placeholder="Örn. Kurumsal web projesi"/></label><div className="admin-offer-form-grid"><label>Müşteri *<select required value={draft.customerId} onChange={e=>setDraft(d=>({...d,customerId:e.target.value}))}>{customers.filter(c=>c.status!=='Arşivlendi'||c.id===draft.customerId).map(c=><option key={c.id} value={c.id}>{c.name}{c.status==='Arşivlendi'?' · Arşivlenmiş kayıt':''}</option>)}</select></label><label>Durum<select value={draft.status} onChange={e=>setDraft(d=>({...d,status:e.target.value}))}>{states.map(x=><option key={x}>{x}</option>)}</select></label><label>Geçerlilik tarihi<input type="date" value={draft.validUntil} onChange={e=>setDraft(d=>({...d,validUntil:e.target.value}))}/></label></div><div className="admin-offer-items-head"><b>Teklif kalemleri</b><button type="button" onClick={()=>setDraft(d=>({...d,items:[...d.items,{name:'',qty:1,unitPrice:0}]}))}><Plus size={14}/> Kalem ekle</button></div>{draft.items.map((item,i)=><div className="admin-offer-item" key={i}><label>Açıklama<input required value={item.name} onChange={e=>updateItem(i,'name',e.target.value)} placeholder="Hizmet veya ürün"/></label><label>Adet<input required type="number" min="1" value={item.qty} onChange={e=>updateItem(i,'qty',e.target.value)}/></label><label>Birim fiyat (₺)<input required type="number" min="0" value={item.unitPrice} onChange={e=>updateItem(i,'unitPrice',e.target.value)}/></label><button type="button" disabled={draft.items.length===1} onClick={()=>setDraft(d=>({...d,items:d.items.filter((_,j)=>j!==i)}))} aria-label={'Kalem '+(i+1)+' sil'}>×</button></div>)}<label>Notlar<textarea rows="2" maxLength="600" value={draft.notes} onChange={e=>setDraft(d=>({...d,notes:e.target.value}))} placeholder="Teklif koşulları ve notları..."/></label><div className="admin-offer-form-total"><span>Toplam teklif</span><b>{moneyValue(total(draft))}</b></div>{error&&<div className="inline-alert"><AlertCircle size={15}/>{error}</div>}<div className="admin-offer-form-actions"><Button type="button" variant="outline" onClick={()=>setEditor(false)}>Vazgeç</Button><Button type="submit"><Check size={15}/> Kaydet</Button></div></form></Modal>}
 </div>
}

function AdminProjects(){
 const [items,setItems]=useSharedAdminData('projects',projectSeed)
 const [customers,setCustomers]=useSharedAdminData('customers',customerSeed)
 const availableCustomers=customers.filter(c=>c.status!=='Arşivlendi')
 const [media,setMedia]=useSharedAdminData('media',mediaSeed)
 const [activity,setActivity]=useSharedAdminData('activity',activitySeed)
 const [detail,setDetail]=useState(null)
 const [query,setQuery]=useState('')
 const [status,setStatus]=useState('Tümü')
 const [view,setView]=useState('board')
 const [editor,setEditor]=useState(false)
 const [selected,setSelected]=useState(null)
 const [confirm,setConfirm]=useState(null)
 const [error,setError]=useState('')
 const [toast,setToast]=useState('')
 const blank={name:'',customerId:customers.find(c=>c.status!=='Arşivlendi')?.id||'',status:'Planlandı',progress:0,dueDate:'2027-01-15',owner:'Proje ekibi',priority:'Orta',description:''}
 const [draft,setDraft]=useState(blank)
 const filtered=items.filter(p=>(status==='Tümü'?p.status!=='Arşivlendi':p.status===status)&&[p.name,p.client,p.owner,p.priority].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr')))
 const lanes=[{name:'Planlandı',tone:'planned'},{name:'Devam ediyor',tone:'active'},{name:'İncelemede',tone:'review'},{name:'Tamamlandı',tone:'done'},{name:'Arşivlendi',tone:'archived'}]
 const activeProjects=items.filter(p=>p.status!=='Arşivlendi')
 const activeCount=activeProjects.filter(p=>p.status==='Devam ediyor').length
 const reviewCount=activeProjects.filter(p=>p.status==='İncelemede').length
 const avg=activeProjects.length?Math.round(activeProjects.reduce((n,p)=>n+Number(p.progress||0),0)/activeProjects.length):0
 const openCreate=()=>{setSelected(null);setDraft({...blank,customerId:availableCustomers[0]?.id||''});setError('');setEditor(true)}
 const openEdit=p=>{setSelected(p);setDraft({...blank,...p});setError('');setEditor(true)}
 const logProjectActivity=(projectId,title,description)=>setActivity(list=>[{id:'act-'+Date.now(),title,detail:description,actor:'Yönetim',createdAt:'Şimdi',category:'Proje',projectId},...list].slice(0,100))
 const openProjectDetail=p=>setDetail(p)
 const uploadProjectFile=e=>{
  const file=e.target.files?.[0]
  if(!file||!detail)return
  if(file.size>800*1024){setToast('Dosya başına 800 KB demo sınırı vardır.');e.target.value='';return}
  const finish=dataUrl=>{
   const record={id:'media-'+Date.now(),name:file.name,type:file.type||'application/octet-stream',size:file.size,folder:'Projeler',projectId:detail.id,uploadedAt:new Date().toISOString().slice(0,10),dataUrl:dataUrl||''}
   setMedia(list=>[record,...list]);logProjectActivity(detail.id,'Proje dosyası eklendi',file.name);setToast('Dosya proje arşivine eklendi.');e.target.value=''
  }
  if(file.type.startsWith('image/')){const reader=new FileReader();reader.onload=()=>finish(typeof reader.result==='string'?reader.result:'');reader.onerror=()=>setToast('Dosya okunamadı. Tekrar deneyin.');reader.readAsDataURL(file)}else finish('')
 }
 const removeProjectFile=file=>{setMedia(list=>list.filter(x=>x.id!==file.id));logProjectActivity(detail.id,'Proje dosyası kaldırıldı',file.name);setToast('Proje dosyası kaldırıldı.')}
 const syncCustomerProjects=(oldId,newId,name)=>{
  setCustomers(list=>list.map(c=>{
   let next=Array.isArray(c.projects)?[...c.projects]:[]
   if(oldId===c.id&&oldId!==newId)next=next.filter(x=>x!==name)
   if(newId===c.id&&!next.includes(name))next.push(name)
   return {...c,projects:next}
  }))
 }
 const saveProject=e=>{
  e.preventDefault()
  if(!draft.name.trim()){setError('Proje adı zorunludur.');return}
  if(!draft.customerId||!customers.some(c=>c.id===draft.customerId)){setError('Geçerli bir müşteri seçin.');return}
  const customer=customers.find(c=>c.id===draft.customerId)
  if(customer.status==='Arşivlendi'&&(!selected||selected.customerId!==draft.customerId)){setError('Arşivlenmiş müşteriye yeni proje bağlanamaz. Önce müşteriyi yeniden aktifleştirin.');return}
  const record={...draft,name:draft.name.trim(),client:customer.name,progress:Math.max(0,Math.min(100,Number(draft.progress)||0))}
  if(selected){setItems(list=>list.map(p=>p.id===selected.id?{...p,...record}:p));syncCustomerProjects(selected.customerId,draft.customerId,selected.name);if(selected.name!==record.name){setCustomers(list=>list.map(c=>({...c,projects:(c.projects||[]).map(x=>x===selected.name&&c.id===draft.customerId?record.name:x)})))}logProjectActivity(selected.id,'Proje bilgileri güncellendi',record.name);addAdminNotification('projectUpdates','Proje','Proje bilgileri güncellendi',record.name,'/admin/projeler');setToast('Proje bilgileri güncellendi.')}
  else{const id='project-'+Date.now();setItems(list=>[{...record,id},...list]);syncCustomerProjects(null,draft.customerId,record.name);logProjectActivity(id,'Yeni proje oluşturuldu',record.name);addAdminNotification('projectUpdates','Proje','Yeni proje oluşturuldu',record.name,'/admin/projeler');setToast('Yeni proje oluşturuldu.')}
  setEditor(false);setError('')
 }
 const removeProject=()=>{
  if(!confirm)return
  setItems(list=>list.map(p=>p.id===confirm.id?{...p,status:'Arşivlendi',archivedAt:new Date().toISOString()}:p))
  logProjectActivity(confirm.id,'Proje arşivlendi',confirm.name+' · Dosyalar ve geçmiş korundu.')
  addAdminNotification('projectUpdates','Proje','Proje arşivlendi',confirm.name,'/admin/projeler','project-archive-'+confirm.id)
  setConfirm(null);setToast('Proje arşivlendi. Dosyalar, müşteri bağlantısı ve aktivite geçmişi korundu.')
 }
 const changeStatus=(p,next)=>{setItems(list=>list.map(x=>x.id===p.id?{...x,status:next}:x));if(p.status!==next){logProjectActivity(p.id,'Proje durumu güncellendi',p.name+' · '+next);addAdminNotification('projectUpdates','Proje','Proje durumu güncellendi',p.name+' · '+next,'/admin/projeler')}}
 const formatDate=value=>{if(!value)return 'Tarih yok';const d=new Date(value);return Number.isNaN(d.getTime())?value:d.toLocaleDateString('tr-TR',{day:'2-digit',month:'short',year:'numeric'})}
 return <div className="admin-projects">
  <div className="page-title-row"><div><span className="eyebrow"><i/> DELIVERY / PROJECT CONTROL</span><h1>Proje yönetimi</h1><p>Projeleri, ekip sorumluluklarını, teslim tarihlerini ve ilerlemeyi tek panoda yönetin.</p></div><Button onClick={openCreate}><Plus size={16}/> Proje oluştur</Button></div>
  <div className="admin-project-stats"><article><span>Toplam proje</span><b>{activeProjects.length}</b><small>Arşivlenmemiş projeler</small></article><article><span>Devam eden</span><b>{activeCount}</b><small>Aktif geliştirme</small></article><article><span>İncelemede</span><b>{reviewCount}</b><small>Kontrol bekleyen</small></article><article><span>Ortalama ilerleme</span><b>%{avg}</b><small>Portföy genelinde</small></article></div>
  <section className="panel-card admin-project-workspace">
   <div className="admin-project-toolbar"><div><h3>Proje portföyü</h3><p>{filtered.length} proje görüntüleniyor</p></div><div className="admin-project-controls"><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Proje, müşteri veya ekip ara..." aria-label="Projelerde ara"/></label><select aria-label="Proje durumuna göre filtrele" value={status} onChange={e=>setStatus(e.target.value)}><option>Tümü</option>{lanes.map(x=><option key={x.name}>{x.name}</option>)}</select><div className="admin-project-view"><button type="button" className={view==='board'?'active':''} onClick={()=>setView('board')}>Pano</button><button type="button" className={view==='list'?'active':''} onClick={()=>setView('list')}>Liste</button></div></div></div>
   {view==='board'?<div className="admin-project-board">{lanes.map(lane=><section className="admin-project-lane" key={lane.name}><header><span className={'admin-project-lane-dot '+lane.tone}/><b>{lane.name}</b><small>{filtered.filter(p=>p.status===lane.name).length}</small></header>{filtered.filter(p=>p.status===lane.name).map(p=><article className="admin-project-card" key={p.id}><div className="admin-project-card-top"><span>{p.priority} öncelik</span><button type="button" onClick={()=>openEdit(p)} aria-label={p.name+' düzenle'}><MoreHorizontal size={16}/></button><button type="button" onClick={()=>openProjectDetail(p)} aria-label={p.name+' dosya ve geçmişi'}><FolderOpen size={15}/></button></div><button type="button" className="admin-project-card-title" onClick={()=>openEdit(p)}>{p.name}</button><small className="admin-project-card-client">{p.client||customers.find(c=>c.id===p.customerId)?.name||'Müşteri yok'}</small><div className="admin-project-card-progress"><div><span>İlerleme</span><b>%{p.progress}</b></div><i><span style={{width:p.progress+'%'}}/></i></div><div className="admin-project-card-meta"><span><Users size={12}/>{p.owner}</span><span><CalendarDays size={12}/>{formatDate(p.dueDate)}</span></div><select aria-label={p.name+' durumunu değiştir'} value={p.status} onChange={e=>changeStatus(p,e.target.value)}>{lanes.map(x=><option key={x.name}>{x.name}</option>)}</select></article>)}{!filtered.some(p=>p.status===lane.name)&&<div className="admin-project-lane-empty">Bu aşamada proje yok.</div>}</section>)}</div>:<div className="admin-project-table-wrap"><table className="admin-project-table"><thead><tr><th>Proje</th><th>Müşteri</th><th>Sorumlu</th><th>Teslim</th><th>İlerleme</th><th>Durum</th><th/></tr></thead><tbody>{filtered.map(p=><tr key={p.id}><td><button type="button" onClick={()=>openEdit(p)}>{p.name}</button></td><td>{p.client}</td><td>{p.owner}</td><td>{formatDate(p.dueDate)}</td><td>%{p.progress}</td><td><select value={p.status} onChange={e=>changeStatus(p,e.target.value)}>{lanes.map(x=><option key={x.name}>{x.name}</option>)}</select></td><td><button type="button" onClick={()=>openProjectDetail(p)} aria-label={p.name+' dosya ve geçmişi'}><FolderOpen size={15}/></button><button type="button" onClick={()=>openEdit(p)} aria-label={p.name+' düzenle'}><MoreHorizontal size={16}/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="admin-project-lane-empty">Aramanızla eşleşen proje bulunamadı.</div>}</div>}
  </section>
  <div className="admin-project-footer"><span><Info size={15}/> Proje dosyaları ve aktivite geçmişi bu tarayıcıdaki demo depoda saklanır; kalıcı dosya depolama, gerçek ekip ataması ve otomatik zaman çizelgesi senkronizasyonu backend entegrasyonu gerektirir.</span><div><Link to="/admin/gorevler">Görev yönetimi <ArrowUpRight size={14}/></Link><Link to="/admin/cizelge">Zaman çizelgesi <ArrowUpRight size={14}/></Link></div></div>
  {toast&&<div className="toast" role="status" aria-live="polite"><CheckCircle2 size={16}/>{toast}</div>}
  {editor&&<Modal title={selected?'Projeyi düzenle':'Yeni proje oluştur'} close={()=>setEditor(false)}><form className="admin-project-form" onSubmit={saveProject}><div className="admin-project-form-grid"><label>Proje adı *<input required maxLength="120" value={draft.name} onChange={e=>setDraft(d=>({...d,name:e.target.value}))} placeholder="Proje adı"/></label><label>Müşteri *<select required value={draft.customerId} onChange={e=>setDraft(d=>({...d,customerId:e.target.value}))}>{customers.filter(c=>c.status!=='Arşivlendi'||c.id===draft.customerId).map(c=><option key={c.id} value={c.id}>{c.name}{c.status==='Arşivlendi'?' · Arşivlenmiş kayıt':''}</option>)}</select></label><label>Proje durumu<select value={draft.status} onChange={e=>setDraft(d=>({...d,status:e.target.value}))}>{lanes.map(x=><option key={x.name}>{x.name}</option>)}</select></label><label>Sorumlu ekip<input maxLength="80" value={draft.owner} onChange={e=>setDraft(d=>({...d,owner:e.target.value}))}/></label><label>Öncelik<select value={draft.priority} onChange={e=>setDraft(d=>({...d,priority:e.target.value}))}><option>Düşük</option><option>Orta</option><option>Yüksek</option></select></label><label>Teslim tarihi<input type="date" value={draft.dueDate} onChange={e=>setDraft(d=>({...d,dueDate:e.target.value}))}/></label><label>İlerleme (%)<input type="number" min="0" max="100" value={draft.progress} onChange={e=>setDraft(d=>({...d,progress:e.target.value}))}/></label></div><label>Açıklama<textarea rows="3" maxLength="800" value={draft.description} onChange={e=>setDraft(d=>({...d,description:e.target.value}))} placeholder="Proje kapsamı ve teslimat notları..."/></label>{error&&<div className="inline-alert"><AlertCircle size={15}/>{error}</div>}<div className="admin-project-form-actions"><Button type="button" variant="outline" onClick={()=>setEditor(false)}>Vazgeç</Button><Button type="submit"><Check size={15}/> Kaydet</Button>{selected&&<Button type="button" className="danger" onClick={()=>{setEditor(false);setConfirm({id:selected.id,name:selected.name})}}>Projeyi sil</Button>}</div></form></Modal>}
  {detail&&<Modal title="Proje dosyaları ve aktivite geçmişi" close={()=>setDetail(null)}><div className="admin-project-detail"><header><span className="eyebrow"><i/> PROJECT / DETAIL</span><h3>{detail.name}</h3><p>{detail.client||customers.find(c=>c.id===detail.customerId)?.name||'Müşteri belirtilmedi'} · {detail.status} · %{detail.progress}</p><p>{detail.description||'Proje açıklaması eklenmemiş.'}</p></header><section><div className="admin-project-detail-head"><b>Proje dosyaları</b><label className="btn outline"><Plus size={14}/> Dosya ekle<input type="file" hidden accept="image/*,.pdf,.txt,.doc,.docx,.xlsx,.zip" onChange={uploadProjectFile}/></label></div>{media.filter(file=>file.projectId===detail.id).length?<div className="admin-project-files">{media.filter(file=>file.projectId===detail.id).map(file=><article key={file.id}>{file.type?.startsWith('image/')&&file.dataUrl?<img src={file.dataUrl} alt={file.name}/>:<FileText size={22}/>}<span><b>{file.name}</b><small>{file.type||'Dosya'} · {Math.max(1,Math.round(file.size/1024))} KB</small></span><button type="button" onClick={()=>removeProjectFile(file)} aria-label={file.name+' dosyasını kaldır'}><X size={14}/></button></article>)}</div>:<p className="admin-project-detail-empty">Bu projeye henüz dosya eklenmedi.</p>}<small className="admin-project-detail-note">Görseller için sınırlı yerel önizleme saklanır; PDF ve diğer dokümanlarda yalnızca dosya bilgisi tutulur. Kalıcı dosya depolama için backend gerekir.</small></section><section><div className="admin-project-detail-head"><b>Aktivite geçmişi</b><span>{activity.filter(item=>item.projectId===detail.id).length} kayıt</span></div>{activity.filter(item=>item.projectId===detail.id).length?<div className="admin-project-history">{activity.filter(item=>item.projectId===detail.id).map(item=><article key={item.id}><i/><div><b>{item.title}</b><small>{item.detail} · {item.actor}</small><time>{item.createdAt}</time></div></article>)}</div>:<p className="admin-project-detail-empty">Bu projede henüz kaydedilmiş bir hareket yok.</p>}</section><div className="admin-project-detail-actions"><Button variant="outline" onClick={()=>{setDetail(null);openEdit(detail)}}>Projeyi düzenle</Button><Button onClick={()=>setDetail(null)}>Kapat</Button></div></div></Modal>}
  {confirm&&<Modal title="Projeyi arşivle" close={()=>setConfirm(null)}><p><b>{confirm.name}</b> arşive taşınacak. Müşteri bağlantısı, dosyalar ve aktivite geçmişi korunur; proje daha sonra yeniden aktifleştirilebilir.</p><div className="admin-project-form-actions"><Button variant="outline" onClick={()=>setConfirm(null)}>Vazgeç</Button><Button className="danger" onClick={removeProject}>Projeyi arşivle</Button></div></Modal>}
 </div>
}

function AdminCustomers(){
 const [customers,setCustomers]=useSharedAdminData('customers',customerSeed)
 const [activity,setActivity]=useSharedAdminData('activity',activitySeed)
 const [tickets]=useSharedAdminData('support',[{id:'TK-1042',title:'SahaLink erişim desteği',status:'Yanıt bekliyor',customerId:'studio',messages:[]},{id:'TK-1038',title:'Rapor ekranı hakkında',status:'Kapatıldı',customerId:'nova',messages:[]}])
 const [offers]=useSharedAdminData('offers',offerSeed)
 const [orders]=useSharedAdminData('orders',[])
 const [query,setQuery]=useState('')
 const [status,setStatus]=useState('Tümü')
 const [segment,setSegment]=useState('Tümü')
 const [sort,setSort]=useState('recent')
 const [page,setPage]=useState(1)
 const [editor,setEditor]=useState(false)
 const [selected,setSelected]=useState(null)
 const [confirm,setConfirm]=useState(null)
 const [toast,setToast]=useState('')
 const emptyDraft={name:'',contact:'',email:'',phone:'',sector:'',segment:'KOBİ',status:'Aktif',notes:''}
 const [draft,setDraft]=useState(emptyDraft)
 const [error,setError]=useState('')
 const pageSize=6
 const normalized=query.trim().toLocaleLowerCase('tr')
 const filtered=customers.filter(c=>(status==='Tümü'||c.status===status)&&(segment==='Tümü'||c.segment===segment)&&[c.name,c.contact,c.email,c.phone,c.sector].join(' ').toLocaleLowerCase('tr').includes(normalized))
 const sorted=[...filtered].sort((a,b)=>sort==='name'?a.name.localeCompare(b.name,'tr'):sort==='status'?a.status.localeCompare(b.status,'tr'):String(b.createdAt||'').localeCompare(String(a.createdAt||'')))
 const pageCount=Math.max(1,Math.ceil(sorted.length/pageSize))
 const visible=sorted.slice((page-1)*pageSize,page*pageSize)
 const activeCount=customers.filter(c=>c.status==='Aktif').length
 const prospectCount=customers.filter(c=>c.status==='Teklif aşamasında').length
 const openTickets=tickets.filter(t=>t.status!=='Kapatıldı')
 const ticketCount=id=>tickets.filter(t=>t.customerId===id).length
 const projectCount=c=>Array.isArray(c.projects)?c.projects.length:0
 const openCreate=()=>{setSelected(null);setDraft(emptyDraft);setError('');setEditor(true)}
 const openEdit=c=>{setSelected(c);setDraft({...emptyDraft,...c});setError('');setEditor(true)}
 const saveCustomer=e=>{
  e.preventDefault()
  if(!draft.name.trim()||!draft.email.trim()){setError('Firma adı ve e-posta alanları zorunludur.');return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())){setError('Geçerli bir e-posta adresi girin.');return}
  if(selected){setCustomers(list=>list.map(c=>c.id===selected.id?{...c,...draft,name:draft.name.trim(),email:draft.email.trim()}:c));setToast('Müşteri bilgileri güncellendi.')}
  else{const id='customer-'+Date.now();setCustomers(list=>[{...draft,id,name:draft.name.trim(),email:draft.email.trim(),createdAt:new Date().toISOString().slice(0,10),projects:[]},...list]);addAdminNotification('newCustomer','Müşteri','Yeni müşteri kaydı oluşturuldu',draft.name.trim(),'/admin/musteriler');setToast('Yeni müşteri kaydı oluşturuldu.');setPage(1)}
  setEditor(false);setError('')
 }
 const archiveCustomer=()=>{
  if(!confirm)return
  setCustomers(list=>list.map(c=>c.id===confirm.id?{...c,status:'Arşivlendi'}:c))
  setActivity(list=>[{id:'act-'+Date.now(),title:'Müşteri arşivlendi',detail:confirm.name,actor:'Yönetim',createdAt:'Şimdi',category:'Müşteri',customerId:confirm.id},...list].slice(0,100))
  setConfirm(null);setSelected(null);setToast('Müşteri arşivlendi. İlişkili proje, teklif ve destek geçmişi korundu.')
 }
 const restoreCustomer=c=>{setCustomers(list=>list.map(x=>x.id===c.id?{...x,status:'Aktif'}:x));setActivity(list=>[{id:'act-'+Date.now(),title:'Müşteri yeniden aktifleştirildi',detail:c.name,actor:'Yönetim',createdAt:'Şimdi',category:'Müşteri',customerId:c.id},...list].slice(0,100));setToast('Müşteri yeniden aktifleştirildi.')}
 const statusClass=s=>s==='Aktif'?'is-active':s==='Arşivlendi'?'is-archived':s==='Teklif aşamasında'?'is-prospect':'is-paused'
 useEffect(()=>setPage(1),[query,status,segment,sort])
 return <div className="admin-customers">
  <div className="page-title-row"><div><span className="eyebrow"><i/> CRM / CUSTOMER RELATIONS</span><h1>Müşteri yönetimi</h1><p>Müşteri kayıtlarını, ilişkili projeleri ve iletişim bilgilerini tek merkezden yönetin.</p></div><Button onClick={openCreate}><Plus size={16}/> Müşteri ekle</Button></div>
  <div className="admin-customer-stats">
   <article><span>Toplam müşteri</span><b>{customers.length}</b><small>Tüm kayıtlar</small></article>
   <article><span>Aktif müşteriler</span><b>{activeCount}</b><small>Devam eden ilişkiler</small></article>
   <article><span>Teklif aşamasında</span><b>{prospectCount}</b><small>Potansiyel iş birlikleri</small></article>
   <article><span>Açık destek</span><b>{openTickets.length}</b><small>Yanıt bekleyen kayıtlar</small></article>
  </div>
  <section className="panel-card admin-customer-list">
   <div className="admin-customer-toolbar"><div><h3>Müşteri portföyü</h3><p>{sorted.length} kayıt · {customers.length} toplam</p></div><div className="admin-customer-filters">
    <label className="admin-customer-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Firma, kişi veya e-posta ara..." aria-label="Müşteri ara"/></label>
    <select aria-label="Duruma göre filtrele" value={status} onChange={e=>setStatus(e.target.value)}><option>Tümü</option><option>Aktif</option><option>Teklif aşamasında</option><option>Pasif</option><option>Arşivlendi</option></select>
    <select aria-label="Segmente göre filtrele" value={segment} onChange={e=>setSegment(e.target.value)}><option>Tümü</option><option>Kurumsal</option><option>KOBİ</option><option>İç ekip</option><option>Startup</option></select>
    <select aria-label="Sıralama" value={sort} onChange={e=>setSort(e.target.value)}><option value="recent">En yeni</option><option value="name">Firma adı</option><option value="status">Durum</option></select>
   </div></div>
   <div className="admin-customer-table-wrap"><table className="admin-customer-table"><thead><tr><th>Firma / iletişim</th><th>Sektör</th><th>Segment</th><th>Projeler</th><th>Destek</th><th>Durum</th><th>İşlem</th></tr></thead><tbody>
    {visible.map(c=><tr key={c.id}><td><button type="button" className="admin-customer-name" onClick={()=>setSelected(c)}><span>{c.name.slice(0,1).toLocaleUpperCase('tr')}</span><span><b>{c.name}</b><small>{c.contact||'Yetkili belirtilmedi'} · {c.email}</small></span></button></td><td>{c.sector||'—'}</td><td>{c.segment||'—'}</td><td><b>{projectCount(c)}</b></td><td>{ticketCount(c.id)}</td><td><span className={'admin-customer-status '+statusClass(c.status)}>{c.status}</span></td><td><div className="admin-customer-actions"><button type="button" onClick={()=>setSelected(c)} aria-label={c.name+' detayları'}><Eye size={15}/></button><button type="button" onClick={()=>openEdit(c)} aria-label={c.name+' düzenle'}><MoreHorizontal size={16}/></button></div></td></tr>)}
   </tbody></table>{!visible.length&&<div className="admin-customer-empty"><Users size={24}/><b>Kayıt bulunamadı</b><span>Filtreleri değiştirin veya yeni müşteri ekleyin.</span></div>}</div>
   <div className="admin-customer-pagination"><span>{sorted.length?((page-1)*pageSize+1):0}–{Math.min(page*pageSize,sorted.length)} / {sorted.length} kayıt</span><div><button type="button" disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))}>Önceki</button><b>{page} / {pageCount}</b><button type="button" disabled={page===pageCount} onClick={()=>setPage(p=>Math.min(pageCount,p+1))}>Sonraki</button></div></div>
  </section>
  <div className="admin-customer-disclaimer"><Info size={15}/> Kayıtlar bu tarayıcıda demo amaçlı saklanır. Gerçek CRM verisi, kullanıcı yetkileri ve kalıcı senkronizasyon backend entegrasyonu gerektirir.</div>
  {toast&&<div className="toast" role="status" aria-live="polite"><CheckCircle2 size={16}/>{toast}</div>}
  {editor&&<Modal title={selected?'Müşteri bilgilerini düzenle':'Yeni müşteri oluştur'} close={()=>setEditor(false)}><form className="admin-customer-form" onSubmit={saveCustomer}>
   <div className="admin-customer-form-grid"><label>Firma adı *<input required maxLength="100" value={draft.name} onChange={e=>setDraft(d=>({...d,name:e.target.value}))} placeholder="Firma adı"/></label><label>Yetkili kişi<input maxLength="80" value={draft.contact||''} onChange={e=>setDraft(d=>({...d,contact:e.target.value}))} placeholder="Ad soyad"/></label><label>E-posta *<input required type="email" maxLength="120" value={draft.email} onChange={e=>setDraft(d=>({...d,email:e.target.value}))} placeholder="ornek@firma.com"/></label><label>Telefon<input maxLength="30" value={draft.phone||''} onChange={e=>setDraft(d=>({...d,phone:e.target.value}))} placeholder="+90 5XX XXX XX XX"/></label><label>Sektör<input maxLength="60" value={draft.sector||''} onChange={e=>setDraft(d=>({...d,sector:e.target.value}))} placeholder="Örn. Teknoloji"/></label><label>Segment<select value={draft.segment} onChange={e=>setDraft(d=>({...d,segment:e.target.value}))}><option>Kurumsal</option><option>KOBİ</option><option>Startup</option><option>İç ekip</option></select></label><label>Durum<select value={draft.status} onChange={e=>setDraft(d=>({...d,status:e.target.value}))}><option>Aktif</option><option>Teklif aşamasında</option><option>Pasif</option><option>Arşivlendi</option></select></label></div>
   <label>Notlar<textarea rows="3" maxLength="600" value={draft.notes||''} onChange={e=>setDraft(d=>({...d,notes:e.target.value}))} placeholder="İletişim veya müşteri ilişkisi notları..."/></label>
   {error&&<div className="inline-alert"><AlertCircle size={15}/>{error}</div>}<div className="admin-customer-form-actions"><Button type="button" variant="outline" onClick={()=>setEditor(false)}>Vazgeç</Button><Button type="submit"><Check size={15}/> Kaydet</Button></div>
  </form></Modal>}
  {selected&&!editor&&<Modal title="Müşteri profili" close={()=>setSelected(null)}><div className="admin-customer-profile"><div className="admin-customer-profile-head"><span>{selected.name.slice(0,1).toLocaleUpperCase('tr')}</span><div><h3>{selected.name}</h3><small>{selected.sector||'Sektör belirtilmedi'} · {selected.segment||'Segment belirtilmedi'}</small><em className={'admin-customer-status '+statusClass(selected.status)}>{selected.status}</em></div></div><div className="admin-customer-profile-grid"><div><small>Yetkili kişi</small><b>{selected.contact||'—'}</b></div><div><small>E-posta</small><b>{selected.email||'—'}</b></div><div><small>Telefon</small><b>{selected.phone||'—'}</b></div><div><small>Kayıt tarihi</small><b>{selected.createdAt||'—'}</b></div></div><div className="admin-customer-profile-section"><h4>Bağlı projeler</h4>{(selected.projects||[]).length?<ul>{selected.projects.map(p=><li key={p}>{p}</li>)}</ul>:<p>Henüz bu müşteriye bağlı proje bulunmuyor.</p>}</div><div className="admin-customer-profile-section"><h4>Teklif geçmişi</h4>{offers.filter(o=>o.customerId===selected.id).length?<ul>{offers.filter(o=>o.customerId===selected.id).map(o=><li key={o.id}><b>{o.number}</b> · {o.title} — {o.status}</li>)}</ul>:<p>Henüz teklif kaydı bulunmuyor.</p>}<Link to="/admin/teklifler" className="admin-customer-related-link">Teklif yönetimine git <ArrowUpRight size={13}/></Link></div><div className="admin-customer-profile-section"><h4>Sipariş ve sözleşmeler</h4>{orders.filter(o=>o.customerId===selected.id).length?<ul>{orders.filter(o=>o.customerId===selected.id).map(o=><li key={o.id}><b>{o.number}</b> · {o.title} — {o.contractStatus||'Hazırlanıyor'}</li>)}</ul>:<p>Henüz sipariş kaydı bulunmuyor.</p>}</div><div className="admin-customer-profile-section"><h4>Destek geçmişi</h4><p>{ticketCount(selected.id)} destek kaydı · {tickets.filter(t=>t.customerId===selected.id&&t.status!=='Kapatıldı').length} açık kayıt</p></div>{selected.notes&&<div className="admin-customer-profile-section"><h4>İlişki notları</h4><p>{selected.notes}</p></div>}<div className="admin-customer-profile-actions"><Button variant="outline" onClick={()=>{setSelected(null);window.location.assign('/admin/talepler')}}>Destek merkezini aç</Button><Button variant="outline" onClick={()=>openEdit(selected)}>Düzenle</Button>{selected.status==='Arşivlendi'?<Button onClick={()=>{restoreCustomer(selected);setSelected(null)}}>Yeniden aktifleştir</Button>:<Button className="danger" onClick={()=>setConfirm({id:selected.id,name:selected.name})}>Arşivle</Button>}</div></div></Modal>}
  {confirm&&<Modal title="Müşteriyi arşivle" close={()=>setConfirm(null)}><p><b>{confirm.name}</b> arşivlenecek. İlişkili geçmiş kayıtlar silinmez.</p><div className="admin-customer-form-actions"><Button variant="outline" onClick={()=>setConfirm(null)}>Vazgeç</Button><Button className="danger" onClick={archiveCustomer}>Arşivle</Button></div></Modal>}
 </div>
}


function AdminSupport(){
 const [customers]=useSharedAdminData('customers',customerSeed)
 const [projectsData]=useSharedAdminData('projects',projectSeed)
 const availableCustomers=customers.filter(c=>c.status!=='Arşivlendi')
 const seed=[{id:'TK-1042',title:'SahaLink erişim desteği',status:'Yanıt bekliyor',priority:'Yüksek',created:'20 Ara 2026',assignee:'Deniz Yılmaz',project:'SahaLink Platform',customerId:'studio',messages:[{from:'customer',name:'Müşteri',time:'20 Ara · 10:12',text:'Müşteri portalına giriş yaparken zaman zaman oturum uyarısı alıyorum. Kontrol edebilir misiniz?'},{from:'agent',name:'Deniz Yılmaz · Destek',time:'20 Ara · 11:05',text:'Merhaba, bildiriminiz için teşekkürler. Giriş akışını inceliyoruz. Tarayıcı önbelleğini temizleyip tekrar denemenizi rica ederiz.'}]},{id:'TK-1038',title:'Rapor ekranı hakkında',status:'Kapatıldı',priority:'Normal',created:'18 Ara 2026',assignee:'Mert Kaya',project:'Kurumsal web deneyimi',customerId:'nova',messages:[{from:'customer',name:'Müşteri',time:'18 Ara · 09:10',text:'Rapor ekranındaki tarih aralığını değiştirmek istiyorum.'},{from:'agent',name:'Mert Kaya · Destek',time:'18 Ara · 12:15',text:'Merhaba, tarih aralığı filtresini kullanabilirsiniz. İlgili alanı ekranın sağ üst bölümüne ekledik.'}]}]
 const [tickets,setTickets]=useSharedAdminData('support',seed)
 const [customerId,setCustomerId]=useState('all')
 const [active,setActive]=useState(null)
 const [reply,setReply]=useState('')
 const [statusFilter,setStatusFilter]=useState('Tümü')
 const [priorityFilter,setPriorityFilter]=useState('Tümü')
 const [query,setQuery]=useState('')
 const [confirm,setConfirm]=useState(null)
 const [creating,setCreating]=useState(false)
 const [draft,setDraft]=useState({title:'',customerId:availableCustomers[0]?.id||'',priority:'Normal',assignee:'Destek ekibi',message:''})
 const [error,setError]=useState('')
 const rows=tickets.filter(t=>(customerId==='all'||(t.customerId||'studio')===customerId)&&(statusFilter==='Tümü'||t.status===statusFilter)&&(priorityFilter==='Tümü'||(t.priority||'Normal')===priorityFilter)&&[t.id,t.title,t.project,t.assignee].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr')))
 const current=tickets.find(t=>t.id===active)
 const openCount=tickets.filter(t=>t.status!=='Kapatıldı').length
 const urgentCount=tickets.filter(t=>t.priority==='Yüksek'&&t.status!=='Kapatıldı').length
 const closedCount=tickets.filter(t=>t.status==='Kapatıldı').length
 const send=e=>{e.preventDefault();if(!reply.trim()||!current)return;setTickets(a=>a.map(t=>t.id===active?{...t,messages:[...t.messages,{from:'agent',name:'kızıl.dev Destek',time:'Şimdi',text:reply.trim()}],status:'Yanıtlandı'}:t));addAdminNotification('supportTickets','Destek','Destek talebine yanıt verildi',current.id+' · '+current.title,'/admin/talepler');setReply('')}
 const updateTicket=(id,patch)=>setTickets(a=>a.map(t=>t.id===id?{...t,...patch}:t))
 const toggleStatus=()=>{if(!current)return;updateTicket(active,{status:current.status==='Kapatıldı'?'Yanıt bekliyor':'Kapatıldı'});setConfirm(null)}
 const createTicket=e=>{
  e.preventDefault()
  if(!draft.title.trim()||!draft.message.trim()||!draft.customerId){setError('Başlık, müşteri ve ilk mesaj alanları zorunludur.');return}
  const customer=customers.find(c=>c.id===draft.customerId)
  if(!customer||customer.status==='Arşivlendi'){setError('Arşivlenmiş müşteri için yeni destek talebi açılamaz. Önce müşteriyi yeniden aktifleştirin.');return}
  const id='TK-'+String(Date.now()).slice(-5)
  const ticket={id,title:draft.title.trim(),customerId:draft.customerId,project:projectsData.find(p=>p.customerId===customer.id&&p.status!=='Arşivlendi')?.name||'',priority:draft.priority,status:'Yanıt bekliyor',created:'Bugün',assignee:draft.assignee,messages:[{from:'customer',name:customer?.name||'Müşteri',time:'Şimdi',text:draft.message.trim()}]}
  setTickets(a=>[ticket,...a]);addAdminNotification('supportTickets','Destek','Yeni destek talebi oluşturuldu',ticket.id+' · '+ticket.title,'/admin/talepler');setActive(id);setCustomerId('all');setStatusFilter('Tümü');setPriorityFilter('Tümü');setQuery('');setCreating(false);setError('');setDraft({title:'',customerId:availableCustomers[0]?.id||'',priority:'Normal',assignee:'Destek ekibi',message:''})
 }
 return <div className="admin-support-page">
  <div className="page-title-row"><div><span className="eyebrow"><i/> SUPPORT / SERVICE DESK</span><h1>Destek merkezi</h1><p>Müşteri taleplerini sınıflandırın, sorumlu atayın ve görüşmeleri tek merkezden yönetin.</p></div><Button onClick={()=>{setCreating(true);setError('')}}><Plus size={16}/> Talep oluştur</Button></div>
  <div className="admin-support-stats"><article><span>Açık talepler</span><b>{openCount}</b><small>Yanıt veya işlem bekliyor</small></article><article><span>Yüksek öncelik</span><b>{urgentCount}</b><small>Öncelikli inceleme</small></article><article><span>Kapatılan</span><b>{closedCount}</b><small>Çözümlenen kayıtlar</small></article><article><span>Toplam görüşme</span><b>{tickets.length}</b><small>Demo destek kayıtları</small></article></div>
  <div className="admin-sync-note"><MessageSquare size={17}/> Müşteri portalıyla aynı demo konuşma kayıtları kullanılır. Gerçek e-posta veya anlık mesaj gönderimi yapılmaz.</div>
  <div className="admin-support-layout"><section className="panel-card admin-support-list"><div className="panel-head"><div><h3>Gelen talepler</h3><p>{rows.length} konuşma</p></div></div>
   <label className="admin-support-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Talep, müşteri veya sorumlu ara..." aria-label="Destek taleplerinde ara"/></label>
   <div className="admin-support-filters"><select value={customerId} onChange={e=>setCustomerId(e.target.value)} aria-label="Müşteriye göre filtrele"><option value="all">Tüm müşteriler</option>{customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} aria-label="Duruma göre filtrele"><option>Tümü</option><option>Yanıt bekliyor</option><option>Yanıtlandı</option><option>Kapatıldı</option></select><select value={priorityFilter} onChange={e=>setPriorityFilter(e.target.value)} aria-label="Önceliğe göre filtrele"><option>Tümü</option><option>Yüksek</option><option>Normal</option><option>Düşük</option></select></div>
   {rows.map(t=><button type="button" key={t.id} className={'admin-support-ticket '+(active===t.id?'active':'')} onClick={()=>setActive(t.id)}><span><b>{t.title}</b><small>{t.id} · {customers.find(c=>c.id===(t.customerId||'studio'))?.name||'Demo müşteri'}</small><small>{t.messages.length} mesaj · {t.status} · {t.priority||'Normal'}</small></span><ArrowRight size={16}/></button>)}{!rows.length&&<div className="admin-support-empty"><MessageSquare size={24}/><b>Talep bulunamadı</b><p>Arama veya filtreleri değiştirebilirsiniz.</p></div>}</section>
   <section className="panel-card admin-support-chat">{current?<><header className="admin-support-chat-head"><div><small>{current.id} / {current.project||'Genel destek'}</small><h2>{current.title}</h2><span>{current.status}</span></div><button type="button" onClick={()=>setConfirm('close')}>{current.status==='Kapatıldı'?'Talebi yeniden aç':'Talebi kapat'}</button></header><div className="admin-support-assignment"><label>Sorumlu<select value={current.assignee||'Destek ekibi'} onChange={e=>updateTicket(active,{assignee:e.target.value})}><option>Destek ekibi</option><option>Deniz Yılmaz</option><option>Mert Kaya</option><option>Eren</option></select></label><label>Öncelik<select value={current.priority||'Normal'} onChange={e=>updateTicket(active,{priority:e.target.value})}><option>Düşük</option><option>Normal</option><option>Yüksek</option></select></label></div><div className="admin-support-messages">{current.messages.map((m,i)=><article key={i} className={'admin-support-message '+(m.from==='agent'?'agent':'customer')}><small>{m.name} · {m.time}</small><p>{m.text}</p></article>)}</div><form className="admin-support-reply" onSubmit={send}><textarea rows="2" value={reply} onChange={e=>setReply(e.target.value)} placeholder="Müşteriye yanıt yazın..." required/><button className="btn primary" type="submit" disabled={!reply.trim()}><Send size={15}/> Yanıtı gönder</button></form><p className="muted">Yanıtlar bu tarayıcıdaki müşteri portalı demo oturumunda görünür.</p></>:<div className="admin-support-empty"><MessageSquare size={28}/><h3>Bir görüşme seçin</h3><p>Soldaki taleplerden birini seçerek mesaj geçmişini açın.</p></div>}</section></div>
  {creating&&<Modal title="Yeni destek talebi" close={()=>setCreating(false)}><form className="admin-support-create" onSubmit={createTicket}><label>Konu *<input required maxLength="120" value={draft.title} onChange={e=>setDraft(d=>({...d,title:e.target.value}))} placeholder="Talep konusu"/></label><label>Müşteri *<select required value={draft.customerId} onChange={e=>setDraft(d=>({...d,customerId:e.target.value}))}>{availableCustomers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label><div className="admin-support-create-grid"><label>Öncelik<select value={draft.priority} onChange={e=>setDraft(d=>({...d,priority:e.target.value}))}><option>Düşük</option><option>Normal</option><option>Yüksek</option></select></label><label>Sorumlu<select value={draft.assignee} onChange={e=>setDraft(d=>({...d,assignee:e.target.value}))}><option>Destek ekibi</option><option>Deniz Yılmaz</option><option>Mert Kaya</option><option>Eren</option></select></label></div><label>İlk mesaj *<textarea required rows="4" maxLength="1200" value={draft.message} onChange={e=>setDraft(d=>({...d,message:e.target.value}))} placeholder="Talebin ayrıntılarını yazın..."/></label>{error&&<div className="inline-alert"><AlertCircle size={15}/>{error}</div>}<div className="admin-support-create-actions"><Button type="button" variant="outline" onClick={()=>setCreating(false)}>Vazgeç</Button><Button type="submit"><Plus size={15}/> Talep oluştur</Button></div></form></Modal>}
  {confirm==='close'&&<Modal title="Talep durumunu değiştir" close={()=>setConfirm(null)}><p>Bu işlem talebin durumunu güncelleyecek.</p><div className="admin-support-create-actions"><Button variant="outline" onClick={()=>setConfirm(null)}>Vazgeç</Button><Button onClick={toggleStatus}>Onayla</Button></div></Modal>}
 </div>
}

function Stat({label,value,change,ic:Icon}){return <div className="stat-card"><div className="stat-top"><span>{label}</span><Icon size={18}/></div><strong>{value}</strong><small className="stat-change">{change}</small></div>}
function AdminDashboard(){
 const [period,setPeriod]=useState('30')
 const [query,setQuery]=useState('')
 const [customers]=useSharedAdminData('customers',customerSeed)
 const [projects]=useSharedAdminData('projects',projectSeed)
 const [tickets]=useSharedAdminData('support',[{id:'TK-1042',title:'SahaLink erişim desteği',status:'Yanıt bekliyor',priority:'Yüksek',created:'20 Ara 2026',assignee:'Deniz Yılmaz',project:'SahaLink Platform',customerId:'studio',messages:[]}])
 const [offers]=useSharedAdminData('offers',offerSeed)
 const [activities]=useSharedAdminData('activity',activitySeed)
 const periodLabel=period==='7'?'Son 7 gün':period==='90'?'Son 90 gün':'Son 30 gün'
 const activeCustomers=customers.filter(c=>c.status!=='Arşivlendi')
 const activeProjects=projects.filter(p=>p.status!=='Tamamlandı'&&p.status!=='Arşivlendi')
 const openTickets=tickets.filter(t=>t.status!=='Kapatıldı')
 const todayISO=new Date().toISOString().slice(0,10)
 const overdueProjects=activeProjects.filter(p=>/^\d{4}-\d{2}-\d{2}$/.test(p.dueDate||'')&&(p.dueDate||'')<todayISO)
 const urgentTickets=openTickets.filter(t=>t.priority==='Yüksek')
 const expiredOffers=offers.filter(o=>o.status==='Gönderildi'&&o.validUntil&&o.validUntil<todayISO)
 const criticalAlerts=[...(urgentTickets.length?[{id:'urgent-support',title:'Yüksek öncelikli destek talepleri',detail:urgentTickets.length+' açık talep hızlı yanıt bekliyor.',count:urgentTickets.length,to:'/admin/talepler',tone:'urgent'}]:[]),...(overdueProjects.length?[{id:'overdue-projects',title:'Teslim tarihi geçmiş projeler',detail:overdueProjects.length+' proje için teslim tarihi kontrol edilmeli.',count:overdueProjects.length,to:'/admin/projeler',tone:'warning'}]:[]),...(expiredOffers.length?[{id:'expired-offers',title:'Geçerliliği dolan teklifler',detail:expiredOffers.length+' gönderilmiş teklifin geçerlilik tarihi geçti.',count:expiredOffers.length,to:'/admin/teklifler',tone:'warning'}]:[])]
 const metrics=[
  {label:'Toplam müşteri',value:String(activeCustomers.length).padStart(2,'0'),delta:'güncel kayıt',detail:'aktif müşteri',icon:Users,tone:'violet',bars:period==='7'?[38,44,52,48,65,72,80,100]:period==='90'?[22,30,35,42,48,55,64,70,78,84,92,100]:[28,38,34,48,43,62,58,76,70,88,82,100]},
  {label:'Aktif projeler',value:String(activeProjects.length).padStart(2,'0'),delta:'portföy',detail:'tamamlanmamış proje',icon:FolderKanban,tone:'blue',bars:period==='7'?[48,52,56,61,66,72,78,84]:period==='90'?[30,38,42,50,55,63,68,75,80,86,90,96]:[42,46,40,58,54,68,62,76,72,84,80,92]},
  {label:'Açık destek',value:String(openTickets.length).padStart(2,'0'),delta:String(openTickets.filter(t=>t.priority==='Yüksek').length).padStart(2,'0'),detail:'öncelikli talep',icon:LifeBuoy,tone:'pink',bars:period==='7'?[70,65,60,55,50,44,38,32]:period==='90'?[85,78,74,68,62,56,50,44,38,34,30,26]:[72,62,68,54,60,48,52,42,46,34,38,28]},
  {label:'Dönem geliri',value:period==='7'?'₺48.200':period==='90'?'₺512.800':'₺184.500',delta:period==='7'?'+%4':period==='90'?'+%18':'+%12',detail:'demo dönem verisi',icon:BarChart3,tone:'cyan',bars:period==='7'?[35,42,48,56,62,70,86,100]:period==='90'?[18,26,34,42,48,56,64,72,82,88,94,100]:[25,30,28,42,38,52,48,65,60,76,82,100]}
 ]
 const activityIcon=category=>category==='Müşteri'?Users:category==='Proje'?FolderKanban:category==='Destek'?Ticket:category==='Teklif'?Receipt:Activity
 const activityTone=category=>category==='Müşteri'?'violet':category==='Proje'?'blue':category==='Destek'?'pink':'cyan'
 const activity=activities.slice(0,5).map((item,i)=>({icon:activityIcon(item.category),title:item.title,detail:[item.detail,item.actor].filter(Boolean).join(' · '),time:item.createdAt||'Yeni',tone:activityTone(item.category),id:item.id||i}))
 const tasks=activeProjects.map(p=>({id:p.id,name:p.name,owner:p.owner||p.client||'Proje ekibi',date:p.dueDate||p.date||'Tarih yok',status:p.status||'Planlandı',progress:Math.max(0,Math.min(100,Number(p.progress)||0))})).filter(x=>(x.name+' '+x.owner+' '+x.status).toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr'))).slice(0,5)
 const quick=[
  {label:'Müşteri ekle',detail:'Yeni müşteri kaydı',icon:Users,to:'/admin/musteriler'},
  {label:'Proje oluştur',detail:'Yeni proje başlat',icon:FolderKanban,to:'/admin/projeler'},
  {label:'Destek talepleri',detail:'Gelen talepleri yönet',icon:Ticket,to:'/admin/talepler'},
  {label:'İçerik yönetimi',detail:'Blog ve sayfaları düzenle',icon:FileText,to:'/admin/icerik'}
 ]
 return <div className="admin-home">
  <section className="admin-home-hero">
   <div className="admin-home-hero-glow"/>
   <div className="admin-home-hero-copy"><span className="eyebrow"><i/> CONTROL CENTER / OVERVIEW</span><h1>Operasyonun<br/><span className="gradient-text">tam kontrolü.</span></h1><p>kızıl.dev ekosisteminin güncel durumunu, ekip hareketlerini ve öncelikli işleri tek merkezden yönetin.</p><div className="admin-home-hero-meta"><span><i/> Sistem önizlemesi aktif</span><span>{new Date().toLocaleDateString('tr-TR',{day:'2-digit',month:'long',year:'numeric'}).toLocaleUpperCase('tr-TR')}</span></div></div>
   <div className="admin-home-hero-visual" aria-hidden="true"><div className="admin-home-orbit orbit-a"/><div className="admin-home-orbit orbit-b"/><div className="admin-home-orbit orbit-c"/><div className="admin-home-core"><img src="/kizil-dev-logo.png" alt=""/><span>kızıl.dev</span><small>OPERATIONS CORE</small></div><div className="admin-home-node node-a"><Activity size={15}/></div><div className="admin-home-node node-b"><Layers size={15}/></div><div className="admin-home-node node-c"><Zap size={15}/></div></div>
  </section>
  <div className="admin-home-section-head"><div><span className="eyebrow"><i/> PERFORMANCE SNAPSHOT</span><h2>Genel performans</h2><p>Müşteri, proje ve destek kayıtlarından anlık özet.</p></div><label className="admin-home-period">Dönem<select value={period} onChange={e=>setPeriod(e.target.value)}><option value="7">Son 7 gün</option><option value="30">Son 30 gün</option><option value="90">Son 90 gün</option></select></label></div>
  <div className="admin-home-metrics">{metrics.map(item=>{const Icon=item.icon;return <article className={'admin-home-metric tone-'+item.tone} key={item.label}><div className="admin-home-metric-top"><span>{item.label}</span><i><Icon size={18}/></i></div><strong>{item.value}</strong><div className="admin-home-metric-bottom"><span><b>{item.delta}</b> {item.detail}</span><div className="admin-home-spark">{item.bars.map((h,i)=><i key={i} style={{height:h+'%'}}/>)}</div></div></article>})}</div>
  <div className="admin-home-main-grid">
   <section className="admin-home-panel admin-home-projects"><div className="admin-home-panel-head"><div><span className="eyebrow"><i/> WORK IN PROGRESS</span><h3>Aktif projeler</h3><p>Proje modülündeki güncel kayıtlar ve teslimat takibi.</p></div><Link to="/admin/projeler">Tüm projeler <ArrowUpRight size={15}/></Link></div>
    <label className="admin-home-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Proje veya ekip ara..." aria-label="Projelerde ara"/></label>
    <div className="admin-home-task-list">{tasks.map((task,i)=><article className="admin-home-task" key={task.id}><div className="admin-home-task-index">0{i+1}</div><div className="admin-home-task-body"><div className="admin-home-task-title"><b>{task.name}</b><span className={'admin-home-status '+(task.progress>85?'is-review':task.progress<30?'is-planned':'is-active')}>{task.status}</span></div><div className="admin-home-task-meta"><span>{task.owner}</span><span><CalendarDays size={12}/>{task.date}</span></div><div className="admin-home-progress"><i style={{width:task.progress+'%'}}/></div></div><strong>%{task.progress}</strong></article>)}{!tasks.length&&<div className="admin-home-empty">Gösterilecek aktif proje bulunamadı.</div>}</div>
   </section>
   <section className="admin-home-panel admin-home-activity"><div className="admin-home-panel-head"><div><span className="eyebrow"><i/> LIVE ACTIVITY</span><h3>Son hareketler</h3><p>Aktivite merkezindeki en güncel kayıtlar.</p></div><span className="admin-home-live"><i/> LIVE</span></div><div className="admin-home-activity-list">{activity.map(item=>{const Icon=item.icon;return <article key={item.id}><span className={'admin-home-activity-icon tone-'+item.tone}><Icon size={16}/></span><div><b>{item.title}</b><small>{item.detail}</small></div><time>{item.time}</time></article>})}{!activity.length&&<div className="admin-home-empty">Henüz aktivite kaydı bulunmuyor.</div>}</div><Link className="admin-home-all-activity" to="/admin/aktivite-merkezi">Aktivite merkezine git <ArrowUpRight size={15}/></Link></section>
  </div>
  <section className="admin-home-panel admin-home-alerts"><div className="admin-home-panel-head"><div><span className="eyebrow"><i/> ATTENTION REQUIRED</span><h3>Öncelikli uyarılar</h3><p>Operasyon kayıtlarından otomatik hesaplanan kontrol noktaları.</p></div><span className="admin-home-alert-count">{criticalAlerts.length} uyarı</span></div>{criticalAlerts.length?<div className="admin-home-alert-list">{criticalAlerts.map(item=><Link to={item.to} key={item.id} className={'admin-home-alert '+item.tone}><span className="admin-home-alert-count-number">{item.count}</span><span><b>{item.title}</b><small>{item.detail}</small></span><ArrowUpRight size={16}/></Link>)}</div>:<div className="admin-home-alert-empty"><CheckCircle2 size={18}/> Şu anda öncelikli uyarı bulunmuyor.</div>}</section>
  <section className="admin-home-panel admin-home-quick"><div className="admin-home-panel-head"><div><span className="eyebrow"><i/> QUICK ACCESS</span><h3>Hızlı işlemler</h3><p>Sık kullanılan yönetim alanlarına doğrudan erişin.</p></div></div><div className="admin-home-quick-grid">{quick.map(item=>{const Icon=item.icon;return <Link to={item.to} key={item.label}><span><Icon size={18}/></span><div><b>{item.label}</b><small>{item.detail}</small></div><ArrowUpRight size={16}/></Link>})}</div></section>
  <div className="admin-home-footnote"><Info size={15}/><span>Müşteri, proje, destek ve aktivite kartları ortak demo kayıtlarını gösterir. Dönem geliri ve mini trendler örnek veridir; gerçek finansal raporlama backend entegrasyonu gerektirir.</span><span className="admin-home-period-label">{periodLabel}</span></div>
 </div>
}
function Dashboard({admin=false}){if(admin)return <AdminDashboard/>;return <><div className="welcome-row"><div><span className="eyebrow"><i/> {admin?'SYSTEM OVERVIEW':'YOUR WORKSPACE'}</span><h1>{admin?'Kontrol sizde.':'Merhaba, tekrar hoş geldiniz.'}</h1><p>{admin?'Platformun genel durumuna ve güncel operasyonlara göz atın.':'Çalışmalarınızın güncel durumunu buradan takip edebilirsiniz.'}</p></div><Button to={admin?'/admin/projeler':'/panel/projeler'}>{admin?'Projeleri yönet':'Projelerimi gör'} <ArrowUpRight size={16}/></Button></div><div className="stat-grid">{admin?<><Stat label="Toplam müşteri" value="24" change="+3 bu ay" ic={Users}/><Stat label="Aktif projeler" value="12" change="4 teslimata yakın" ic={FolderKanban}/><Stat label="Açık talepler" value="08" change="2 öncelikli" ic={Ticket}/><Stat label="Aylık gelir" value="₺184.500" change="+%12 geçen aya göre" ic={BarChart3}/></>:<><Stat label="Aktif projeler" value="03" change="2 süreçte ilerliyor" ic={FolderKanban}/><Stat label="Tamamlanan işler" value="08" change="Son 90 gün" ic={CheckCircle2}/><Stat label="Açık destek talebi" value="01" change="Yanıt bekliyor" ic={Ticket}/><Stat label="Sonraki teslimat" value="24 Ara" change="SahaLink Platform" ic={CalendarDays}/></>}</div><div className="dashboard-grid"><section className="panel-card"><div className="panel-head"><div><h3>{admin?'Son aktiviteler':'Proje ilerlemesi'}</h3><p>{admin?'Platformdaki güncel hareketler':'Devam eden projelerinizin durumu'}</p></div><Link to={admin?'/admin/projeler':'/panel/projeler'}>Tümünü gör <ArrowUpRight size={14}/></Link></div>{projects.slice(0,admin?3:2).map(p=><div className="project-progress" key={p.name}><div className="project-row"><div><b>{p.name}</b><small>{admin?p.client:p.date}</small></div><span className={'status '+(p.progress>80?'done':'ongoing')}>{p.status}</span></div><div className="progress-track"><i style={{width:p.progress+'%'}}/></div><small className="progress-caption">%{p.progress} tamamlandı</small></div>)}</section><section className="panel-card"><div className="panel-head"><div><h3>Hızlı işlemler</h3><p>İhtiyacınız olan yere hızlıca ulaşın</p></div></div><div className="quick-grid"><Link to={admin?'/admin/musteriler':'/panel/projeler'}><FolderKanban/><span>{admin?'Müşterileri gör':'Projelerim'}</span><ArrowUpRight/></Link><Link to={admin?'/admin/talepler':'/panel/destek'}><Ticket/><span>{admin?'Talepleri yönet':'Destek talebi'}</span><ArrowUpRight/></Link><Link to={admin?'/admin/leadler':'/panel/faturalar'}><Receipt/><span>{admin?'Lead yönetimi':'Faturalarım'}</span><ArrowUpRight/></Link><Link to={admin?'/admin/ayarlar':'/panel/ayarlar'}><Settings/><span>Ayarlar</span><ArrowUpRight/></Link></div></section></div><section className="panel-card activity-card"><div className="panel-head"><div><h3>Son güncellemeler</h3><p>Çalışma alanınızdaki son gelişmeler</p></div></div><div className="activity-row"><span className="activity-icon"><MessageSquare/></span><div><b>{admin?'Nova Teknoloji yeni proje talebi oluşturdu':'Proje ekibiniz yeni bir güncelleme paylaştı'}</b><small>Proje: Kurumsal web deneyimi · 2 saat önce</small></div><span className="activity-time">2 sa önce</span></div><div className="activity-row"><span className="activity-icon"><CheckCircle2/></span><div><b>{admin?'Atlas Servis projesi planlama aşamasına geçti':'Tasarım onayınız alındı'}</b><small>Proje: SahaLink Platform · Dün</small></div><span className="activity-time">1 gün önce</span></div></section></>}
function DataPage({type,admin=false}){const routeLocation=useLocation();const [query,setQuery]=useState('');const [modal,setModal]=useState(false);const [selectedRecord,setSelectedRecord]=useState(null);const [toast,setToast]=useState(false);const [addedRows,setAddedRows]=useState([]);const [draftTitle,setDraftTitle]=useState('');const [draftDescription,setDraftDescription]=useState('');useEffect(()=>{setToast(false)},[routeLocation.pathname]);let title=type==='projeler'?'Projeler':type==='musteriler'?'Müşteriler':type==='talepler'||type==='destek'?'Destek talepleri':type==='faturalar'?'Faturalar':type==='leadler'?'Potansiyel müşteriler':type==='dosyalar'?'Dosyalar':type==='icerik'?'İçerik yönetimi':'Ayarlar';let rows=type==='musteriler'?[['Nova Teknoloji','Kurumsal','Aktif','20 Ara 2026'],['Atlas Servis','Saha operasyonu','Aktif','18 Ara 2026'],['Mavi Lojistik','Lojistik','Teklif','16 Ara 2026']]:type==='talepler'||type==='destek'?[['#TK-1042','SahaLink erişim desteği','Açık','Bugün'],['#TK-1038','Rapor ekranı hakkında','Yanıtlandı','Dün'],['#TK-1029','Kullanıcı yetkisi','Kapalı','14 Ara']]:type==='faturalar'?[['FTR-2026-018','Aralık hizmet bedeli','Ödenmedi','₺12.500'],['FTR-2026-011','Kasım hizmet bedeli','Ödendi','₺12.500']]:type==='leadler'?[['Mert Yılmaz','Web yazılımı','Yeni','Bugün'],['Ada Grup','Otomasyon','Görüşme','Dün']]:projects.map(p=>[p.name,p.client,p.status,'%'+p.progress]);const filtered=[...addedRows,...rows].filter(r=>r.join(' ').toLowerCase().includes(query.toLowerCase()));return <><div className="page-title-row"><div><span className="eyebrow"><i/> WORKSPACE</span><h1>{title}</h1><p>{title} bilgilerini görüntüleyin ve yönetin.</p></div>{(admin&&['projeler','musteriler','leadler','icerik'].includes(type)||type==='destek')&&<Button onClick={()=>setModal(true)}><Plus size={16}/> {type==='destek'?'Yeni talep':'Yeni kayıt'}</Button>}</div>{type==='ayarlar'?<SettingsPage/>:type==='dosyalar'?<div className="file-grid">{['Proje-gereksinimleri.txt','Marka-varliklari.txt','Toplanti-notlari.txt','SahaLink-sunumu.txt'].map((x,i)=><div className="file-card" key={x}><FileText/><b>{x}</b><small>Demo örnek dosyası · 18 Ara 2026</small><button onClick={()=>downloadDemoFile(x)}><Download size={15}/> Örnek dosyayı indir</button></div>)}</div>:type==='icerik'?<ContentManager/>:<div className="panel-card table-panel"><div className="table-toolbar"><div><h3>{title} listesi</h3><p>{filtered.length} kayıt görüntüleniyor</p></div><div className="search-box"><Search size={16}/><input aria-label={`${title} listesinde ara`} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Listede ara..."/></div></div><div className="table-scroll"><table><thead><tr>{(type==='projeler'?['Proje','Müşteri','Durum','İlerleme']:type==='musteriler'?['Müşteri','Alan','Durum','Kayıt']:type==='faturalar'?['Fatura','Açıklama','Durum','Tutar']:type==='leadler'?['İsim','İhtiyaç','Aşama','Tarih']:['Talep no','Konu','Durum','Tarih']).map(x=><th key={x}>{x}</th>)}<th/></tr></thead><tbody>{filtered.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{j===2?<span className={'status '+(['Aktif','Ödendi','Yanıtlandı'].includes(c)?'done':'ongoing')}>{c}</span>:c}</td>)}<td><button className="more-btn" aria-label={`${r[0]} kaydının ayrıntılarını görüntüle`} onClick={()=>{setSelectedRecord(r);setModal(true)}}><MoreHorizontal/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="empty-state">Aramanızla eşleşen kayıt bulunamadı.</div>}</div></div>}{toast&&<div className="toast" role="status" aria-live="polite"><CheckCircle2 aria-hidden="true"/> İşlem demo modunda simüle edildi.</div>}{modal&&<Modal title={selectedRecord?'Kayıt ayrıntısı':type==='destek'?'Yeni destek talebi':'Yeni kayıt'} close={()=>{setModal(false);setSelectedRecord(null)}}>{selectedRecord?<><p className="muted">Bu kayıt, arayüz önizlemesinde kullanılan örnek veridir.</p><div className="record-detail-list">{selectedRecord.map((value,index)=><div key={index}><small>{(type==='projeler'?['Proje','Müşteri','Durum','İlerleme']:type==='musteriler'?['Müşteri','Alan','Durum','Kayıt']:type==='faturalar'?['Fatura','Açıklama','Durum','Tutar']:type==='leadler'?['İsim','İhtiyaç','Aşama','Tarih']:['Talep no','Konu','Durum','Tarih'])[index]}</small><b>{value}</b></div>)}</div><Button variant="outline" onClick={()=>{setModal(false);setSelectedRecord(null)}}>Kapat</Button></>:<><p className="muted">Demo kaydı oluşturulur ve bu oturum boyunca tabloda görünür. Sunucuya gönderilmez.</p><label>Başlık<input value={draftTitle} onChange={e=>setDraftTitle(e.target.value)} placeholder="Kayıt başlığı" required/></label><label>Açıklama<textarea rows="3" value={draftDescription} onChange={e=>setDraftDescription(e.target.value)} placeholder="Detayları girin..." required/></label><Button disabled={!draftTitle.trim()||!draftDescription.trim()} onClick={()=>{const stamp=new Date().toLocaleDateString('tr-TR',{day:'2-digit',month:'short'});const record=type==='destek'?[`#DEMO-${Date.now().toString().slice(-4)}`,draftTitle,'Açık',stamp]:type==='leadler'?[draftTitle,draftDescription,'Yeni',stamp]:type==='musteriler'?[draftTitle,draftDescription,'Yeni',stamp]:[draftTitle,draftDescription,'Taslak',stamp];setAddedRows(current=>[record,...current]);setDraftTitle('');setDraftDescription('');setModal(false);setToast(true);window.setTimeout(()=>setToast(false),2500)}}>Demo kaydı oluştur <Check size={15}/></Button></>}</Modal>}</>}

function ContentManager(){
 const [items,setItems]=useState([
  {id:1,title:'Ana sayfa hero alanı',description:'Ana sayfa giriş başlığı ve açıklaması.',status:'Yayında'},
  {id:2,title:'Hizmetler sayfası',description:'Hizmet kategorileri ve açıklamaları.',status:'Yayında'},
  {id:3,title:'Ürün açıklamaları',description:'SahaLink ürün tanıtım metinleri.',status:'Taslak'},
  {id:4,title:'Duyurular',description:'Site üzerinde gösterilecek duyuru alanı.',status:'Taslak'}
 ])
 const [editing,setEditing]=useState(null)
 const [modalOpen,setModalOpen]=useState(false)
 const [draft,setDraft]=useState({title:'',description:'',status:'Taslak'})
 const [error,setError]=useState('')
 const openEditor=item=>{
  setEditing(item?.id??null)
  setModalOpen(true)
  setDraft(item?{title:item.title,description:item.description,status:item.status}:{title:'',description:'',status:'Taslak'})
  setError('')
 }
 const save=e=>{
  e.preventDefault()
  if(!draft.title.trim()||!draft.description.trim()){setError('Başlık ve açıklama alanları zorunludur.');return}
  if(editing!==null)setItems(current=>current.map(item=>item.id===editing?{...item,...draft}:item))
  else setItems(current=>[{id:Date.now(),...draft},...current])
  setEditing(null)
  setModalOpen(false)
 }
 return <section className="panel-card">
  <div className="panel-head"><div><h3>Site içerikleri</h3><p>Bu liste yalnızca demo oturumunda tutulur; gerçek site içeriğini değiştirmez.</p></div><Button onClick={()=>openEditor(null)}><Plus size={15}/> İçerik ekle</Button></div>
  {items.map(item=><div className="simple-row" key={item.id}><FileText/><span className="content-row-copy"><b>{item.title}</b><small>{item.description}</small></span><span className={'status '+(item.status==='Yayında'?'done':'ongoing')}>{item.status}</span><button type="button" onClick={()=>openEditor(item)}>Düzenle <ArrowUpRight size={14}/></button></div>)}
  {modalOpen?<Modal title="İçerik düzenle" close={()=>{setEditing(null);setModalOpen(false)}}><form className="content-editor-form" onSubmit={save}><label>Başlık<input required value={draft.title} onChange={e=>setDraft(current=>({...current,title:e.target.value}))} placeholder="İçerik başlığı"/></label><label>Açıklama<textarea required rows="4" value={draft.description} onChange={e=>setDraft(current=>({...current,description:e.target.value}))} placeholder="İçerik açıklaması"/></label><label>Durum<select value={draft.status} onChange={e=>setDraft(current=>({...current,status:e.target.value}))}><option>Taslak</option><option>Yayında</option></select></label>{error&&<div className="inline-alert"><AlertCircle size={15}/>{error}</div>}<Button type="submit">Kaydet <Check size={15}/></Button></form></Modal>:null}
 </section>
}

function downloadDemoFile(filename){
 const content=`kızıl.dev — Demo dosyası

Bu dosya arayüz önizlemesi için oluşturulmuştur. Gerçek müşteri dosyası değildir.
Dosya: ${filename}
`;
 const blob=new Blob([content],{type:'text/plain;charset=utf-8'});
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function Modal({title,close,children}){useEffect(()=>{const onKeyDown=e=>{if(e.key==='Escape')close()};window.addEventListener('keydown',onKeyDown);return()=>window.removeEventListener('keydown',onKeyDown)},[close]);return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="portal-modal-title"><div className="modal-head"><h3 id="portal-modal-title">{title}</h3><button type="button" autoFocus onClick={close} aria-label="Pencereyi kapat"><X/></button></div>{children}</div></div>}
function SettingsPage(){
 const [profile,setProfile]=useState(()=>{try{return JSON.parse(sessionStorage.getItem('kizil_demo_profile')||'{}')}catch{return {}}})
 const [saved,setSaved]=useState(false)
 const update=(key,value)=>{setProfile(current=>({...current,[key]:value}));setSaved(false)}
 const save=()=>{try{sessionStorage.setItem('kizil_demo_profile',JSON.stringify(profile));setSaved(true)}catch{setSaved(false)}}
 return <><div className="demo-settings-note"><Info size={15}/> Profil değişiklikleri yalnızca bu tarayıcı oturumundaki demo verisine kaydedilir. Gerçek hesap ve şifre yönetimi backend gerektirir.</div><div className="settings-grid"><section className="panel-card"><h3>Profil bilgileri</h3><p className="muted">Demo profil bilgilerinizi düzenleyin.</p><label>Ad soyad<input value={profile.name||''} onChange={e=>update('name',e.target.value)} placeholder="Adınız Soyadınız"/></label><label>E-posta<input type="email" value={profile.email||''} onChange={e=>update('email',e.target.value)} placeholder="ornek@firma.com"/></label><label>Telefon<input value={profile.phone||''} onChange={e=>update('phone',e.target.value)} placeholder="+90 5XX XXX XX XX"/></label><button className="btn primary" onClick={save}>Değişiklikleri kaydet</button>{saved&&<div className="inline-alert"><CheckCircle2 size={15}/> Demo profiliniz bu oturum için kaydedildi.</div>}</section><section className="panel-card"><h3>Güvenlik</h3><p className="muted">Güvenlik işlemleri canlı sistem bağlantısı gerektirir.</p><label>Mevcut şifre<input type="password" placeholder="Backend entegrasyonu gerekli" disabled/></label><label>Yeni şifre<input type="password" placeholder="Backend entegrasyonu gerekli" disabled/></label><button className="btn outline" disabled>Şifre güncelleme kullanılamıyor</button><div className="security-note"><Lock size={17}/> İki faktörlü doğrulama canlı sistemde etkinleştirilebilir.</div></section></div></>
}
function Support(){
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
function Legal({type="privacy"}){
 const docs={
 privacy:{name:"Gizlilik politikası",intro:"kızıl.dev web sitesi ve iletişim kanalları kapsamında kişisel verilerin işlenmesine ilişkin bilgilendirme.",title:<>Gizliliğe önem<br/><span className="gradient-text">veren bir yaklaşım.</span></>,sections:[
 ["1. Veri sorumlusu","Planlanan işletme modeli Eren Taha Çağın adına şahıs işletmesidir. İşletme henüz kurulmadığından kesin ticari unvan, tebligat adresi ve resmî iletişim bilgileri doğrulanmış değildir. Kuruluş tamamlandığında veri sorumlusunun kimliği ve iletişim bilgileri eklenecektir."],
 ["2. Mevcut prototip","Mevcut iletişim formu yalnızca tarayıcıda doğrulama ve gönderim simülasyonu yapar; form verilerini sunucuya veya e-postaya iletmez. Yönetici ve müşteri panelleri demo amaçlıdır. Demo profil bilgileri tarayıcının oturum depolamasında tutulabilir."],
 ["3. Gerçek hizmette işlenebilecek veriler","İletişim kanalı etkinleştirilirse ad-soyad, e-posta, isteğe bağlı telefon/şirket bilgisi ve mesaj içeriği; talebi yanıtlamak, ön görüşme yapmak ve teklif sürecini yürütmek için işlenebilir. Yalnızca gerekli veriler toplanmalı, özel nitelikli kişisel veriler talep edilmemelidir."],
 ["4. Amaç ve hukuki sebepler","Gerçek veri işleme başladığında her veri kategorisi ve amaç için 6698 sayılı Kanun'un 5. maddesindeki uygun işleme şartı somut olarak belirlenmelidir. Sözleşme öncesi talebin değerlendirilmesi veya hukuki yükümlülük gibi şartlar ancak gerçekten mevcutsa kullanılmalıdır."],
 ["5. Aktarım, saklama ve güvenlik","Barındırma, e-posta, analiz veya müşteri yönetimi sağlayıcıları kullanılmaya başlanırsa sağlayıcılar, veri işleme rolleri, aktarım ülkeleri ve hukuki güvenceler belirlenerek açıklanmalıdır. Saklama süreleri amaçla sınırlı belirlenmeli; güvenlik tedbirleri fiilen uygulanmalıdır."],
 ["6. Haklar ve başvuru","İlgili kişiler Kanun'un 11. maddesindeki hakları kapsamında veri sorumlusuna başvurabilir. Başvuru adresi, e-posta kanalı ve yöntem, işletme kuruluşu ve iletişim bilgileri doğrulandıktan sonra yayımlanacaktır."],
 ["7. Taslak niteliği","Bu metin hazırlık taslağıdır. Gerçek veri akışları, kullanılan hizmetler ve işletme bilgileri doğrulanmadan nihai gizlilik politikası veya aydınlatma metni olarak kullanılmamalıdır."]]},
 kvkk:{name:"KVKK aydınlatma metni",intro:"6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında işlem bazlı aydınlatma metni taslağı.",title:<>Kişisel verileriniz<br/><span className="gradient-text">hakkında bilgilendirme.</span></>,sections:[
 ["1. Veri sorumlusunun kimliği","Planlanan işletme modeli Eren Taha Çağın adına şahıs işletmesidir. İşletme henüz kurulmadığından kesin ticari unvan, adres ve başvuru kanalı doğrulanmış değildir. Kuruluş tamamlandığında gerçek kişi veri sorumlusunun kimliği ve iletişim bilgileri açıkça yazılacaktır."],
 ["2. Mevcut prototip","Şu anki iletişim formu gönderim yapmaz; girilen bilgiler sunucuya aktarılmaz veya e-posta ile iletilmez. Panel girişleri demo simülasyonudur. Gerçek müşteri hesabı veya canlı hizmet başvurusu oluşturulmaz."],
 ["3. Gerçek hizmette işlenebilecek veriler","İletişim talebi alınırsa ad-soyad, iletişim bilgileri, işletme bilgisi ve mesaj içeriği; talebin değerlendirilmesi ve sözleşme öncesi iletişim amaçlarıyla işlenebilir. Her amaç için veri kategorileri, hukuki sebep, saklama süresi ve alıcı grupları belirlenmelidir."],
 ["4. Aktarım ve toplama yöntemi","Veriler gerçek sistem devreye alındığında web formu, e-posta veya doğrudan iletişim yoluyla elde edilebilir. Hizmet sağlayıcılarına veya yetkili kurumlara aktarım ancak Kanun'daki şartlar sağlandığında yapılabilir. Yurt dışına aktarım ayrıca değerlendirilmelidir."],
 ["5. İlgili kişi hakları","İlgili kişiler Kanun'un 11. maddesindeki haklarını kullanabilir. Başvuru adresi ve e-posta bilgisi işletme kuruluşundan sonra eklenecektir."],
 ["6. Önemli not","Aydınlatma metni işleme faaliyeti, amaç, veri kategorisi, hukuki sebep ve alıcı grubu bazında somutlaştırılmalıdır. Genel gizlilik politikası, işlem bazlı aydınlatmanın yerine geçmez."]]},
 cookies:{name:"Çerez politikası",intro:"Web sitesi çerezleri ve tarayıcı depolama teknolojileri hakkında bilgilendirme.",title:<>Tercihler ve<br/><span className="gradient-text">çerez kullanımı.</span></>,sections:[
 ["1. Çerezler","Çerezler, internet sitelerinin tarayıcıda saklayabildiği küçük metin dosyalarıdır. Yerel depolama ve oturum depolama gibi tarayıcı teknolojileri de benzer amaçlarla kullanılabilir."],
 ["2. Mevcut prototip","Mevcut arayüzde analitik, reklam veya pazarlama çerezi kurulduğu varsayılmamaktadır. Demo panel oturumu ve demo profil tercihleri için sessionStorage kullanılabilir; bu çerez değildir ve tarayıcı oturumu sona erdiğinde temizlenir. Canlı ortam ayrıca teknik olarak kontrol edilmelidir."],
 ["3. Zorunlu ve isteğe bağlı teknolojiler","Gelecekte temel site işlevleri için zorunlu teknolojiler kullanılırsa amaçları açıklanacaktır. Analitik, kişiselleştirme veya reklam gibi zorunlu olmayan teknolojiler eklenirse amaçları tanımlanmalı ve gerekli olduğu durumlarda önceden tercih/izin mekanizması sunulmalıdır."],
 ["4. Üçüncü taraflar","Harici analiz, video, harita veya reklam servisleri eklenirse sağlayıcı, amaç, saklama süresi ve olası yurt dışı aktarım etkileri incelenerek politika güncellenecektir."],
 ["5. Tercihleri yönetme","Tarayıcı ayarlarından çerezler ve site verileri görüntülenebilir veya silinebilir. Üretim sürümünde isteğe bağlı çerezler kullanılırsa tercihleri değiştirmek için erişilebilir bir kontrol sunulmalıdır."],
 ["6. Taslak notu","Bu metin bilinen prototip davranışını açıklar; canlı ortamın teknik taraması yapılmadan kesin çerez envanteri sayılmaz."]]},
 terms:{name:"Kullanım koşulları",intro:"kızıl.dev web sitesinin ve önizleme alanlarının kullanımına ilişkin genel koşullar.",title:<>Açık ve anlaşılır<br/><span className="gradient-text">kullanım koşulları.</span></>,sections:[
 ["1. Taraf ve kapsam","Bu web sitesi, Eren Taha Çağın tarafından kurulması planlanan şahıs işletmesinin kızıl.dev markası altında sunacağı hizmetleri tanıtmak amacıyla hazırlanmaktadır. İşletme kuruluşu tamamlanıp resmî bilgiler doğrulandığında sözleşme tarafı ve iletişim bilgileri eklenecektir. Bu koşullar müşteri sözleşmelerinin yerine geçmez."],
 ["2. Demo alanları","Yönetici ve müşteri panelleri, kayıtlar, bildirimler ve istatistikler prototip amaçlıdır. Gerçek müşteri verisi, canlı işlem veya çalışan SaaS hizmeti olarak değerlendirilmemelidir. Demo alanlarına gerçek, gizli veya hassas bilgi girmeyin."],
 ["3. Hizmet ve tekliflerin niteliği","Hizmet açıklamaları genel bilgilendirme niteliğindedir. Proje kapsamı, ücret, ödeme, teslimat, bakım, destek ve fikrî haklar ayrıca yazılı teklif veya sözleşmeyle belirlenir."],
 ["4. Fikrî mülkiyet","Sitedeki marka unsurları, tasarımlar, metinler, görseller ve yazılım bileşenleri ilgili hak sahiplerine aittir veya izinli kullanılır. Yazılı izin olmadan çoğaltılamaz veya ticari amaçla kullanılamaz."],
 ["5. Kullanıcı yükümlülükleri","Kullanıcılar siteyi hukuka uygun kullanmalı; güvenliği veya işleyişi bozacak girişimlerde bulunmamalı ve üçüncü kişilerin haklarını ihlal etmemelidir."],
 ["6. Güncellemeler","Bu metin yayına hazırlık taslağıdır. İşletme bilgileri, hizmet modeli ve müşteri sözleşmeleri kesinleştiğinde gözden geçirilmelidir. Kullanıcıların emredici yasal hakları saklıdır."]]}
 };
 const doc=docs[type]||docs.privacy;
 return <PageShell eyebrow={type==="privacy"?"PRIVACY / DATA INFORMATION":type==="kvkk"?"KVKK / DATA SUBJECT NOTICE":type==="cookies"?"COOKIE / STORAGE NOTICE":"TERMS / SITE USAGE"} title={doc.title} intro={doc.intro}><div className="phase2-legal-layout"><aside><span className="eyebrow"><i/> DOCUMENT / {type==="privacy"?"01":type==="kvkk"?"02":type==="cookies"?"03":"04"}</span><div className="phase2-legal-aside-icon">{type==="privacy"?<Lock size={25}/>:<FileText size={25}/>}</div><b>{doc.name}</b><small>Son düzenleme: 20 Aralık 2026</small><span className="phase2-legal-note">Yayına hazırlık taslağı · İşletme kuruluşu, gerçek veri akışları ve iletişim bilgileri doğrulanmadan nihai hukuki belge olarak kullanılmamalıdır.</span></aside><div className="phase2-legal-content">{doc.sections.map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}</div></div></PageShell>
}function PageSkeleton(){return <div className="page-skeleton" role="status" aria-label="Sayfa içeriği yükleniyor"><span className="skeleton-line skeleton-kicker"/><span className="skeleton-line skeleton-title"/><span className="skeleton-line skeleton-copy"/><span className="skeleton-line skeleton-copy short"/><div className="skeleton-grid"><i/><i/><i/></div><span className="sr-only">İçerik yükleniyor...</span></div>}
function NotFound(){return <section className="not-found"><span aria-hidden="true">404</span><p className="eyebrow">PAGE NOT FOUND</p><h1>Bu sayfayı bulamadık.</h1><p>Aradığınız sayfa taşınmış veya mevcut olmayabilir. Ana sayfaya dönerek keşfe devam edebilirsiniz.</p><Button to="/">Ana sayfaya dön <ArrowRight/></Button></section>}
function SiteLoader({exiting}){
 const [stage,setStage]=useState(0)
 useEffect(()=>{const timers=[window.setTimeout(()=>setStage(1),1250),window.setTimeout(()=>setStage(2),2750)];return ()=>timers.forEach(window.clearTimeout)},[])
 return <div className={`site-loader ${exiting?'is-exiting':''}`} role="status" aria-label="kızıl.dev yükleniyor">
  <div className="loader-atmosphere"><i/><i/><i/></div>
  <div className={`loader-content loader-stage-${stage}`}>
   <div className="loader-brand"><span>kızıl<span>.dev</span></span></div>
   <div className="loader-orbit"><span/><span/><span/><b><img src="/kizil-dev-logo.png" alt="" /></b><i className="loader-orbit-sweep"/></div>
   <div className="loader-copy"><span className="eyebrow"><i/> INDEPENDENT DIGITAL STUDIO</span><h2>Fikirden <span className="gradient-text">teknolojiye.</span></h2><p aria-live="polite">{['Dijital dünyanın temeli hazırlanıyor','Yazılım ve zekâ aynı noktada buluşuyor','Yeni bir deneyim başlatılıyor'][stage]}</p></div>
   <div className="loader-progress"><span style={{width:stage===0?'28%':stage===1?'67%':'100%'}}/></div>
   <div className="loader-meta"><span>CREATING THE NEXT</span><span>0{stage+1} / 03</span></div>
   <div className="loader-signature">SOFTWARE <i/> INTELLIGENCE <i/> AUTOMATION</div>
  </div>
 </div>
}

const commandItems=[
 {label:'Ana sayfa',detail:'kızıl.dev ana sayfa',to:'/'},
 {label:'Hizmetler',detail:'Yazılım, yapay zekâ ve otomasyon',to:'/hizmetler'},
 {label:'Çözümler',detail:'İşletmeniz için dijital çözümler',to:'/cozumler'},
 {label:'Ürünler',detail:'SahaLink ve ürünlerimiz',to:'/urunler'},
 {label:'Hakkımızda',detail:'Marka yaklaşımımız',to:'/hakkimizda'},
 {label:'İletişim',detail:'Projenizi birlikte konuşalım',to:'/iletisim'},
 {label:'Destek merkezi',detail:'Yardım ve sık sorulan sorular',to:'/destek'},
 {label:'Müşteri girişi',detail:'Demo müşteri paneli',to:'/giris'},
 {label:'Yönetici girişi',detail:'Demo yönetim paneli',to:'/admin-giris'}
]
function GlobalCommandMenu(){
 const [open,setOpen]=useState(false)
 const [query,setQuery]=useState('')
 const navigate=useNavigate()
 useEffect(()=>{
  const openMenu=()=>{setQuery('');setOpen(true)}
  const onKeyDown=e=>{
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openMenu()}
   if(e.key==='Escape')setOpen(false)
  }
  window.addEventListener('keydown',onKeyDown)
  window.addEventListener('kizil:open-search',openMenu)
  return()=>{window.removeEventListener('keydown',onKeyDown);window.removeEventListener('kizil:open-search',openMenu)}
 },[])
 useEffect(()=>{if(!open)return;const previous=document.activeElement;const dialog=document.querySelector('.command-dialog');const input=dialog?.querySelector('.command-search-input');input?.focus();const trap=e=>{if(e.key!=='Tab')return;const items=[...(dialog?.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href]')||[])].filter(el=>el.offsetParent!==null);if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}};window.addEventListener('keydown',trap);return()=>{window.removeEventListener('keydown',trap);previous?.focus?.()}},[open])
 const filtered=commandItems.filter(item=>(item.label+' '+item.detail).toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr')))
 const go=to=>{setOpen(false);navigate(to)}
 return <>{open&&<div className="command-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false)}}><section className="command-dialog" role="dialog" aria-modal="true" aria-labelledby="command-title"><div className="command-dialog-head"><div><span className="eyebrow"><i/> QUICK NAVIGATION</span><h2 id="command-title">Nereye gitmek istersiniz?</h2></div><button type="button" className="command-close" onClick={()=>setOpen(false)} aria-label="Aramayı kapat"><X size={18}/></button></div><label className="command-search"><Search size={18}/><input className="command-search-input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Sayfa veya işlem ara..." aria-label="Sayfa ara"/><kbd>ESC</kbd></label><div className="command-results" role="listbox" aria-label="Arama sonuçları">{filtered.length?filtered.map(item=><button type="button" className="command-result" key={item.to} onClick={()=>go(item.to)} role="option"><span><b>{item.label}</b><small>{item.detail}</small></span><ArrowUpRight size={16}/></button>):<p className="command-empty">Aramanızla eşleşen bir sayfa bulunamadı.</p>}</div><div className="command-dialog-foot"><span><Command size={13}/> Kısayol: Ctrl / ⌘ + K</span><span>kızıl.dev</span></div></section></div>}</>
}

function ScrollProgress(){
 const [progress,setProgress]=useState(0)
 const [sections,setSections]=useState([])
 const [active,setActive]=useState(0)
 useEffect(()=>{
  const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?Math.min(100,Math.max(0,(window.scrollY/max)*100)):0)}
  update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update)
  const collect=()=>{const nodes=[...document.querySelectorAll('main section[id],main section[data-section]')].filter(n=>n.id||n.dataset.section);setSections(nodes.map((n,i)=>({id:n.id||n.dataset.section,label:n.dataset.label||n.getAttribute('aria-label')||`Bölüm ${i+1}` })))}
  collect();const observer=new MutationObserver(collect);observer.observe(document.body,{childList:true,subtree:true})
  const onSection=()=>{const nodes=[...document.querySelectorAll('main section[id],main section[data-section]')];let current=0;nodes.forEach((n,i)=>{if(n.getBoundingClientRect().top<window.innerHeight*.45)current=i});setActive(current)}
  window.addEventListener('scroll',onSection,{passive:true});onSection()
  return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);window.removeEventListener('scroll',onSection);observer.disconnect()}
 },[])
 return <><div className="scroll-progress" role="progressbar" aria-label="Sayfa ilerlemesi" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><span style={{transform:`scaleX(${progress/100})`}}/></div>{sections.length>1&&<nav className="section-indicator" aria-label="Sayfa bölümleri">{sections.map((s,i)=><a key={s.id} href={`#${s.id}`} className={active===i?'is-active':''} aria-label={s.label} aria-current={active===i?'location':undefined} title={s.label}/>)}</nav>}</>
}

function MediaLightbox(){
 const [media,setMedia]=useState(null)
 useEffect(()=>{
  const onClick=e=>{
   const img=e.target?.closest?.('img')
   if(!img||img.closest('a,button')||img.classList.contains('brand-logo')||img.classList.contains('footer-single-emblem')||img.closest('.site-loader'))return
   if(!img.currentSrc&&!img.src)return
   setMedia({src:img.currentSrc||img.src,alt:img.alt||'Görsel önizlemesi'})
  }
  const onKey=e=>{if(e.key==='Escape')setMedia(null)}
  document.addEventListener('click',onClick);window.addEventListener('keydown',onKey)
  return()=>{document.removeEventListener('click',onClick);window.removeEventListener('keydown',onKey)}
 },[])
 useEffect(()=>{if(!media)return;const previous=document.activeElement;const oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';const dialog=document.querySelector('.media-lightbox');const close=dialog?.querySelector('button');close?.focus();const trap=e=>{if(e.key!=='Tab')return;const items=[...(dialog?.querySelectorAll('button:not([disabled]),a[href]')||[])].filter(el=>el.offsetParent!==null);if(!items.length)return;e.preventDefault();items[0].focus()};window.addEventListener('keydown',trap);return()=>{window.removeEventListener('keydown',trap);document.body.style.overflow=oldOverflow;previous?.focus?.()}},[media])
 if(!media)return null
 return <div className="media-lightbox" role="dialog" aria-modal="true" aria-label="Tam ekran görsel görüntüleyici" onMouseDown={e=>{if(e.target===e.currentTarget)setMedia(null)}}><button className="media-lightbox-close" type="button" onClick={()=>setMedia(null)} aria-label="Görseli kapat"><X size={22}/></button><img src={media.src} alt={media.alt}/><p>{media.alt}</p></div>
}
function CustomCursor(){
 useEffect(()=>{
  if(!window.matchMedia?.('(pointer:fine)').matches||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
  const root=document.documentElement
  let raf=0
  const move=e=>{if(raf)return;raf=window.requestAnimationFrame(()=>{root.style.setProperty('--cursor-x',e.clientX+'px');root.style.setProperty('--cursor-y',e.clientY+'px');root.classList.add('has-custom-cursor');raf=0})}
  const leave=()=>root.classList.remove('has-custom-cursor')
  window.addEventListener('pointermove',move,{passive:true});document.addEventListener('pointerleave',leave)
  return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',leave);if(raf)window.cancelAnimationFrame(raf);root.classList.remove('has-custom-cursor')}
 },[])
 return <div className="custom-cursor" aria-hidden="true"><i/></div>
}

function BackToTop(){
 const [visible,setVisible]=useState(false)
 useEffect(()=>{const update=()=>setVisible(window.scrollY>650);window.addEventListener('scroll',update,{passive:true});update();return ()=>window.removeEventListener('scroll',update)},[])
 return <button className={`back-to-top ${visible?'is-visible':''}`} onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Yukarı çık"><ArrowUp size={17}/></button>
}
class AppErrorBoundary extends React.Component{
 constructor(props){super(props);this.state={failed:false}}
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(error){console.error('kızıl.dev render error:',error);this.setState({errorMessage:error?.message||'Bilinmeyen render hatası'})}
 render(){
  if(this.state.failed)return <main className="app-error" role="alert"><span className="eyebrow"><i/> KIZIL.DEV / PORTAL</span><h1>Bu ekran yüklenemedi.</h1><p>Sayfa oluşturulurken beklenmeyen bir hata oluştu. Yenileyerek tekrar deneyebilir veya ana sayfaya dönebilirsiniz.</p><details><summary>Teknik hata ayrıntısı</summary><code>{this.state.errorMessage||'Hata ayrıntısı alınamadı.'}</code></details><button type="button" onClick={()=>window.location.reload()}>Sayfayı yenile</button><a href="/">Ana sayfaya dön</a></main>
  return this.props.children
 }
}
export default function App(){
 const loc=useLocation()
 useEffect(()=>{
  const metadata={
   "/":{title:"kızıl.dev — Fikirden teknolojiye",description:"Özel yazılım, yapay zekâ ve otomasyonla işletmeler için akıllı dijital ürünler ve sürdürülebilir sistemler geliştiriyoruz."},
   "/hizmetler":{title:"Hizmetlerimiz — kızıl.dev",description:"Özel yazılım, yapay zekâ, otomasyon, dijital ürün, web ve e-ticaret çözümlerimizi keşfedin."},
   "/calismalar":{title:"Çalışmalar & ürün laboratuvarı — kızıl.dev",description:"kızıl.dev ürün prototiplerini, etkileşimli demolarını ve teknik çalışmalarını keşfedin."},
   "/notlar":{title:"Teknoloji notları — kızıl.dev",description:"Yazılım, ürün geliştirme, yapay zekâ ve otomasyon üzerine pratik notlar."},
   "/surec":{title:"Çalışma sürecimiz — kızıl.dev",description:"Keşiften tasarıma, geliştirmeden teslim ve sürekli gelişime kızıl.dev çalışma yaklaşımı."},
   "/hizmet-karsilastir":{title:"Hizmet karşılaştırma — kızıl.dev",description:"kızıl.dev hizmetlerini karşılaştırın."}, "/cozum-bulucu":{title:"Akıllı çözüm bulucu — kızıl.dev",description:"İşletmeniz için uygun dijital çözüm yolunu keşfedin."}, "/proje-sihirbazi":{title:"Proje sihirbazı — kızıl.dev",description:"Projenizin kapsamını adım adım oluşturun."}, "/teklif":{title:"Teklif konfigüratörü — kızıl.dev",description:"İhtiyaçlarınıza göre proje kapsamı oluşturun."}, "/verimlilik":{title:"Verimlilik hesaplayıcısı — kızıl.dev",description:"Manuel iş yükünüzün zaman ve maliyet etkisini hesaplayın."}, "/crm-simulatoru":{title:"CRM simülatörü — kızıl.dev",description:"Örnek CRM satış akışını deneyimleyin."}, "/otomasyon-olusturucu":{title:"Otomasyon akışı oluşturucu — kızıl.dev",description:"Örnek otomasyon iş akışınızı tasarlayın."}, "/teknoloji-mimarisi":{title:"Teknoloji mimarisi — kızıl.dev",description:"Modern dijital ürün mimarisini keşfedin."}, "/ai-asistan":{title:"kızıl.dev AI asistanı — demo",description:"kızıl.dev AI keşif asistanı frontend demosu."}, "/baslangic-merkezi":{title:"Proje başlangıç merkezi — kızıl.dev",description:"Projeniz için interaktif araçları keşfedin."},
   "/cozumler":{title:"İşletmeniz için dijital çözümler — kızıl.dev",description:"Saha operasyonları, yönetim raporları, yapay zekâ ve müşteri deneyimi için ihtiyacınıza uygun çözümler."},
   "/urunler":{title:"Ürünlerimiz — kızıl.dev",description:"SahaLink saha operasyonları platformunu ve kızıl.dev ürün ekosistemini keşfedin."},
   "/hakkimizda":{title:"Hakkımızda — kızıl.dev",description:"kızıl.dev yaklaşımını, üretim ilkelerini ve strateji, tasarım ve mühendislik modelini tanıyın."},
   "/iletisim":{title:"İletişim — kızıl.dev",description:"Dijital ürün, özel yazılım veya otomasyon fikrinizi kızıl.dev ekibiyle konuşun."},
   "/giris":{title:"Müşteri girişi — kızıl.dev",description:"kızıl.dev müşteri çalışma alanı."},
   "/admin-giris":{title:"Yönetici girişi — kızıl.dev",description:"kızıl.dev yönetim alanı."},
   "/destek":{title:"Destek merkezi — kızıl.dev",description:"Projeler, destek talepleri ve çalışma süreçleri hakkında yardım alın."},
   "/gizlilik":{title:"Gizlilik politikası — kızıl.dev",description:"kızıl.dev gizlilik ve veri işleme bilgilendirmesi."},
   "/kvkk-aydinlatma":{title:"KVKK aydınlatma metni — kızıl.dev",description:"Kişisel verilerin işlenmesine ilişkin aydınlatma taslağı."},
   "/cerezler":{title:"Çerez politikası — kızıl.dev",description:"kızıl.dev çerez ve tarayıcı depolama bilgilendirmesi."},
   "/kosullar":{title:"Kullanım koşulları — kızıl.dev",description:"kızıl.dev web sitesi kullanım koşulları."}
  }
  const meta=metadata[loc.pathname]||{title:"Sayfa bulunamadı — kızıl.dev",description:"Aradığınız sayfa bulunamadı. kızıl.dev ana sayfasına dönün."}
  document.title=meta.title
  const description=document.querySelector('meta[name="description"]')
  if(description)description.setAttribute('content',meta.description)
  const ogTitle=document.querySelector('meta[property="og:title"]')
  if(ogTitle)ogTitle.setAttribute('content',meta.title)
  const ogDescription=document.querySelector('meta[property="og:description"]')
  if(ogDescription)ogDescription.setAttribute('content',meta.description)
  const isPrivateRoute=loc.pathname.startsWith('/panel')||loc.pathname.startsWith('/admin')
  const robots=document.querySelector('meta[name="robots"]')
  if(robots)robots.setAttribute('content',isPrivateRoute?'noindex,nofollow':'index,follow')
  let canonical=document.querySelector('link[rel="canonical"]')
  if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.appendChild(canonical)}
  canonical.href=window.location.origin+loc.pathname
  const ogUrl=document.querySelector('meta[property="og:url"]')
  if(ogUrl)ogUrl.setAttribute('content',canonical.href)
 },[loc.pathname])
 const isAdminRoute=loc.pathname==='/admin'||loc.pathname.startsWith('/admin/')
 const isClientRoute=loc.pathname==='/panel'||loc.pathname.startsWith('/panel/')
 const portal=isClientRoute||isAdminRoute
 const admin=isAdminRoute
 const [demoFallback,setDemoFallback]=useState({client:false,admin:false})
 const [loading,setLoading]=useState(true)
 const [exiting,setExiting]=useState(false)
 useEffect(()=>{const exitTimer=window.setTimeout(()=>setExiting(true),3900);const doneTimer=window.setTimeout(()=>setLoading(false),4550);return ()=>{window.clearTimeout(exitTimer);window.clearTimeout(doneTimer)}},[])
 useEffect(()=>{
  window.scrollTo(0,0)
  const selector='.section-head,.service-card,.split-band > div:first-child,.architecture,.product-card,.cta-inner,.page-hero .eyebrow,.page-hero h1,.page-hero p,.service-row,.solution-card,.process-item,.value-card,.contact-layout > *, .form-card,.panel-card,.stat-card,.activity-row,.file-card,.settings-grid > *'
  const nodes=[...document.querySelectorAll(selector)]
  if(!('IntersectionObserver' in window)){nodes.forEach(n=>n.classList.add('is-visible'));return}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -45px 0px'})
  nodes.forEach((node,index)=>{node.classList.add('reveal-on-scroll');node.style.setProperty('--reveal-delay',`${Math.min(index%4,3)*85}ms`);observer.observe(node)})
  const glowCards=[...document.querySelectorAll('.service-card,.product-card')]
  const moveGlow=event=>{const rect=event.currentTarget.getBoundingClientRect();event.currentTarget.style.setProperty('--mx',`${event.clientX-rect.left}px`);event.currentTarget.style.setProperty('--my',`${event.clientY-rect.top}px`)}
  glowCards.forEach(card=>card.addEventListener('pointermove',moveGlow))
  return ()=>{observer.disconnect();glowCards.forEach(card=>card.removeEventListener('pointermove',moveGlow))}
 },[loc.pathname])
 const portalAuthorized=portal&&(demoFallback[admin?'admin':'client']||(()=>{try{return sessionStorage.getItem(admin?'kizil_demo_admin':'kizil_demo_client')==='1'}catch{return false}})())
 const content=portal
  ? (portalAuthorized ? <PortalLayout admin={admin}><Suspense fallback={<PageSkeleton/>}><Routes><Route path="/panel" element={<CustomerWorkspace page="overview"/>}/><Route path="/panel/zaman-cizelgesi" element={<CustomerWorkspace page="timeline"/>}/><Route path="/panel/gorevler" element={<CustomerWorkspace page="tasks"/>}/><Route path="/panel/dosya-merkezi" element={<CustomerWorkspace page="files"/>}/><Route path="/panel/destek" element={<CustomerWorkspace page="support"/>}/><Route path="/panel/aktiviteler" element={<CustomerWorkspace page="activity"/>}/><Route path="/panel/hizmetlerim" element={<CustomerWorkspace page="services"/>}/><Route path="/panel/takvim" element={<CustomerWorkspace page="calendar"/>}/><Route path="/panel/faturalar" element={<CustomerWorkspace page="billing"/>}/><Route path="/panel/ayarlar" element={<CustomerWorkspace page="settings"/>}/><Route path="/panel/projeler" element={<DataPage type="projeler"/>}/><Route path="/panel/dosyalar" element={<CustomerWorkspace page="files"/>}/><Route path="/admin" element={<Dashboard admin/>}/><Route path="/admin/gorevler" element={<AdminOperations type="tasks"/>}/><Route path="/admin/etkinlikler" element={<AdminOperations type="events"/>}/><Route path="/admin/cizelge" element={<AdminOperations type="timeline"/>}/>{['musteriler','projeler','teklifler','hizmetler','talepler','leadler','icerik','medya','aktivite-merkezi','ayarlar'].map(x=><Route key={x} path={'/admin/'+x} element={x==='talepler'?<AdminSupport/>:x==='musteriler'?<AdminCustomers/>:x==='projeler'?<AdminProjects/>:x==='teklifler'?<AdminOffers/>:x==='hizmetler'?<AdminCatalog/>:x==='icerik'?<AdminContentStudio/>:x==='medya'?<AdminMediaLibrary/>:x==='aktivite-merkezi'?<AdminActivityCenter/>:x==='ayarlar'?<AdminSettingsCenter/>:<DataPage key={x} type={x} admin/>}/>)}<Route path="*" element={<NotFound/>}/></Routes></Suspense></PortalLayout> : <Navigate to={admin?'/admin-giris':'/giris'} replace/>)
  : <><Header/><main id="main-content" tabIndex="-1" key={loc.pathname} className="route-enter"><Suspense fallback={<PageSkeleton/>}><Routes><Route path="/" element={<Home/>}/><Route path="/hizmetler" element={<Services/>}/><Route path="/calismalar" element={<WorkShowcase/>}/><Route path="/notlar" element={<InsightsPage/>}/><Route path="/surec" element={<ProcessPage/>}/>
<Route path="/hizmetler/:slug" element={<ServiceDetail/>}/><Route path="/hizmet-karsilastir" element={<ServiceCompare/>}/><Route path="/cozum-bulucu" element={<SolutionFinder/>}/><Route path="/proje-sihirbazi" element={<ProjectWizard/>}/><Route path="/teklif" element={<QuoteConfigurator/>}/><Route path="/verimlilik" element={<EfficiencyCalculator/>}/><Route path="/crm-simulatoru" element={<CRMSimulator/>}/><Route path="/otomasyon-olusturucu" element={<WorkflowBuilder/>}/><Route path="/teknoloji-mimarisi" element={<ArchitectureMap/>}/><Route path="/ai-asistan" element={<AIAssistant/>}/><Route path="/baslangic-merkezi" element={<ConversionHub/>}/><Route path="/cozumler" element={<Solutions/>}/><Route path="/urunler" element={<Products/>}/><Route path="/hakkimizda" element={<About/>}/><Route path="/iletisim" element={<Contact/>}/><Route path="/giris" element={<Auth onAuthorized={()=>setDemoFallback(v=>({...v,client:true}))}/>}/><Route path="/admin-giris" element={<Auth admin onAuthorized={()=>setDemoFallback(v=>({...v,admin:true}))}/>}/><Route path="/destek" element={<Support/>}/><Route path="/gizlilik" element={<Legal type="privacy"/>}/><Route path="/kvkk-aydinlatma" element={<Legal type="kvkk"/>}/><Route path="/cerezler" element={<Legal type="cookies"/>}/><Route path="/kosullar" element={<Legal type="terms"/>}/><Route path="*" element={<NotFound/>}/></Routes></Suspense></main><Footer/></>
 return <><GlobalCommandMenu/><MediaLightbox/><CustomCursor/><a className="skip-link" href="#main-content">İçeriğe geç</a><ScrollProgress/>{loading&&<SiteLoader exiting={exiting}/>}<div className="app-shell"><AppErrorBoundary>{content}</AppErrorBoundary></div><BackToTop/></>
}
