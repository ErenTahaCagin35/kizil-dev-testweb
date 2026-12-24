import {useState} from 'react'
import {Link} from 'react-router-dom'
import {CheckCircle2,Mail,Send} from 'lucide-react'
import {Button,PageShell} from '../components/SitePrimitives.jsx'

export function Contact(){
 const [sent,setSent]=useState(false)
 const [topic,setTopic]=useState('')
 const [message,setMessage]=useState('')
 return <PageShell eyebrow="LET'S BUILD SOMETHING / CONTACT" title={<>İyi bir iş,<br/><span className="gradient-text">doğru bir konuşmayla başlar.</span></>} intro="Bize hedefinizi, karşılaştığınız problemi veya hayata geçirmek istediğiniz fikri anlatın. Birlikte en doğru başlangıç noktasını belirleyelim.">
  <section className="phase2-contact-intro"><div><span className="eyebrow"><i/> START A CONVERSATION</span><h2>Önce sizi<br/><span className="gradient-text">dinleyelim.</span></h2><p>İlk görüşmenin amacı hemen bir ürün satmak değil; ihtiyacı anlamak, olası yaklaşımı belirlemek ve gerçekçi bir sonraki adımı birlikte netleştirmek.</p><div className="phase2-contact-points"><div><CheckCircle2/><span><b>İhtiyaç odaklı</b><small>Önce hedefinizi ve sürecinizi anlarız.</small></span></div><div><CheckCircle2/><span><b>Şeffaf yaklaşım</b><small>Kapsamı ve olası adımları açıkça konuşuruz.</small></span></div><div><CheckCircle2/><span><b>Uçtan uca bakış</b><small>Strateji, tasarım ve mühendisliği birlikte değerlendiririz.</small></span></div></div><div className="phase2-contact-channel"><span className="phase2-contact-channel-icon"><Mail/></span><span><small>DOĞRUDAN İLETİŞİM</small><b>hello@kizil.dev</b></span><span className="phase2-contact-response">1–2 iş günü içinde yanıt hedefi</span></div><Link className="phase2-contact-demo-link" to="/demo-rezervasyon">Demo görüşmesi planla <span aria-hidden="true">↗</span></Link></div>
   <form className="form-card phase2-contact-form" onSubmit={e=>{e.preventDefault();if(e.currentTarget.reportValidity())setSent(true)}}>
    {sent?<div className="success-state" role="status" aria-live="polite"><CheckCircle2 size={42}/><h3>Talebiniz hazır.</h3><p>Bu sürüm yalnızca frontend prototipidir. Bilgileriniz sunucuya gönderilmez veya saklanmaz; gerçek başvuru için güvenli backend entegrasyonu gerekir.</p><Button onClick={()=>{setSent(false);setMessage('')}} variant="outline">Yeni mesaj oluştur</Button></div>:<>
     <div className="form-head"><div><b>Projenizi anlatın</b><small>Size ulaşabilmemiz için birkaç bilgi yeterli.</small></div><span>* Zorunlu alanlar</span></div>
     <fieldset className="phase2-form-group"><legend>İletişim bilgileriniz</legend>
      <div className="field-row"><label>Adınız<input required minLength="2" maxLength="80" name="name" autoComplete="name" placeholder="Adınız Soyadınız"/></label><label>İş e-postanız<input required maxLength="120" name="email" type="email" autoComplete="email" inputMode="email" placeholder="ornek@firma.com"/></label></div>
      <label>Şirket / marka <span className="phase2-optional">(İsteğe bağlı)</span><input name="company" maxLength="100" autoComplete="organization" placeholder="Şirketinizin adı"/></label>
     </fieldset>
     <fieldset className="phase2-form-group"><legend>Proje ve ihtiyaç</legend>
      <label>Hangi konuda görüşelim?<select required value={topic} onChange={e=>setTopic(e.target.value)}><option value="" disabled>Size en yakın alanı seçin</option><option>Özel yazılım</option><option>Yapay zekâ ve otomasyon</option><option>Web sitesi ve e-ticaret</option><option>SahaLink</option><option>Teknik danışmanlık</option><option>Henüz emin değilim</option></select></label>
      <label>Projeniz veya ihtiyacınız<textarea required minLength="20" maxLength="2000" name="message" rows="5" value={message} onChange={e=>setMessage(e.target.value)} aria-describedby="contact-message-hint contact-message-count" placeholder="Şu anda nasıl ilerliyorsunuz, neyi iyileştirmek istiyorsunuz?"/></label>
      <div className="phase2-message-meta"><small id="contact-message-hint">En az 20 karakterle ihtiyacınızı açıklayın.</small><small id="contact-message-count" aria-live="polite">{message.length}/2000</small></div>
     </fieldset>
     <p className="phase2-form-note">Bu önizleme formu herhangi bir veri göndermez. Canlı başvuru kanalı açıldığında veri işleme amaçları ve hukuki sebepler <Link to="/kvkk-aydinlatma">KVKK aydınlatma metninde</Link> açıklanacaktır. Ayrıca <Link to="/gizlilik">Gizlilik Politikası</Link>'nı inceleyebilirsiniz.</p>
     <button className="btn primary full" type="submit">Talep önizlemesini oluştur <Send size={16}/></button><small className="phase2-form-note">Demo form · Gönderim yalnızca arayüzde simüle edilir.</small>
    </>}
   </form>
  </section>
  <section className="phase2-contact-next"><span className="eyebrow"><i/> WHAT HAPPENS NEXT</span><div><article><b>01</b><h3>Talebinizi inceleriz</h3><p>Paylaştığınız ihtiyacı ve hedefi değerlendiririz.</p></article><article><b>02</b><h3>İlk görüşmeyi planlarız</h3><p>Doğru sorularla kapsamı ve öncelikleri netleştiririz.</p></article><article><b>03</b><h3>Yol haritasını çıkarırız</h3><p>Uygun yaklaşımı ve sonraki adımları birlikte belirleriz.</p></article></div></section>
 </PageShell>
}
