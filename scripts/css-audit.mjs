import fs from 'node:fs'
import postcss from 'postcss'

const files=[
  'src/styles.css',
  'src/admin-operations.css',
  'src/customer-workspace.css',
  'src/phase4plus.css'
]

function contextOf(rule){
  const parts=[]
  let parent=rule.parent
  while(parent&&parent.type!=='root'){
    if(parent.type==='atrule')parts.unshift(`@${parent.name} ${parent.params}`.trim())
    parent=parent.parent
  }
  return parts.join(' > ')||'global'
}

let ruleCount=0
let importantCount=0
let duplicateGroups=0
let identicalGroups=0

for(const file of files){
  const css=fs.readFileSync(file,'utf8')
  const root=postcss.parse(css,{from:file})
  const groups=new Map()
  root.walkDecls(decl=>{if(decl.important)importantCount++})
  root.walkRules(rule=>{
    ruleCount++
    const key=`${contextOf(rule)} :: ${rule.selector}`
    const body=rule.nodes
      .filter(node=>node.type==='decl')
      .map(node=>`${node.prop}:${node.value}${node.important?'!important':''}`)
      .join(';')
    const entries=groups.get(key)||[]
    entries.push({line:rule.source?.start?.line||0,body})
    groups.set(key,entries)
  })

  const duplicates=[...groups.entries()].filter(([,entries])=>entries.length>1)
  duplicateGroups+=duplicates.length
  identicalGroups+=duplicates.filter(([,entries])=>new Set(entries.map(entry=>entry.body)).size===1).length
  console.log(`CSS audit — ${file}: ${ruleCount} rules parsed, ${duplicates.length} repeated selector/context groups.`)
  const identical=duplicates.filter(([,entries])=>new Set(entries.map(entry=>entry.body)).size===1)
  for(const [selector,entries] of identical){
    console.log(`  IDENTICAL ${selector} [lines ${entries.map(entry=>entry.line).join(', ')}]`)
  }
  for(const [selector,entries] of duplicates.filter(([,entries])=>new Set(entries.map(entry=>entry.body)).size>1).slice(0,12)){
    console.log(`  OVERRIDE ${selector} [lines ${entries.map(entry=>entry.line).join(', ')}]`)
  }
  ruleCount=0
}

console.log(`CSS audit summary: ${duplicateGroups} repeated selector/context groups; ${identicalGroups} identical groups; ${importantCount} !important declarations.`)
console.log('Report-only: selectors are not removed automatically because responsive and component overrides may be intentional.')
