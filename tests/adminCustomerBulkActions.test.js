import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const source=readFileSync('src/components/AdminCustomers.jsx','utf8')
const styles=readFileSync('src/admin-operations.css','utf8')

test('customer table supports visible-page and individual selection',()=>{
 assert.ok(source.includes('const allVisibleSelected=visibleIds.length>0&&selectedVisibleCount===visibleIds.length'))
 assert.ok(source.includes('Görüntülenen müşterilerin tümünü seç'))
 assert.ok(source.includes("aria-label={c.name+' kaydını seç'}"))
 assert.ok(source.includes('setSelectedIds([])'))
})

test('bulk archive and restore preserve relationship history and add activity records',()=>{
 assert.ok(source.includes("bulkUpdateStatus('Arşivlendi')"))
 assert.ok(source.includes("bulkUpdateStatus('Aktif')"))
 assert.ok(source.includes("setActivity(list=>[...targets.map(customer=>"))
 assert.ok(source.includes("title:nextStatus==='Arşivlendi'?'Müşteri arşivlendi':'Müşteri yeniden aktifleştirildi'"))
 assert.ok(source.includes('İlişkili proje, teklif ve destek geçmişi'))
})

test('bulk action controls are responsive and keyboard visible',()=>{
 assert.ok(styles.includes('.admin-customer-bulk'))
 assert.ok(styles.includes('.admin-customer-table input[type="checkbox"]:focus-visible'))
 assert.ok(styles.includes('@media(max-width:760px){.admin-customer-bulk'))
})
