import test from 'node:test'
import assert from 'node:assert/strict'
import {
 countEnabledNotificationPreferences,
 DEFAULT_NOTIFICATION_PREFERENCES,
 LEGACY_NOTIFICATION_PREFERENCES_KEY,
 NOTIFICATION_PREFERENCES_KEY,
 normalizeNotificationPreferences,
 readNotificationPreferences,
 saveNotificationPreferences,
 setAllNotificationPreferences
} from '../src/lib/notificationPreferences.js'

function memoryStorage(initial={}){
 const values=new Map(Object.entries(initial))
 return {
  getJSON(key,fallback=null){return values.has(key)?values.get(key):fallback},
  setJSON(key,value){values.set(key,value);return true},
  values
 }
}

test('notification preferences use safe defaults and normalize unknown or invalid values',()=>{
 assert.deepEqual(normalizeNotificationPreferences(null),{...DEFAULT_NOTIFICATION_PREFERENCES})
 assert.deepEqual(normalizeNotificationPreferences({newCustomer:false,unknown:true,projectUpdates:'yes'}),{
  newCustomer:false,projectUpdates:true,supportTickets:true,offerChanges:true
 })
})

test('legacy notification rules migrate into a versioned preference record',()=>{
 const storage=memoryStorage({[LEGACY_NOTIFICATION_PREFERENCES_KEY]:{newCustomer:false,supportTickets:false}})
 assert.deepEqual(readNotificationPreferences(storage),{
  newCustomer:false,projectUpdates:true,supportTickets:false,offerChanges:true
 })
 assert.deepEqual(storage.values.get(NOTIFICATION_PREFERENCES_KEY),{
  version:1,
  preferences:{newCustomer:false,projectUpdates:true,supportTickets:false,offerChanges:true}
 })
})

test('versioned preferences take precedence over legacy values',()=>{
 const preferences={newCustomer:false,projectUpdates:false,supportTickets:true,offerChanges:false}
 const storage=memoryStorage({
  [NOTIFICATION_PREFERENCES_KEY]:{version:1,preferences},
  [LEGACY_NOTIFICATION_PREFERENCES_KEY]:{newCustomer:true}
 })
 assert.deepEqual(readNotificationPreferences(storage),preferences)
})

test('saving preferences reports storage failure and stores only known boolean keys',()=>{
 const storage=memoryStorage()
 assert.equal(saveNotificationPreferences({newCustomer:false,extra:true},storage),true)
 assert.deepEqual(storage.values.get(NOTIFICATION_PREFERENCES_KEY),{
  version:1,
  preferences:{newCustomer:false,projectUpdates:true,supportTickets:true,offerChanges:true}
 })
 assert.equal(saveNotificationPreferences({}, {getJSON(){return null},setJSON(){return false}}),false)
})

test('bulk toggles and enabled counts stay consistent',()=>{
 const allOff=setAllNotificationPreferences(false)
 assert.equal(countEnabledNotificationPreferences(allOff),0)
 assert.equal(countEnabledNotificationPreferences(setAllNotificationPreferences(true)),4)
})

test('activity center exposes bulk preference controls and a storage failure message',()=>{
 const {readFileSync}=await import('node:fs')
 const component=readFileSync(new URL('../src/components/AdminActivityCenter.jsx',import.meta.url),'utf8')
 assert.ok(component.includes('Varsayılana dön'))
 assert.ok(component.includes('Tümünü aç'))
 assert.ok(component.includes('Tümünü kapat'))
 assert.ok(component.includes('role="alert"'))
 assert.ok(component.includes('saveNotificationPreferences(next)'))
})
