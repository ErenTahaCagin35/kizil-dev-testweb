import test from 'node:test'
import assert from 'node:assert/strict'
import {projects} from '../src/lib/siteContent.js'
import {sideItems,customerSeed,projectSeed,adminSettingsSeed,notificationSeed,activitySeed,mediaSeed,postSeed,catalogSeed,offerSeed} from '../src/lib/adminSeeds.js'

const assertUniqueIds=(items,label)=>{
  const ids=items.map(item=>item.id)
  assert.equal(new Set(ids).size,ids.length, label+' IDs must be unique')
}

test('customer portal navigation has unique, valid local routes',()=>{
  const routes=sideItems.map(item=>item.to)
  assert.equal(new Set(routes).size,routes.length)
  assert.ok(routes.length>=10)
  for(const route of routes) assert.match(route,/^\/panel(?:\/|$)/)
})

test('admin seed collections use unique stable identifiers',()=>{
  for(const [items,label] of [[customerSeed,'customers'],[projectSeed,'projects'],[notificationSeed,'notifications'],[activitySeed,'activities'],[mediaSeed,'media'],[postSeed,'posts'],[catalogSeed,'catalog'],[offerSeed,'offers']]) assertUniqueIds(items,label)
})

test('project seed mirrors public project catalog and references known customers',()=>{
  assert.equal(projectSeed.length,projects.length)
  const customerIds=new Set(customerSeed.map(customer=>customer.id))
  for(const project of projectSeed){
    assert.ok(project.name)
    assert.ok(customerIds.has(project.customerId), 'Unknown customer for '+project.name)
    assert.ok(project.progress>=0&&project.progress<=100)
  }
})

test('admin settings seed includes safe baseline preferences',()=>{
  assert.equal(adminSettingsSeed.preferences.theme,'dark')
  assert.equal(adminSettingsSeed.security.confirmDelete,true)
  assert.ok(Array.isArray(adminSettingsSeed.team))
  assert.ok(adminSettingsSeed.team.length>0)
})
