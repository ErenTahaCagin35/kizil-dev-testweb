import {projectCustomer,customerSeed,projectSeed,notificationSeed,activitySeed,offerSeed} from './lib/adminSeeds.js'
import {tasksSeed,eventsSeed,planSeed} from './lib/adminOperationSeeds.js'
import {useSharedAdminData} from './hooks/useSharedAdminData.js'
import {createAdminActivity,createAdminNotification,createAdminRecordId,prependUniqueRecord} from './lib/adminNotifications.js'
import {Suspense, useEffect, useState} from 'react'
import {Header} from './components/SiteHeader.jsx'
import {Footer} from './components/SiteFooter.jsx'
import {Button} from './components/SitePrimitives.jsx'
import {PageSkeleton} from './components/PageSkeleton.js'
import {NotFound} from './components/NotFound.jsx'
import {Stat} from './components/Stat.jsx'
import {localStore,sessionStore} from './lib/demoStorage.js'
import {projects} from './lib/siteContent.js'
import {getRouteMetadata} from './lib/routeMetadata.js'
import CustomerWorkspace from './CustomerWorkspace.jsx'
import {WorkShowcase,InsightsPage,ProcessPage} from './Phase4.jsx'
import {ServiceDetail,ServiceCompare,SolutionFinder,ProjectWizard,QuoteConfigurator,EfficiencyCalculator,CRMSimulator,WorkflowBuilder,ArchitectureMap,AIAssistant,ConversionHub} from './Phase3.jsx'
import {PortalLayout} from './components/PortalLayout.jsx'
import {AdminActivityCenter} from './components/AdminActivityCenter.jsx'
import {AdminMediaLibrary} from './components/AdminMediaLibrary.jsx'
import {AdminContentStudio} from './components/AdminContentStudio.jsx'
import {AdminCatalog} from './components/AdminCatalog.jsx'
import {AdminOffers} from './components/AdminOffers.jsx'
import {AdminProjects} from './components/AdminProjects.jsx'
import {AdminSettingsCenter} from './components/AdminSettingsCenter.jsx'
import {AdminCustomers} from './components/AdminCustomers.jsx'
import {AdminSupport} from './components/AdminSupport.jsx'
import {AdminDashboard} from './components/AdminDashboard.jsx'
import './admin-operations.css'

import {Routes,Route,Link,Navigate,useLocation} from 'react-router-dom'
import {ArrowUpRight,ShieldCheck,Activity,Check,Plus,Search,Settings,Users,FolderKanban,Ticket,Receipt,Download,MoreHorizontal,MessageSquare,CalendarDays,BarChart3,FileText,Info,CheckCircle2} from 'lucide-react'

