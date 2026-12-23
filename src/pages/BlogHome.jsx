import {useMemo,useState} from 'react'
import {ArrowDownRight,ArrowUpRight,BookOpen,Clock3,Search,Sparkles} from 'lucide-react'
import {Link} from 'react-router-dom'
import {blogArticles} from '../lib/blogArticles.js'

const categories=['Tümü','Yazılım & Ürün','Yapay Zekâ','Otomasyon','Dijital Strateji']
const articles=[
 {id:'discovery',category:'Dijital Strateji',read:'5 dk',title:'İyi bir dijital ürün, doğru soruyla başlar',desc:'Teknoloji seçmeden önce problemi, kullanıcıyı ve başarı ölçütünü netleştirmenin yolu.',type:'STRATEJİ NOTU',tone:'violet',featured:true,href:'/blog/dijital-urun-dogru-soruyla-baslar'},
 {id:'ai-workflows',category:'Yapay Zekâ',read:'7 dk',title:'Yapay zekâyı iş akışına dahil etmeden önce',desc:'Veri kalitesi, insan kontrolü ve ölçülebilir fayda üzerinden doğru başlangıç noktasını bulmak.',type:'AI & INTELLIGENCE',tone:'blue',href:'/blog/isletmelerde-yapay-zeka-dogru-baslangic'},
 {id:'automation',category:'Otomasyon',read:'6 dk',title:'Hangi süreçler otomasyona hazır?',desc:'Tekrarlanan işleri analiz ederek güvenli ve sürdürülebilir otomasyon fırsatlarını belirlemek.',type:'WORKFLOW DESIGN',tone:'pink',href:'/blog/hangi-is-surecleri-otomasyona-hazir'},
 {id:'architecture',category:'Yazılım & Ürün',read:'8 dk',title:'Ürününüz büyürken mimari nasıl düşünülmeli?',desc:'Bugünün ihtiyacını karşılayan, yarının değişimine alan bırakan teknik kararlar.',type:'ENGINEERING',tone:'blue',href:'/blog/ozel-yazilim-mi-hazir-saas-mi'},
 {id:'website',category:'Dijital Strateji',read:'4 dk',title:'Kurumsal web sitesi bir vitrin olmaktan fazlası',desc:'Güven, içerik ve dönüşüm deneyimini aynı dijital yolculukta birleştirmek.',type:'DIGITAL PRESENCE',tone:'violet',href:'/blog/isletmelerde-yapay-zeka-dogru-baslangic'},
 {id:'product',category:'Yazılım & Ürün',read:'6 dk',title:'MVP kapsamını doğru belirlemek',desc:'İlk sürümde neyin bulunması, neyin sonraya bırakılması gerektiğine karar vermek.',type:'PRODUCT THINKING',tone:'pink',href:'/blog/dijital-urun-dogru-soruyla-baslar'}
]

