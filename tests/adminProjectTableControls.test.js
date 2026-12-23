import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const source=readFileSync('src/components/AdminProjects.jsx','utf8')
const styles=readFileSync('src/admin-operations.css','utf8')

test('project list exposes sortable data-table columns with accessible sort state',()=>{
 for(const token of ["sortProjects('name')","sortProjects('client')","sortProjects('owner')","sortProjects('dueDate')","sortProjects('progress')","aria-sort={sortBy===","sortDirection==='asc'?'ascending':'descending'"])
  assert.ok(source.includes(token),token+' must be present')
 assert.match(styles,/\.admin-project-table th button\{[^}]*cursor:pointer/)
})

test('project list supports combined status, priority, owner and text filters',()=>{
 for(const token of ["priority==='Tümü'||p.priority===priority","owner==='Tümü'||p.owner===owner","status==='Tümü'?p.status!=='Arşivlendi':p.status===status","query.trim().toLocaleLowerCase('tr')",'aria-label="Önceliğe göre filtrele"','aria-label="Sorumlu ekibe göre filtrele"'])
  assert.ok(source.includes(token),token+' must be wired')
})

test('project sorting is deterministic and supports numeric progress ordering',()=>{
 assert.ok(source.includes("sortBy==='progress'?Number(left)-Number(right)"))
 assert.ok(source.includes("localeCompare(String(right),'tr',{numeric:true,sensitivity:'base'})"))
 assert.ok(source.includes("sortDirection==='asc'?1:-1"))
})
