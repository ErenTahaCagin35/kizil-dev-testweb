import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const source=readFileSync('src/components/AdminProjects.jsx','utf8')
const styles=readFileSync('src/admin-operations.css','utf8')

test('project cards can be dragged between status lanes',()=>{
 for(const token of ['draggable="true"','onDragStart={event=>startProjectDrag(event,p)}','onDrop={event=>dropProject(event,lane.name)}','event.dataTransfer.setData','event.dataTransfer.getData','setDragOverLane(lane.name)']) assert.ok(source.includes(token),token+' must be wired')
})

test('dropping a project reuses the status update activity and notification path',()=>{
 assert.ok(source.includes("if(project&&project.status!==laneName)changeStatus(project,laneName)"))
 assert.ok(source.includes("logProjectActivity(p.id,'Proje durumu güncellendi'"))
 assert.ok(source.includes("notify('projectUpdates','Proje','Proje durumu güncellendi'"))
 assert.ok(source.includes("setToast(p.name+' · '+next)"))
})

test('drag state has visible feedback and does not replace keyboard status selection',()=>{
 assert.ok(source.includes('value={p.status} onChange={e=>changeStatus(p,e.target.value)}'))
 assert.ok(styles.includes('.admin-project-card.is-dragging'))
 assert.ok(styles.includes('.admin-project-lane.is-drop-target'))
})
