import {useMemo,useState} from 'react'
import {Link} from 'react-router-dom'
import {ArrowUpRight,Check,Copy,Instagram,Linkedin,Twitter} from 'lucide-react'
import {buildCampaignUrl,emitMarketingEvent,MARKETING_EVENTS} from '../lib/marketingMeasurement.js'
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
  const url=new URL(buildCampaignUrl('/blog/'+article.slug,{source:platform,medium:'social',campaign:'blog-distribution',content:article.slug}),window.location.origin).toString()
  if(platform==='instagram'&&navigator.share){
   try{
    await navigator.share({title:article.title,text:article.description+' '+shareText.instagram.split(url)[0].trim(),url})
    setCopied(platform)
    setNotice('Paylaşım menüsü açıldı. Instagram yüklüyse listeden seçebilirsiniz.')
    emitMarketingEvent(MARKETING_EVENTS.socialShareCopy,{platform,article:article.slug,method:'native-share'})
    return
   }catch(error){
    if(error?.name==='AbortError')return
   }
  }
  if(platform==='instagram'){
   try{
    await navigator.clipboard.writeText(shareText.instagram)
    setCopied(platform)
    setNotice('Instagram paylaşım metni ve bağlantısı kopyalandı. Instagram uygulamasında yeni gönderi veya hikâye oluşturup yapıştırabilirsiniz.')
    emitMarketingEvent(MARKETING_EVENTS.socialShareCopy,{platform,article:article.slug,method:'clipboard-fallback'})
   }catch{
    setCopied('error')
    setNotice('Paylaşım menüsü desteklenmiyor ve panoya erişilemiyor. Bağlantıyı adres çubuğundan kopyalayabilirsiniz.')
   }
   return
  }
  const destination=platform==='linkedin'
   ? 'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url)
   : 'https://twitter.com/intent/tweet?text='+encodeURIComponent(shareText.x)
  const popup=window.open(destination,'_blank','noopener,noreferrer')
  setCopied(platform)
  setNotice(popup?'Paylaşım penceresi açıldı.':'Tarayıcı yeni pencereyi engelledi.')
  emitMarketingEvent(MARKETING_EVENTS.socialShareCopy,{platform,article:article.slug,method:'share-intent'})
 }
 const icons={instagram:Instagram,linkedin:Linkedin,x:Twitter}
 return <section className="phase8-distribution" aria-labelledby="phase8-distribution-title"><div><span className="eyebrow"><i/> CONTENT DISTRIBUTION</span><h2 id="phase8-distribution-title">Bu içeriği paylaşın.</h2><p>Instagram için paylaşım menüsünü açın veya hazır metni kopyalayın; LinkedIn ve X'te doğrudan paylaşın.</p></div><div className="phase8-share-actions">{['instagram','linkedin','x'].map(platform=>{const Icon=icons[platform];return <button type="button" key={platform} onClick={()=>share(platform)} aria-label={`${platform==='x'?'X':platform[0].toUpperCase()+platform.slice(1)} üzerinde paylaş`}><Icon className={platform==="instagram"?"phase8-instagram-icon":"phase8-share-icon"} size={18} strokeWidth={1.9}/><span>{platform==='x'?'X':platform[0].toUpperCase()+platform.slice(1)}</span>{copied===platform&&<Check size={15} aria-label="Hazır"/>}</button>})}</div>{notice&&<p className="phase8-share-status" role="status" aria-live="polite">{notice}</p>}</section>
}
export function BlogConversionCta({article}) {
 const href=buildCampaignUrl('/demo-randevu',{source:'blog',medium:'content-cta',campaign:'phase-8-content',content:article.slug})
 return <section className="phase8-conversion-cta" aria-labelledby="phase8-cta-title"><div><span className="eyebrow"><i/> NEXT STEP / LET'S BUILD</span><h2 id="phase8-cta-title">Okuduklarınızı gerçek bir<br/><span className="gradient-text">proje adımına dönüştürün.</span></h2><p>İhtiyacınızı konuşun, ilgili hizmetleri inceleyin veya kurumsal tanıtım dokümanını açın.</p></div><div className="phase8-cta-links"><a className="btn primary" href={href} onClick={()=>emitMarketingEvent(MARKETING_EVENTS.contentCtaClick,{placement:'article',destination:'demo',article:article.slug})}>Canlı görüşme planlayın <ArrowUpRight size={15}/></a><Link className="btn outline" to="/hizmetler" onClick={()=>emitMarketingEvent(MARKETING_EVENTS.contentCtaClick,{placement:'article',destination:'services',article:article.slug})}>Hizmetleri incele</Link><a className="phase8-document-link" href="/dokumanlar/kizil-dev-kurumsal-tanitim.html" target="_blank" rel="noopener noreferrer" onClick={()=>emitMarketingEvent(MARKETING_EVENTS.documentDownload,{document:'kizil-dev-kurumsal-tanitim',placement:'article'})}>Kurumsal tanıtım dokümanı <ArrowUpRight size={14}/></a></div></section>
}
