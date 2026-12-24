import {useMemo,useState} from 'react'
import {ArrowDownRight,ArrowUpRight,BookOpen,Search,Sparkles} from 'lucide-react'
import {Link} from 'react-router-dom'
import {glossaryCategories,glossaryTerms} from '../lib/glossaryTerms.js'

const alphabet=[...'ABCÇDEFGHIİJKLMNOÖPRSŞTUÜVWYZ']

export function TechnologyGlossary(){
 const [query,setQuery]=useState('')
 const [category,setCategory]=useState('Tümü')
 const [letter,setLetter]=useState('Tümü')
 const [selected,setSelected]=useState('API')
 const filtered=useMemo(()=>{
  const q=query.trim().toLocaleLowerCase('tr')
  return glossaryTerms.filter(item=>(category==='Tümü'||item.category===category)&&(letter==='Tümü'||item.letter===letter)&&(!q||[item.term,item.short,item.definition,item.category,...item.related].some(value=>value.toLocaleLowerCase('tr').includes(q))))
 },[query,category,letter])
 const active=filtered.find(item=>item.term===selected)||filtered[0]
 const letters=[...new Set(glossaryTerms.map(item=>item.letter))]
 return <main className="glossary-page">
  <section className="glossary-hero"><div className="container glossary-hero-inner">
   <div><span className="eyebrow"><i/> KIZIL.DEV KNOWLEDGE / 03</span><h1>Teknolojinin<br/><span className="gradient-text">dilini çözün.</span></h1><p>Karmaşık kavramları sadeleştiren, yazılım ve dijital ürün dünyasında yolunuzu bulmanıza yardımcı olan açık bir başvuru kaynağı.</p><a href="#glossary-library" className="glossary-scroll">Sözlüğü keşfet <ArrowDownRight size={16}/></a></div>
   <div className="glossary-hero-visual" aria-hidden="true"><div className="glossary-visual-orbit"/><div className="glossary-visual-core"><BookOpen size={31}/><b>KNOWLEDGE<br/>IS A TOOL</b><span>GLOSSARY / 2026</span></div><span className="glossary-visual-index">A—Z</span></div>
  </div></section>
  <section className="container glossary-content" id="glossary-library">
   <div className="glossary-heading"><div><span className="eyebrow"><i/> THE KNOWLEDGE INDEX</span><h2>Aradığınız kavramı<br/><span className="gradient-text">bulun.</span></h2></div><p>Terimleri alfabetik sırayla inceleyin, kategoriye göre daraltın veya doğrudan arayın.</p></div>
   <label className="glossary-search"><Search size={18}/><input value={query} onChange={event=>{setQuery(event.target.value);setLetter('Tümü')}} placeholder="Terim, açıklama veya konu ara..." aria-label="Teknoloji sözlüğünde ara"/><span>{filtered.length} / {glossaryTerms.length}</span></label>
   <div className="glossary-categories" role="group" aria-label="Sözlük kategorileri">{glossaryCategories.map(item=><button type="button" key={item} onClick={()=>{setCategory(item);setLetter('Tümü')}} className={category===item?'active':''} aria-pressed={category===item}>{item}</button>)}</div>
   <div className="glossary-alphabet" role="group" aria-label="Alfabetik filtre"><button type="button" className={letter==='Tümü'?'active':''} aria-pressed={letter==='Tümü'} onClick={()=>setLetter('Tümü')}>Tümü</button>{alphabet.map(item=><button type="button" key={item} disabled={!letters.includes(item)||!filtered.some(term=>term.letter===item)} className={letter===item?'active':''} aria-pressed={letter===item} onClick={()=>setLetter(item)}>{item}</button>)}</div>
   <div className="glossary-results" aria-live="polite">
    <div className="glossary-term-list"><div className="glossary-list-head"><span>KAVRAMLAR</span><span>{filtered.length} SONUÇ</span></div>
     {filtered.length?filtered.map(item=><button type="button" key={item.term} className={'glossary-term-option'+(active?.term===item.term?' active':'')} onClick={()=>setSelected(item.term)} aria-pressed={active?.term===item.term}><span className="glossary-term-letter">{item.letter}</span><span><b>{item.term}</b><small>{item.category}</small></span><ArrowUpRight size={15}/></button>):<div className="glossary-empty" role="status"><Search size={23}/><b>Aradığınız terimi bulamadık.</b><span>Arama kelimesini veya filtreleri değiştirmeyi deneyin.</span><button type="button" onClick={()=>{setQuery('');setCategory('Tümü');setLetter('Tümü')}}>Filtreleri temizle</button></div>}
    </div>
    {active&&<article className="glossary-definition"><div className="glossary-definition-top"><span>TERM / {String(glossaryTerms.indexOf(active)+1).padStart(2,'0')}</span><span>{active.category.toUpperCase()}</span></div><span className="glossary-definition-letter">{active.letter}</span><h3>{active.term}</h3><p className="glossary-definition-short">{active.short}</p><div className="glossary-definition-rule"/><h4>Ne anlama gelir?</h4><p>{active.definition}</p><div className="glossary-example"><span>GERÇEK HAYATTAN ÖRNEK</span><p>{active.example}</p></div><div className="glossary-related"><span>İLGİLİ KAVRAMLAR</span><div>{active.related.map(term=><button type="button" key={term} onClick={()=>{const found=glossaryTerms.find(item=>item.term.toLocaleLowerCase('tr')===term.toLocaleLowerCase('tr'));if(found){setQuery('');setCategory('Tümü');setLetter('Tümü');setSelected(found.term)}}}>{term}</button>)}</div></div></article>}
   </div>
   <div className="glossary-footnote"><Sparkles size={15}/><p>Bu sözlük, teknoloji kavramlarını anlaşılır bir dille açıklamak için hazırlanmıştır. Terimlerin kapsamı ve teknik uygulaması bağlama göre değişebilir.</p></div>
  </section>
  <section className="glossary-cta"><div className="container glossary-cta-inner"><div><span className="eyebrow"><i/> FROM KNOWLEDGE TO ACTION</span><h2>Bir sonraki adımı<br/><span className="gradient-text">birlikte tasarlayalım.</span></h2><p>Bir teknoloji kararını değerlendiriyor veya dijital ürün geliştiriyorsanız konuşalım.</p></div><Link to="/iletisim" className="btn primary">Projenizi konuşalım <ArrowUpRight size={17}/></Link></div></section>
 </main>
}
