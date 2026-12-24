import fs from 'node:fs'
import path from 'node:path'
import {gzipSync} from 'node:zlib'

const assetDir='dist/assets'
if(!fs.existsSync(assetDir)){
  console.error('Bundle report failed: dist/assets does not exist. Run the production build first.')
  process.exit(1)
}

const assets=fs.readdirSync(assetDir)
const measure=extension=>assets
  .filter(name=>name.endsWith(extension))
  .map(name=>{
    const content=fs.readFileSync(path.join(assetDir,name))
    return {name,raw:content.length,gzip:gzipSync(content).length}
  })

const js=measure('.js')
const css=measure('.css')
if(!js.length||!css.length){
  console.error('Bundle report failed: expected JavaScript and CSS assets were not emitted.')
  process.exit(1)
}

const sum=items=>items.reduce((total,item)=>total+item.gzip,0)
const mainJs=js.find(item=>item.name.startsWith('index-'))||js.reduce((largest,item)=>item.gzip>largest.gzip?item:largest)
const totals={jsGzip:sum(js),cssGzip:sum(css),mainJsGzip:mainJs.gzip}
const kb=value=>(value/1024).toFixed(2)

console.log('Production bundle baseline (gzip):')
for(const item of [...js,...css])console.log(`- ${item.name}: ${kb(item.gzip)} KB gzip / ${kb(item.raw)} KB raw`)
console.log(`- Total JavaScript: ${kb(totals.jsGzip)} KB gzip`)
console.log(`- Total CSS: ${kb(totals.cssGzip)} KB gzip`)
console.log(`- Main JavaScript chunk: ${kb(totals.mainJsGzip)} KB gzip`)

// Faz 9 introduces several lazy-loaded brand experiences. Budgets are set
// against the current production baseline, with a small allowance for future growth.
const budgets=[
  ['total JavaScript gzip',totals.jsGzip,205*1024],
  ['total CSS gzip',totals.cssGzip,70*1024],
  ['main JavaScript gzip',totals.mainJsGzip,98*1024]
]
const exceeded=budgets.filter(([,actual,limit])=>actual>limit)
for(const [name,actual,limit] of exceeded)console.error(`Bundle budget exceeded: ${name} is ${kb(actual)} KB (limit ${kb(limit)} KB).`)
if(exceeded.length)process.exit(1)
console.log('Bundle budgets passed.')
