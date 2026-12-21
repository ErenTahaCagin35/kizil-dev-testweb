import {useState} from 'react'
import {Plus,FileText,ArrowUpRight,AlertCircle,Check} from 'lucide-react'
import {Button} from './SitePrimitives.jsx'
import {Modal} from './Modal.jsx'

export function ContentManager(){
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
