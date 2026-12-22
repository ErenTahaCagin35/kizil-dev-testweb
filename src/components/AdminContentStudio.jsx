import {useState} from 'react'
import {AlertCircle,Check,CheckCircle2,Eye,Image as ImageIcon,Info,MoreHorizontal,Plus,Search,X} from 'lucide-react'
import {Button} from './SitePrimitives.jsx'
import {Modal} from './Modal.jsx'
import {useSharedAdminData} from '../hooks/useSharedAdminData.js'
import {mediaSeed,postSeed} from '../lib/adminSeeds.js'

export function AdminContentStudio(){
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
  const normalizedSlug=slugify(draft.slug.trim()||draft.title)
  if(!normalizedSlug){setError('Geçerli bir içerik bağlantısı oluşturulamadı.');return}
  if(posts.some(post=>post.slug===normalizedSlug&&post.id!==selected?.id)){setError('Bu bağlantı adresi başka bir içerikte kullanılıyor. Farklı bir slug girin.');return}
  if(draft.status==='Zamanlandı'&&new Date(draft.scheduleAt).getTime()<=Date.now()){setError('Zamanlanmış yayın tarihi gelecekte olmalıdır.');return}
  const record={...draft,title:draft.title.trim(),slug:normalizedSlug,tags:draft.tags.split(',').map(x=>x.trim()).filter(Boolean),updatedAt:new Date().toISOString()}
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

