import {useState} from 'react'
import {Link} from 'react-router-dom'
import {Plus,Search,MoreHorizontal,FolderOpen,Users,CalendarDays,Info,ArrowUpRight,CheckCircle2,AlertCircle,Check,FileText,X} from 'lucide-react'
import {Button} from './SitePrimitives.jsx'
import {Modal} from './Modal.jsx'
import {useSharedAdminData} from '../hooks/useSharedAdminData.js'
import {projectSeed,customerSeed,mediaSeed,activitySeed} from '../lib/adminSeeds.js'

export function AdminProjects({notify}){
 const [items,setItems]=useSharedAdminData('projects',projectSeed)
 const [customers,setCustomers]=useSharedAdminData('customers',customerSeed)
 const availableCustomers=customers.filter(c=>c.status!=='Arşivlendi')
 const [media,setMedia]=useSharedAdminData('media',mediaSeed)
 const [activity,setActivity]=useSharedAdminData('activity',activitySeed)
 const [detail,setDetail]=useState(null)
 const [query,setQuery]=useState('')
 const [status,setStatus]=useState('Tümü')
 const [priority,setPriority]=useState('Tümü')
 const [owner,setOwner]=useState('Tümü')
 const [sortBy,setSortBy]=useState('dueDate')
 const [sortDirection,setSortDirection]=useState('asc')
 const [view,setView]=useState('board')
 const [editor,setEditor]=useState(false)
 const [selected,setSelected]=useState(null)
 const [confirm,setConfirm]=useState(null)
 const [error,setError]=useState('')
 const [toast,setToast]=useState('')
 const [draggingId,setDraggingId]=useState(null)
 const [dragOverLane,setDragOverLane]=useState('')
 const blank={name:'',customerId:customers.find(c=>c.status!=='Arşivlendi')?.id||'',status:'Planlandı',progress:0,dueDate:'2027-01-15',owner:'Proje ekibi',priority:'Orta',description:''}
 const [draft,setDraft]=useState(blank)
 const filtered=items.filter(p=>(status==='Tümü'?p.status!=='Arşivlendi':p.status===status)&&(priority==='Tümü'||p.priority===priority)&&(owner==='Tümü'||p.owner===owner)&&[p.name,p.client,p.owner,p.priority].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr'))).sort((a,b)=>{
  const left=a[sortBy]??'',right=b[sortBy]??''
  const comparison=sortBy==='progress'?Number(left)-Number(right):String(left).localeCompare(String(right),'tr',{numeric:true,sensitivity:'base'})
  return comparison*(sortDirection==='asc'?1:-1)
 })
 const owners=[...new Set(items.map(p=>p.owner).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'tr'))
 const sortProjects=key=>{if(sortBy===key)setSortDirection(direction=>direction==='asc'?'desc':'asc');else{setSortBy(key);setSortDirection('asc')}}
 const sortIndicator=key=>sortBy===key?(sortDirection==='asc'?' ↑':' ↓'):' '
 const lanes=[{name:'Planlandı',tone:'planned'},{name:'Devam ediyor',tone:'active'},{name:'İncelemede',tone:'review'},{name:'Tamamlandı',tone:'done'},{name:'Arşivlendi',tone:'archived'}]
 const activeProjects=items.filter(p=>p.status!=='Arşivlendi')
 const activeCount=activeProjects.filter(p=>p.status==='Devam ediyor').length
 const reviewCount=activeProjects.filter(p=>p.status==='İncelemede').length
 const avg=activeProjects.length?Math.round(activeProjects.reduce((n,p)=>n+Number(p.progress||0),0)/activeProjects.length):0
 const openCreate=()=>{setSelected(null);setDraft({...blank,customerId:availableCustomers[0]?.id||''});setError('');setEditor(true)}
 const openEdit=p=>{setSelected(p);setDraft({...blank,...p});setError('');setEditor(true)}
 const logProjectActivity=(projectId,title,description)=>setActivity(list=>[{id:'act-'+Date.now(),title,detail:description,actor:'Yönetim',createdAt:'Şimdi',category:'Proje',projectId},...list].slice(0,100))
 const openProjectDetail=p=>setDetail(p)
 const uploadProjectFile=e=>{
  const file=e.target.files?.[0]
  if(!file||!detail)return
  if(file.size>800*1024){setToast('Dosya başına 800 KB demo sınırı vardır.');e.target.value='';return}
  const finish=dataUrl=>{
   const record={id:'media-'+Date.now(),name:file.name,type:file.type||'application/octet-stream',size:file.size,folder:'Projeler',projectId:detail.id,uploadedAt:new Date().toISOString().slice(0,10),dataUrl:dataUrl||''}
   setMedia(list=>[record,...list]);logProjectActivity(detail.id,'Proje dosyası eklendi',file.name);setToast('Dosya proje arşivine eklendi.');e.target.value=''
  }
  if(file.type.startsWith('image/')){const reader=new FileReader();reader.onload=()=>finish(typeof reader.result==='string'?reader.result:'');reader.onerror=()=>setToast('Dosya okunamadı. Tekrar deneyin.');reader.readAsDataURL(file)}else finish('')
 }
 const removeProjectFile=file=>{setMedia(list=>list.filter(x=>x.id!==file.id));logProjectActivity(detail.id,'Proje dosyası kaldırıldı',file.name);setToast('Proje dosyası kaldırıldı.')}
 const syncCustomerProjects=(oldId,newId,name)=>{
  setCustomers(list=>list.map(c=>{
   let next=Array.isArray(c.projects)?[...c.projects]:[]
   if(oldId===c.id&&oldId!==newId)next=next.filter(x=>x!==name)
   if(newId===c.id&&!next.includes(name))next.push(name)
   return {...c,projects:next}
  }))
 }
 const saveProject=e=>{
  e.preventDefault()
  if(!draft.name.trim()){setError('Proje adı zorunludur.');return}
  if(!draft.customerId||!customers.some(c=>c.id===draft.customerId)){setError('Geçerli bir müşteri seçin.');return}
  const progressValue=Number(draft.progress)
  if(!Number.isFinite(progressValue)||progressValue<0||progressValue>100){setError('İlerleme oranı 0 ile 100 arasında geçerli bir sayı olmalıdır.');return}
  if(draft.dueDate&&!/^\\d{4}-\\d{2}-\\d{2}$/.test(draft.dueDate)){setError('Geçerli bir teslim tarihi seçin.');return}
  const customer=customers.find(c=>c.id===draft.customerId)
  if(customer.status==='Arşivlendi'&&(!selected||selected.customerId!==draft.customerId)){setError('Arşivlenmiş müşteriye yeni proje bağlanamaz. Önce müşteriyi yeniden aktifleştirin.');return}
  const record={...draft,name:draft.name.trim(),client:customer.name,progress:progressValue}
  if(selected){setItems(list=>list.map(p=>p.id===selected.id?{...p,...record}:p));syncCustomerProjects(selected.customerId,draft.customerId,selected.name);if(selected.name!==record.name){setCustomers(list=>list.map(c=>({...c,projects:(c.projects||[]).map(x=>x===selected.name&&c.id===draft.customerId?record.name:x)})))}logProjectActivity(selected.id,'Proje bilgileri güncellendi',record.name);notify('projectUpdates','Proje','Proje bilgileri güncellendi',record.name,'/admin/projeler');setToast('Proje bilgileri güncellendi.')}
  else{const id='project-'+Date.now();setItems(list=>[{...record,id},...list]);syncCustomerProjects(null,draft.customerId,record.name);logProjectActivity(id,'Yeni proje oluşturuldu',record.name);notify('projectUpdates','Proje','Yeni proje oluşturuldu',record.name,'/admin/projeler');setToast('Yeni proje oluşturuldu.')}
  setEditor(false);setError('')
 }
 const removeProject=()=>{
  if(!confirm)return
  setItems(list=>list.map(p=>p.id===confirm.id?{...p,status:'Arşivlendi',archivedAt:new Date().toISOString()}:p))
  logProjectActivity(confirm.id,'Proje arşivlendi',confirm.name+' · Dosyalar ve geçmiş korundu.')
  notify('projectUpdates','Proje','Proje arşivlendi',confirm.name,'/admin/projeler','project-archive-'+confirm.id)
  setConfirm(null);setToast('Proje arşivlendi. Dosyalar, müşteri bağlantısı ve aktivite geçmişi korundu.')
 }
 const changeStatus=(p,next)=>{setItems(list=>list.map(x=>x.id===p.id?{...x,status:next}:x));if(p.status!==next){logProjectActivity(p.id,'Proje durumu güncellendi',p.name+' · '+next);notify('projectUpdates','Proje','Proje durumu güncellendi',p.name+' · '+next,'/admin/projeler');setToast(p.name+' · '+next)}}
 const startProjectDrag=(event,project)=>{setDraggingId(project.id);event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/plain',project.id)}
 const dropProject=(event,laneName)=>{event.preventDefault();const id=event.dataTransfer.getData('text/plain')||draggingId;const project=items.find(item=>item.id===id);if(project&&project.status!==laneName)changeStatus(project,laneName);setDraggingId(null);setDragOverLane('')}
 const formatDate=value=>{if(!value)return 'Tarih yok';const d=new Date(value);return Number.isNaN(d.getTime())?value:d.toLocaleDateString('tr-TR',{day:'2-digit',month:'short',year:'numeric'})}
 return <div className="admin-projects">
  <div className="page-title-row"><div><span className="eyebrow"><i/> DELIVERY / PROJECT CONTROL</span><h1>Proje yönetimi</h1><p>Projeleri, ekip sorumluluklarını, teslim tarihlerini ve ilerlemeyi tek panoda yönetin.</p></div><Button onClick={openCreate}><Plus size={16}/> Proje oluştur</Button></div>
  <div className="admin-project-stats"><article><span>Toplam proje</span><b>{activeProjects.length}</b><small>Arşivlenmemiş projeler</small></article><article><span>Devam eden</span><b>{activeCount}</b><small>Aktif geliştirme</small></article><article><span>İncelemede</span><b>{reviewCount}</b><small>Kontrol bekleyen</small></article><article><span>Ortalama ilerleme</span><b>%{avg}</b><small>Portföy genelinde</small></article></div>
  <section className="panel-card admin-project-workspace">
   <div className="admin-project-toolbar"><div><h3>Proje portföyü</h3><p>{filtered.length} proje görüntüleniyor</p></div><div className="admin-project-controls"><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Proje, müşteri veya ekip ara..." aria-label="Projelerde ara"/></label><select aria-label="Proje durumuna göre filtrele" value={status} onChange={e=>setStatus(e.target.value)}><option>Tümü</option>{lanes.map(x=><option key={x.name}>{x.name}</option>)}</select><select aria-label="Önceliğe göre filtrele" value={priority} onChange={e=>setPriority(e.target.value)}><option value="Tümü">Tüm öncelikler</option><option>Düşük</option><option>Orta</option><option>Yüksek</option></select><select aria-label="Sorumlu ekibe göre filtrele" value={owner} onChange={e=>setOwner(e.target.value)}><option value="Tümü">Tüm ekipler</option>{owners.map(name=><option key={name}>{name}</option>)}</select><div className="admin-project-view"><button type="button" className={view==='board'?'active':''} onClick={()=>setView('board')}>Pano</button><button type="button" className={view==='list'?'active':''} onClick={()=>setView('list')}>Liste</button></div></div></div>
   {view==='board'?<div className="admin-project-board">{lanes.map(lane=><section className={'admin-project-lane '+(dragOverLane===lane.name?'is-drop-target':'')} key={lane.name} onDragOver={event=>{event.preventDefault();event.dataTransfer.dropEffect='move';setDragOverLane(lane.name)}} onDragLeave={event=>{if(!event.currentTarget.contains(event.relatedTarget))setDragOverLane('')}} onDrop={event=>dropProject(event,lane.name)}><header><span className={'admin-project-lane-dot '+lane.tone}/><b>{lane.name}</b><small>{filtered.filter(p=>p.status===lane.name).length}</small></header>{filtered.filter(p=>p.status===lane.name).map(p=><article className={'admin-project-card '+(draggingId===p.id?'is-dragging':'')} key={p.id} draggable="true" onDragStart={event=>startProjectDrag(event,p)} onDragEnd={()=>{setDraggingId(null);setDragOverLane('')}}><div className="admin-project-card-top"><span>{p.priority} öncelik</span><button type="button" onClick={()=>openEdit(p)} aria-label={p.name+' düzenle'}><MoreHorizontal size={16}/></button><button type="button" onClick={()=>openProjectDetail(p)} aria-label={p.name+' dosya ve geçmişi'}><FolderOpen size={15}/></button></div><button type="button" className="admin-project-card-title" onClick={()=>openEdit(p)}>{p.name}</button><small className="admin-project-card-client">{p.client||customers.find(c=>c.id===p.customerId)?.name||'Müşteri yok'}</small><div className="admin-project-card-progress"><div><span>İlerleme</span><b>%{p.progress}</b></div><i><span style={{width:p.progress+'%'}}/></i></div><div className="admin-project-card-meta"><span><Users size={12}/>{p.owner}</span><span><CalendarDays size={12}/>{formatDate(p.dueDate)}</span></div><select aria-label={p.name+' durumunu değiştir'} value={p.status} onChange={e=>changeStatus(p,e.target.value)}>{lanes.map(x=><option key={x.name}>{x.name}</option>)}</select></article>)}{!filtered.some(p=>p.status===lane.name)&&<div className="admin-project-lane-empty">Bu aşamada proje yok.</div>}</section>)}</div>:<div className="admin-project-table-wrap"><table className="admin-project-table"><thead><tr><th aria-sort={sortBy==='name'?(sortDirection==='asc'?'ascending':'descending'):'none'}><button type="button" onClick={()=>sortProjects('name')}>Proje{sortIndicator('name')}</button></th><th aria-sort={sortBy==='client'?(sortDirection==='asc'?'ascending':'descending'):'none'}><button type="button" onClick={()=>sortProjects('client')}>Müşteri{sortIndicator('client')}</button></th><th aria-sort={sortBy==='owner'?(sortDirection==='asc'?'ascending':'descending'):'none'}><button type="button" onClick={()=>sortProjects('owner')}>Sorumlu{sortIndicator('owner')}</button></th><th aria-sort={sortBy==='dueDate'?(sortDirection==='asc'?'ascending':'descending'):'none'}><button type="button" onClick={()=>sortProjects('dueDate')}>Teslim{sortIndicator('dueDate')}</button></th><th aria-sort={sortBy==='progress'?(sortDirection==='asc'?'ascending':'descending'):'none'}><button type="button" onClick={()=>sortProjects('progress')}>İlerleme{sortIndicator('progress')}</button></th><th>Durum</th><th/></tr></thead><tbody>{filtered.map(p=><tr key={p.id}><td><button type="button" onClick={()=>openEdit(p)}>{p.name}</button></td><td>{p.client}</td><td>{p.owner}</td><td>{formatDate(p.dueDate)}</td><td>%{p.progress}</td><td><select value={p.status} onChange={e=>changeStatus(p,e.target.value)}>{lanes.map(x=><option key={x.name}>{x.name}</option>)}</select></td><td><button type="button" onClick={()=>openProjectDetail(p)} aria-label={p.name+' dosya ve geçmişi'}><FolderOpen size={15}/></button><button type="button" onClick={()=>openEdit(p)} aria-label={p.name+' düzenle'}><MoreHorizontal size={16}/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="admin-project-lane-empty">Aramanızla eşleşen proje bulunamadı.</div>}</div>}
  </section>
  <div className="admin-project-footer"><span><Info size={15}/> Proje dosyaları ve aktivite geçmişi bu tarayıcıdaki demo depoda saklanır; kalıcı dosya depolama, gerçek ekip ataması ve otomatik zaman çizelgesi senkronizasyonu backend entegrasyonu gerektirir.</span><div><Link to="/admin/gorevler">Görev yönetimi <ArrowUpRight size={14}/></Link><Link to="/admin/cizelge">Zaman çizelgesi <ArrowUpRight size={14}/></Link></div></div>
  {toast&&<div className="toast" role="status" aria-live="polite"><CheckCircle2 size={16}/>{toast}</div>}
  {editor&&<Modal title={selected?'Projeyi düzenle':'Yeni proje oluştur'} close={()=>setEditor(false)}><form className="admin-project-form" onSubmit={saveProject}><div className="admin-project-form-grid"><label>Proje adı *<input required maxLength="120" value={draft.name} onChange={e=>setDraft(d=>({...d,name:e.target.value}))} placeholder="Proje adı"/></label><label>Müşteri *<select required value={draft.customerId} onChange={e=>setDraft(d=>({...d,customerId:e.target.value}))}>{customers.filter(c=>c.status!=='Arşivlendi'||c.id===draft.customerId).map(c=><option key={c.id} value={c.id}>{c.name}{c.status==='Arşivlendi'?' · Arşivlenmiş kayıt':''}</option>)}</select></label><label>Proje durumu<select value={draft.status} onChange={e=>setDraft(d=>({...d,status:e.target.value}))}>{lanes.map(x=><option key={x.name}>{x.name}</option>)}</select></label><label>Sorumlu ekip<input maxLength="80" value={draft.owner} onChange={e=>setDraft(d=>({...d,owner:e.target.value}))}/></label><label>Öncelik<select value={draft.priority} onChange={e=>setDraft(d=>({...d,priority:e.target.value}))}><option>Düşük</option><option>Orta</option><option>Yüksek</option></select></label><label>Teslim tarihi<input type="date" value={draft.dueDate} onChange={e=>setDraft(d=>({...d,dueDate:e.target.value}))}/></label><label>İlerleme (%)<input type="number" min="0" max="100" value={draft.progress} onChange={e=>setDraft(d=>({...d,progress:e.target.value}))}/></label></div><label>Açıklama<textarea rows="3" maxLength="800" value={draft.description} onChange={e=>setDraft(d=>({...d,description:e.target.value}))} placeholder="Proje kapsamı ve teslimat notları..."/></label>{error&&<div className="inline-alert" role="alert" aria-live="assertive"><AlertCircle size={15}/>{error}</div>}<div className="admin-project-form-actions"><Button type="button" variant="outline" onClick={()=>setEditor(false)}>Vazgeç</Button><Button type="submit"><Check size={15}/> Kaydet</Button>{selected&&<Button type="button" className="danger" onClick={()=>{setEditor(false);setConfirm({id:selected.id,name:selected.name})}}>Projeyi sil</Button>}</div></form></Modal>}
  {detail&&<Modal title="Proje dosyaları ve aktivite geçmişi" close={()=>setDetail(null)}><div className="admin-project-detail"><header><span className="eyebrow"><i/> PROJECT / DETAIL</span><h3>{detail.name}</h3><p>{detail.client||customers.find(c=>c.id===detail.customerId)?.name||'Müşteri belirtilmedi'} · {detail.status} · %{detail.progress}</p><p>{detail.description||'Proje açıklaması eklenmemiş.'}</p></header><section><div className="admin-project-detail-head"><b>Proje dosyaları</b><label className="btn outline"><Plus size={14}/> Dosya ekle<input type="file" hidden accept="image/*,.pdf,.txt,.doc,.docx,.xlsx,.zip" onChange={uploadProjectFile}/></label></div>{media.filter(file=>file.projectId===detail.id).length?<div className="admin-project-files">{media.filter(file=>file.projectId===detail.id).map(file=><article key={file.id}>{file.type?.startsWith('image/')&&file.dataUrl?<img src={file.dataUrl} alt={file.name}/>:<FileText size={22}/>}<span><b>{file.name}</b><small>{file.type||'Dosya'} · {Math.max(1,Math.round(file.size/1024))} KB</small></span><button type="button" onClick={()=>removeProjectFile(file)} aria-label={file.name+' dosyasını kaldır'}><X size={14}/></button></article>)}</div>:<p className="admin-project-detail-empty">Bu projeye henüz dosya eklenmedi.</p>}<small className="admin-project-detail-note">Görseller için sınırlı yerel önizleme saklanır; PDF ve diğer dokümanlarda yalnızca dosya bilgisi tutulur. Kalıcı dosya depolama için backend gerekir.</small></section><section><div className="admin-project-detail-head"><b>Aktivite geçmişi</b><span>{activity.filter(item=>item.projectId===detail.id).length} kayıt</span></div>{activity.filter(item=>item.projectId===detail.id).length?<div className="admin-project-history">{activity.filter(item=>item.projectId===detail.id).map(item=><article key={item.id}><i/><div><b>{item.title}</b><small>{item.detail} · {item.actor}</small><time>{item.createdAt}</time></div></article>)}</div>:<p className="admin-project-detail-empty">Bu projede henüz kaydedilmiş bir hareket yok.</p>}</section><div className="admin-project-detail-actions"><Button variant="outline" onClick={()=>{setDetail(null);openEdit(detail)}}>Projeyi düzenle</Button><Button onClick={()=>setDetail(null)}>Kapat</Button></div></div></Modal>}
  {confirm&&<Modal title="Projeyi arşivle" close={()=>setConfirm(null)}><p><b>{confirm.name}</b> arşive taşınacak. Müşteri bağlantısı, dosyalar ve aktivite geçmişi korunur; proje daha sonra yeniden aktifleştirilebilir.</p><div className="admin-project-form-actions"><Button variant="outline" onClick={()=>setConfirm(null)}>Vazgeç</Button><Button className="danger" onClick={removeProject}>Projeyi arşivle</Button></div></Modal>}
 </div>
}

