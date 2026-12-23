import {useState} from 'react'
import {Plus,Search,Check,X,Info,CheckCircle2,AlertCircle} from 'lucide-react'
import {Button} from './SitePrimitives.jsx'
import {Modal} from './Modal.jsx'
import {useSharedAdminData} from '../hooks/useSharedAdminData.js'
import {catalogSeed} from '../lib/adminSeeds.js'

export function AdminCatalog(){
 const [items,setItems]=useSharedAdminData('catalog',catalogSeed)
 const [type,setType]=useState('Tümü')
 const [query,setQuery]=useState('')
 const [visibility,setVisibility]=useState('Tümü')
 const [editor,setEditor]=useState(false)
 const [selected,setSelected]=useState(null)
 const [confirm,setConfirm]=useState(null)
 const [error,setError]=useState('')
 const [toast,setToast]=useState('')
 const blank={type:'Hizmet',name:'',category:'',price:0,status:'Taslak',tags:[],features:[],packages:[]}
 const [draft,setDraft]=useState(blank)
 const filtered=items.filter(x=>(type==='Tümü'||x.type===type)&&(visibility==='Tümü'||x.status===visibility)&&[x.name,x.category,(x.tags||[]).join(' ')].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr')))
 const published=items.filter(x=>x.status==='Yayında').length
 const servicesCount=items.filter(x=>x.type==='Hizmet').length
 const productsCount=items.filter(x=>x.type==='Ürün').length
 const openCreate=()=>{setSelected(null);setDraft({...blank});setError('');setEditor(true)}
 const openEdit=x=>{setSelected(x);setDraft({...blank,...x,tags:(x.tags||[]).join(', '),features:(x.features||[]).join('\n'),packages:(x.packages||[]).map(p=>[p.name,p.price,(p.features||[]).join('; ')].join(' | ')).join('\n')});setError('');setEditor(true)}
 const save=e=>{
  e.preventDefault()
  if(!draft.name.trim()||!draft.category.trim()){setError('Ad ve kategori alanları zorunludur.');return}
  const packageLines=(Array.isArray(draft.packages)?draft.packages.join('\n'):draft.packages||'').split('\n').map(line=>line.trim()).filter(Boolean)
  const packages=packageLines.map(line=>{const [name,price,features='']=line.split('|').map(x=>x.trim());return {name,price:Math.max(0,Number(price)||0),features:features.split(';').map(x=>x.trim()).filter(Boolean)}})
  if(packageLines.some(line=>{const fields=line.split('|');return fields.length<2||fields.length>3||!fields[0]?.trim()||!fields[1]?.trim()||!Number.isFinite(Number(fields[1]))||Number(fields[1])<0})||packages.some(p=>!p.name)){setError('Paketleri “Ad | fiyat | özellik 1; özellik 2” biçiminde girin.');return}
  const record={...draft,name:draft.name.trim(),category:draft.category.trim(),price:Math.max(0,Number(draft.price)||0),tags:(Array.isArray(draft.tags)?draft.tags:draft.tags.split(',')).map(x=>x.trim()).filter(Boolean),features:(Array.isArray(draft.features)?draft.features:draft.features.split('\n')).map(x=>x.trim()).filter(Boolean),packages}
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
   <div className="admin-catalog-grid">{filtered.map(item=><article key={item.id} className="admin-catalog-card"><div className="admin-catalog-card-top"><span>{item.type}</span><em className={item.status==='Yayında'?'published':'draft'}>{item.status}</em></div><h3>{item.name}</h3><small>{item.category}</small><b className="admin-catalog-price">{moneyValue(item.price)}</b>{item.packages?.length>0&&<div className="admin-catalog-package-list"><b>PAKET SEÇENEKLERİ</b>{item.packages.map((pack,index)=><div key={index}><span>{pack.name}</span><strong>{moneyValue(pack.price)}</strong><small>{(pack.features||[]).join(' · ')}</small></div>)}</div>}<div className="admin-catalog-tags">{(item.tags||[]).map(tag=><span key={tag}>{tag}</span>)}</div><ul>{(item.features||[]).slice(0,3).map(feature=><li key={feature}><Check size={13}/>{feature}</li>)}</ul><div className="admin-catalog-actions"><button type="button" onClick={()=>openEdit(item)}>Düzenle</button><button type="button" onClick={()=>toggleVisibility(item)}>{item.status==='Yayında'?'Taslağa al':'Yayınla'}</button><button type="button" onClick={()=>setConfirm(item)} aria-label={item.name+' sil'}><X size={14}/></button></div></article>)}{!filtered.length&&<div className="admin-catalog-empty">Aramanızla eşleşen katalog kaydı bulunamadı.</div>}</div>
  </section>
  <div className="admin-catalog-note"><Info size={15}/> Yayın durumu bu prototipin katalog kaydını etkiler. Canlı web sitesi içeriklerine yayınlama için CMS/backend bağlantısı gerekir.</div>
  {toast&&<div className="toast" role="status"><CheckCircle2 size={16}/>{toast}</div>}
  {editor&&<Modal title={selected?'Katalog kaydını düzenle':'Yeni hizmet veya ürün'} close={()=>setEditor(false)}><form className="admin-catalog-form" onSubmit={save}><div className="admin-catalog-form-grid"><label>Tür<select value={draft.type} onChange={e=>setDraft(d=>({...d,type:e.target.value}))}><option>Hizmet</option><option>Ürün</option></select></label><label>Yayın durumu<select value={draft.status} onChange={e=>setDraft(d=>({...d,status:e.target.value}))}><option>Taslak</option><option>Yayında</option></select></label><label>Ad *<input required maxLength="100" value={draft.name} onChange={e=>setDraft(d=>({...d,name:e.target.value}))} placeholder="Kayıt adı"/></label><label>Kategori *<input required maxLength="60" value={draft.category} onChange={e=>setDraft(d=>({...d,category:e.target.value}))} placeholder="Kategori"/></label><label>Fiyat (₺)<input type="number" min="0" value={draft.price} onChange={e=>setDraft(d=>({...d,price:e.target.value}))}/></label><label>Etiketler<input value={Array.isArray(draft.tags)?draft.tags.join(', '):draft.tags} onChange={e=>setDraft(d=>({...d,tags:e.target.value}))} placeholder="React, SaaS, AI"/></label></div><label>Özellikler (her satıra bir özellik)<textarea rows="4" value={Array.isArray(draft.features)?draft.features.join('\n'):draft.features} onChange={e=>setDraft(d=>({...d,features:e.target.value}))} placeholder="Özellik 1&#10;Özellik 2"/></label><label>Paket seçenekleri <small>Her satır: Paket adı | fiyat (₺) | özellik 1; özellik 2</small><textarea rows="4" value={Array.isArray(draft.packages)?draft.packages.map(p=>[p.name,p.price,(p.features||[]).join('; ')].join(' | ')).join('\n'):draft.packages} onChange={e=>setDraft(d=>({...d,packages:e.target.value}))} placeholder="Başlangıç | 12000 | 3 kullanıcı; Temel rapor&#10;Profesyonel | 24000 | 10 kullanıcı; Gelişmiş rapor"/></label>{error&&<div className="inline-alert"><AlertCircle size={15}/>{error}</div>}<div className="admin-catalog-form-actions"><Button type="button" variant="outline" onClick={()=>setEditor(false)}>Vazgeç</Button><Button type="submit"><Check size={15}/> Kaydet</Button></div></form></Modal>}
  {confirm&&<Modal title="Katalog kaydını sil" close={()=>setConfirm(null)}><p><b>{confirm.name}</b> kaydı silinecek.</p><div className="admin-catalog-form-actions"><Button variant="outline" onClick={()=>setConfirm(null)}>Vazgeç</Button><Button className="danger" onClick={remove}>Sil</Button></div></Modal>}
 </div>
}

