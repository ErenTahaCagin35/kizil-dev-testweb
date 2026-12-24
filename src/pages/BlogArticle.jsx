import {useMemo,useState} from 'react'
import {Link,useParams} from 'react-router-dom'
import {ArrowLeft,ArrowUpRight,BookOpen,CalendarDays,Clock3,Share2} from 'lucide-react'
import {blogArticles,getBlogArticle} from '../lib/blogArticles.js'
import {taxonomySlug} from '../lib/blogTaxonomy.js'

function formatDate(value){return new Intl.DateTimeFormat('tr-TR',{day:'numeric',month:'long',year:'numeric'}).format(new Date(value+'T12:00:00'))}

export function BlogArticle(){
 const {slug}=useParams()
 const article=getBlogArticle(slug)
 const [shareState,setShareState]=useState('')
 const toc=useMemo(()=>article?.sections.map(section=>({id:section.id,heading:section.heading}))||[],[article])
 if(!article)return <main className="blog-article-page"><section className="blog-article-not-found container"><span className="eyebrow"><i/> JOURNAL / 404</span><h1>Bu yazıyı bulamadık.</h1><p>Bağlantı eski olabilir veya içerik henüz yayımlanmamış olabilir.</p><Link className="blog-back-link" to="/blog"><ArrowLeft size={16}/> Blog'a dön</Link></section></main>
 const related=blogArticles.filter(item=>item.slug!==article.slug&&(item.category===article.category||item.tags.some(tag=>article.tags.includes(tag)))).slice(0,2)
 async function share(){const url=window.location.href;try{if(navigator.share){await navigator.share({title:article.title,text:article.description,url});setShareState('Paylaşım menüsü açıldı.')}else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);setShareState('Bağlantı kopyalandı.')}else{setShareState('Paylaşım bu tarayıcıda desteklenmiyor.')}}catch(error){if(error?.name!=='AbortError')setShareState('Bağlantı paylaşılamadı.')}} 
 return <main className="blog-article-page">
  <section className="blog-article-hero"><div className="container"><Link to="/blog" className="blog-back-link"><ArrowLeft size={15}/> Tüm yazılara dön</Link><div className="blog-article-hero-grid"><div><Link className="blog-category-label" to={'/blog/kategori/'+taxonomySlug(article.category)}>{article.category}</Link><span className="blog-article-type">{article.type}</span><h1>{article.title}</h1><p>{article.description}</p><div className="blog-article-byline"><span><BookOpen size={15}/>{article.author}</span><span><CalendarDays size={15}/>{formatDate(article.publishedAt)}</span><span><Clock3 size={15}/>{article.readMinutes} dk okuma</span></div></div><div className="blog-article-cover" aria-hidden="true"><div className="blog-article-cover-orbit"/><div className="blog-article-cover-core"><BookOpen size={34}/><b>KIZIL.DEV<br/>JOURNAL</b><span>IDEAS INTO IMPACT</span></div><small>FIELD NOTE / {String(blogArticles.indexOf(article)+1).padStart(3,'0')}</small></div></div></div></section>
  <div className="container blog-article-layout"><aside className="blog-article-aside"><div className="blog-toc"><span>BU YAZIDA</span><nav aria-label="Makale içindekiler">{toc.map((item,index)=><a key={item.id} href={'#'+item.id}><i>0{index+1}</i>{item.heading}</a>)}</nav></div><button className="blog-share-button" onClick={share}><Share2 size={15}/> Paylaş <ArrowUpRight size={14}/></button>{shareState&&<p className="blog-share-status" role="status">{shareState}</p>}</aside>
   <article className="blog-article-content"><div className="blog-article-intro"><p>{article.description}</p></div>{article.sections.map((section,index)=><section id={section.id} key={section.id} className="blog-article-section"><span className="blog-article-section-index">0{index+1} / {String(article.sections.length).padStart(2,'0')}</span><h2>{section.heading}</h2>{section.paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}</section>)}<div className="blog-article-updated">Son güncelleme: {formatDate(article.updatedAt)}</div><div className="blog-article-tags">{article.tags.map(tag=><Link key={tag} to={'/blog/etiket/'+taxonomySlug(tag)}>#{tag}</Link>)}</div><div className="blog-article-end"><div><span className="eyebrow"><i/> NEXT STEP</span><h2>Bu yaklaşımı projenize<br/><span className="gradient-text">uyarlayalım.</span></h2><p>İhtiyacınızı ve hedefinizi birlikte değerlendirelim.</p></div><Link className="btn primary" to="/iletisim">Projenizi konuşalım <ArrowUpRight size={16}/></Link></div></article>
  </div>
  {related.length>0&&<section className="container blog-related"><div className="blog-section-kicker"><span>DEVAM ET / RELATED NOTES</span><i/></div><div className="blog-related-grid">{related.map(item=><Link to={'/blog/'+item.slug} key={item.slug} className="blog-related-card"><span>{item.category} · {item.readMinutes} dk</span><h3>{item.title}</h3><p>{item.description}</p><b>Yazıyı oku <ArrowUpRight size={15}/></b></Link>)}</div></section>}
 </main>
}
