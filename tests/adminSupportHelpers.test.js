import test from 'node:test'
import assert from 'node:assert/strict'
import {filterSupportTickets,getSupportTicketStats,validateSupportTicketDraft} from '../src/lib/adminSupport.js'

const tickets=[
 {id:'TK-1',title:'Giriş desteği',status:'Yanıt bekliyor',priority:'Yüksek',customerId:'studio',project:'Portal',assignee:'Deniz'},
 {id:'TK-2',title:'Rapor ekranı',status:'Kapatıldı',priority:'Normal',customerId:'nova',project:'Web',assignee:'Mert'},
 {id:'TK-3',title:'E-posta bildirimi',status:'Yanıtlandı',priority:'Düşük',customerId:'studio',project:'CRM',assignee:'Eren'}
]
const customers=[{id:'studio',status:'Aktif'},{id:'nova',status:'Aktif'},{id:'old',status:'Arşivlendi'}]

test('support filtering composes customer, status, priority and Turkish-locale search',()=>{
 assert.deepEqual(filterSupportTickets(tickets,{customerId:'studio'}).map(x=>x.id),['TK-1','TK-3'])
 assert.deepEqual(filterSupportTickets(tickets,{status:'Kapatıldı',priority:'Normal'}).map(x=>x.id),['TK-2'])
 assert.deepEqual(filterSupportTickets(tickets,{query:'GİRİŞ',priority:'Yüksek'}).map(x=>x.id),['TK-1'])
 assert.deepEqual(filterSupportTickets(tickets,{query:'deniz'}).map(x=>x.id),['TK-1'])
})

test('support ticket metrics exclude closed tickets from open and urgent counts',()=>{
 assert.deepEqual(getSupportTicketStats(tickets),{openCount:2,urgentCount:1,closedCount:1,totalCount:3})
 assert.deepEqual(getSupportTicketStats([]),{openCount:0,urgentCount:0,closedCount:0,totalCount:0})
})

test('support ticket validation checks required fields and rejects archived or missing customers',()=>{
 assert.equal(validateSupportTicketDraft({title:' ',message:'body',customerId:'studio'},customers),'Başlık, müşteri ve ilk mesaj alanları zorunludur.')
 assert.match(validateSupportTicketDraft({title:'Title',message:'body',customerId:'old'},customers),/Arşivlenmiş müşteri/)
 assert.match(validateSupportTicketDraft({title:'Title',message:'body',customerId:'missing'},customers),/Arşivlenmiş müşteri/)
 assert.equal(validateSupportTicketDraft({title:' Title ',message:' body ',customerId:'studio'},customers),'')
})
