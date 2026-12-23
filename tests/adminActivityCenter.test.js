import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/AdminActivityCenter.jsx',import.meta.url),'utf8')

test('AdminActivityCenter is extracted and remains connected to its admin route',()=>{
 assert.match(app,/import \{AdminActivityCenter\} from '\.\/components\/AdminActivityCenter\.jsx'/)
 assert.ok(app.includes("x==='aktivite-merkezi'?<AdminActivityCenter/>"))
 assert.doesNotMatch(app,/function AdminActivityCenter\(/)
 assert.match(module,/export function AdminActivityCenter\(/)
})

test('notification and activity data remain shared and filterable',()=>{
 for(const token of ["useSharedAdminData('notifications',notificationSeed)","useSharedAdminData('activity',activitySeed)","useState(readNotificationPreferences)","saveNotificationPreferences(next)","const markRead=id=>","const markAll=()=>","const activityRows=activities.filter","activityQuery.trim()","activityFilter==='Tümü'"])
  assert.ok(module.includes(token),`Expected activity center contract: ${token}`)
})

test('notification preferences and empty states remain accessible',()=>{
 for(const token of ['disabled={unread===0}','aria-label="Bildirimlerde ara"','aria-label="Aktivite akışında ara"','!rows.length','!activityRows.length','admin-activity-demo-note','role="alert"','Varsayılana dön','Tümünü aç','Tümünü kapat'])
  assert.ok(module.includes(token),`Expected activity center UI contract: ${token}`)
})
