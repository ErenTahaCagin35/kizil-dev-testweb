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

function runAudit(){
  let ruleCount=0
  let importantCount=0
  let duplicateGroups=0
  const sourceText=collectSourceFiles().map(file=>file.content).join('\\n')
  const unusedClassCandidates=new Set()
  let identicalGroups=0

  for(const file of files){
    const css=fs.readFileSync(file,'utf8')
    const root=postcss.parse(css,{from:file})
    const groups=new Map()
    root.walkDecls(decl=>{if(decl.important)importantCount++})
    root.walkRules(rule=>{
      ruleCount++
      const key=`${contextOf(rule)} :: ${rule.selector}`
      for(const match of rule.selector.matchAll(/\.([A-Za-z_][\\w-]*)/g)){
        const className=match[1]
        if(!hasClassToken(sourceText,className))unusedClassCandidates.add(`${file}: .${className}`)
      }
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
  console.log(`CSS class candidates not found in JSX/JS source: ${unusedClassCandidates.size}`)
  for(const candidate of [...unusedClassCandidates].slice(0,30))console.log(`  POSSIBLY UNUSED ${candidate}`)
  console.log('Report-only: selectors are not removed automatically because responsive, stateful and component overrides may be intentional.')
}

if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)runAudit()