export function BlogHome(){
 const [category,setCategory]=useState('Tümü')
 const [query,setQuery]=useState('')
 const filtered=useMemo(()=>{
  const q=query.trim().toLocaleLowerCase('tr')
  return articles.filter(item=>(category==='Tümü'||item.category===category)&&(!q||[item.title,item.desc,item.category].some(v=>v.toLocaleLowerCase('tr').includes(q))))
 },[category,query])
 const featured=articles[0]
 return <main className="blog-page">
  <section className="blog-hero">
   <div className="container blog-hero-inner">
    <div className="blog-hero-copy">
     <span className="eyebrow"><i/> KIZIL.DEV JOURNAL / 01</span>
     <h1>Teknolojiyi<br/><span className="gradient-text">anlamak,</span><br/>daha iyisini üretmek.</h1>
     <p>Yazılım, yapay zekâ, otomasyon ve dijital ürün geliştirme üzerine fikirler, rehberler ve sahadan öğrenilenler.</p>
     <a className="blog-scroll-link" href="#blog-library">İçerikleri keşfet <ArrowDownRight size={16}/></a>
    </div>
    <div className="blog-hero-art" aria-hidden="true">
     <div className="blog-art-orbit blog-art-orbit-a"/><div className="blog-art-orbit blog-art-orbit-b"/>
     <div className="blog-art-core"><Sparkles size={30}/><b>IDEAS<br/>INTO IMPACT</b><span>kızıl.dev / journal</span></div>
     <span className="blog-art-label blog-art-label-a">THINK · BUILD · GROW</span><span className="blog-art-label blog-art-label-b">FIELD NOTES / 2026</span>
    </div>
   </div>
  </section>
  <section className="container blog-featured-section">
   <div className="blog-section-kicker"><span>01 / EDITOR'S PICK</span><i/></div>
   <article className="blog-featured-card">
    <div className="blog-featured-art"><span className="blog-art-index">KZL / INSIGHT 001</span><div className="blog-featured-orbit"/><div className="blog-featured-symbol"><BookOpen size={35}/></div><span className="blog-featured-art-caption">CLARITY BEFORE CODE</span></div>
    <div className="blog-featured-copy"><span className="blog-category-label">{featured.category}</span><span className="blog-featured-type">{featured.type}</span><h2>{featured.title}</h2><p>{featured.desc}</p><div className="blog-reading-meta"><span><Clock3 size={14}/> {featured.read} okuma</span><span>EDITORYAL SEÇKİ</span></div><Link to={featured.href} className="blog-read-link">Yazıyı oku <ArrowUpRight size={17}/></Link></div>
   </article>
  </section>
  <section className="container blog-library-section" id="blog-library">
   <div className="blog-library-heading"><div><span className="eyebrow"><i/> THE KNOWLEDGE LIBRARY</span><h2>Merak ettiğiniz konudan<br/><span className="gradient-text">başlayın.</span></h2></div><p>Teknik kavramları sadeleştiren, karar süreçlerine yardımcı olan ve üretim yaklaşımımızı paylaşan içerikler.</p></div>
   <div className="blog-toolbar"><div className="blog-filters" role="group" aria-label="Blog kategorileri">{categories.map(item=><button type="button" key={item} onClick={()=>setCategory(item)} className={category===item?'active':''} aria-pressed={category===item}>{item}</button>)}</div><label className="blog-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="İçeriklerde ara..." aria-label="Blog içeriklerinde ara"/></label></div>
   <div className="blog-results-meta"><span>{filtered.length} içerik</span><span>FİKİR · BİLGİ · UYGULAMA</span></div>
   {filtered.length?<div className="blog-card-grid">{filtered.map((item,index)=><article className={'blog-card blog-card-'+item.tone} key={item.id}><div className="blog-card-art"><span>{item.type}</span><div className="blog-card-art-ring"/><b>0{index+1}</b></div><div className="blog-card-body"><div className="blog-card-meta"><span>{item.category}</span><span><Clock3 size={12}/>{item.read}</span></div><h3>{item.title}</h3><p>{item.desc}</p><Link to={item.href}>Yazıyı oku <ArrowUpRight size={15}/></Link></div></article>)}</div>:<div className="blog-empty" role="status">Aramanızla eşleşen içerik bulunamadı. Farklı bir kelime veya kategori deneyin.</div>}
  </section>
  <section className="blog-bottom-cta"><div className="container blog-bottom-inner"><div><span className="eyebrow"><i/> LET'S BUILD WHAT'S NEXT</span><h2>Bir fikri birlikte<br/><span className="gradient-text">gerçeğe dönüştürelim.</span></h2><p>İhtiyacınızı, hedefinizi ve teknolojiyle çözmek istediğiniz problemi konuşalım.</p></div><Link className="btn primary" to="/iletisim">Projenizi konuşalım <ArrowUpRight size={17}/></Link></div></section>
 </main>
}
