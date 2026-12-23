import test from 'node:test'
import assert from 'node:assert/strict'
import {addAdminNotification} from '../src/lib/adminNotificationService.js'

function createStore(initial={}){
 const values={...initial}
 return {
  values,
  getJSON(key,fallback){return Object.hasOwn(values,key)?values[key]:fallback},
  setJSON(key,value){values[key]=value;return true}
 }
}

test('enabled notification rules persist a notification and matching activity',()=>{
 const store=createStore({cw_notifications:[],cw_activity:[]})
 addAdminNotification('newCustomer','customer','Yeni müşteri','Müşteri kaydı oluşturuldu.','/admin/musteriler','customer-1',{store})
 assert.equal(store.values.cw_notifications.length,1)
 assert.deepEqual(store.values.cw_notifications[0],{
  id:'ntf-customer-1',title:'Yeni müşteri',detail:'Müşteri kaydı oluşturuldu.',category:'customer',createdAt:'Şimdi',read:false,link:'/admin/musteriler'
 })
 assert.equal(store.values.cw_activity[0].id,'act-ntf-customer-1')
 assert.equal(store.values.cw_activity[0].actor,'Yönetim')
})

test('disabled notification preferences suppress notifications but preserve activity history',()=>{
 const store=createStore({cw_notificationRules:{newCustomer:false},cw_notifications:[],cw_activity:[]})
 addAdminNotification('newCustomer','customer','Yeni müşteri','Detay','/admin/musteriler','customer-2',{store})
 assert.deepEqual(store.values.cw_notifications,[])
 assert.equal(store.values.cw_activity.length,1)
})

test('project updates do not create a duplicate activity entry',()=>{
 const store=createStore({cw_notifications:[],cw_activity:[]})
 addAdminNotification('projectUpdates','project','Proje güncellendi','Detay','/admin/projeler','project-1',{store})
 assert.equal(store.values.cw_notifications.length,1)
 assert.deepEqual(store.values.cw_activity,[])
})

test('stable event identifiers prevent duplicate notification and activity records',()=>{
 const store=createStore({cw_notifications:[],cw_activity:[]})
 const args=['supportTickets','support','Destek talebi','Yeni talep','/admin/talepler','ticket-1']
 addAdminNotification(...args,{store})
 addAdminNotification(...args,{store})
 assert.equal(store.values.cw_notifications.length,1)
 assert.equal(store.values.cw_activity.length,1)
})

test('storage failures remain isolated from the calling workflow',()=>{
 const store={getJSON(){throw new Error('storage unavailable')},setJSON(){throw new Error('storage unavailable')}}
 assert.doesNotThrow(()=>addAdminNotification('newCustomer','customer','Başlık','Detay','/admin','event-1',{store}))
})

test('versioned notification preferences control future notification generation',()=>{
 const store=createStore({
  kizil_notification_preferences_v1:{version:1,preferences:{newCustomer:false,projectUpdates:true,supportTickets:true,offerChanges:true}},
  cw_notifications:[],
  cw_activity:[]
 })
 addAdminNotification('newCustomer','customer','Yeni müşteri','Detay','/admin/musteriler','customer-versioned',{store})
 assert.deepEqual(store.values.cw_notifications,[])
 assert.equal(store.values.cw_activity.length,1)
 addAdminNotification('projectUpdates','project','Proje güncellendi','Detay','/admin/projeler','project-versioned',{store})
 assert.equal(store.values.cw_notifications.length,1)
})
