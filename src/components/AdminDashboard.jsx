import {useState} from 'react'
import {Link} from 'react-router-dom'
import {Users,FolderKanban,LifeBuoy,BarChart3,Ticket,Receipt,Activity,FileText,CalendarDays,ArrowUpRight,Search,CheckCircle2,Info,Layers,Zap} from 'lucide-react'
import {useSharedAdminData} from '../hooks/useSharedAdminData.js'
import {customerSeed,projectSeed,offerSeed,activitySeed} from '../lib/adminSeeds.js'

export function AdminDashboard(){
 const [period,setPeriod]=useState('30')
 const [query,setQuery]=useState('')
 const [customers]=useSharedAdminData('customers',customerSeed)
 const [projects]=useSharedAdminData('projects',projectSeed)
 const [tickets]=useSharedAdminData('support',[{id:'TK-1042',title:'SahaLink erişim desteği',status:'Yanıt bekliyor',priority:'Yüksek',created:'20 Ara 2026',assignee:'Deniz Yılmaz',project:'SahaLink Platform',customerId:'studio',messages:[]}])
 const [offers]=useSharedAdminData('offers',offerSeed)
 const [activities]=useSharedAdminData('activity',activitySeed)
 const periodLabel=period==='7'?'Son 7 gün':period==='90'?'Son 90 gün':'Son 30 gün'
 const activeCustomers=customers.filter(c=>c.status!=='Arşivlendi')
 const activeProjects=projects.filter(p=>p.status!=='Tamamlandı'&&p.status!=='Arşivlendi')
 const openTickets=tickets.filter(t=>t.status!=='Kapatıldı')
 const todayISO=new Date().toISOString().slice(0,10)
 const overdueProjects=activeProjects.filter(p=>/^\d{4}-\d{2}-\d{2}$/.test(p.dueDate||'')&&(p.dueDate||'')<todayISO)
 const urgentTickets=openTickets.filter(t=>t.priority==='Yüksek')
 const expiredOffers=offers.filter(o=>o.status==='Gönderildi'&&o.validUntil&&o.validUntil<todayISO)
 const criticalAlerts=[...(urgentTickets.length?[{id:'urgent-support',title:'Yüksek öncelikli destek talepleri',detail:urgentTickets.length+' açık talep hızlı yanıt bekliyor.',count:urgentTickets.length,to:'/admin/talepler',tone:'urgent'}]:[]),...(overdueProjects.length?[{id:'overdue-projects',title:'Teslim tarihi geçmiş projeler',detail:overdueProjects.length+' proje için teslim tarihi kontrol edilmeli.',count:overdueProjects.length,to:'/admin/projeler',tone:'warning'}]:[]),...(expiredOffers.length?[{id:'expired-offers',title:'Geçerliliği dolan teklifler',detail:expiredOffers.length+' gönderilmiş teklifin geçerlilik tarihi geçti.',count:expiredOffers.length,to:'/admin/teklifler',tone:'warning'}]:[])]
 const metrics=[
  {label:'Toplam müşteri',value:String(activeCustomers.length).padStart(2,'0'),delta:'güncel kayıt',detail:'aktif müşteri',icon:Users,tone:'violet',bars:period==='7'?[38,44,52,48,65,72,80,100]:period==='90'?[22,30,35,42,48,55,64,70,78,84,92,100]:[28,38,34,48,43,62,58,76,70,88,82,100]},
  {label:'Aktif projeler',value:String(activeProjects.length).padStart(2,'0'),delta:'portföy',detail:'tamamlanmamış proje',icon:FolderKanban,tone:'blue',bars:period==='7'?[48,52,56,61,66,72,78,84]:period==='90'?[30,38,42,50,55,63,68,75,80,86,90,96]:[42,46,40,58,54,68,62,76,72,84,80,92]},
  {label:'Açık destek',value:String(openTickets.length).padStart(2,'0'),delta:String(openTickets.filter(t=>t.priority==='Yüksek').length).padStart(2,'0'),detail:'öncelikli talep',icon:LifeBuoy,tone:'pink',bars:period==='7'?[70,65,60,55,50,44,38,32]:period==='90'?[85,78,74,68,62,56,50,44,38,34,30,26]:[72,62,68,54,60,48,52,42,46,34,38,28]},
  {label:'Dönem geliri',value:period==='7'?'₺48.200':period==='90'?'₺512.800':'₺184.500',delta:period==='7'?'+%4':period==='90'?'+%18':'+%12',detail:'demo dönem verisi',icon:BarChart3,tone:'cyan',bars:period==='7'?[35,42,48,56,62,70,86,100]:period==='90'?[18,26,34,42,48,56,64,72,82,88,94,100]:[25,30,28,42,38,52,48,65,60,76,82,100]}
 ]
 const activityIcon=category=>category==='Müşteri'?Users:category==='Proje'?FolderKanban:category==='Destek'?Ticket:category==='Teklif'?Receipt:Activity
 const activityTone=category=>category==='Müşteri'?'violet':category==='Proje'?'blue':category==='Destek'?'pink':'cyan'
 const activity=activities.slice(0,5).map((item,i)=>({icon:activityIcon(item.category),title:item.title,detail:[item.detail,item.actor].filter(Boolean).join(' · '),time:item.createdAt||'Yeni',tone:activityTone(item.category),id:item.id||i}))
 const tasks=activeProjects.map(p=>({id:p.id,name:p.name,owner:p.owner||p.client||'Proje ekibi',date:p.dueDate||p.date||'Tarih yok',status:p.status||'Planlandı',progress:Math.max(0,Math.min(100,Number(p.progress)||0))})).filter(x=>(x.name+' '+x.owner+' '+x.status).toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr'))).slice(0,5)
 const quick=[
  {label:'Müşteri ekle',detail:'Yeni müşteri kaydı',icon:Users,to:'/admin/musteriler'},
  {label:'Proje oluştur',detail:'Yeni proje başlat',icon:FolderKanban,to:'/admin/projeler'},
  {label:'Destek talepleri',detail:'Gelen talepleri yönet',icon:Ticket,to:'/admin/talepler'},
  {label:'İçerik yönetimi',detail:'Blog ve sayfaları düzenle',icon:FileText,to:'/admin/icerik'}
 ]
 return <div className="admin-home">
  <section className="admin-home-hero">
   <div className="admin-home-hero-glow"/>
   <div className="admin-home-hero-copy"><span className="eyebrow"><i/> CONTROL CENTER / OVERVIEW</span><h1>Operasyonun<br/><span className="gradient-text">tam kontrolü.</span></h1><p>kızıl.dev ekosisteminin güncel durumunu, ekip hareketlerini ve öncelikli işleri tek merkezden yönetin.</p><div className="admin-home-hero-meta"><span><i/> Sistem önizlemesi aktif</span><span>{new Date().toLocaleDateString('tr-TR',{day:'2-digit',month:'long',year:'numeric'}).toLocaleUpperCase('tr-TR')}</span></div></div>
   <div className="admin-home-hero-visual" aria-hidden="true"><div className="admin-home-orbit orbit-a"/><div className="admin-home-orbit orbit-b"/><div className="admin-home-orbit orbit-c"/><div className="admin-home-core"><img src="/kizil-dev-logo.png" alt=""/><span>kızıl.dev</span><small>OPERATIONS CORE</small></div><div className="admin-home-node node-a"><Activity size={15}/></div><div className="admin-home-node node-b"><Layers size={15}/></div><div className="admin-home-node node-c"><Zap size={15}/></div></div>
  </section>
  <div className="admin-home-section-head"><div><span className="eyebrow"><i/> PERFORMANCE SNAPSHOT</span><h2>Genel performans</h2><p>Müşteri, proje ve destek kayıtlarından anlık özet.</p></div><label className="admin-home-period">Dönem<select value={period} onChange={e=>setPeriod(e.target.value)}><option value="7">Son 7 gün</option><option value="30">Son 30 gün</option><option value="90">Son 90 gün</option></select></label></div>
  <div className="admin-home-metrics">{metrics.map(item=>{const Icon=item.icon;return <article className={'admin-home-metric tone-'+item.tone} key={item.label}><div className="admin-home-metric-top"><span>{item.label}</span><i><Icon size={18}/></i></div><strong>{item.value}</strong><div className="admin-home-metric-bottom"><span><b>{item.delta}</b> {item.detail}</span><div className="admin-home-spark">{item.bars.map((h,i)=><i key={i} style={{height:h+'%'}}/>)}</div></div></article>})}</div>
  <div className="admin-home-main-grid">
   <section className="admin-home-panel admin-home-projects"><div className="admin-home-panel-head"><div><span className="eyebrow"><i/> WORK IN PROGRESS</span><h3>Aktif projeler</h3><p>Proje modülündeki güncel kayıtlar ve teslimat takibi.</p></div><Link to="/admin/projeler">Tüm projeler <ArrowUpRight size={15}/></Link></div>
    <label className="admin-home-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Proje veya ekip ara..." aria-label="Projelerde ara"/></label>
    <div className="admin-home-task-list">{tasks.map((task,i)=><article className="admin-home-task" key={task.id}><div className="admin-home-task-index">0{i+1}</div><div className="admin-home-task-body"><div className="admin-home-task-title"><b>{task.name}</b><span className={'admin-home-status '+(task.progress>85?'is-review':task.progress<30?'is-planned':'is-active')}>{task.status}</span></div><div className="admin-home-task-meta"><span>{task.owner}</span><span><CalendarDays size={12}/>{task.date}</span></div><div className="admin-home-progress"><i style={{width:task.progress+'%'}}/></div></div><strong>%{task.progress}</strong></article>)}{!tasks.length&&<div className="admin-home-empty">Gösterilecek aktif proje bulunamadı.</div>}</div>
   </section>
   <section className="admin-home-panel admin-home-activity"><div className="admin-home-panel-head"><div><span className="eyebrow"><i/> LIVE ACTIVITY</span><h3>Son hareketler</h3><p>Aktivite merkezindeki en güncel kayıtlar.</p></div><span className="admin-home-live"><i/> LIVE</span></div><div className="admin-home-activity-list">{activity.map(item=>{const Icon=item.icon;return <article key={item.id}><span className={'admin-home-activity-icon tone-'+item.tone}><Icon size={16}/></span><div><b>{item.title}</b><small>{item.detail}</small></div><time>{item.time}</time></article>})}{!activity.length&&<div className="admin-home-empty">Henüz aktivite kaydı bulunmuyor.</div>}</div><Link className="admin-home-all-activity" to="/admin/aktivite-merkezi">Aktivite merkezine git <ArrowUpRight size={15}/></Link></section>
  </div>
  <section className="admin-home-panel admin-home-alerts"><div className="admin-home-panel-head"><div><span className="eyebrow"><i/> ATTENTION REQUIRED</span><h3>Öncelikli uyarılar</h3><p>Operasyon kayıtlarından otomatik hesaplanan kontrol noktaları.</p></div><span className="admin-home-alert-count">{criticalAlerts.length} uyarı</span></div>{criticalAlerts.length?<div className="admin-home-alert-list">{criticalAlerts.map(item=><Link to={item.to} key={item.id} className={'admin-home-alert '+item.tone}><span className="admin-home-alert-count-number">{item.count}</span><span><b>{item.title}</b><small>{item.detail}</small></span><ArrowUpRight size={16}/></Link>)}</div>:<div className="admin-home-alert-empty"><CheckCircle2 size={18}/> Şu anda öncelikli uyarı bulunmuyor.</div>}</section>
  <section className="admin-home-panel admin-home-quick"><div className="admin-home-panel-head"><div><span className="eyebrow"><i/> QUICK ACCESS</span><h3>Hızlı işlemler</h3><p>Sık kullanılan yönetim alanlarına doğrudan erişin.</p></div></div><div className="admin-home-quick-grid">{quick.map(item=>{const Icon=item.icon;return <Link to={item.to} key={item.label}><span><Icon size={18}/></span><div><b>{item.label}</b><small>{item.detail}</small></div><ArrowUpRight size={16}/></Link>})}</div></section>
  <div className="admin-home-footnote"><Info size={15}/><span>Müşteri, proje, destek ve aktivite kartları ortak demo kayıtlarını gösterir. Dönem geliri ve mini trendler örnek veridir; gerçek finansal raporlama backend entegrasyonu gerektirir.</span><span className="admin-home-period-label">{periodLabel}</span></div>
 </div>
}
