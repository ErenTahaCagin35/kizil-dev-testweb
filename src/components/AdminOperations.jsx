import {useEffect,useState} from 'react'
import {useLocation} from 'react-router-dom'
import {ShieldCheck,Plus} from 'lucide-react'
import {projectCustomer,customerSeed,activitySeed} from '../lib/adminSeeds.js'
import {tasksSeed,eventsSeed,planSeed} from '../lib/adminOperationSeeds.js'
import {useSharedAdminData} from '../hooks/useSharedAdminData.js'
import {localStore} from '../lib/demoStorage.js'
import {createAdminActivity} from '../lib/adminNotifications.js'
import {Modal} from './Modal.jsx'

export function AdminOperations({type}){
 const routeLocation=useLocation()
 const [customers]=useSharedAdminData('customers',customerSeed)
 const [activity,setActivity]=useSharedAdminData('activity',activitySeed)
 useEffect(()=>{setToast('')},[routeLocation.pathname])
 const [tasks,setTasks]=useSharedAdminData('tasks',tasksSeed)
 const [events,setEvents]=useSharedAdminData('calendar',eventsSeed)
 const [plans,setPlans]=useSharedAdminData('timeline',planSeed)
 const [customerId,setCustomerId]=useState('studio')
 const [project,setProject]=useState('SahaLink Platform')
 const [title,setTitle]=useState('')
 const [owner,setOwner]=useState('Proje ekibi')
 const [priority,setPriority]=useState('Orta')
 const [date,setDate]=useState('2026-12-28')
 const [time,setTime]=useState('14:00')
 const [kind,setKind]=useState('Toplantı')
 const [toast,setToast]=useState('')
 const [confirm,setConfirm]=useState(null)
 const taskMode=type==='tasks'
 const selectedCustomer=customers.find(c=>c.id===customerId)||customers[0]
 const customerProjects=selectedCustomer.projects
 const scopedTasks=tasks.filter(t=>(t.customerId||projectCustomer[t.project]||'studio')===customerId)
 const scopedEvents=events.filter(e=>(e.customerId||'studio')===customerId)
 const logActivity=(title,detail,category='Operasyon')=>setActivity(list=>[{...createAdminActivity({id:'act-op-'+Date.now(),title,detail,category}),customerId,projectId:project},...list].slice(0,100))
 const changeTaskStatus=(task,next)=>{setTasks(list=>list.map(item=>item.id===task.id?{...item,status:next}:item));if(task.status!==next)logActivity('Görev durumu güncellendi',task.title+' · '+next,'Görev')}
  useEffect(()=>{if(!customerProjects.includes(project))setProject(customerProjects[0]||'')},[customerId])
 useEffect(()=>{if(type==='timeline'&&project&&!plans[project])setPlans(current=>({...current,[project]:{customerId,progress:0,steps:[['Keşif ve analiz','Planlandı','','Kapsam ve gereksinimler netleştirilecek.',0],['Tasarım','Planlandı','','Arayüz ve deneyim tasarlanacak.',0],['Geliştirme','Planlandı','','Proje kapsamındaki geliştirmeler yapılacak.',0],['Test ve teslim','Planlandı','','Kontroller tamamlanıp teslim edilecek.',0]]}}))},[type,project,customerId,plans,setPlans])
 const changeCustomer=e=>{const next=e.target.value;setCustomerId(next);try{localStore.setItem('cw_customer_id',next)}catch{}setToast('')}
 const submit=e=>{e.preventDefault();if(!title.trim()||!customerId)return
  if(taskMode){setTasks(a=>[{id:Date.now(),title:title.trim(),project,customerId,owner:owner.trim()||'Proje ekibi',date:new Date(date+'T12:00:00').toLocaleDateString('tr-TR',{day:'2-digit',month:'short'}),status:'todo',priority},...a]);logActivity('Yeni görev oluşturuldu',title.trim(),'Görev');setToast('Görev seçilen müşterinin portalına eklendi.')}
  else{setEvents(a=>[{id:'ev-'+Date.now(),date,time,title:title.trim(),kind,customerId},...a]);logActivity('Takvim etkinliği oluşturuldu',title.trim()+' · '+date+' '+time,'Takvim');setToast('Etkinlik seçilen müşterinin takvimine eklendi.')}
  setTitle('')
 }
 const updateStep=(index,field,value)=>{setPlans(a=>({...a,[project]:{...a[project],customerId,steps:a[project].steps.map((step,i)=>i===index?step.map((v,j)=>j===field?value:v):step)}}));if(field===1||field===2||field===4)logActivity('Proje çizelgesi güncellendi',project+' · '+(plans[project]?.steps?.[index]?.[0]||'Aşama'),'Proje')}
 const removeRecord=()=>{if(!confirm)return;if(confirm.kind==='task')setTasks(a=>a.filter(t=>t.id!==confirm.id));else setEvents(a=>a.filter(ev=>ev.id!==confirm.id));logActivity(confirm.kind==='task'?'Görev silindi':'Takvim etkinliği silindi',confirm.label,confirm.kind==='task'?'Görev':'Takvim');setConfirm(null);setToast('Kayıt demo listesinden silindi.')}
 return <><div className="page-title-row"><div><span className="eyebrow"><i/> ADMIN OPERATIONS / DEMO</span><h1>{type==='timeline'?'Proje çizelgesi':taskMode?'Görev yönetimi':'Etkinlik ve toplantılar'}</h1><p>Seçilen müşterinin proje ve operasyon kayıtlarını yönetin.</p></div></div>
 <div className="admin-sync-note"><ShieldCheck size={17}/> Demo senkronizasyonu aktif · Değişiklikler yalnızca bu tarayıcıda saklanır.</div>
 <div className="admin-op-form admin-op-scope"><label>Müşteri seçimi<select value={customerId} onChange={changeCustomer}>{customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>{type==='timeline'&&<label>Proje seçimi<select value={project} onChange={e=>setProject(e.target.value)}>{customerProjects.map(p=><option key={p}>{p}</option>)}</select></label>}</div>
 {type==='timeline'?<><div className="admin-op-form admin-op-timeline"><label>Genel ilerleme (%)<input type="number" min="0" max="100" value={plans[project]?.progress??0} onChange={e=>setPlans(a=>({...a,[project]:{...a[project],customerId,progress:Math.max(0,Math.min(100,Number(e.target.value)))}}))}/></label><div className="admin-op-hint">Bu çizelge yalnızca <b>{selectedCustomer.name}</b> müşterisine aittir.</div></div><div className="panel-card table-panel"><div className="table-scroll"><table><thead><tr><th>Proje aşaması</th><th>Durum</th><th>Hedef tarih</th><th>İlerleme (%)</th></tr></thead><tbody>{(plans[project]?.steps||[]).map((step,i)=><tr key={i}><td><input aria-label="Aşama adı" value={step[0]} onChange={e=>updateStep(i,0,e.target.value)}/></td><td><select value={step[1]} onChange={e=>updateStep(i,1,e.target.value)}><option>Planlandı</option><option>Devam ediyor</option><option>İncelemede</option><option>Tamamlandı</option></select></td><td><input value={step[2]} aria-label="Hedef tarih" onChange={e=>updateStep(i,2,e.target.value)}/></td><td><input type="number" min="0" max="100" value={step[4]} aria-label="Aşama ilerlemesi" onChange={e=>updateStep(i,4,Math.max(0,Math.min(100,Number(e.target.value))))}/></td></tr>)}</tbody></table></div><p className="muted">Kaydedilen aşamalar yalnızca seçili müşterinin müşteri portalında görünür.</p></div></>:<><form className="admin-op-form" onSubmit={submit}><label>{taskMode?'Görev başlığı':'Etkinlik / toplantı adı'}<input value={title} onChange={e=>setTitle(e.target.value)} placeholder={taskMode?'Görev başlığı':'Toplantı başlığı'} required/></label>{taskMode?<><label>Proje<select value={project} onChange={e=>setProject(e.target.value)}>{customerProjects.map(p=><option key={p}>{p}</option>)}</select></label><label>Sorumlu<input value={owner} onChange={e=>setOwner(e.target.value)}/></label><label>Öncelik<select value={priority} onChange={e=>setPriority(e.target.value)}><option>Düşük</option><option>Orta</option><option>Yüksek</option></select></label></>:<><label>Tarih<input type="date" value={date} onChange={e=>setDate(e.target.value)} required/></label><label>Saat<input type="time" value={time} onChange={e=>setTime(e.target.value)} required/></label><label>Tür<select value={kind} onChange={e=>setKind(e.target.value)}><option>Toplantı</option><option>İnceleme</option><option>Kontrol</option><option>Teslimat</option></select></label></>}<button className="btn primary" type="submit"><Plus size={16}/>{taskMode?'Görev oluştur':'Takvime ekle'}</button></form>
 <div className="panel-card table-panel"><div className="table-toolbar"><div><h3>{taskMode?'Görev kayıtları':'Etkinlik kayıtları'}</h3><p>{selectedCustomer.name} · {taskMode?scopedTasks.length:scopedEvents.length} kayıt</p></div></div><div className="admin-event-cards">{!taskMode&&scopedEvents.map(ev=><article key={ev.id}><div><b>{ev.title}</b><small>{ev.date} · {ev.time} · {ev.kind}</small></div><button type="button" className="more-btn" onClick={()=>setConfirm({kind:'event',id:ev.id,label:ev.title})}>Sil</button></article>)}</div><div className={taskMode?'table-scroll':'table-scroll admin-event-table'}><table><thead><tr>{taskMode?<><th>Görev</th><th>Proje</th><th>Sorumlu</th><th>Öncelik</th><th>Durum</th><th>İşlem</th></>:<><th>Tarih</th><th>Saat</th><th>Etkinlik</th><th>Tür</th><th>İşlem</th></>}</tr></thead><tbody>{taskMode?scopedTasks.map(t=><tr key={t.id}><td>{t.title}</td><td>{t.project}</td><td>{t.owner}</td><td>{t.priority}</td><td><select value={t.status} onChange={e=>changeTaskStatus(t,e.target.value)}><option value="todo">Yapılacak</option><option value="doing">Devam ediyor</option><option value="review">İncelemede</option><option value="done">Tamamlandı</option></select></td><td><button type="button" className="more-btn" onClick={()=>setConfirm({kind:'task',id:t.id,label:t.title})}>Sil</button></td></tr>):scopedEvents.map(ev=><tr key={ev.id}><td>{ev.date}</td><td>{ev.time}</td><td>{ev.title}</td><td>{ev.kind}</td><td><button type="button" className="more-btn" onClick={()=>setConfirm({kind:'event',id:ev.id,label:ev.title})}>Sil</button></td></tr>)}</tbody></table></div></div></>}
 {toast&&<p className="admin-op-toast" role="status">{toast}</p>}
 {confirm&&<Modal title="Kaydı silmek istiyor musunuz?" role="alertdialog" close={()=>setConfirm(null)}><p><b>{confirm.label}</b> kaydı silinecek. Bu işlem demo verisinde geri alınamaz.</p><div className="admin-confirm-actions"><button type="button" className="btn" onClick={()=>setConfirm(null)}>Vazgeç</button><button type="button" className="btn danger" onClick={removeRecord}>Evet, sil</button></div></Modal>}
 </>
}
