import {useState} from 'react'
import {Link} from 'react-router-dom'
import {ArrowUpRight,CheckCircle2,Search} from 'lucide-react'
import {Button} from './SitePrimitives.jsx'
import {useSharedAdminData} from '../hooks/useSharedAdminData.js'
import {notificationSeed,activitySeed} from '../lib/adminSeeds.js'
import {DEFAULT_NOTIFICATION_PREFERENCES,countEnabledNotificationPreferences,readNotificationPreferences,saveNotificationPreferences,setAllNotificationPreferences} from '../lib/notificationPreferences.js'

export function AdminActivityCenter(){
 const [notifications,setNotifications]=useSharedAdminData('notifications',notificationSeed)
 const [activities]=useSharedAdminData('activity',activitySeed)
 const [rules,setRules]=useState(readNotificationPreferences)
 const [preferenceError,setPreferenceError]=useState('')
 const [filter,setFilter]=useState('Tümü')
 const [query,setQuery]=useState('')
 const [activityFilter,setActivityFilter]=useState('Tümü')
 const [activityQuery,setActivityQuery]=useState('')
 const unread=notifications.filter(n=>!n.read).length
 const rows=notifications.filter(n=>(filter==='Tümü'||(filter==='Okunmadı'?!n.read:n.category===filter))&&[n.title,n.detail,n.category].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr')))
 const activityRows=activities.filter(a=>(activityFilter==='Tümü'||a.category===activityFilter)&&[a.title,a.detail,a.actor,a.category].join(' ').toLocaleLowerCase('tr').includes(activityQuery.trim().toLocaleLowerCase('tr'))).slice(0,30)
 const markRead=id=>setNotifications(list=>list.map(n=>n.id===id?{...n,read:true}:n))
 const markAll=()=>setNotifications(list=>list.map(n=>({...n,read:true})))
 const updateRules=next=>{setRules(next);setPreferenceError(saveNotificationPreferences(next)?'':'Tercihler bu tarayıcıya kaydedilemedi. Depolama alanını kontrol edip yeniden deneyin.')}
 const toggleRule=key=>updateRules({...rules,[key]:!rules[key]})
 const toggleAllRules=()=>updateRules(setAllNotificationPreferences(!Object.values(rules).every(Boolean)))
 const resetRules=()=>updateRules({...DEFAULT_NOTIFICATION_PREFERENCES})
 const ruleItems=[['newCustomer','Yeni müşteri kayıtları','Müşteri oluşturulduğunda bildirim üret.'],['projectUpdates','Proje güncellemeleri','Proje durumu ve teslim tarihi değişikliklerini bildir.'],['supportTickets','Destek talepleri','Yeni talep ve yanıtları bildir.'],['offerChanges','Teklif ve sipariş hareketleri','Teklif durumları ve sipariş dönüşümlerini bildir.']]
 return <div className="admin-activity-center">
  <div className="page-title-row"><div><span className="eyebrow"><i/> SYSTEM / ACTIVITY CENTER</span><h1>Bildirim ve aktivite merkezi</h1><p>Yönetim alanındaki önemli olayları takip edin ve bildirim tercihlerini yönetin.</p></div><Button variant="outline" disabled={unread===0} onClick={markAll}><CheckCircle2 size={15}/> Tümünü okundu işaretle</Button></div>
  <div className="admin-activity-stats"><article><span>Toplam bildirim</span><b>{notifications.length}</b><small>Tüm sistem olayları</small></article><article><span>Okunmamış</span><b>{unread}</b><small>İncelenmeyi bekleyen</small></article><article><span>Aktivite kaydı</span><b>{activities.length}</b><small>Son hareketler</small></article><article><span>Aktif kurallar</span><b>{countEnabledNotificationPreferences(rules)}</b><small>Bildirim tercihleri</small></article></div>
  <div className="admin-activity-layout"><section className="panel-card admin-notification-panel"><div className="admin-activity-panel-head"><div><h3>Bildirimler</h3><p>{rows.length} kayıt · {unread} okunmamış</p></div><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Bildirimlerde ara..." aria-label="Bildirimlerde ara"/></label></div><div className="admin-activity-filter">{['Tümü','Okunmadı','Müşteri','Proje','Destek','Teklif','Sipariş'].map(x=><button type="button" key={x} className={filter===x?'active':''} onClick={()=>setFilter(x)}>{x}</button>)}</div><div className="admin-notification-list">{rows.map(n=><article key={n.id} className={!n.read?'unread':''}><span className="admin-notification-dot"/><div><b>{n.title}</b><small>{n.detail}</small><time>{n.createdAt} · {n.category}</time></div><div className="admin-notification-actions"><button type="button" disabled={n.read} onClick={()=>markRead(n.id)}>{n.read?'Okundu':'Okundu işaretle'}</button><Link to={n.link} onClick={()=>markRead(n.id)}>Kaydı aç <ArrowUpRight size={13}/></Link></div></article>)}{!rows.length&&<div className="admin-activity-empty">Bu filtrede bildirim bulunamadı.</div>}</div></section>
   <div className="admin-activity-side"><section className="panel-card"><div className="admin-activity-panel-head"><div><h3>Bildirim kuralları</h3><p>Hangi olaylarda uyarı üretileceğini seçin.</p></div></div><div className="admin-notification-preference-actions"><button type="button" onClick={toggleAllRules}>{Object.values(rules).every(Boolean)?'Tümünü kapat':'Tümünü aç'}</button><button type="button" onClick={resetRules}>Varsayılana dön</button></div>{preferenceError&&<p className="admin-notification-preference-error" role="alert">{preferenceError}</p>}<div className="admin-notification-rules">{ruleItems.map(([key,title,desc])=><label key={key}><span><b>{title}</b><small>{desc}</small></span><input type="checkbox" checked={!!rules[key]} onChange={()=>toggleRule(key)}/></label>)}</div><small className="admin-activity-demo-note">Tercihler sürümlü biçimde bu tarayıcıda saklanır. Bunlar yalnızca arayüz önizlemesidir; gerçek e-posta, push veya SMS gönderilmez.</small></section>
    <section className="panel-card admin-activity-feed"><div className="admin-activity-panel-head"><div><h3>Aktivite akışı</h3><p>{activityRows.length} kayıt · Son 30 hareket</p></div></div><div className="admin-activity-feed-controls"><label><Search size={14}/><input value={activityQuery} onChange={e=>setActivityQuery(e.target.value)} placeholder="Aktivitelerde ara..." aria-label="Aktivite akışında ara"/></label><select value={activityFilter} onChange={e=>setActivityFilter(e.target.value)} aria-label="Aktivite kategorisi"><option>Tümü</option>{['Müşteri','Proje','Destek','Teklif','Sipariş'].map(x=><option key={x}>{x}</option>)}</select></div>{activityRows.map(a=><article key={a.id}><i/><div><b>{a.title}</b><small>{a.detail} · {a.actor}</small><time>{a.createdAt}</time></div></article>)}{!activityRows.length&&<div className="admin-activity-empty">Bu arama veya kategoride aktivite bulunamadı.</div>}</section></div>
  </div>
 </div>
}

