import {useEffect,useState} from 'react'
import {Link} from 'react-router-dom'
import {ArrowUpRight,Check,Plus,Search,Users,MoreHorizontal,Eye,Info,CheckCircle2,AlertCircle,Archive,RotateCcw} from 'lucide-react'
import {Button} from './SitePrimitives.jsx'
import {Modal} from './Modal.jsx'
import {useSharedAdminData} from '../hooks/useSharedAdminData.js'
import {customerSeed,activitySeed,offerSeed} from '../lib/adminSeeds.js'
import {filterAdminCustomers,paginateAdminCustomers,validateAdminCustomerDraft} from '../lib/adminCustomers.js'

export function AdminCustomers({notify}){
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
 const [selectedIds,setSelectedIds]=useState([])
 const emptyDraft={name:'',contact:'',email:'',phone:'',sector:'',segment:'KOBİ',status:'Aktif',notes:''}
 const [draft,setDraft]=useState(emptyDraft)
 const [error,setError]=useState('')
 const pageSize=6
 const sorted=filterAdminCustomers(customers,{query,status,segment,sort})
 const {page:currentPage,pageCount,visible}=paginateAdminCustomers(sorted,page,pageSize)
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
  else{const id='customer-'+Date.now();setCustomers(list=>[{...draft,id,name:draft.name.trim(),email:draft.email.trim(),createdAt:new Date().toISOString().slice(0,10),projects:[]},...list]);notify('newCustomer','Müşteri','Yeni müşteri kaydı oluşturuldu',draft.name.trim(),'/admin/musteriler');setToast('Yeni müşteri kaydı oluşturuldu.');setPage(1)}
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
 useEffect(()=>{setPage(1);setSelectedIds([])},[query,status,segment,sort])
 const visibleIds=visible.map(c=>c.id)
 const selectedVisibleCount=visibleIds.filter(id=>selectedIds.includes(id)).length
 const allVisibleSelected=visibleIds.length>0&&selectedVisibleCount===visibleIds.length
 const toggleVisibleSelection=()=>setSelectedIds(ids=>allVisibleSelected?ids.filter(id=>!visibleIds.includes(id)):[...new Set([...ids,...visibleIds])])
 const toggleCustomerSelection=id=>setSelectedIds(ids=>ids.includes(id)?ids.filter(value=>value!==id):[...ids,id])
 const bulkUpdateStatus=nextStatus=>{
  const targets=customers.filter(customer=>selectedIds.includes(customer.id)&&customer.status!==nextStatus)
  if(!targets.length)return
  setCustomers(list=>list.map(customer=>selectedIds.includes(customer.id)?{...customer,status:nextStatus}:customer))
  setActivity(list=>[...targets.map(customer=>({id:'act-'+customer.id+'-'+Date.now(),title:nextStatus==='Arşivlendi'?'Müşteri arşivlendi':'Müşteri yeniden aktifleştirildi',detail:customer.name,actor:'Yönetim',createdAt:'Şimdi',category:'Müşteri',customerId:customer.id})),...list].slice(0,100))
  setToast(targets.length+' müşteri '+(nextStatus==='Arşivlendi'?'arşivlendi.':'yeniden aktifleştirildi.'))
  setSelectedIds([])
 }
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
   <div className="admin-customer-bulk" aria-live="polite"><span>{selectedIds.length} kayıt seçildi</span><div><button type="button" disabled={!selectedIds.length||!selectedIds.some(id=>customers.some(c=>c.id===id&&c.status!=='Arşivlendi'))} onClick={()=>bulkUpdateStatus('Arşivlendi')}><Archive size={14}/> Seçilenleri arşivle</button><button type="button" disabled={!selectedIds.length||!selectedIds.some(id=>customers.some(c=>c.id===id&&c.status==='Arşivlendi'))} onClick={()=>bulkUpdateStatus('Aktif')}><RotateCcw size={14}/> Seçilenleri aktifleştir</button><button type="button" disabled={!selectedIds.length} onClick={()=>setSelectedIds([])}>Seçimi temizle</button></div></div>
   <div className="admin-customer-table-wrap"><table className="admin-customer-table"><thead><tr><th><input type="checkbox" aria-label="Görüntülenen müşterilerin tümünü seç" checked={allVisibleSelected} onChange={toggleVisibleSelection}/></th><th>Firma / iletişim</th><th>Sektör</th><th>Segment</th><th>Projeler</th><th>Destek</th><th>Durum</th><th>İşlem</th></tr></thead><tbody>
    {visible.map(c=><tr key={c.id}><td><input type="checkbox" aria-label={c.name+' kaydını seç'} checked={selectedIds.includes(c.id)} onChange={()=>toggleCustomerSelection(c.id)}/></td><td><button type="button" className="admin-customer-name" onClick={()=>setSelected(c)}><span>{c.name.slice(0,1).toLocaleUpperCase('tr')}</span><span><b>{c.name}</b><small>{c.contact||'Yetkili belirtilmedi'} · {c.email}</small></span></button></td><td>{c.sector||'—'}</td><td>{c.segment||'—'}</td><td><b>{projectCount(c)}</b></td><td>{ticketCount(c.id)}</td><td><span className={'admin-customer-status '+statusClass(c.status)}>{c.status}</span></td><td><div className="admin-customer-actions"><button type="button" onClick={()=>setSelected(c)} aria-label={c.name+' detayları'}><Eye size={15}/></button><button type="button" onClick={()=>openEdit(c)} aria-label={c.name+' düzenle'}><MoreHorizontal size={16}/></button></div></td></tr>)}
   </tbody></table>{!visible.length&&<div className="admin-customer-empty"><Users size={24}/><b>Kayıt bulunamadı</b><span>Filtreleri değiştirin veya yeni müşteri ekleyin.</span></div>}</div>
   <div className="admin-customer-pagination"><span>{sorted.length?((page-1)*pageSize+1):0}–{Math.min(page*pageSize,sorted.length)} / {sorted.length} kayıt</span><div><button type="button" disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))}>Önceki</button><b>{currentPage} / {pageCount}</b><button type="button" disabled={page===pageCount} onClick={()=>setPage(p=>Math.min(pageCount,p+1))}>Sonraki</button></div></div>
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
