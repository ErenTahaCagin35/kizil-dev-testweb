import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/AdminSupport.jsx',import.meta.url),'utf8')
const css=readFileSync(new URL('../src/admin-operations.css',import.meta.url),'utf8')
const helpers=readFileSync(new URL('../src/lib/adminSupport.js',import.meta.url),'utf8')

test('AdminSupport is extracted and route notifications remain connected',()=>{
 assert.ok(app.includes("import {AdminSupport} from './components/AdminSupport.jsx'"))
 assert.ok(app.includes("x==='talepler'?<AdminSupport notify={addAdminNotification}/>"))
 assert.ok(!app.includes('function AdminSupport('))
 assert.ok(module.includes('export function AdminSupport({notify})'))
 assert.ok(module.includes("notify('supportTickets'"))
})

test('support desk preserves shared ticket records, conversation, filters and archived-customer protection',()=>{
 for(const token of ["useSharedAdminData('support',seed)","useSharedAdminData('customers',customerSeed)","useSharedAdminData('projects',projectSeed)",'const createTicket=e=>','admin-support-assignment','aria-label="Destek taleplerinde ara"' ,"messages:[{from:'customer'"])
  assert.ok(module.includes(token),'Expected support workflow contract: '+token)
 assert.ok(css.includes('.admin-support-stats')&&css.includes('@media(max-width:600px){.admin-support-stats'))
})


test('admin support chat scrolls into view after selecting or creating a ticket on mobile',()=>{
 assert.ok(module.includes("useEffect(()=>{if(active&&window.matchMedia('(max-width: 760px)').matches)"))
 assert.ok(module.includes('ref={chatRef} className="panel-card admin-support-chat"'))
});


test('support workflow delegates filtering, metrics and draft validation to pure helpers',()=>{
 for(const token of ["import {filterSupportTickets,getSupportTicketStats,validateSupportTicketDraft} from '../lib/adminSupport.js'",'filterSupportTickets(tickets,','getSupportTicketStats(tickets)','validateSupportTicketDraft(draft,customers)']) assert.ok(module.includes(token),'Expected support helper integration: '+token)
 assert.ok(helpers.includes('Arşivlenmiş müşteri için yeni destek talebi açılamaz.'))
});
