import {useState} from 'react'
import {localStore} from '../lib/demoStorage.js'
import {mergeCalendarSeed} from '../lib/adminData.js'

export function useSharedAdminData(key,initial){
 const [value,setValue]=useState(()=>{
  try{
   const raw=localStore.getItem('cw_'+key)
   const stored=raw?JSON.parse(raw):null
   if(key==='calendar'&&!localStore.getItem('cw_calendar_seed_v2')){
    const migrated=mergeCalendarSeed(stored,initial)
    localStore.setJSON('cw_calendar',migrated)
    localStore.setItem('cw_calendar_seed_v2','1')
    return migrated
   }
   return stored??initial
  }catch{return initial}
 })
 const save=next=>setValue(old=>{
  const value=typeof next==='function'?next(old):next
  try{localStore.setJSON('cw_'+key,value)}catch{}
  return value
 })
 return [value,save]
}
