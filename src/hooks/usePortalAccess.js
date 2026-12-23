import {useState} from 'react'
import {sessionStore} from '../lib/demoStorage.js'

export function getPortalRouteState(pathname){
 const admin=pathname==='/admin'||pathname.startsWith('/admin/')
 const client=pathname==='/panel'||pathname.startsWith('/panel/')
 return {admin,client,portal:admin||client}
}

export function isDemoPortalAuthorized({portal,admin,demoFallback={},storage=sessionStore}){
 if(!portal)return false
 const role=admin?'admin':'client'
 if(demoFallback[role])return true
 try{
  return storage.getItem(admin?'kizil_demo_admin':'kizil_demo_client')==='1'
 }catch{
  return false
 }
}

export function usePortalAccess(pathname){
 const [demoFallback,setDemoFallback]=useState({client:false,admin:false})
 const {admin,portal}=getPortalRouteState(pathname)
 const portalAuthorized=isDemoPortalAuthorized({portal,admin,demoFallback})
 const authorizeDemo=role=>{
  if(role!=='client'&&role!=='admin')return
  setDemoFallback(current=>({...current,[role]:true}))
 }
 return {portal,admin,portalAuthorized,authorizeDemo}
}
