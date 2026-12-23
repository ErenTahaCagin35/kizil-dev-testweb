import test from 'node:test'
import assert from 'node:assert/strict'
import {filterAdminCustomers,paginateAdminCustomers,validateAdminCustomerDraft} from '../src/lib/adminCustomers.js'

const customers=[
 {id:'a',name:'Zeta Yazılım',contact:'Ada',email:'ada@zeta.test',phone:'555',sector:'Teknoloji',segment:'KOBİ',status:'Aktif',createdAt:'2026-12-02'},
 {id:'b',name:'Alfa Tasarım',contact:'Ece',email:'ece@alfa.test',phone:'444',sector:'Tasarım',segment:'Startup',status:'Teklif aşamasında',createdAt:'2026-12-10'},
 {id:'c',name:'Beta Studio',contact:'Can',email:'can@beta.test',phone:'333',sector:'Teknoloji',segment:'KOBİ',status:'Arşivlendi',createdAt:'2026-12-05'}
]

test('customer filtering searches Turkish-locale contact fields and composes status/segment filters',()=>{
 assert.deepEqual(filterAdminCustomers(customers,{query:'ADA'}).map(x=>x.id),['a'])
 assert.deepEqual(filterAdminCustomers(customers,{status:'Aktif',segment:'KOBİ'}).map(x=>x.id),['a'])
 assert.deepEqual(filterAdminCustomers(customers,{query:'teknoloji',status:'Arşivlendi'}).map(x=>x.id),['c'])
})

test('customer sorting is stable by selected name, status or recent date without mutating source',()=>{
 assert.deepEqual(filterAdminCustomers(customers,{sort:'name'}).map(x=>x.id),['b','c','a'])
 assert.deepEqual(filterAdminCustomers(customers,{sort:'status'}).map(x=>x.id),['a','c','b'])
 assert.deepEqual(filterAdminCustomers(customers).map(x=>x.id),['b','c','a'])
 assert.equal(customers[0].id,'a')
})

test('customer pagination clamps page bounds and returns the expected slice',()=>{
 const rows=Array.from({length:13},(_,i)=>({id:String(i)}))
 assert.deepEqual(paginateAdminCustomers(rows,2,6),{page:2,pageCount:3,visible:rows.slice(6,12)})
 assert.equal(paginateAdminCustomers(rows,99,6).page,3)
 assert.equal(paginateAdminCustomers(rows,-5,6).page,1)
 assert.deepEqual(paginateAdminCustomers([],1,6),{page:1,pageCount:1,visible:[]})
})

test('customer pagination protects against invalid page sizes',()=>{
 assert.equal(paginateAdminCustomers([{id:'a'}],1,0).pageCount,1)
 assert.equal(paginateAdminCustomers([{id:'a'}],1,-2).visible.length,1)
})

test('customer draft validation reports required fields before email format',()=>{
 assert.equal(validateAdminCustomerDraft({name:' ',email:'bad'}),'Firma adı ve e-posta alanları zorunludur.')
 assert.equal(validateAdminCustomerDraft({name:'Firma',email:'bad'}),'Geçerli bir e-posta adresi girin.')
 assert.equal(validateAdminCustomerDraft({name:' Firma ',email:' test@example.com '}),'')
})
