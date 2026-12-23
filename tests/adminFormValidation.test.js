import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const projects=readFileSync('src/components/AdminProjects.jsx','utf8')
const offers=readFileSync('src/components/AdminOffers.jsx','utf8')

test('project form rejects invalid progress and malformed delivery dates',()=>{
 assert.ok(projects.includes('!Number.isFinite(progressValue)||progressValue<0||progressValue>100'))
 assert.ok(projects.includes("!/^\\d{4}-\\d{2}-\\d{2}$/.test(draft.dueDate)"))
 assert.ok(projects.includes('progress:progressValue'))
})

test('quote form validates safe integer quantities and finite non-negative totals',()=>{
 assert.ok(offers.includes('!Number.isSafeInteger(Number(x.qty))'))
 assert.ok(offers.includes('Number(x.qty)<1'))
 assert.ok(offers.includes('!Number.isFinite(Number(x.unitPrice))'))
 assert.ok(offers.includes('Number(x.unitPrice)<0'))
 assert.ok(offers.includes('!Number.isFinite(Number(x.qty)*Number(x.unitPrice))'))
})

test('project and quote validation errors are announced accessibly',()=>{
 assert.ok(projects.includes('className="inline-alert" role="alert" aria-live="assertive"'))
 assert.ok(offers.includes('className="inline-alert" role="alert" aria-live="assertive"'))
})
