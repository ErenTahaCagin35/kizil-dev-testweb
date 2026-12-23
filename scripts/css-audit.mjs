import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
import postcss from 'postcss'

const files=[
  'src/styles.css',
  'src/admin-operations.css',
  'src/customer-workspace.css',
  'src/phase4plus.css'
]

export function collectSourceFiles(directory='src'){
  const collected=[]
  for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
    const fullPath=path.join(directory,entry.name)
    if(entry.isDirectory()){
      collected.push(...collectSourceFiles(fullPath))
    }else if(entry.isFile()&&/\.(?:js|jsx|mjs|ts|tsx)$/.test(entry.name)){
      collected.push({path:fullPath,content:fs.readFileSync(fullPath,'utf8')})
    }
  }
  return collected
}

export function hasClassToken(sourceText,className){
  const escaped=className.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
  return new RegExp(`(^|[^\\w-])${escaped}(?=$|[^\\w-])`).test(sourceText)
}

function contextOf(rule){
  const parts=[]
  let parent=rule.parent
  while(parent&&parent.type!=='root'){
    if(parent.type==='atrule')parts.unshift(`@${parent.name} ${parent.params}`.trim())
    parent=parent.parent
  }
  return parts.join(' > ')||'global'
}

export function collectOverrideGroups(cssText,filePath='<css>'){
  const root=postcss.parse(cssText,{from:filePath})
  const groups=new Map()
  root.walkRules(rule=>{
    const context=contextOf(rule)
    const key=`${context} :: ${rule.selector}`
    const declarations=rule.nodes
      .filter(node=>node.type==='decl')
      .map(node=>({
        property:node.prop,
        value:node.value,
        important:node.important
      }))
    const entries=groups.get(key)||[]
    entries.push({
      line:rule.source?.start?.line||0,
      declarations,
      body:declarations.map(item=>`${item.property}:${item.value}${item.important?'!important':''}`).join(';')
    })
    groups.set(key,entries)
  })
  return [...groups.entries()]
    .filter(([,entries])=>entries.length>1)
    .map(([key,entries])=>{
      const separator=key.indexOf(' :: ')
      const bodies=new Set(entries.map(entry=>entry.body))
      return {
        file:filePath,
        context:key.slice(0,separator),
        selector:key.slice(separator+4),
        entries,
        identical:bodies.size===1,
        properties:[...new Set(entries.flatMap(entry=>entry.declarations.map(item=>item.property)))]
      }
    })
}

function runAudit(){
  let ruleCount=0
  let importantCount=0
  let duplicateGroups=0
  let identicalGroups=0
  const sourceText=collectSourceFiles().map(file=>file.content).join('\\n')
  const unusedClassCandidates=new Set()

  for(const file of files){
    const css=fs.readFileSync(file,'utf8')
    const root=postcss.parse(css,{from:file})
    root.walkDecls(decl=>{if(decl.important)importantCount++})
    root.walkRules(rule=>{
      ruleCount++
      for(const match of rule.selector.matchAll(/\\.([A-Za-z_][\\w-]*)/g)){
        const className=match[1]
        if(!hasClassToken(sourceText,className))unusedClassCandidates.add(`${file}: .${className}`)
      }
    })

    const duplicates=collectOverrideGroups(css,file)
    duplicateGroups+=duplicates.length
    identicalGroups+=duplicates.filter(group=>group.identical).length
    console.log(`CSS audit — ${file}: ${ruleCount} rules parsed, ${duplicates.length} repeated selector/context groups.`)
    for(const group of duplicates){
      const lines=group.entries.map(entry=>entry.line).join(', ')
      const kind=group.identical?'IDENTICAL':'OVERRIDE'
      console.log(`  ${kind} ${group.context} :: ${group.selector} [lines ${lines}]`)
      console.log(`    properties: ${group.properties.join(', ')}`)
      for(const entry of group.entries){
        console.log(`    line ${entry.line}: ${entry.body||'(no direct declarations)'}`)
      }
    }
    ruleCount=0
  }

  console.log(`CSS audit summary: ${duplicateGroups} repeated selector/context groups; ${identicalGroups} identical groups; ${importantCount} !important declarations.`)
  console.log(`CSS class candidates not found in JSX/JS source: ${unusedClassCandidates.size}`)
  for(const candidate of [...unusedClassCandidates].slice(0,30))console.log(`  POSSIBLY UNUSED ${candidate}`)
  console.log('Report-only: selectors are not removed automatically because responsive, stateful and component overrides may be intentional.')
}

if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)runAudit()
