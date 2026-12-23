import test from 'node:test'
import assert from 'node:assert/strict'
import {getDashboardCriticalAlerts,filterDashboardProjects} from '../src/lib/adminDashboard.js'

test('dashboard alerts include urgent open tickets, overdue active projects and expired sent offers',()=>{
 const alerts=getDashboardCriticalAlerts({
  todayISO:'2026-12-23',
  tickets:[{status:'Yanıt bekliyor',priority:'Yüksek'},{status:'Kapatıldı',priority:'Yüksek'}],
  projects:[{status:'Devam ediyor',dueDate:'2026-12-22'},{status:'Tamamlandı',dueDate:'2026-12-01'},{status:'Devam ediyor',dueDate:'2026-12-23'}],
  offers:[{status:'Gönderildi',validUntil:'2026-12-22'},{status:'Gönderildi',validUntil:'2026-12-23'},{status:'Taslak',validUntil:'2026-12-01'}]
 })
 assert.deepEqual(alerts.map(x=>x.id),['urgent-support','overdue-projects','expired-offers'])
 assert.deepEqual(alerts.map(x=>x.count),[1,1,1])
})

test('dashboard alerts omit empty categories and ignore malformed project dates',()=>{
 assert.deepEqual(getDashboardCriticalAlerts({todayISO:'2026-12-23',tickets:[],projects:[{status:'Devam ediyor',dueDate:'yesterday'}],offers:[]}),[])
})

test('dashboard project search maps owners, clamps progress and limits results without mutating input',()=>{
 const projects=Array.from({length:7},(_,i)=>({id:String(i),name:'Proje '+i,owner:i===0?'Ada':'Ekip',status:'Devam ediyor',progress:i===0?130:i===1?-10:50}))
 const visible=filterDashboardProjects(projects,'ada')
 assert.equal(visible.length,1)
 assert.equal(visible[0].progress,100)
 assert.equal(filterDashboardProjects(projects).length,5)
 assert.equal(filterDashboardProjects([{id:'x',name:'Test',progress:-5}], 'test')[0].progress,0)
 assert.equal(projects[0].progress,130)
})
