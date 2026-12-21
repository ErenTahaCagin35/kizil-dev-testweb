import {Code2,Sparkles,Workflow,ShieldCheck,Layers,MonitorSmartphone} from 'lucide-react'

const HERO_PHRASES=['dijital sistemler.','akıllı deneyimler.','güçlü ürünler.']
function useTypewriter(phrases){
 const [text,setText]=useState('')
 const [phraseIndex,setPhraseIndex]=useState(0)
 const [deleting,setDeleting]=useState(false)
 useEffect(()=>{
  const reduceMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if(reduceMotion){setText(phrases[0]||'');setDeleting(false);return}
  const phrase=phrases[phraseIndex]
  const next=deleting?phrase.slice(0,Math.max(0,text.length-1)):phrase.slice(0,text.length+1)
  const delay=deleting?34:(next===phrase?1450:78)
  const timer=window.setTimeout(()=>{
   setText(next)
   if(!deleting&&next===phrase)setDeleting(true)
   else if(deleting&&next===''){setDeleting(false);setPhraseIndex(i=>(i+1)%phrases.length)}
  },delay)
  return ()=>window.clearTimeout(timer)
 },[text,deleting,phraseIndex,phrases])
 return text
}

const services=[
 {icon:Code2,n:"Özel Yazılım",d:"İş süreçlerinize uyum sağlayan, ölçeklenebilir web ve iş yazılımları.",tags:["Laravel","React","API"]},
 {icon:Sparkles,n:"Yapay Zekâ",d:"Verinizi anlamlandıran, karar süreçlerini hızlandıran akıllı sistemler.",tags:["AI Agents","LLM","RAG"]},
 {icon:Workflow,n:"Otomasyon",d:"Tekrarlayan işleri ortadan kaldıran entegre iş akışları.",tags:["Workflow","Integration","Bot"]},
 {icon:Layers,n:"Dijital Ürünler",d:"Fikirden yayına, güçlü deneyimlerle hayata geçen SaaS ürünleri.",tags:["SaaS","Dashboard","Mobile"]},
 {icon:MonitorSmartphone,n:"Web & E-ticaret",d:"Markanızı ileri taşıyan hızlı, erişilebilir ve dönüşüm odaklı deneyimler.",tags:["UX/UI","Commerce","SEO"]},
 {icon:ShieldCheck,n:"Teknik Danışmanlık",d:"Altyapı, güvenlik ve mimari kararlarında uçtan uca destek.",tags:["Cloud","Security","DevOps"]}
]
const products=[{name:"SahaLink",type:"Field operations platform",desc:"Saha ekipleri, servis operasyonları ve yönetim süreçleri tek merkezde.",status:"Ürün ailesi",color:"blue",features:["Canlı görev takibi","Ekip & müşteri yönetimi","Servis ve iş emirleri","SahaLink Intelligence"]},]
const projects=[{name:"SahaLink Platform",client:"kızıl.dev Product Studio",status:"Devam ediyor",progress:78,date:"24 Ara 2026"},{name:"Kurumsal web deneyimi",client:"Nova Teknoloji",status:"İncelemede",progress:92,date:"28 Ara 2026"},{name:"Operasyon otomasyonu",client:"Atlas Servis",status:"Planlandı",progress:18,date:"12 Oca 2027"}]

export {HERO_PHRASES,services,products,projects}
