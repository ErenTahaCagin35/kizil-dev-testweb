import {useMemo,useState} from 'react'
import {Link,useParams} from 'react-router-dom'
import {ArrowUpRight,Clock3,Search} from 'lucide-react'
import {PageShell} from '../components/SitePrimitives.jsx'
import {blogCategories,blogTags,getBlogCollection} from '../lib/blogTaxonomy.js'

export function BlogCollection({kind}){
 const {slug=''}=useParams()
 const collection=getBlogCollection(kind,slug)
 const [query,setQuery]=useState('')
 const filtered=useMemo(()=>{
  const value=query.trim().toLocaleLowerCase('tr')
  return (collection?.articles||[]).filter(article=>!value||[article.title,article.description,article.category,...article.tags].some(item=>item.toLocaleLowerCase('tr').includes(value)))
 },[collection,query])
 if(!collection)return <PageShell eyebrow="BLOG / 404" title="Bu içerik kümesini bulamadık." intro="Kategori veya etiket bağlantısı değişmiş olabilir."><Link to="/blog" className="blog-back-link">Blog ana sayfasına dön <ArrowUpRight size={15}/></Link></PageShell>
 const title=collection.kind==='category'?'Kategori: '+collection.name:'#'+collection.name
 return <PageShell eyebrow={collection.kind==='category'?'BLOG / CATEGORY':'BLOG / TAG'} title={<>{title}<br/><span className="gradient-text">içerik arşivi.</span></>} intro={collection.description}>
  <section className="blog-collection-page">
   <div className="blog-collection-toolbar"><label className="blog-search"><Search size={16}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Bu arşivde ara..." aria-label="Arşiv içeriklerinde ara"/></label><Link to="/blog" className="blog-collection-back">Tüm blog yazıları <ArrowUpRight size={15}/></Link></div>
   <div className="blog-taxonomy-nav"><div><span>KATEGORİLER</span>{blogCategories.map(item=><Link key={item.slug} className={collection.kind==='category'&&item.slug===slug?'active':''} to={'/blog/kategori/'+item.slug}>{item.name} <small>{item.count}</small></Link>)}</div><div><span>ETİKETLER</span>{blogTags.map(item=><Link key={item.slug} className={collection.kind==='tag'&&item.slug===slug?'active':''} to={'/blog/etiket/'+item.slug}>#{item.name} <small>{item.count}</small></Link>)}</div></div>
   <div className="blog-results-meta"><span>{filtered.length} içerik</span><span>{collection.kind==='category'?'KATEGORİ ARŞİVİ':'ETİKET ARŞİVİ'}</span></div>
   {filtered.length?<div className="blog-card-grid">{filtered.map((article,index)=><article className="blog-card blog-collection-card" key={article.slug}><div className="blog-card-art"><span>{article.type}</span><div className="blog-card-art-ring"/><b>{String(index+1).padStart(2,'0')}</b></div><div className="blog-card-body"><div className="blog-card-meta"><Link to={'/blog/kategori/'+blogCategories.find(item=>item.name===article.category).slug}>{article.category}</Link><span><Clock3 size={12}/>{article.readMinutes} dk</span></div><h3><Link to={'/blog/'+article.slug}>{article.title}</Link></h3><p>{article.description}</p><div className="blog-collection-tags">{article.tags.map(tag=>{const item=blogTags.find(entry=>entry.name===tag);return <Link key={tag} to={'/blog/etiket/'+item.slug}>#{tag}</Link>})}</div><Link className="blog-collection-read" to={'/blog/'+article.slug}>Yazıyı oku <ArrowUpRight size={15}/></Link></div></article>)}</div>:<div className="blog-empty" role="status">Bu arşivde aramanızla eşleşen yazı bulunamadı.</div>}
  </section>
 </PageShell>
}
