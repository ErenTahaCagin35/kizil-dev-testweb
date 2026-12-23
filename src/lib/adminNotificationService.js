import {notificationSeed,activitySeed} from './adminSeeds.js'
import {localStore} from './demoStorage.js'
import {createAdminActivity,createAdminNotification,createAdminRecordId,prependUniqueRecord} from './adminNotifications.js'
import {readNotificationPreferences} from './notificationPreferences.js'

export function addAdminNotification(ruleKey,category,title,detail,link,eventId,{store=localStore}={}){
 try{
  const rules=readNotificationPreferences(store)
  if(rules[ruleKey]!==false){
   const stored=store.getJSON('cw_notifications',null)
   const notifications=Array.isArray(stored)?stored:notificationSeed
   const record=createAdminNotification({eventId,id:createAdminRecordId('ntf'),title,detail,category,link})
   store.setJSON('cw_notifications',prependUniqueRecord(notifications,record))
  }
  if(ruleKey!=='projectUpdates'){
   const storedActivity=store.getJSON('cw_activity',null)
   const activities=Array.isArray(storedActivity)?storedActivity:activitySeed
   const event=createAdminActivity({eventId,id:createAdminRecordId('act-ntf'),title,detail,category})
   store.setJSON('cw_activity',prependUniqueRecord(activities,event))
  }
 }catch{}
}
