import {useState} from 'react'
import {Link,NavLink,useNavigate} from 'react-router-dom'
import {ArrowUpRight,ChevronDown,Info,LayoutDashboard,Users,FolderKanban,Receipt,Layers,CheckCircle2,CalendarDays,Activity,Ticket,FileText,Image as ImageIcon,Bell,Settings,PanelLeftClose,LifeBuoy,LogOut,Search,PanelLeftOpen} from 'lucide-react'
import {Brand} from './SitePrimitives.jsx'
import {sideItems} from '../lib/adminSeeds.js'
import {sessionStore} from '../lib/demoStorage.js'
import {KeyboardShortcutsHelp} from './KeyboardShortcutsHelp.jsx'
import './portal-workspace.css'

export function PortalLayout({admin=false,children}){
 const [collapsed,setCollapsed]=useState(false)
 const [profile,setProfile]=useState(false)
 const [notifications,setNotifications]=useState(false)
 const [search,setSearch]=useState('')
 const navigate=useNavigate()
 const logout=()=>{try{sessionStore.removeItem(admin?'kizil_demo_admin':'kizil_demo_client')}catch{}navigate(admin?'/admin-giris':'/giris',{replace:true})}
 const openSearch=value=>window.dispatchEvent(new CustomEvent('kizil:open-search',{detail:{query:value||''}}))
 const items=admin?[{t:"Genel bakış",to:"/admin",ic:LayoutDashboard},{t:"Müşteriler",to:"/admin/musteriler",ic:Users},{t:"Projeler",to:"/admin/projeler",ic:FolderKanban},{t:"Teklifler & siparişler",to:"/admin/teklifler",ic:Receipt},{t:"Hizmet & ürünler",to:"/admin/hizmetler",ic:Layers},{t:"Görevler",to:"/admin/gorevler",ic:CheckCircle2},{t:"Etkinlikler",to:"/admin/etkinlikler",ic:CalendarDays},{t:"Proje çizelgesi",to:"/admin/cizelge",ic:Activity},{t:"Talepler",to:"/admin/talepler",ic:Ticket},{t:"Potansiyel müşteriler",to:"/admin/leadler",ic:Activity},{t:"İçerik yönetimi",to:"/admin/icerik",ic:FileText},{t:"Medya kütüphanesi",to:"/admin/medya",ic:ImageIcon},{t:"Bildirim & aktiviteler",to:"/admin/aktivite-merkezi",ic:Bell},{t:"Ayarlar",to:"/admin/ayarlar",ic:Settings}]:sideItems
 return <div className={`portal-shell ${collapsed?'portal-shell-collapsed':''}`}>
  <aside className={`sidebar ${collapsed?'sidebar-small':''}`}>
   <div className="sidebar-brand"><Brand/><button type="button" onClick={()=>setCollapsed(!collapsed)} aria-label={collapsed?"Menüyü genişlet":"Menüyü daralt"} aria-expanded={!collapsed}>{collapsed?<PanelLeftOpen size={17}/>:<PanelLeftClose size={17}/>}</button></div>
   <div className="workspace-label">{admin?'WORKSPACE / ADMIN':'WORKSPACE / CLIENT'}</div>
   <nav className="side-nav" aria-label={admin?"Yönetim menüsü":"Müşteri paneli menüsü"}>{items.map(x=><NavLink end={x.to==='/panel'||x.to==='/admin'} to={x.to} key={x.to} title={collapsed?x.t:undefined} className={({isActive})=>'side-link '+(isActive?'active':'')}><x.ic size={18}/><span>{x.t}</span></NavLink>)}</nav>
   <div className="sidebar-bottom">{!admin&&<div className="help-box"><LifeBuoy size={18}/><b>Yardıma mı ihtiyacınız var?</b><small>Ekibimiz size yardımcı olmaya hazır.</small><Link to="/panel/destek">Destek merkezine git <ArrowUpRight size={13}/></Link></div>}<button className="side-link logout" onClick={logout} title={collapsed?"Oturumu kapat":undefined}><LogOut size={17}/><span>Oturumu kapat</span></button></div>
  </aside>
  <main id="main-content" className="portal-main" tabIndex="-1">
   <header className="portal-top">
    <div className="portal-top-heading"><span className="portal-crumb">KIZIL.DEV <span>/</span> {admin?'ADMIN':'CLIENT PORTAL'}</span><h2>{admin?'Yönetim merkezi':'Müşteri Portalı'}</h2></div>
    <label className="portal-navbar-search"><Search size={17}/><input value={search} onChange={e=>{setSearch(e.target.value);openSearch(e.target.value)}} onFocus={()=>{if(search)openSearch(search)}} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();openSearch(search)}}} placeholder={admin?'Yönetimde ara...':'Panelde ara...'} aria-label={admin?'Yönetim panelinde ara':'Müşteri panelinde ara'}/><kbd>/</kbd></label>
    <div className="portal-top-actions">
     <KeyboardShortcutsHelp className="portal-keyboard-help"/>
     <button className="icon-btn" title="Bildirimler" aria-label="Bildirimleri aç" aria-expanded={notifications} onClick={()=>{setNotifications(!notifications);setProfile(false)}}><Bell size={18}/><i/></button>
     {notifications&&<div className="notification-menu" role="region" aria-label="Demo bildirimleri"><div className="notification-menu-head"><b>Bildirimler</b><span>DEMO</span></div><Link to={admin?"/admin/talepler":"/panel/destek"} onClick={()=>setNotifications(false)}><span className="notification-dot"/><span><b>Yeni destek güncellemesi</b><small>Destek taleplerinizi kontrol edin.</small></span></Link><Link to={admin?"/admin/projeler":"/panel/projeler"} onClick={()=>setNotifications(false)}><span className="notification-dot"/><span><b>Proje durumu güncellendi</b><small>Proje ilerlemesini görüntüleyin.</small></span></Link><p>Bu bildirimler önizleme amaçlı örnek içeriktir.</p></div>}
     <button className="profile-btn" type="button" aria-expanded={profile} aria-haspopup="true" aria-label="Hesap menüsünü aç" onClick={()=>{setProfile(!profile);setNotifications(false)}}><span className="avatar">{admin?'K':'E'}</span><span><b>{admin?'Kızıl Admin':'Demo Müşteri'}</b><small>{admin?'Administrator':'Müşteri hesabı'}</small></span><ChevronDown size={15}/></button>
     {profile&&<div className="profile-menu" role="group" aria-label="Hesap işlemleri"><Link to={admin?'/admin/ayarlar':'/panel/ayarlar'} onClick={()=>setProfile(false)}>Hesap ayarları</Link><button type="button" onClick={logout}>Oturumu kapat</button></div>}
    </div>
   </header>
   <div className="portal-content"><div className="demo-workspace-notice"><Info size={15}/><span>Önizleme modu · Paneldeki kayıtlar, kullanıcılar ve istatistikler örnek veridir; gerçek sisteme bağlı değildir.</span></div>{children}</div>
   <footer className="portal-footer">© 2026 kızıl.dev <span>Secure workspace · v1.0.0</span></footer>
  </main>
 </div>
}
