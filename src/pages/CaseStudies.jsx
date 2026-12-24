import {ArrowLeft,ArrowUpRight,Check,Layers} from 'lucide-react'
import {Link,useParams} from 'react-router-dom'
import {Button,PageShell} from '../components/SitePrimitives.jsx'
import {caseStudies,getCaseStudy} from '../lib/caseStudies.js'

function CaseCard({item,index}){return <article className="case-study-card"><div className="case-study-card-top"><span>0{index+1} / CONCEPT</span><span>{item.sector}</span></div><div className="case-study-card-icon"><Layers size={22}/></div><span className="case-study-type">{item.type}</span><h2>{item.title}</h2><p>{item.summary}</p><Link to={'/referanslar/'+item.slug}>Senaryoyu incele <ArrowUpRight size={16}/></Link></article>}

function CaseDetail({item}){return <PageShell eyebrow={'CASE STUDY / '+item.sector.toUpperCase()} title={<>{item.title}</>} intro={item.summary}>
 <div className="case-study-disclosure" role="note"><strong>Şeffaflık notu</strong><p>Bu sayfa, çözüm yaklaşımını anlatmak için hazırlanmış temsili bir konsept senaryodur. Gerçek müşteri projesi, teslim edilmiş iş, ölçülmüş sonuç veya müşteri referansı değildir.</p></div>
 <div className="case-study-detail-grid"><section><span className="eyebrow"><i/> SENARYO</span><h2>Bağlam</h2><p>{item.context}</p></section><section><span className="eyebrow"><i/> İHTİYAÇ</span><h2>Ele alınan problem</h2><p>{item.challenge}</p></section></div>
 <section className="case-study-approach"><span className="eyebrow"><i/> TASARIM YAKLAŞIMI</span><h2>Çözüm nasıl kurgulanabilir?</h2><ol>{item.approach.map((step,index)=><li key={step}><span>0{index+1}</span>{step}</li>)}</ol></section>
 <section className="case-study-experience"><span className="eyebrow"><i/> HEDEFLENEN DENEYİM</span><p>{item.experience}</p><span className="case-study-not-metric">Ölçülmüş performans sonucu veya garanti edilen kazanım içermez.</span></section>
 <section className="case-study-capabilities"><h2>İlgili yetkinlik alanları</h2><div>{item.capabilities.map(capability=><span key={capability}><Check size={15}/>{capability}</span>)}</div></section>
 <div className="case-study-back"><Link to="/referanslar"><ArrowLeft size={16}/> Tüm konsept senaryolarına dön</Link><Button to="/iletisim">Benzer bir ihtiyacı konuşalım <ArrowUpRight size={16}/></Button></div>
 </PageShell>}

export function CaseStudies(){const {slug}=useParams();const selected=slug?getCaseStudy(slug):null
 if(slug&&!selected)return <PageShell eyebrow="CASE STUDY / NOT FOUND" title="Bu senaryoyu bulamadık." intro="Tüm konsept senaryolarına dönerek örnek çözüm yaklaşımlarını inceleyebilirsiniz."><Button to="/referanslar">Tüm senaryoları görüntüle</Button></PageShell>
 if(selected)return <CaseDetail item={selected}/>
 return <><PageShell eyebrow="CASE STUDIES / CONCEPT LIBRARY" title={<>Gerçek ihtiyaçlardan,<br/><span className="gradient-text">örnek çözüm senaryolarına.</span></>} intro="Farklı iş alanlarında karşılaşılabilecek problemleri ve bunlara yönelik dijital ürün yaklaşımlarını inceleyin. Bu bölümdeki içerikler konsept senaryolardır; müşteri referansı veya tamamlanmış proje beyanı değildir.">
 <div className="case-study-disclosure" role="note"><strong>Örnek çalışma alanı</strong><p>Aşağıdaki üç içerik, kızıl.dev'in problem çözme ve ürün tasarlama yaklaşımını göstermek için hazırlanmış temsili senaryolardır. Gerçek müşteri, proje teslimi, ölçüm sonucu veya başarı iddiası olarak sunulmaz.</p></div>
 <div className="case-study-grid">{caseStudies.map((item,index)=><CaseCard item={item} index={index} key={item.slug}/>)}</div>
 <div className="case-study-bottom-cta"><div><span className="eyebrow"><i/> YOUR NEXT CASE</span><h2>İşinizin ihtiyacına özel bir çözüm tasarlayalım.</h2><p>Önce problemi ve hedefi anlayalım; sonra doğru kapsamı birlikte belirleyelim.</p></div><Button to="/iletisim">Projenizi konuşalım <ArrowUpRight size={16}/></Button></div>
 </PageShell></>
}
