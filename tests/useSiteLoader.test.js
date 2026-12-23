import test from 'node:test'
import assert from 'node:assert/strict'
import {setupSiteLoader} from '../src/hooks/useSiteLoader.js'

function fakeWindow(){
 const scheduled=[]
 const cleared=[]
 return {
  scheduled,cleared,
  setTimeout(callback,delay){const id=scheduled.length+1;scheduled.push({id,callback,delay});return id},
  clearTimeout(id){cleared.push(id)}
 }
}

test('site loader preserves the exit and completion timing',()=>{
 const windowRef=fakeWindow()
 let exiting=0
 let completed=0
 setupSiteLoader({windowRef,onExit:()=>exiting++,onDone:()=>completed++})
 assert.deepEqual(windowRef.scheduled.map(({delay})=>delay),[3900,4550])
 windowRef.scheduled[0].callback()
 assert.equal(exiting,1)
 assert.equal(completed,0)
 windowRef.scheduled[1].callback()
 assert.equal(completed,1)
})

test('site loader cleanup cancels both pending timers',()=>{
 const windowRef=fakeWindow()
 const cleanup=setupSiteLoader({windowRef,onExit(){},onDone(){}})
 cleanup()
 assert.deepEqual(windowRef.cleared,[1,2])
})
