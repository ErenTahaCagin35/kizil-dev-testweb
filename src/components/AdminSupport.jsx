import {useEffect,useRef,useState} from 'react'
import {Plus,MessageSquare,Search,ArrowRight,Send,AlertCircle} from 'lucide-react'
import {Button} from './SitePrimitives.jsx'
import {Modal} from './Modal.jsx'
import {useSharedAdminData} from '../hooks/useSharedAdminData.js'
import {customerSeed,projectSeed} from '../lib/adminSeeds.js'

export function AdminSupport({notify}){
 const [customers]=useSharedAdminData('customers',customerSeed)
 const [projectsData]=useSharedAdminData('projects',projectSeed)
 const availableCustomers=customers.filter(c=>c.status!=='Arşivlendi')
 const seed=[{id:'TK-1042',title:'SahaLink erişim desteği',status:'Yanıt bekliyor',priority:'Yüksek',created:'20 Ara 2026',assignee:'Deniz Yılmaz',project:'SahaLink Platform',customerId:'studio',messages:[{from:'customer',name:'Müşteri',time:'20 Ara · 10:12',text:'Müşteri portalına giriş yaparken zaman zaman oturum uyarısı alıyorum. Kontrol edebilir misiniz?'},{from:'agent',name:'Deniz Yılmaz · Destek',time:'20 Ara · 11:05',text:'Merhaba, bildiriminiz için teşekkürler. Giriş akışını inceliyoruz. Tarayıcı önbelleğini temizleyip tekrar denemenizi rica ederiz.'}]},{id:'TK-1038',title:'Rapor ekranı hakkında',status:'Kapatıldı',priority:'Normal',created:'18 Ara 2026',assignee:'Mert Kaya',project:'Kurumsal web deneyimi',customerId:'nova',messages:[{from:'customer',name:'Müşteri',time:'18 Ara · 09:10',text:'Rapor ekranındaki tarih aralığını değiştirmek istiyorum.'},{from:'agent',name:'Mert Kaya · Destek',time:'18 Ara · 12:15',text:'Merhaba, tarih aralığı filtresini kullanabilirsiniz. İlgili alanı ekranın sağ üst bölümüne ekledik.'}]}]
 const [tickets,setTickets]=useSharedAdminData('support',seed)
 const [customerId,setCustomerId]=useState('all')
 const [active,setActive]=useState(null)
 const chatRef=useRef(null)
 useEffect(()=>{if(active&&window.matchMedia('(max-width: 760px)').matches)chatRef.current?.scrollIntoView({behavior:'smooth',block:'start'})},[active])
 const [reply,setReply]=useState('')
 const [statusFilter,setStatusFilter]=useState('Tümü')
 const [priorityFilter,setPriorityFilter]=useState('Tümü')
 const [query,setQuery]=useState('')
 const [confirm,setConfirm]=useState(null)
 const [creating,setCreating]=useState(false)
 const [draft,setDraft]=useState({title:'',customerId:availableCustomers[0]?.id||'',priority:'Normal',assignee:'Destek ekibi',message:''})
 const [error,setError]=useState('')
 const rows=tickets.filter(t=>(customerId==='all'||(t.customerId||'studio')===customerId)&&(statusFilter==='Tümü'||t.status===statusFilter)&&(priorityFilter==='Tümü'||(t.priority||'Normal')===priorityFilter)&&[t.id,t.title,t.project,t.assignee].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr')))
 const current=tickets.find(t=>t.id===active)
 const openCount=tickets.filter(t=>t.status!=='Kapatıldı').length
 const urgentCount=tickets.filter(t=>t.priority==='Yüksek'&&t.status!=='Kapatıldı').length
 const closedCount=tickets.filter(t=>t.status==='Kapatıldı').length
 const send=e=>{e.preventDefault();if(!reply.trim()||!current)return;setTickets(a=>a.map(t=>t.id===active?{...t,messages:[...t.messages,{from:'agent',name:'kızıl.dev Destek',time:'Şimdi',text:reply.trim()}],status:'Yanıtlandı'}:t));notify('supportTickets','Destek','Destek talebine yanıt verildi',current.id+' · '+current.title,'/admin/talepler');setReply('')}
 const updateTicket=(id,patch)=>setTickets(a=>a.map(t=>t.id===id?{...t,...patch}:t))
 const toggleStatus=()=>{if(!current)return;updateTicket(active,{status:current.status==='Kapatıldı'?'Yanıt bekliyor':'Kapatıldı'});setConfirm(null)}
 const createTicket=e=>{
  e.preventDefault()
  if(!draft.title.trim()||!draft.message.trim()||!draft.customerId){setError('Başlık, müşteri ve ilk mesaj alanları zorunludur.');return}
  const customer=customers.find(c=>c.id===draft.customerId)
  if(!customer||customer.status==='Arşivlendi'){setError('Arşivlenmiş müşteri için yeni destek talebi açılamaz. Önce müşteriyi yeniden aktifleştirin.');return}
  const id='TK-'+String(Date.now()).slice(-5)
  const ticket={id,title:draft.title.trim(),customerId:draft.customerId,project:projectsData.find(p=>p.customerId===customer.id&&p.status!=='Arşivlendi')?.name||'',priority:draft.priority,status:'Yanıt bekliyor',created:'Bugün',assignee:draft.assignee,messages:[{from:'customer',name:customer?.name||'Müşteri',time:'Şimdi',text:draft.message.trim()}]}
  setTickets(a=>[ticket,...a]);notify('supportTickets','Destek','Yeni destek talebi oluşturuldu',ticket.id+' · '+ticket.title,'/admin/talepler');setActive(id);setCustomerId('all');setStatusFilter('Tümü');setPriorityFilter('Tümü');setQuery('');setCreating(false);setError('');setDraft({title:'',customerId:availableCustomers[0]?.id||'',priority:'Normal',assignee:'Destek ekibi',message:''})
 }
 return <div className="admin-support-page">
  <div className="page-title-row"><div><span className="eyebrow"><i/> SUPPORT / SERVICE DESK</span><h1>Destek merkezi</h1><p>Müşteri taleplerini sınıflandırın, sorumlu atayın ve görüşmeleri tek merkezden yönetin.</p></div><Button onClick={()=>{setCreating(true);setError('')}}><Plus size={16}/> Talep oluştur</Button></div>
  <div className="admin-support-stats"><article><span>Açık talepler</span><b>{openCount}</b><small>Yanıt veya işlem bekliyor</small></article><article><span>Yüksek öncelik</span><b>{urgentCount}</b><small>Öncelikli inceleme</small></article><article><span>Kapatılan</span><b>{closedCount}</b><small>Çözümlenen kayıtlar</small></article><article><span>Toplam görüşme</span><b>{tickets.length}</b><small>Demo destek kayıtları</small></article></div>
  <div className="admin-sync-note"><MessageSquare size={17}/> Müşteri portalıyla aynı demo konuşma kayıtları kullanılır. Gerçek e-posta veya anlık mesaj gönderimi yapılmaz.</div>
  <div className="admin-support-layout"><section className="panel-card admin-support-list"><div className="panel-head"><div><h3>Gelen talepler</h3><p>{rows.length} konuşma</p></div></div>
   <label className="admin-support-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Talep, müşteri veya sorumlu ara..." aria-label="Destek taleplerinde ara"/></label>
   <div className="admin-support-filters"><select value={customerId} onChange={e=>setCustomerId(e.target.value)} aria-label="Müşteriye göre filtrele"><option value="all">Tüm müşteriler</option>{customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} aria-label="Duruma göre filtrele"><option>Tümü</option><option>Yanıt bekliyor</option><option>Yanıtlandı</option><option>Kapatıldı</option></select><select value={priorityFilter} onChange={e=>setPriorityFilter(e.target.value)} aria-label="Önceliğe göre filtrele"><option>Tümü</option><option>Yüksek</option><option>Normal</option><option>Düşük</option></select></div>
   {rows.map(t=><button type="button" key={t.id} className={'admin-support-ticket '+(active===t.id?'active':'')} onClick={()=>setActive(t.id)}><span><b>{t.title}</b><small>{t.id} · {customers.find(c=>c.id===(t.customerId||'studio'))?.name||'Demo müşteri'}</small><small>{t.messages.length} mesaj · {t.status} · {t.priority||'Normal'}</small></span><ArrowRight size={16}/></button>)}{!rows.length&&<div className="admin-support-empty"><MessageSquare size={24}/><b>Talep bulunamadı</b><p>Arama veya filtreleri değiştirebilirsiniz.</p></div>}</section>
   <section ref={chatRef} className="panel-card admin-support-chat" tabIndex="-1">{current?<><header className="admin-support-chat-head"><div><small>{current.id} / {current.project||'Genel destek'}</small><h2>{current.title}</h2><span>{current.status}</span></div><button type="button" onClick={()=>setConfirm('close')}>{current.status==='Kapatıldı'?'Talebi yeniden aç':'Talebi kapat'}</button></header><div className="admin-support-assignment"><label>Sorumlu<select value={current.assignee||'Destek ekibi'} onChange={e=>updateTicket(active,{assignee:e.target.value})}><option>Destek ekibi</option><option>Deniz Yılmaz</option><option>Mert Kaya</option><option>Eren</option></select></label><label>Öncelik<select value={current.priority||'Normal'} onChange={e=>updateTicket(active,{priority:e.target.value})}><option>Düşük</option><option>Normal</option><option>Yüksek</option></select></label></div><div className="admin-support-messages">{current.messages.map((m,i)=><article key={i} className={'admin-support-message '+(m.from==='agent'?'agent':'customer')}><small>{m.name} · {m.time}</small><p>{m.text}</p></article>)}</div><form className="admin-support-reply" onSubmit={send}><textarea rows="2" value={reply} onChange={e=>setReply(e.target.value)} placeholder="Müşteriye yanıt yazın..." required/><button className="btn primary" type="submit" disabled={!reply.trim()}><Send size={15}/> Yanıtı gönder</button></form><p className="muted">Yanıtlar bu tarayıcıdaki müşteri portalı demo oturumunda görünür.</p></>:<div className="admin-support-empty"><MessageSquare size={28}/><h3>Bir görüşme seçin</h3><p>Soldaki taleplerden birini seçerek mesaj geçmişini açın.</p></div>}</section></div>
  {creating&&<Modal title="Yeni destek talebi" close={()=>setCreating(false)}><form className="admin-support-create" onSubmit={createTicket}><label>Konu *<input required maxLength="120" value={draft.title} onChange={e=>setDraft(d=>({...d,title:e.target.value}))} placeholder="Talep konusu"/></label><label>Müşteri *<select required value={draft.customerId} onChange={e=>setDraft(d=>({...d,customerId:e.target.value}))}>{availableCustomers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label><div className="admin-support-create-grid"><label>Öncelik<select value={draft.priority} onChange={e=>setDraft(d=>({...d,priority:e.target.value}))}><option>Düşük</option><option>Normal</option><option>Yüksek</option></select></label><label>Sorumlu<select value={draft.assignee} onChange={e=>setDraft(d=>({...d,assignee:e.target.value}))}><option>Destek ekibi</option><option>Deniz Yılmaz</option><option>Mert Kaya</option><option>Eren</option></select></label></div><label>İlk mesaj *<textarea required rows="4" maxLength="1200" value={draft.message} onChange={e=>setDraft(d=>({...d,message:e.target.value}))} placeholder="Talebin ayrıntılarını yazın..."/></label>{error&&<div className="inline-alert"><AlertCircle size={15}/>{error}</div>}<div className="admin-support-create-actions"><Button type="button" variant="outline" onClick={()=>setCreating(false)}>Vazgeç</Button><Button type="submit"><Plus size={15}/> Talep oluştur</Button></div></form></Modal>}
  {confirm==='close'&&<Modal title="Talep durumunu değiştir" close={()=>setConfirm(null)}><p>Bu işlem talebin durumunu güncelleyecek.</p><div className="admin-support-create-actions"><Button variant="outline" onClick={()=>setConfirm(null)}>Vazgeç</Button><Button onClick={toggleStatus}>Onayla</Button></div></Modal>}
 </div>
}
