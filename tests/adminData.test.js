import test from 'node:test'
import assert from 'node:assert/strict'
import {mergeCalendarSeed} from '../src/lib/adminData.js'

test('calendar migration preserves seed records and overlays stored records by ID',()=>{
 const seed=[{id:'seed-1',title:'Keep'},{id:'seed-2',title:'Old'}]
 const stored=[{id:'seed-2',title:'Updated'},{id:'custom-1',title:'Custom'}]
 assert.deepEqual(mergeCalendarSeed(stored,seed),[
  {id:'seed-1',title:'Keep'},
  {id:'seed-2',title:'Updated'},
  {id:'custom-1',title:'Custom'}
 ])
})

test('calendar migration treats invalid collections as empty arrays',()=>{
 assert.deepEqual(mergeCalendarSeed(null,[{id:'seed'}]),[{id:'seed'}])
 assert.deepEqual(mergeCalendarSeed([{id:'stored'}],null),[{id:'stored'}])
 assert.deepEqual(mergeCalendarSeed('invalid','invalid'),[])
})

test('calendar migration uses the last stored value for duplicate IDs',()=>{
 assert.deepEqual(mergeCalendarSeed([{id:'same',value:1},{id:'same',value:2}],[]),[{id:'same',value:2}])
})
