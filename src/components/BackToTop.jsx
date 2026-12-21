import {useEffect,useState} from 'react'
import {ArrowUp} from 'lucide-react'

export function BackToTop(){
 const [visible,setVisible]=useState(false)
 useEffect(()=>{const update=()=>setVisible(window.scrollY>650);window.addEventListener('scroll',update,{passive:true});update();return ()=>window.removeEventListener('scroll',update)},[])
 return <button className={`back-to-top ${visible?'is-visible':''}`} onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Yukarı çık"><ArrowUp size={17}/></button>
}
