import {useEffect,useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {ArrowUpRight,Command,Search,X} from 'lucide-react'

const commandItems=[
 {label:'Ana sayfa',detail:'kızıl.dev ana sayfa',to:'/'},
 {label:'Hizmetler',detail:'Yazılım, yapay zekâ ve otomasyon',to:'/hizmetler'},
 {label:'Developer Mode',detail:'Teknoloji yığını ve frontend mimarisi',to:'/developer-mode'},
 {label:'Teknoloji duvarı',detail:'Araçlar ve yetkinlik alanları',to:'/teknoloji-duvari'},
 {label:'How We Build',detail:'Ürün geliştirme yolculuğumuz',to:'/how-we-build'},
 {label:'Dijital manifesto',detail:'Marka değerleri ve üretim felsefesi',to:'/manifesto'},
 {label:'Marka hikâyemiz',detail:'Kızıl.dev ve ürün yolculuğu',to:'/marka-hikayemiz'},
 {label:'Ürün ekosistemi',detail:'SahaLink, RENEK ve Kızıl Intelligence',to:'/urun-ekosistemi'},
 {label:'Design System Explorer',detail:'Renk, tipografi ve arayüz bileşenleri',to:'/tasarim-sistemi'},
 {label:'Çözümler',detail:'İşletmeniz için dijital çözümler',to:'/cozumler'},
 {label:'Ürünler',detail:'SahaLink ve ürünlerimiz',to:'/urunler'},
 {label:'Hakkımızda',detail:'Marka yaklaşımımız',to:'/hakkimizda'},
 {label:'İletişim',detail:'Projenizi birlikte konuşalım',to:'/iletisim'},
 {label:'Destek merkezi',detail:'Yardım ve sık sorulan sorular',to:'/destek'},
 {label:'Müşteri girişi',detail:'Demo müşteri paneli',to:'/giris'},
 {label:'Yönetici girişi',detail:'Demo yönetim paneli',to:'/admin-giris'}
]

export function GlobalCommandMenu(){
 const [open,setOpen]=useState(false)
 const [query,setQuery]=useState('')
 const navigate=useNavigate()
 useEffect(()=>{
  const openMenu=event=>{setQuery(event?.detail?.query||'');setOpen(true)}
  const onKeyDown=e=>{
   const target=e.target
   const editable=target instanceof HTMLElement&&(target.isContentEditable||['INPUT','TEXTAREA','SELECT'].includes(target.tagName))
   if(!editable&&e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();openMenu()}
   if(!editable&&e.shiftKey&&e.code==='Slash'){e.preventDefault();openMenu()}
   if(e.key==='Escape')setOpen(false)
  }
  window.addEventListener('keydown',onKeyDown)
  window.addEventListener('kizil:open-search',openMenu)
  return()=>{window.removeEventListener('keydown',onKeyDown);window.removeEventListener('kizil:open-search',openMenu)}
 },[])
 useEffect(()=>{if(!open)return;const previous=document.activeElement;const dialog=document.querySelector('.command-dialog');const input=dialog?.querySelector('.command-search-input');input?.focus();const trap=e=>{if(e.key!=='Tab')return;const items=[...(dialog?.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href]')||[])].filter(el=>el.offsetParent!==null);if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}};window.addEventListener('keydown',trap);return()=>{window.removeEventListener('keydown',trap);previous?.focus?.()}},[open])
 const filtered=commandItems.filter(item=>(item.label+' '+item.detail).toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr')))
 const go=to=>{setOpen(false);navigate(to)}
 return <>{open&&<div className="command-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false)}}><section className="command-dialog" role="dialog" aria-modal="true" aria-labelledby="command-title"><div className="command-dialog-head"><div><span className="eyebrow"><i/> QUICK NAVIGATION</span><h2 id="command-title">Nereye gitmek istersiniz?</h2></div><button type="button" className="command-close" onClick={()=>setOpen(false)} aria-label="Aramayı kapat"><X size={18}/></button></div><label className="command-search"><Search size={18}/><input className="command-search-input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Sayfa veya işlem ara..." aria-label="Sayfa ara"/><kbd>ESC</kbd></label><div className="command-results" role="listbox" aria-label="Arama sonuçları">{filtered.length?filtered.map(item=><button type="button" className="command-result" key={item.to} onClick={()=>go(item.to)} role="option"><span><b>{item.label}</b><small>{item.detail}</small></span><ArrowUpRight size={16}/></button>):<p className="command-empty">Aramanızla eşleşen bir sayfa bulunamadı.</p>}</div><div className="command-dialog-foot"><span><Command size={13}/> Kısayol: / veya Shift + /</span><span>kızıl.dev</span></div></section></div>}</>
}
