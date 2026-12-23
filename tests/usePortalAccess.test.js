import test from 'node:test'
import assert from 'node:assert/strict'
import {getPortalRouteState,isDemoPortalAuthorized} from '../src/hooks/usePortalAccess.js'

test('portal route detection matches only portal roots and nested routes',()=>{
 assert.deepEqual(getPortalRouteState('/admin'),{admin:true,client:false,portal:true})
 assert.deepEqual(getPortalRouteState('/admin/teklifler'),{admin:true,client:false,portal:true})
 assert.deepEqual(getPortalRouteState('/panel'),{admin:false,client:true,portal:true})
 assert.deepEqual(getPortalRouteState('/panel/gorevler'),{admin:false,client:true,portal:true})
 assert.deepEqual(getPortalRouteState('/admin-tools'),{admin:false,client:false,portal:false})
 assert.deepEqual(getPortalRouteState('/hakkimizda'),{admin:false,client:false,portal:false})
})

test('portal authorization reads the matching role session key',()=>{
 const reads=[]
 const storage={getItem(key){reads.push(key);return key==='kizil_demo_admin'?'1':null}}
 assert.equal(isDemoPortalAuthorized({portal:true,admin:true,storage}),true)
 assert.equal(isDemoPortalAuthorized({portal:true,admin:false,storage}),false)
 assert.deepEqual(reads,['kizil_demo_admin','kizil_demo_client'])
})

test('in-memory demo fallback authorizes only its matching role',()=>{
 const storage={getItem(){return null}}
 assert.equal(isDemoPortalAuthorized({portal:true,admin:false,demoFallback:{client:true},storage}),true)
 assert.equal(isDemoPortalAuthorized({portal:true,admin:true,demoFallback:{client:true},storage}),false)
 assert.equal(isDemoPortalAuthorized({portal:true,admin:true,demoFallback:{admin:true},storage}),true)
})

test('non-portal routes never receive portal authorization',()=>{
 const storage={getItem(){return '1'}}
 assert.equal(isDemoPortalAuthorized({portal:false,admin:true,demoFallback:{admin:true},storage}),false)
})

test('storage errors fail closed without breaking the portal router',()=>{
 const storage={getItem(){throw new Error('storage blocked')}}
 assert.equal(isDemoPortalAuthorized({portal:true,admin:false,storage}),false)
})
