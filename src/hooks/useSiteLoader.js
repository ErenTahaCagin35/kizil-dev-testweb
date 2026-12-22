import {useEffect,useState} from 'react'

export function setupSiteLoader({windowRef,onExit,onDone}){
 const exitTimer=windowRef.setTimeout(onExit,3900)
 const doneTimer=windowRef.setTimeout(onDone,4550)
 return ()=>{
  windowRef.clearTimeout(exitTimer)
  windowRef.clearTimeout(doneTimer)
 }
}

export function useSiteLoader(){
 const [loading,setLoading]=useState(true)
 const [exiting,setExiting]=useState(false)
 useEffect(()=>setupSiteLoader({
  windowRef:window,
  onExit:()=>setExiting(true),
  onDone:()=>setLoading(false)
 }),[])
 return {loading,exiting}
}
