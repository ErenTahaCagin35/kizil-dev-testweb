import {useMemo,useState} from 'react'
import {CheckCircle2,CalendarDays,Clock3} from 'lucide-react'
import {Link} from 'react-router-dom'
import {PageShell} from '../components/SitePrimitives.jsx'

const timeSlots=['10:00','11:30','14:00','15:30']
const topics=['Özel yazılım','Web sitesi ve e-ticaret','Yapay zekâ ve otomasyon','SahaLink','Teknik danışmanlık','Henüz emin değilim']
const today=()=>{const date=new Date();return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')}
const formatDate=value=>new Intl.DateTimeFormat('tr-TR',{day:'numeric',month:'long',year:'numeric'}).format(new Date(value+'T12:00:00'))

export function DemoBooking(){
 const [date,setDate]=useState('')
 const [time,setTime]=useState('')
 const [topic,setTopic]=useState('')
 const [name,setName]=useState('')
 const [email,setEmail]=useState('')
 const [confirmed,setConfirmed]=useState(false)
 const [error,setError]=useState('')
 const summary=useMemo(()=>({date:date?formatDate(date):'Henüz seçilmedi',time:time||'Henüz seçilmedi',topic:topic||'Henüz seçilmedi'}),[date,time,topic])
 const submit=e=>{e.preventDefault();setError('');if(!date||!time||!topic||name.trim().length<2||!email.trim()){setError('Devam etmek için zorunlu alanları tamamlayın.');return}if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.trim())){setError('Geçerli bir e-posta adresi girin.');return}if(date<today()){setError('Geçmiş bir tarih seçilemez.');return}if([0,6].includes(new Date(date+'T12:00:00').getDay())){setError('Lütfen hafta içi bir gün seçin.');return}setConfirmed(true)}
 return <PageShell eyebrow="LET'S MEET / DEMO SESSION" title={<>Birlikte<br/><span className="gradient-text">netleştirelim.</span></>} intro="Ürün yaklaşımımızı, ihtiyaç duyduğunuz çözümü veya projenizin kapsamını konuşmak için örnek bir tanışma görüşmesi planı oluşturun.">
  <section className="demo-booking-layout">
   <form className="demo-booking-form" onSubmit={submit} noValidate>
    {confirmed?<div className="demo-booking-success" role="status" aria-live="polite"><CheckCircle2 size={36}/><span className="eyebrow">DEMO REQUEST READY</span><h2>Görüşme taslağınız hazır.</h2><p>Bu yalnızca arayüz demosudur. Takvime kayıt yapılmadı, e-posta gönderilmedi ve herhangi bir rezervasyon oluşturulmadı.</p><dl><div><dt>Tarih</dt><dd>{summary.date}</dd></div><div><dt>Saat</dt><dd>{summary.time}</dd></div><div><dt>Konu</dt><dd>{summary.topic}</dd></div></dl><button type="button" className="btn outline" onClick={()=>setConfirmed(false)}>Seçimi düzenle</button></div>:<>
     <div className="demo-booking-section"><span className="eyebrow"><i/> 01 / GÖRÜŞME KONUSU</span><label>Hangi konuyu konuşalım?<select required value={topic} onChange={e=>setTopic(e.target.value)}><option value="">Bir konu seçin</option>{topics.map(item=><option key={item}>{item}</option>)}</select></label></div>
     <div className="demo-booking-section"><span className="eyebrow"><i/> 02 / TARİH VE SAAT</span><label>Görüşme tarihi<input type="date" required min={today()} value={date} onChange={e=>{setDate(e.target.value);setTime('')}}/><small>Demo takvimi yalnızca hafta içi örnek saatler sunar.</small></label><div className="demo-time-label">Uygun saatlerden birini seçin</div><div className="demo-time-grid" role="group" aria-label="Görüşme saati">{timeSlots.map(slot=><button key={slot} type="button" className={time===slot?'selected':''} aria-pressed={time===slot} disabled={!date||[0,6].includes(new Date(date+'T12:00:00').getDay())} onClick={()=>setTime(slot)}>{slot}</button>)}</div></div>
     <div className="demo-booking-section"><span className="eyebrow"><i/> 03 / İLETİŞİM</span><div className="demo-booking-fields"><label>Adınız<input required minLength="2" maxLength="80" autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Adınız Soyadınız"/></label><label>E-posta adresiniz<input required type="email" maxLength="120" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="ornek@firma.com"/></label></div></div>
     {error&&<p className="demo-booking-error" role="alert">{error}</p>}
     <button className="btn primary demo-booking-submit" type="submit">Görüşme taslağını oluştur <CalendarDays size={16}/></button>
     <p className="demo-booking-disclaimer">Bu demo herhangi bir rezervasyon yapmaz veya kişisel verileri sunucuya göndermez. Gerçek takvim bağlantısı ve güvenli başvuru akışı daha sonra backend entegrasyonu gerektirir.</p>
    </>}
   </form>
   <aside className="demo-booking-summary"><span className="eyebrow"><i/> YOUR SESSION</span><h2>Görüşme özeti</h2><p>Seçimleriniz burada anlık olarak görüntülenir.</p><div className="demo-summary-item"><CalendarDays size={17}/><span><small>TARİH</small><b>{summary.date}</b></span></div><div className="demo-summary-item"><Clock3 size={17}/><span><small>SAAT</small><b>{summary.time}</b></span></div><div className="demo-summary-item"><CheckCircle2 size={17}/><span><small>KONU</small><b>{summary.topic}</b></span></div><div className="demo-summary-foot">20–30 dakika · Online tanışma görüşmesi için örnek plan</div><Link to="/iletisim">Önce yazılı olarak iletişime geçin ↗</Link></aside>
  </section>
 </PageShell>
}
