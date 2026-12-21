import test from 'node:test'
import assert from 'node:assert/strict'
import {createAdminActivity,createAdminNotification,createAdminRecordId,prependUniqueRecord} from '../src/lib/adminNotifications.js'

test('notification records preserve the expected customer-facing schema',()=>{
 assert.deepEqual(createAdminNotification({eventId:'evt-1',id:'fallback',title:'Başlık',detail:'Detay',category:'project',link:'/admin'}),{
  id:'ntf-evt-1',title:'Başlık',detail:'Detay',category:'project',createdAt:'Şimdi',read:false,link:'/admin'
 })
})

test('activity records use stable event-derived IDs and management actor',()=>{
 assert.deepEqual(createAdminActivity({eventId:'evt-2',id:'fallback',title:'Başlık',detail:'Detay',category:'support'}),{
  id:'act-ntf-evt-2',title:'Başlık',detail:'Detay',actor:'Yönetim',createdAt:'Şimdi',category:'support'
 })
})

test('record IDs can be generated deterministically for tests',()=>{
 assert.equal(createAdminRecordId('ntf',()=>0.5,()=>1234),'ntf-1234-i')
})

test('prependUniqueRecord ignores duplicate IDs and caps the newest records',()=>{
 const existing=[{id:'a'},{id:'b'}]
 assert.deepEqual(prependUniqueRecord(existing,{id:'b'}),existing)
 assert.deepEqual(prependUniqueRecord([{id:'old-1'},{id:'old-2'}],{id:'new'},2),[{id:'new'},{id:'old-1'}])
})

test('prependUniqueRecord safely handles malformed collections',()=>{
 assert.deepEqual(prependUniqueRecord(null,{id:'new'}),[{id:'new'}])
})
