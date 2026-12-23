import {useEffect,useId,useRef} from 'react'
import {X} from 'lucide-react'

export function Modal({title,close,children,role='dialog'}){
 const dialogRef=useRef(null)
 const closeRef=useRef(close)
 const titleId=useId()
 closeRef.current=close
 useEffect(()=>{
  const previous=document.activeElement
  const dialog=dialogRef.current
  const focusableSelector='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
  const getFocusable=()=>[...(dialog?.querySelectorAll(focusableSelector)||[])].filter(element=>!element.hasAttribute('hidden')&&element.getClientRects().length>0)
  dialog?.focus({preventScroll:true})
  const onKeyDown=event=>{
   if(event.key==='Escape'){event.preventDefault();closeRef.current();return}
   if(event.key!=='Tab')return
   const items=getFocusable()
   if(!items.length){event.preventDefault();dialog?.focus({preventScroll:true});return}
   const first=items[0],last=items[items.length-1]
   if(event.shiftKey&&(document.activeElement===first||document.activeElement===dialog)){event.preventDefault();last.focus({preventScroll:true})}
   else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus({preventScroll:true})}
   else if(!dialog?.contains(document.activeElement)){event.preventDefault();(event.shiftKey?last:first).focus({preventScroll:true})}
  }
  window.addEventListener('keydown',onKeyDown)
  return()=>{window.removeEventListener('keydown',onKeyDown);previous?.focus?.({preventScroll:true})}
 },[])
 return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div ref={dialogRef} className="modal" role={role} aria-modal="true" aria-labelledby={titleId} tabIndex={-1}><div className="modal-head"><h3 id={titleId}>{title}</h3><button type="button" onClick={close} aria-label="Pencereyi kapat"><X/></button></div>{children}</div></div>
}
