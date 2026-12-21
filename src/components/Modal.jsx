import {useEffect} from 'react'
import {X} from 'lucide-react'

export function Modal({title,close,children}){
 useEffect(()=>{
  const onKeyDown=e=>{if(e.key==='Escape')close()}
  window.addEventListener('keydown',onKeyDown)
  return()=>window.removeEventListener('keydown',onKeyDown)
 },[close])
 return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="portal-modal-title"><div className="modal-head"><h3 id="portal-modal-title">{title}</h3><button type="button" autoFocus onClick={close} aria-label="Pencereyi kapat"><X/></button></div>{children}</div></div>
}
