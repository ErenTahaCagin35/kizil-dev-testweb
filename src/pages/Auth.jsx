import {useState} from 'react'
import {useNavigate,Link} from 'react-router-dom'
import {Info,EyeOff,Eye,AlertCircle,ArrowRight} from 'lucide-react'
import {Brand} from '../components/SitePrimitives.jsx'
import {localStore,sessionStore} from '../lib/demoStorage.js'

export function Auth({admin=false,onAuthorized}){
 const [show,setShow]=useState(false)
 const [err,setErr]=useState(false)
 const [customerId,setCustomerId]=useState('studio')
 const nav=useNavigate()
 const roleKey=admin?'kizil_demo_admin':'kizil_demo_client'
 const submitDemo=e=>{
  e.preventDefault()
  const form=e.currentTarget
  if(!form.reportValidity())return
  if(!admin)localStore.setItem('cw_customer_id',customerId)
  try{sessionStore.setItem(roleKey,'1')}catch{}
  onAuthorized?.()
  nav(admin?'/admin':'/panel',{replace:true})
 }
 return <div className="auth-page">
  <div className="auth-art"><Brand/><div className="auth-art-inner"><div className="auth-cube"><div/><div/><div/></div><span className="eyebrow"><i/> KIZIL.DEV PORTAL</span><h2>{admin?'Sistemin kontrolü.':'Projeleriniz, tek merkezde.'}</h2><p>{admin?'Operasyonları, müşterileri ve ürün ekosistemini yönetin.':'Projelerinizi takip edin, ekibimizle iletişimde kalın ve tüm süreçleri yönetin.'}</p><div className="auth-art-foot">DEMO WORKSPACE <span>✳</span></div></div></div>
  <div className="auth-form-wrap">
   <Link to="/" className="back-link">← Ana sayfaya dön</Link>
   <form className="auth-form" onSubmit={submitDemo}>
    <span className="eyebrow"><i/> {admin?'ADMIN DEMO ACCESS':'CLIENT DEMO PORTAL'}</span>
    <h1>{admin?'Yönetici önizlemesi':'Müşteri paneli önizlemesi'}</h1>
    <p>{admin?'Yönetim arayüzünün örnek görünümünü açın.':'Müşteri çalışma alanının örnek görünümünü açın.'}</p>
    <div className="demo-settings-note"><Info size={16}/> Bu ekran gerçek bir giriş sistemi değildir. Sunucu doğrulaması yapılmaz; yalnızca seçtiğiniz demo paneli açılır.</div>
    {!admin&&<label>Demo müşteri senaryosu<select name="demoCustomer" value={customerId} onChange={e=>setCustomerId(e.target.value)}><option value="studio">kızıl.dev Product Studio · İç ekip</option><option value="nova">Nova Teknoloji · Kurumsal müşteri</option><option value="atlas">Atlas Servis · KOBİ müşterisi</option><option value="mavi">Mavi Lojistik · Teklif aşaması</option></select><small>Seçiminiz müşteri panelindeki örnek proje ve görev kapsamını değiştirir.</small></label>}
    <label>E-posta adresi<input required type="email" name="email" autoComplete="email" placeholder="ornek@kizil.dev"/></label>
    <label>Şifre<div className="password-input"><input required minLength="1" name="password" autoComplete="current-password" type={show?'text':'password'} placeholder="Demo için herhangi bir şifre"/><button type="button" onClick={()=>setShow(!show)} aria-label={show?'Şifreyi gizle':'Şifreyi göster'}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>
    {err&&<div className="inline-alert"><AlertCircle size={15}/> Bu tarayıcı oturumunda demo erişimi başlatılamadı. Tarayıcı depolama izinlerini kontrol edin.</div>}
    <button className="btn primary full" type="submit"> {admin?'Yönetici demosunu aç':'Müşteri demosunu aç'} <ArrowRight size={16}/></button>
    <p className="auth-foot">{admin?'Müşteri görünümünü mü incelemek istiyorsunuz?':'Yönetim görünümünü mü incelemek istiyorsunuz?'} <Link to={admin?'/giris':'/admin-giris'}>{admin?'Müşteri demosuna geç':'Yönetici demosuna geç'}</Link></p>
    <small className="demo-note">Girilen e-posta ve şifre doğrulanmaz, sunucuya gönderilmez ve saklanmaz. Demo erişimi yalnızca bu tarayıcı oturumu boyunca sürer.</small>
   </form>
  </div>
 </div>
}
