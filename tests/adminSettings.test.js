import test from 'node:test'
import assert from 'node:assert/strict'
import {
 createAdminAuditEntry,
 isAdminEmailTaken,
 normalizeAdminEmail,
 prependAdminAudit,
 toggleAdminPermission,
 updateAdminTeamMember
} from '../src/lib/adminSettings.js'

test('admin email normalization trims whitespace and ignores case',()=>{
 assert.equal(normalizeAdminEmail('  ADMIN@Example.COM  '),'admin@example.com')
 assert.equal(normalizeAdminEmail(null),'')
})

test('duplicate email validation checks profile and team members case-insensitively',()=>{
 const team=[{id:'1',email:'support@example.com'}]
 assert.equal(isAdminEmailTaken('ADMIN@example.com','admin@example.com',team),true)
 assert.equal(isAdminEmailTaken(' SUPPORT@example.com ','owner@example.com',team),true)
 assert.equal(isAdminEmailTaken('new@example.com','owner@example.com',team),false)
 assert.equal(isAdminEmailTaken('   ','owner@example.com',team),false)
})

test('audit entries use a safe actor fallback and preserve supplied metadata',()=>{
 assert.deepEqual(createAdminAuditEntry({id:'a1',action:'Updated',actor:'',createdAt:'Şimdi'}),{
  id:'a1',action:'Updated',actor:'Yönetici',createdAt:'Şimdi'
 })
})

test('audit history prepends newest entries, applies its limit and does not mutate input',()=>{
 const previous=[{id:'old-1'},{id:'old-2'}]
 const next=prependAdminAudit(previous,{id:'new'},2)
 assert.deepEqual(next,[{id:'new'},{id:'old-1'}])
 assert.deepEqual(previous,[{id:'old-1'},{id:'old-2'}])
 assert.deepEqual(prependAdminAudit([], {id:'new'},0),[])
})

test('team member update changes only the matching member and preserves original records',()=>{
 const team=[{id:'a',name:'Ada',role:'Destek'},{id:'b',name:'Deniz',role:'Yönetici'}]
 const result=updateAdminTeamMember(team,'a',{role:'Proje yöneticisi'})
 assert.equal(result.changed,true)
 assert.deepEqual(result.current,team[0])
 assert.deepEqual(result.team,[{id:'a',name:'Ada',role:'Proje yöneticisi'},team[1]])
 assert.deepEqual(team,[{id:'a',name:'Ada',role:'Destek'},team[1]])
})

test('team update is a no-op for unchanged values and unknown member IDs',()=>{
 const team=[{id:'a',role:'Destek'}]
 const unchanged=updateAdminTeamMember(team,'a',{role:'Destek'})
 const missing=updateAdminTeamMember(team,'missing',{role:'Yönetici'})
 assert.equal(unchanged.changed,false)
 assert.equal(unchanged.team,team)
 assert.equal(missing.changed,false)
 assert.equal(missing.current,null)
 assert.equal(missing.team,team)
})

test('permission toggle adds a missing permission without mutating prior state',()=>{
 const previous={Destek:['Müşteriler']}
 const result=toggleAdminPermission(previous,'Destek','Projeler')
 assert.equal(result.enabled,true)
 assert.deepEqual(result.permissions,{Destek:['Müşteriler','Projeler']})
 assert.deepEqual(previous,{Destek:['Müşteriler']})
})

test('permission toggle removes an enabled permission and preserves other roles',()=>{
 const previous={Destek:['Müşteriler','Projeler'],Yönetici:['Ayarlar']}
 const result=toggleAdminPermission(previous,'Destek','Müşteriler')
 assert.equal(result.enabled,false)
 assert.deepEqual(result.permissions,{Destek:['Projeler'],Yönetici:['Ayarlar']})
})
