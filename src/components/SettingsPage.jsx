import {useState} from 'react'
import {Info,Lock,CheckCircle2} from 'lucide-react'
import {sessionStore} from '../lib/demoStorage.js'

export function SettingsPage(){
 const [profile,setProfile]=useState(()=>{try{return sessionStore.getJSON('kizil_demo_profile',{})}catch{return {}}})
 const [saved,setSaved]=useState(false)
 const update=(key,value)=>{setProfile(current=>({...current,[key]:value}));setSaved(false)}
 const save=()=>setSaved(sessionStore.setJSON('kizil_demo_profile',profile))
 return <><div className="demo-settings-note"><Info size={15}/> Profil değişiklikleri yalnızca bu tarayıcı oturumundaki demo verisine kaydedilir. Gerçek hesap ve şifre yönetimi backend gerektirir.</div><div className="settings-grid"><section className="panel-card"><h3>Profil bilgileri</h3><p className="muted">Demo profil bilgilerinizi düzenleyin.</p><label>Ad soyad<input value={profile.name||''} onChange={e=>update('name',e.target.value)} placeholder="Adınız Soyadınız"/></label><label>E-posta<input type="email" value={profile.email||''} onChange={e=>update('email',e.target.value)} placeholder="ornek@firma.com"/></label><label>Telefon<input value={profile.phone||''} onChange={e=>update('phone',e.target.value)} placeholder="+90 5XX XXX XX XX"/></label><button className="btn primary" onClick={save}>Değişiklikleri kaydet</button>{saved&&<div className="inline-alert"><CheckCircle2 size={15}/> Demo profiliniz bu oturum için kaydedildi.</div>}</section><section className="panel-card"><h3>Güvenlik</h3><p className="muted">Güvenlik işlemleri canlı sistem bağlantısı gerektirir.</p><label>Mevcut şifre<input type="password" placeholder="Backend entegrasyonu gerekli" disabled/></label><label>Yeni şifre<input type="password" placeholder="Backend entegrasyonu gerekli" disabled/></label><button className="btn outline" disabled>Şifre güncelleme kullanılamıyor</button><div className="security-note"><Lock size={17}/> İki faktörlü doğrulama canlı sistemde etkinleştirilebilir.</div></section></div></>
}