function addAdminNotification(ruleKey,category,title,detail,link,eventId){
 try{
  const defaults={newCustomer:true,projectUpdates:true,supportTickets:true,offerChanges:true}
  const storedRules=localStore.getJSON('cw_notificationRules',null)
  const rules=storedRules&&typeof storedRules==='object'?{...defaults,...storedRules}:defaults
  if(rules[ruleKey]!==false){
   const stored=localStore.getJSON('cw_notifications',null)
   const notifications=Array.isArray(stored)?stored:notificationSeed
   const record=createAdminNotification({eventId,id:createAdminRecordId('ntf'),title,detail,category,link})
   localStore.setJSON('cw_notifications',prependUniqueRecord(notifications,record))
  }
  if(ruleKey!=='projectUpdates'){
   const storedActivity=localStore.getJSON('cw_activity',null)
   const activities=Array.isArray(storedActivity)?storedActivity:activitySeed
   const event=createAdminActivity({eventId,id:createAdminRecordId('act-ntf'),title,detail,category})
   localStore.setJSON('cw_activity',prependUniqueRecord(activities,event))
  }
 }catch{}
}
function AdminOperations({type}){
 const routeLocation=useLocation()
 const [customers]=useSharedAdminData('customers',customerSeed)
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
  useEffect(()=>{if(!customerProjects.includes(project))setProject(customerProjects[0]||'')},[customerId])
 useEffect(()=>{if(type==='timeline'&&project&&!plans[project])setPlans(current=>({...current,[project]:{customerId,progress:0,steps:[['Keşif ve analiz','Planlandı','','Kapsam ve gereksinimler netleştirilecek.',0],['Tasarım','Planlandı','','Arayüz ve deneyim tasarlanacak.',0],['Geliştirme','Planlandı','','Proje kapsamındaki geliştirmeler yapılacak.',0],['Test ve teslim','Planlandı','','Kontroller tamamlanıp teslim edilecek.',0]]}}))},[type,project,customerId,plans,setPlans])
 const changeCustomer=e=>{const next=e.target.value;setCustomerId(next);try{localStore.setItem('cw_customer_id',next)}catch{}setToast('')}
 const submit=e=>{e.preventDefault();if(!title.trim()||!customerId)return
  if(taskMode){setTasks(a=>[{id:Date.now(),title:title.trim(),project,customerId,owner:owner.trim()||'Proje ekibi',date:new Date(date+'T12:00:00').toLocaleDateString('tr-TR',{day:'2-digit',month:'short'}),status:'todo',priority},...a]);setToast('Görev seçilen müşterinin portalına eklendi.')}
  else{setEvents(a=>[{id:'ev-'+Date.now(),date,time,title:title.trim(),kind,customerId},...a]);setToast('Etkinlik seçilen müşterinin takvimine eklendi.')}
  setTitle('')
 }
 const updateStep=(index,field,value)=>setPlans(a=>({...a,[project]:{...a[project],customerId,steps:a[project].steps.map((step,i)=>i===index?step.map((v,j)=>j===field?value:v):step)}}))
 const removeRecord=()=>{if(!confirm)return;if(confirm.kind==='task')setTasks(a=>a.filter(t=>t.id!==confirm.id));else setEvents(a=>a.filter(ev=>ev.id!==confirm.id));setConfirm(null);setToast('Kayıt demo listesinden silindi.')}
 return <><div className="page-title-row"><div><span className="eyebrow"><i/> ADMIN OPERATIONS / DEMO</span><h1>{type==='timeline'?'Proje çizelgesi':taskMode?'Görev yönetimi':'Etkinlik ve toplantılar'}</h1><p>Seçilen müşterinin proje ve operasyon kayıtlarını yönetin.</p></div></div>
 <div className="admin-sync-note"><ShieldCheck size={17}/> Demo senkronizasyonu aktif · Değişiklikler yalnızca bu tarayıcıda saklanır.</div>
 <div className="admin-op-form admin-op-scope"><label>Müşteri seçimi<select value={customerId} onChange={changeCustomer}>{customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>{type==='timeline'&&<label>Proje seçimi<select value={project} onChange={e=>setProject(e.target.value)}>{customerProjects.map(p=><option key={p}>{p}</option>)}</select></label>}</div>
 {type==='timeline'?<><div className="admin-op-form admin-op-timeline"><label>Genel ilerleme (%)<input type="number" min="0" max="100" value={plans[project]?.progress??0} onChange={e=>setPlans(a=>({...a,[project]:{...a[project],customerId,progress:Math.max(0,Math.min(100,Number(e.target.value)))}}))}/></label><div className="admin-op-hint">Bu çizelge yalnızca <b>{selectedCustomer.name}</b> müşterisine aittir.</div></div><div className="panel-card table-panel"><div className="table-scroll"><table><thead><tr><th>Proje aşaması</th><th>Durum</th><th>Hedef tarih</th><th>İlerleme (%)</th></tr></thead><tbody>{(plans[project]?.steps||[]).map((step,i)=><tr key={i}><td><input aria-label="Aşama adı" value={step[0]} onChange={e=>updateStep(i,0,e.target.value)}/></td><td><select value={step[1]} onChange={e=>updateStep(i,1,e.target.value)}><option>Planlandı</option><option>Devam ediyor</option><option>İncelemede</option><option>Tamamlandı</option></select></td><td><input value={step[2]} aria-label="Hedef tarih" onChange={e=>updateStep(i,2,e.target.value)}/></td><td><input type="number" min="0" max="100" value={step[4]} aria-label="Aşama ilerlemesi" onChange={e=>updateStep(i,4,Math.max(0,Math.min(100,Number(e.target.value))))}/></td></tr>)}</tbody></table></div><p className="muted">Kaydedilen aşamalar yalnızca seçili müşterinin müşteri portalında görünür.</p></div></>:<><form className="admin-op-form" onSubmit={submit}><label>{taskMode?'Görev başlığı':'Etkinlik / toplantı adı'}<input value={title} onChange={e=>setTitle(e.target.value)} placeholder={taskMode?'Görev başlığı':'Toplantı başlığı'} required/></label>{taskMode?<><label>Proje<select value={project} onChange={e=>setProject(e.target.value)}>{customerProjects.map(p=><option key={p}>{p}</option>)}</select></label><label>Sorumlu<input value={owner} onChange={e=>setOwner(e.target.value)}/></label><label>Öncelik<select value={priority} onChange={e=>setPriority(e.target.value)}><option>Düşük</option><option>Orta</option><option>Yüksek</option></select></label></>:<><label>Tarih<input type="date" value={date} onChange={e=>setDate(e.target.value)} required/></label><label>Saat<input type="time" value={time} onChange={e=>setTime(e.target.value)} required/></label><label>Tür<select value={kind} onChange={e=>setKind(e.target.value)}><option>Toplantı</option><option>İnceleme</option><option>Kontrol</option><option>Teslimat</option></select></label></>}<button className="btn primary" type="submit"><Plus size={16}/>{taskMode?'Görev oluştur':'Takvime ekle'}</button></form>
 <div className="panel-card table-panel"><div className="table-toolbar"><div><h3>{taskMode?'Görev kayıtları':'Etkinlik kayıtları'}</h3><p>{selectedCustomer.name} · {taskMode?scopedTasks.length:scopedEvents.length} kayıt</p></div></div><div className="admin-event-cards">{!taskMode&&scopedEvents.map(ev=><article key={ev.id}><div><b>{ev.title}</b><small>{ev.date} · {ev.time} · {ev.kind}</small></div><button type="button" className="more-btn" onClick={()=>setConfirm({kind:'event',id:ev.id,label:ev.title})}>Sil</button></article>)}</div><div className={taskMode?'table-scroll':'table-scroll admin-event-table'}><table><thead><tr>{taskMode?<><th>Görev</th><th>Proje</th><th>Sorumlu</th><th>Öncelik</th><th>Durum</th><th>İşlem</th></>:<><th>Tarih</th><th>Saat</th><th>Etkinlik</th><th>Tür</th><th>İşlem</th></>}</tr></thead><tbody>{taskMode?scopedTasks.map(t=><tr key={t.id}><td>{t.title}</td><td>{t.project}</td><td>{t.owner}</td><td>{t.priority}</td><td><select value={t.status} onChange={e=>setTasks(a=>a.map(x=>x.id===t.id?{...x,status:e.target.value}:x))}><option value="todo">Yapılacak</option><option value="doing">Devam ediyor</option><option value="review">İncelemede</option><option value="done">Tamamlandı</option></select></td><td><button type="button" className="more-btn" onClick={()=>setConfirm({kind:'task',id:t.id,label:t.title})}>Sil</button></td></tr>):scopedEvents.map(ev=><tr key={ev.id}><td>{ev.date}</td><td>{ev.time}</td><td>{ev.title}</td><td>{ev.kind}</td><td><button type="button" className="more-btn" onClick={()=>setConfirm({kind:'event',id:ev.id,label:ev.title})}>Sil</button></td></tr>)}</tbody></table></div></div></>}
 {toast&&<p className="admin-op-toast" role="status">{toast}</p>}
 {confirm&&<div className="admin-confirm-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setConfirm(null)}}><section className="admin-confirm" role="alertdialog" aria-modal="true" aria-labelledby="admin-confirm-title"><h2 id="admin-confirm-title">Kaydı silmek istiyor musunuz?</h2><p><b>{confirm.label}</b> kaydı silinecek. Bu işlem demo verisinde geri alınamaz.</p><div><button type="button" className="btn" onClick={()=>setConfirm(null)}>Vazgeç</button><button type="button" className="btn danger" onClick={removeRecord}>Evet, sil</button></div></section></div>}
 </>
}









function Dashboard({admin=false}){if(admin)return <AdminDashboard/>;return <><div className="welcome-row"><div><span className="eyebrow"><i/> {admin?'SYSTEM OVERVIEW':'YOUR WORKSPACE'}</span><h1>{admin?'Kontrol sizde.':'Merhaba, tekrar hoş geldiniz.'}</h1><p>{admin?'Platformun genel durumuna ve güncel operasyonlara göz atın.':'Çalışmalarınızın güncel durumunu buradan takip edebilirsiniz.'}</p></div><Button to={admin?'/admin/projeler':'/panel/projeler'}>{admin?'Projeleri yönet':'Projelerimi gör'} <ArrowUpRight size={16}/></Button></div><div className="stat-grid">{admin?<><Stat label="Toplam müşteri" value="24" change="+3 bu ay" ic={Users}/><Stat label="Aktif projeler" value="12" change="4 teslimata yakın" ic={FolderKanban}/><Stat label="Açık talepler" value="08" change="2 öncelikli" ic={Ticket}/><Stat label="Aylık gelir" value="₺184.500" change="+%12 geçen aya göre" ic={BarChart3}/></>:<><Stat label="Aktif projeler" value="03" change="2 süreçte ilerliyor" ic={FolderKanban}/><Stat label="Tamamlanan işler" value="08" change="Son 90 gün" ic={CheckCircle2}/><Stat label="Açık destek talebi" value="01" change="Yanıt bekliyor" ic={Ticket}/><Stat label="Sonraki teslimat" value="24 Ara" change="SahaLink Platform" ic={CalendarDays}/></>}</div><div className="dashboard-grid"><section className="panel-card"><div className="panel-head"><div><h3>{admin?'Son aktiviteler':'Proje ilerlemesi'}</h3><p>{admin?'Platformdaki güncel hareketler':'Devam eden projelerinizin durumu'}</p></div><Link to={admin?'/admin/projeler':'/panel/projeler'}>Tümünü gör <ArrowUpRight size={14}/></Link></div>{projects.slice(0,admin?3:2).map(p=><div className="project-progress" key={p.name}><div className="project-row"><div><b>{p.name}</b><small>{admin?p.client:p.date}</small></div><span className={'status '+(p.progress>80?'done':'ongoing')}>{p.status}</span></div><div className="progress-track"><i style={{width:p.progress+'%'}}/></div><small className="progress-caption">%{p.progress} tamamlandı</small></div>)}</section><section className="panel-card"><div className="panel-head"><div><h3>Hızlı işlemler</h3><p>İhtiyacınız olan yere hızlıca ulaşın</p></div></div><div className="quick-grid"><Link to={admin?'/admin/musteriler':'/panel/projeler'}><FolderKanban/><span>{admin?'Müşterileri gör':'Projelerim'}</span><ArrowUpRight/></Link><Link to={admin?'/admin/talepler':'/panel/destek'}><Ticket/><span>{admin?'Talepleri yönet':'Destek talebi'}</span><ArrowUpRight/></Link><Link to={admin?'/admin/leadler':'/panel/faturalar'}><Receipt/><span>{admin?'Lead yönetimi':'Faturalarım'}</span><ArrowUpRight/></Link><Link to={admin?'/admin/ayarlar':'/panel/ayarlar'}><Settings/><span>Ayarlar</span><ArrowUpRight/></Link></div></section></div><section className="panel-card activity-card"><div className="panel-head"><div><h3>Son güncellemeler</h3><p>Çalışma alanınızdaki son gelişmeler</p></div></div><div className="activity-row"><span className="activity-icon"><MessageSquare/></span><div><b>{admin?'Nova Teknoloji yeni proje talebi oluşturdu':'Proje ekibiniz yeni bir güncelleme paylaştı'}</b><small>Proje: Kurumsal web deneyimi · 2 saat önce</small></div><span className="activity-time">2 sa önce</span></div><div className="activity-row"><span className="activity-icon"><CheckCircle2/></span><div><b>{admin?'Atlas Servis projesi planlama aşamasına geçti':'Tasarım onayınız alındı'}</b><small>Proje: SahaLink Platform · Dün</small></div><span className="activity-time">1 gün önce</span></div></section></>}
function DataPage({type,admin=false}){const routeLocation=useLocation();const [query,setQuery]=useState('');const [modal,setModal]=useState(false);const [selectedRecord,setSelectedRecord]=useState(null);const [toast,setToast]=useState(false);const [addedRows,setAddedRows]=useState([]);const [draftTitle,setDraftTitle]=useState('');const [draftDescription,setDraftDescription]=useState('');useEffect(()=>{setToast(false)},[routeLocation.pathname]);let title=type==='projeler'?'Projeler':type==='musteriler'?'Müşteriler':type==='talepler'||type==='destek'?'Destek talepleri':type==='faturalar'?'Faturalar':type==='leadler'?'Potansiyel müşteriler':type==='dosyalar'?'Dosyalar':type==='icerik'?'İçerik yönetimi':'Ayarlar';let rows=type==='musteriler'?[['Nova Teknoloji','Kurumsal','Aktif','20 Ara 2026'],['Atlas Servis','Saha operasyonu','Aktif','18 Ara 2026'],['Mavi Lojistik','Lojistik','Teklif','16 Ara 2026']]:type==='talepler'||type==='destek'?[['#TK-1042','SahaLink erişim desteği','Açık','Bugün'],['#TK-1038','Rapor ekranı hakkında','Yanıtlandı','Dün'],['#TK-1029','Kullanıcı yetkisi','Kapalı','14 Ara']]:type==='faturalar'?[['FTR-2026-018','Aralık hizmet bedeli','Ödenmedi','₺12.500'],['FTR-2026-011','Kasım hizmet bedeli','Ödendi','₺12.500']]:type==='leadler'?[['Mert Yılmaz','Web yazılımı','Yeni','Bugün'],['Ada Grup','Otomasyon','Görüşme','Dün']]:projects.map(p=>[p.name,p.client,p.status,'%'+p.progress]);const filtered=[...addedRows,...rows].filter(r=>r.join(' ').toLowerCase().includes(query.toLowerCase()));return <><div className="page-title-row"><div><span className="eyebrow"><i/> WORKSPACE</span><h1>{title}</h1><p>{title} bilgilerini görüntüleyin ve yönetin.</p></div>{(admin&&['projeler','musteriler','leadler','icerik'].includes(type)||type==='destek')&&<Button onClick={()=>setModal(true)}><Plus size={16}/> {type==='destek'?'Yeni talep':'Yeni kayıt'}</Button>}</div>{type==='ayarlar'?<SettingsPage/>:type==='dosyalar'?<div className="file-grid">{['Proje-gereksinimleri.txt','Marka-varliklari.txt','Toplanti-notlari.txt','SahaLink-sunumu.txt'].map((x,i)=><div className="file-card" key={x}><FileText/><b>{x}</b><small>Demo örnek dosyası · 18 Ara 2026</small><button onClick={()=>downloadDemoFile(x)}><Download size={15}/> Örnek dosyayı indir</button></div>)}</div>:type==='icerik'?<ContentManager/>:<div className="panel-card table-panel"><div className="table-toolbar"><div><h3>{title} listesi</h3><p>{filtered.length} kayıt görüntüleniyor</p></div><div className="search-box"><Search size={16}/><input aria-label={`${title} listesinde ara`} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Listede ara..."/></div></div><div className="table-scroll"><table><thead><tr>{(type==='projeler'?['Proje','Müşteri','Durum','İlerleme']:type==='musteriler'?['Müşteri','Alan','Durum','Kayıt']:type==='faturalar'?['Fatura','Açıklama','Durum','Tutar']:type==='leadler'?['İsim','İhtiyaç','Aşama','Tarih']:['Talep no','Konu','Durum','Tarih']).map(x=><th key={x}>{x}</th>)}<th/></tr></thead><tbody>{filtered.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{j===2?<span className={'status '+(['Aktif','Ödendi','Yanıtlandı'].includes(c)?'done':'ongoing')}>{c}</span>:c}</td>)}<td><button className="more-btn" aria-label={`${r[0]} kaydının ayrıntılarını görüntüle`} onClick={()=>{setSelectedRecord(r);setModal(true)}}><MoreHorizontal/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="empty-state">Aramanızla eşleşen kayıt bulunamadı.</div>}</div></div>}{toast&&<div className="toast" role="status" aria-live="polite"><CheckCircle2 aria-hidden="true"/> İşlem demo modunda simüle edildi.</div>}{modal&&<Modal title={selectedRecord?'Kayıt ayrıntısı':type==='destek'?'Yeni destek talebi':'Yeni kayıt'} close={()=>{setModal(false);setSelectedRecord(null)}}>{selectedRecord?<><p className="muted">Bu kayıt, arayüz önizlemesinde kullanılan örnek veridir.</p><div className="record-detail-list">{selectedRecord.map((value,index)=><div key={index}><small>{(type==='projeler'?['Proje','Müşteri','Durum','İlerleme']:type==='musteriler'?['Müşteri','Alan','Durum','Kayıt']:type==='faturalar'?['Fatura','Açıklama','Durum','Tutar']:type==='leadler'?['İsim','İhtiyaç','Aşama','Tarih']:['Talep no','Konu','Durum','Tarih'])[index]}</small><b>{value}</b></div>)}</div><Button variant="outline" onClick={()=>{setModal(false);setSelectedRecord(null)}}>Kapat</Button></>:<><p className="muted">Demo kaydı oluşturulur ve bu oturum boyunca tabloda görünür. Sunucuya gönderilmez.</p><label>Başlık<input value={draftTitle} onChange={e=>setDraftTitle(e.target.value)} placeholder="Kayıt başlığı" required/></label><label>Açıklama<textarea rows="3" value={draftDescription} onChange={e=>setDraftDescription(e.target.value)} placeholder="Detayları girin..." required/></label><Button disabled={!draftTitle.trim()||!draftDescription.trim()} onClick={()=>{const stamp=new Date().toLocaleDateString('tr-TR',{day:'2-digit',month:'short'});const record=type==='destek'?[`#DEMO-${Date.now().toString().slice(-4)}`,draftTitle,'Açık',stamp]:type==='leadler'?[draftTitle,draftDescription,'Yeni',stamp]:type==='musteriler'?[draftTitle,draftDescription,'Yeni',stamp]:[draftTitle,draftDescription,'Taslak',stamp];setAddedRows(current=>[record,...current]);setDraftTitle('');setDraftDescription('');setModal(false);setToast(true);window.setTimeout(()=>setToast(false),2500)}}>Demo kaydı oluştur <Check size={15}/></Button></>}</Modal>}</>}

function downloadDemoFile(filename){
 const content=`kızıl.dev — Demo dosyası

Bu dosya arayüz önizlemesi için oluşturulmuştur. Gerçek müşteri dosyası değildir.
Dosya: ${filename}
`;
 const blob=new Blob([content],{type:'text/plain;charset=utf-8'});
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
}

import {SiteLoader} from './components/SiteLoader.jsx'

import {GlobalCommandMenu} from './components/GlobalCommandMenu.jsx'
import {BackToTop} from './components/BackToTop.jsx'
import {CustomCursor} from './components/CustomCursor.jsx'
import {MediaLightbox} from './components/MediaLightbox.jsx'
import {ScrollProgress} from './components/ScrollProgress.jsx'
import {AppErrorBoundary} from './components/AppErrorBoundary.jsx'
import {Modal} from './components/Modal.jsx'
import {Support} from './components/Support.jsx'
import {Legal} from './components/Legal.jsx'
import {SettingsPage} from './components/SettingsPage.jsx'
import {ScrollStory} from './components/ScrollStory.jsx'
import {ProductCard} from './components/ProductCard.jsx'
import {ProductPreview} from './components/ProductPreview.jsx'
import {Home} from './pages/Home.jsx'
import {Services} from './pages/Services.jsx'
import {Solutions} from './pages/Solutions.jsx'
import {Products} from './pages/Products.jsx'
import {About} from './pages/About.jsx'
import {Contact} from './pages/Contact.jsx'
import {Auth} from './pages/Auth.jsx'
import {ContentManager} from './components/ContentManager.jsx'

export default function App(){
 const loc=useLocation()
 useEffect(()=>{
  const meta=getRouteMetadata(loc.pathname)
  document.title=meta.title
  const description=document.querySelector('meta[name="description"]')
  if(description)description.setAttribute('content',meta.description)
  const ogTitle=document.querySelector('meta[property="og:title"]')
  if(ogTitle)ogTitle.setAttribute('content',meta.title)
  const ogDescription=document.querySelector('meta[property="og:description"]')
  if(ogDescription)ogDescription.setAttribute('content',meta.description)
  const isPrivateRoute=loc.pathname.startsWith('/panel')||loc.pathname.startsWith('/admin')
  const robots=document.querySelector('meta[name="robots"]')
  if(robots)robots.setAttribute('content',isPrivateRoute?'noindex,nofollow':'index,follow')
  let canonical=document.querySelector('link[rel="canonical"]')
  if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.appendChild(canonical)}
  canonical.href=window.location.origin+loc.pathname
  const ogUrl=document.querySelector('meta[property="og:url"]')
  if(ogUrl)ogUrl.setAttribute('content',canonical.href)
 },[loc.pathname])
 const isAdminRoute=loc.pathname==='/admin'||loc.pathname.startsWith('/admin/')
 const isClientRoute=loc.pathname==='/panel'||loc.pathname.startsWith('/panel/')
 const portal=isClientRoute||isAdminRoute
 const admin=isAdminRoute
 const [demoFallback,setDemoFallback]=useState({client:false,admin:false})
 const [loading,setLoading]=useState(true)
 const [exiting,setExiting]=useState(false)
 useEffect(()=>{const exitTimer=window.setTimeout(()=>setExiting(true),3900);const doneTimer=window.setTimeout(()=>setLoading(false),4550);return ()=>{window.clearTimeout(exitTimer);window.clearTimeout(doneTimer)}},[])
 useEffect(()=>{
  window.scrollTo(0,0)
  const selector='.section-head,.service-card,.split-band > div:first-child,.architecture,.product-card,.cta-inner,.page-hero .eyebrow,.page-hero h1,.page-hero p,.service-row,.solution-card,.process-item,.value-card,.contact-layout > *, .form-card,.panel-card,.stat-card,.activity-row,.file-card,.settings-grid > *'
  const nodes=[...document.querySelectorAll(selector)]
  if(!('IntersectionObserver' in window)){nodes.forEach(n=>n.classList.add('is-visible'));return}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -45px 0px'})
  nodes.forEach((node,index)=>{node.classList.add('reveal-on-scroll');node.style.setProperty('--reveal-delay',`${Math.min(index%4,3)*85}ms`);observer.observe(node)})
  const glowCards=[...document.querySelectorAll('.service-card,.product-card')]
  const moveGlow=event=>{const rect=event.currentTarget.getBoundingClientRect();event.currentTarget.style.setProperty('--mx',`${event.clientX-rect.left}px`);event.currentTarget.style.setProperty('--my',`${event.clientY-rect.top}px`)}
  glowCards.forEach(card=>card.addEventListener('pointermove',moveGlow))
  return ()=>{observer.disconnect();glowCards.forEach(card=>card.removeEventListener('pointermove',moveGlow))}
 },[loc.pathname])
 const portalAuthorized=portal&&(demoFallback[admin?'admin':'client']||(()=>{try{return sessionStore.getItem(admin?'kizil_demo_admin':'kizil_demo_client')==='1'}catch{return false}})())
 const content=portal
  ? (portalAuthorized ? <PortalLayout admin={admin}><Suspense fallback={<PageSkeleton/>}><Routes><Route path="/panel" element={<CustomerWorkspace page="overview"/>}/><Route path="/panel/zaman-cizelgesi" element={<CustomerWorkspace page="timeline"/>}/><Route path="/panel/gorevler" element={<CustomerWorkspace page="tasks"/>}/><Route path="/panel/dosya-merkezi" element={<CustomerWorkspace page="files"/>}/><Route path="/panel/destek" element={<CustomerWorkspace page="support"/>}/><Route path="/panel/aktiviteler" element={<CustomerWorkspace page="activity"/>}/><Route path="/panel/hizmetlerim" element={<CustomerWorkspace page="services"/>}/><Route path="/panel/takvim" element={<CustomerWorkspace page="calendar"/>}/><Route path="/panel/faturalar" element={<CustomerWorkspace page="billing"/>}/><Route path="/panel/ayarlar" element={<CustomerWorkspace page="settings"/>}/><Route path="/panel/projeler" element={<DataPage type="projeler"/>}/><Route path="/panel/dosyalar" element={<CustomerWorkspace page="files"/>}/><Route path="/admin" element={<Dashboard admin/>}/><Route path="/admin/gorevler" element={<AdminOperations type="tasks"/>}/><Route path="/admin/etkinlikler" element={<AdminOperations type="events"/>}/><Route path="/admin/cizelge" element={<AdminOperations type="timeline"/>}/>{['musteriler','projeler','teklifler','hizmetler','talepler','leadler','icerik','medya','aktivite-merkezi','ayarlar'].map(x=><Route key={x} path={'/admin/'+x} element={x==='talepler'?<AdminSupport notify={addAdminNotification}/>:x==='musteriler'?<AdminCustomers notify={addAdminNotification}/>:x==='projeler'?<AdminProjects notify={addAdminNotification}/>:x==='teklifler'?<AdminOffers notify={addAdminNotification}/>:x==='hizmetler'?<AdminCatalog/>:x==='icerik'?<AdminContentStudio/>:x==='medya'?<AdminMediaLibrary/>:x==='aktivite-merkezi'?<AdminActivityCenter/>:x==='ayarlar'?<AdminSettingsCenter/>:<DataPage key={x} type={x} admin/>}/>)}<Route path="*" element={<NotFound/>}/></Routes></Suspense></PortalLayout> : <Navigate to={admin?'/admin-giris':'/giris'} replace/>)
  : <><Header/><main id="main-content" tabIndex="-1" key={loc.pathname} className="route-enter"><Suspense fallback={<PageSkeleton/>}><Routes><Route path="/" element={<Home/>}/><Route path="/hizmetler" element={<Services/>}/><Route path="/calismalar" element={<WorkShowcase/>}/><Route path="/notlar" element={<InsightsPage/>}/><Route path="/surec" element={<ProcessPage/>}/>
<Route path="/hizmetler/:slug" element={<ServiceDetail/>}/><Route path="/hizmet-karsilastir" element={<ServiceCompare/>}/><Route path="/cozum-bulucu" element={<SolutionFinder/>}/><Route path="/proje-sihirbazi" element={<ProjectWizard/>}/><Route path="/teklif" element={<QuoteConfigurator/>}/><Route path="/verimlilik" element={<EfficiencyCalculator/>}/><Route path="/crm-simulatoru" element={<CRMSimulator/>}/><Route path="/otomasyon-olusturucu" element={<WorkflowBuilder/>}/><Route path="/teknoloji-mimarisi" element={<ArchitectureMap/>}/><Route path="/ai-asistan" element={<AIAssistant/>}/><Route path="/baslangic-merkezi" element={<ConversionHub/>}/><Route path="/cozumler" element={<Solutions/>}/><Route path="/urunler" element={<Products/>}/><Route path="/hakkimizda" element={<About/>}/><Route path="/iletisim" element={<Contact/>}/><Route path="/giris" element={<Auth onAuthorized={()=>setDemoFallback(v=>({...v,client:true}))}/>}/><Route path="/admin-giris" element={<Auth admin onAuthorized={()=>setDemoFallback(v=>({...v,admin:true}))}/>}/><Route path="/destek" element={<Support/>}/><Route path="/gizlilik" element={<Legal type="privacy"/>}/><Route path="/kvkk-aydinlatma" element={<Legal type="kvkk"/>}/><Route path="/cerezler" element={<Legal type="cookies"/>}/><Route path="/kosullar" element={<Legal type="terms"/>}/><Route path="*" element={<NotFound/>}/></Routes></Suspense></main><Footer/></>
 return <><GlobalCommandMenu/><MediaLightbox/><CustomCursor/><a className="skip-link" href="#main-content">İçeriğe geç</a><ScrollProgress/>{loading&&<SiteLoader exiting={exiting}/>}<div className="app-shell"><AppErrorBoundary>{content}</AppErrorBoundary></div><BackToTop/></>
}
