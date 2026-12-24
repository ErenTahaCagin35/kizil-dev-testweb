import {useEffect,useMemo,useState} from 'react'
import {Link} from 'react-router-dom'
import {ArrowUpRight,Check,Copy,Instagram,Linkedin,Settings2,ShieldCheck,Twitter} from 'lucide-react'
import {buildCampaignUrl,emitMarketingEvent,MARKETING_EVENTS} from '../lib/marketingMeasurement.js'
const STORAGE_KEY='kizil-cookie-preferences-v1'
export function BlogConversionKit({article}) {
 const [copied,setCopied]=useState('')
 const [notice,setNotice]=useState('')
 const shareText=useMemo(()=>{
  const url=new URL(buildCampaignUrl('/blog/'+article.slug,{source:'instagram',medium:'social',campaign:'blog-distribution',content:article.slug}),window.location.origin).toString()
  return {
   instagram:`Yeni not: ${article.title}. Yazılım, ürün ve teknoloji üzerine daha fazlası kızıl.dev blogda. Bağlantı bio'da. ${url} #kızıldev #dijitalürün #teknoloji`,
   linkedin:`"${article.title}" — ${article.description}\n\nBu yazıda konuyu uygulanabilir adımlarla ele aldık. Daha fazlası: ${url}`,
   x:`${article.title} — ${url}`
  }
 },[article])
 async function share(platform){
  const url=new URL('/blog/'+article.slug,window.location.origin).toString()
  const destination=platform==='instagram'
   ? 'https://www.instagram.com/'
   : platform==='linkedin'
    ? 'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url)
    : 'https://twitter.com/intent/tweet?text='+encodeURIComponent(shareText.x)
  const popup=window.open(destination,'_blank','noopener,noreferrer')
  try{
   if(platform==='instagram'){
    await navigator.clipboard.writeText(shareText.instagram)
    setCopied(platform)
    setNotice('Paylaşım metni kopyalandı. Instagram açıldı; açıklama alanına yapıştırabilirsiniz.')
   }else{
    setCopied(platform)
    setNotice(popup?'Paylaşım penceresi açıldı.':'Tarayıcı yeni pencereyi engelledi; bağlantıyı kopyalamayı deneyin.')
   }
   emitMarketingEvent(MARKETING_EVENTS.socialShareCopy,{platform,article:article.slug})
  }catch{
   try{await navigator.clipboard.writeText(shareText[platform]);setCopied(platform);setNotice('Paylaşım metni kopyalandı.')}
   catch{setCopied('error');setNotice('Panoya erişilemedi. Tarayıcı izinlerini kontrol edin.')}
  }
 }
 const icons={instagram:Instagram,linkedin:Linkedin,x:Twitter}
 return <section className="phase8-distribution" aria-labelledby="phase8-distribution-title"><div><span className="eyebrow"><i/> CONTENT DISTRIBUTION</span><h2 id="phase8-distribution-title">Bu içeriği paylaşın.</h2><p>Platformu açın; Instagram için hazır açıklamayı kopyalayıp paylaşımınıza ekleyin.</p></div><div className="phase8-share-actions">{['instagram','linkedin','x'].map(platform=>{const Icon=icons[platform];return <button type="button" key={platform} onClick={()=>share(platform)} aria-label={`${platform==='x'?'X':platform[0].toUpperCase()+platform.slice(1)} üzerinde paylaş`}><Icon size={16}/><span>{platform==='x'?'X':platform[0].toUpperCase()+platform.slice(1)}</span>{copied===platform&&<Check size={15} aria-label="Hazır"/>}</button>})}</div>{notice&&<p className="phase8-share-status" role="status" aria-live="polite">{notice}</p>}</section>
}
export function BlogConversionCta({article}) {
 const href=buildCampaignUrl('/demo-randevu',{source:'blog',medium:'content-cta',campaign:'phase-8-content',content:article.slug})
 return <section className="phase8-conversion-cta" aria-labelledby="phase8-cta-title"><div><span className="eyebrow"><i/> NEXT STEP / LET'S BUILD</span><h2 id="phase8-cta-title">Okuduklarınızı gerçek bir<br/><span className="gradient-text">proje adımına dönüştürün.</span></h2><p>İhtiyacınızı konuşun, ilgili hizmetleri inceleyin veya kurumsal tanıtım dokümanını açın.</p></div><div className="phase8-cta-links"><a className="btn primary" href={href} onClick={()=>emitMarketingEvent(MARKETING_EVENTS.contentCtaClick,{placement:'article',destination:'demo',article:article.slug})}>Demo görüşmesi <ArrowUpRight size={15}/></a><Link className="btn outline" to="/hizmetler" onClick={()=>emitMarketingEvent(MARKETING_EVENTS.contentCtaClick,{placement:'article',destination:'services',article:article.slug})}>Hizmetleri incele</Link><a className="phase8-document-link" href="/dokumanlar/kizil-dev-kurumsal-tanitim.html" target="_blank" rel="noopener noreferrer" onClick={()=>emitMarketingEvent(MARKETING_EVENTS.documentDownload,{document:'kizil-dev-kurumsal-tanitim',placement:'article'})}>Kurumsal tanıtım dokümanı <ArrowUpRight size={14}/></a></div></section>
}
const defaultPreferences={essential:true,analytics:false,marketing:false}
export function CookiePreferenceCenter(){
 const [preferences,setPreferences]=useState(null)
 const [open,setOpen]=useState(false)
 useEffect(()=>{try{const raw=localStorage.getItem(STORAGE_KEY);setPreferences(raw?{...defaultPreferences,...JSON.parse(raw)}:defaultPreferences)}catch{setPreferences(defaultPreferences)}},[])
 function save(next){const value={...defaultPreferences,...next,essential:true};try{localStorage.setItem(STORAGE_KEY,JSON.stringify(value))}catch{/* Preference remains active for this view only. */}setPreferences(value);setOpen(false);emitMarketingEvent(MARKETING_EVENTS.cookiePreferenceSave,{analytics:value.analytics,marketing:value.marketing})}
 if(!preferences)return null
 return <div className="phase8-cookie-center">{open?<section className="phase8-cookie-panel" role="dialog" aria-modal="false" aria-labelledby="phase8-cookie-title"><div className="phase8-cookie-heading"><ShieldCheck size={19}/><h2 id="phase8-cookie-title">Gizlilik ve çerez tercihleri</h2></div><p>Bu prototipte zorunlu olmayan çerezler varsayılan olarak kapalıdır. Tercihiniz yalnızca bu tarayıcıda saklanır; üçüncü taraf analitik veya reklam aracı çalıştırılmaz.</p><div className="phase8-cookie-options"><label><span><b>Zorunlu</b><small>Temel site işlevleri. Her zaman açık.</small></span><input type="checkbox" checked disabled readOnly/></label><label><span><b>Analitik</b><small>Gelecekte anonim kullanım ölçümü için tercih.</small></span><input type="checkbox" checked={preferences.analytics} onChange={e=>setPreferences(p=>({...p,analytics:e.target.checked}))}/></label><label><span><b>Pazarlama</b><small>Gelecekte kampanya ölçümü için tercih.</small></span><input type="checkbox" checked={preferences.marketing} onChange={e=>setPreferences(p=>({...p,marketing:e.target.checked}))}/></label></div><div className="phase8-cookie-actions"><button type="button" className="btn outline" onClick={()=>save(defaultPreferences)}>Yalnızca zorunlu</button><button type="button" className="btn primary" onClick={()=>save(preferences)}>Seçimi kaydet</button></div><Link to="/cerezler">Çerez politikası</Link><span className="phase8-cookie-note">Arayüz prototipidir; hukuki uyumluluk veya gerçek izin yönetimi garantisi değildir.</span></section>:<button className="phase8-cookie-reopen" type="button" onClick={()=>setOpen(true)} aria-label="Çerez tercihlerini aç"><Settings2 size={17}/> Gizlilik tercihleri</button>}</div>
}
