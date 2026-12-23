import {localStore} from './demoStorage.js'

export const NOTIFICATION_PREFERENCES_KEY='kizil_notification_preferences_v1'
export const LEGACY_NOTIFICATION_PREFERENCES_KEY='cw_notificationRules'
export const DEFAULT_NOTIFICATION_PREFERENCES=Object.freeze({
 newCustomer:true,
 projectUpdates:true,
 supportTickets:true,
 offerChanges:true
})

export function normalizeNotificationPreferences(value){
 const source=value?.version===1&&value.preferences&&typeof value.preferences==='object'
  ?value.preferences
  :value&&typeof value==='object'?value:{}
 return Object.fromEntries(Object.keys(DEFAULT_NOTIFICATION_PREFERENCES).map(key=>[
  key,typeof source[key]==='boolean'?source[key]:DEFAULT_NOTIFICATION_PREFERENCES[key]
 ]))
}

export function readNotificationPreferences(storage=localStore){
 const stored=storage.getJSON(NOTIFICATION_PREFERENCES_KEY,null)
 if(stored?.version===1)return normalizeNotificationPreferences(stored)
 const legacy=storage.getJSON(LEGACY_NOTIFICATION_PREFERENCES_KEY,null)
 const preferences=normalizeNotificationPreferences(legacy)
 if(legacy)storage.setJSON(NOTIFICATION_PREFERENCES_KEY,{version:1,preferences})
 return preferences
}

export function saveNotificationPreferences(preferences,storage=localStore){
 return storage.setJSON(NOTIFICATION_PREFERENCES_KEY,{
  version:1,
  preferences:normalizeNotificationPreferences(preferences)
 })
}

export function setAllNotificationPreferences(preferences,enabled){
 return Object.fromEntries(Object.keys(DEFAULT_NOTIFICATION_PREFERENCES).map(key=>[key,Boolean(enabled)]))
}

export function countEnabledNotificationPreferences(preferences){
 return Object.values(normalizeNotificationPreferences(preferences)).filter(Boolean).length
}
