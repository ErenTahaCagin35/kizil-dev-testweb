import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync(new URL('../src/PortalRoutes.jsx',import.meta.url),'utf8')
const module=readFileSync(new URL('../src/components/AdminSettingsCenter.jsx',import.meta.url),'utf8')
const css=readFileSync(new URL('../src/admin-operations.css',import.meta.url),'utf8')

test('AdminSettingsCenter is extracted and remains connected to the admin settings route',()=>{
 assert.ok(app.includes("import {AdminSettingsCenter} from './components/AdminSettingsCenter.jsx'"))
 assert.ok(app.includes("x==='ayarlar'?<AdminSettingsCenter/>"))
 assert.ok(!app.includes('function AdminSettingsCenter('))
 assert.ok(module.includes('export function AdminSettingsCenter()'))
})

test('admin profile, team management, permissions and audit history retain shared demo storage',()=>{
 for(const token of ["useSharedAdminData('adminSettings',adminSettingsSeed)",'const addMember=e=>','const togglePermission=','const updatePreference=','const updateSecurity=','prependAdminAudit(s.audit,createAdminAuditEntry('])
  assert.ok(module.includes(token),'Expected settings contract: '+token)
 assert.ok(module.includes('Bu e-posta adresi yönetici veya başka bir ekip üyesi tarafından kullanılıyor.'))
 assert.ok(module.includes("tab==='audit'"))
})

test('settings and permission controls retain responsive layout and demo-security boundaries',()=>{
 assert.ok(css.includes('.admin-permission-table'))
 assert.ok(css.includes('@media(max-width:600px){.admin-settings-form'))
 assert.ok(module.includes('sunucu tarafında güvenlik sağlamaz'))
 assert.ok(module.includes("from '../lib/adminSettings.js'"))
 assert.ok(module.includes('isAdminEmailTaken(email,settings.profile.email,settings.team)'))
 assert.ok(module.includes('toggleAdminPermission(s.permissions,role,permission)'))
 assert.ok(module.includes('güvenli backend kimlik doğrulaması gerekir'))
})
