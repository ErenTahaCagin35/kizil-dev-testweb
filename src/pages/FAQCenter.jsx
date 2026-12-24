import {useMemo,useState} from 'react'
import {ArrowUpRight,ChevronDown,HelpCircle,Search} from 'lucide-react'
import {Link} from 'react-router-dom'
import {faqCategories,faqItems} from '../lib/faqItems.js'

export function FAQCenter(){
 const [category,setCategory]=useState('Tümü')
 const [query,setQuery]=useState('')
 const [openId,setOpenId]=useState(faqItems[0]?.id??null)
 const filtered=useMemo(()=>{
  const normalized=query.trim().toLocaleLowerCase('tr')
  return faqItems.filter(item=>(category==='Tümü'||item.category===category)&&(!normalized||[item.question,item.answer,item.category].some(value=>value.toLocaleLowerCase('tr').includes(normalized))))
 },[category,query])
 const changeCategory=(value)=>{setCategory(value);setOpenId(null)}
 const changeQuery=(value)=>{setQuery(value);setOpenId(null)}
 return <main className="faq-center-page">
  <section className="faq-center-hero"><div className="container faq-center-hero-inner"><span className="eyebrow"><i/> KIZIL.DEV / KNOWLEDGE CENTER</span><div className="faq-center-hero-grid"><div><h1>Aklınızdaki sorulara<br/><span className="gradient-text">net yanıtlar.</span></h1><p>Hizmetlerimiz, proje yaklaşımımız ve teknik süreçlerimiz hakkında merak ettiklerinizi keşfedin. Aradığınız yanıtı bulamazsanız bize ulaşın.</p></div><div className="faq-center-hero-mark" aria-hidden="true"><HelpCircle size={58}/><span>ANSWERS<br/>WITHOUT NOISE</span></div></div></div></section>
  <section className="container faq-center-content" aria-label="Sık sorulan sorular">
   <div className="faq-center-toolbar"><div className="faq-center-categories" role="group" aria-label="SSS kategorileri">{faqCategories.map(item=><button type="button" key={item} className={category===item?'active':''} aria-pressed={category===item} onClick={()=>changeCategory(item)}>{item}</button>)}</div><label className="faq-center-search"><Search size={17}/><input type="search" value={query} onChange={event=>changeQuery(event.target.value)} placeholder="Sorularda ara..." aria-label="Sık sorulan sorularda ara"/></label></div>
   <div className="faq-center-results-meta"><span>{filtered.length} soru</span><span>YANITLAR / KIZIL.DEV</span></div>
   {filtered.length?<div className="faq-center-list">{filtered.map((item,index)=>{const isOpen=openId===item.id;const panelId='faq-answer-'+item.id;return <article className={'faq-center-item '+(isOpen?'is-open':'')} key={item.id}><h2><button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={()=>setOpenId(isOpen?null:item.id)}><span className="faq-center-number">{String(index+1).padStart(2,'0')}</span><span className="faq-center-question">{item.question}<small>{item.category}</small></span><ChevronDown size={19} aria-hidden="true"/></button></h2><div className="faq-center-answer" id={panelId} role="region" aria-label={item.question} hidden={!isOpen}><p>{item.answer}</p></div></article>})}</div>:<div className="faq-center-empty" role="status"><HelpCircle size={22}/><h2>Bu aramayla eşleşen bir soru bulamadık.</h2><p>Farklı bir kelime deneyebilir veya kategori filtresini değiştirebilirsiniz.</p><button type="button" onClick={()=>{setQuery('');setCategory('Tümü');setOpenId(faqItems[0]?.id??null)}}>Filtreleri temizle</button></div>}
  </section>
  <section className="faq-center-cta"><div className="container faq-center-cta-inner"><div><span className="eyebrow"><i/> NEED A HUMAN ANSWER?</span><h2>Aradığınız yanıt burada değil mi?</h2><p>Projenizin ihtiyaçlarını birlikte değerlendirelim; size özel soruları doğrudan konuşalım.</p></div><Link className="btn primary" to="/iletisim">İletişime geçin <ArrowUpRight size={17}/></Link></div></section>
 </main>
}
