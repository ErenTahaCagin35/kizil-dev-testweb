import {useEffect,useRef,useState} from 'react'
import {Keyboard, X} from 'lucide-react'

const shortcuts=[
 {keys:['Ctrl','K'],label:'Hızlı arama ve sayfa gezinme'},
 {keys:['/'],label:'Hızlı aramayı bulunduğunuz yerden aç'},
 {keys:['?'],label:'Klavye kısayolları yardımını aç'},
 {keys:['Esc'],label:'Açık pencereyi veya menüyü kapat'},
 {keys:['Tab'],label:'Sonraki etkileşimli öğeye geç'},
 {keys:['Shift','Tab'],label:'Önceki etkileşimli öğeye geç'}
]

function isEditable(target){
 return target instanceof HTMLElement&&(target.isContentEditable||['INPUT','TEXTAREA','SELECT'].includes(target.tagName))
}

export function KeyboardShortcutsHelp(){
 const [open,setOpen]=useState(false)
 const closeRef=useRef(null)
 const previousFocus=useRef(null)

 const show=()=>{
  previousFocus.current=document.activeElement
  setOpen(true)
 }

 useEffect(()=>{
  const onKeyDown=event=>{
   const helpShortcut=(event.key==='?'||((event.ctrlKey||event.metaKey)&&event.key==='/'))
   if(helpShortcut&&!isEditable(event.target)){
    event.preventDefault()
    show()
   }
   if(event.key==='Escape'&&open)setOpen(false)
  }
  const onOpen=()=>show()
  window.addEventListener('keydown',onKeyDown)
  window.addEventListener('kizil:open-shortcuts',onOpen)
  return()=>{
   window.removeEventListener('keydown',onKeyDown)
   window.removeEventListener('kizil:open-shortcuts',onOpen)
  }
 },[open])

 useEffect(()=>{
  if(!open)return
  closeRef.current?.focus()
  const onKeyDown=event=>{
   if(event.key!=='Tab')return
   const dialog=document.querySelector('.keyboard-help-dialog')
   const items=[...(dialog?.querySelectorAll('button:not([disabled]),a[href]')||[])].filter(item=>item.offsetParent!==null)
   if(!items.length)return
   const first=items[0],last=items[items.length-1]
   if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
   else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
  }
  window.addEventListener('keydown',onKeyDown)
  return()=>{
   window.removeEventListener('keydown',onKeyDown)
   previousFocus.current?.focus?.()
  }
 },[open])

 return <>
  <button type="button" className="keyboard-help-trigger" onClick={show} aria-label="Klavye kısayollarını görüntüle" title="Klavye kısayolları (?)"><Keyboard size={16}/><span>Kısayollar</span><kbd>?</kbd></button>
  {open&&<div className="command-backdrop keyboard-help-backdrop" onMouseDown={event=>{if(event.target===event.currentTarget)setOpen(false)}}>
   <section className="keyboard-help-dialog" role="dialog" aria-modal="true" aria-labelledby="keyboard-help-title">
    <div className="command-dialog-head">
     <div><span className="eyebrow"><i/> KEYBOARD SHORTCUTS</span><h2 id="keyboard-help-title">Klavye kısayolları</h2></div>
     <button ref={closeRef} type="button" className="command-close" onClick={()=>setOpen(false)} aria-label="Kısayol yardımını kapat"><X size={18}/></button>
    </div>
    <p className="keyboard-help-intro">Gezinmeyi ve sık kullanılan işlemleri klavyenizle daha hızlı gerçekleştirin.</p>
    <div className="keyboard-shortcut-list">
     {shortcuts.map(shortcut=><div className="keyboard-shortcut-row" key={shortcut.label}><span>{shortcut.label}</span><span className="keyboard-shortcut-keys">{shortcut.keys.map(key=><kbd key={key}>{key}</kbd>)}</span></div>)}
    </div>
    <p className="keyboard-help-note">Mac klavyelerinde Ctrl yerine ⌘ kullanabilirsiniz. Kısayollar yazı alanlarında devre dışıdır.</p>
   </section>
  </div>}
 </>
}
