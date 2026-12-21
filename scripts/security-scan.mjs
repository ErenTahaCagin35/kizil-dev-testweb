import fs from 'node:fs'
import path from 'node:path'

const ignored=new Set(['.git','node_modules','dist','coverage','test-results','playwright-report','.cache'])
const textExtensions=new Set(['.js','.jsx','.mjs','.cjs','.json','.css','.html','.md','.yml','.yaml','.txt','.toml','.ini','.sh','.conf','.pem','.key','.crt'])
const patterns=[
  ['private key',/-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ['AWS access key',/\bAKIA[0-9A-Z]{16}\b/],
  ['GitHub token',/\bgh[pousr]_[A-Za-z0-9]{30,}\b/],
  ['GitHub fine-grained token',/\bgithub_pat_[A-Za-z0-9_]{50,}\b/],
  ['Slack token',/\bxox[baprs]-[A-Za-z0-9-]{20,}\b/],
  ['OpenAI-style secret key',/\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}\b/],
  ['Google API key',/\bAIza[0-9A-Za-z_-]{35}\b/],
  ['Stripe live secret',/\b(?:sk|rk)_live_[A-Za-z0-9]{20,}\b/]
]

const files=[]
function walk(directory){
  for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
    if(entry.isDirectory()){
      if(!ignored.has(entry.name))walk(path.join(directory,entry.name))
      continue
    }
    const file=path.join(directory,entry.name)
    if(textExtensions.has(path.extname(entry.name))||entry.name==='.npmrc'||entry.name==='.nvmrc'||entry.name==='.env'||entry.name.startsWith('.env.'))files.push(file)
  }
}
walk('.')

const findings=[]
for(const file of files){
  const content=fs.readFileSync(file,'utf8')
  if(content.includes('\u0000'))continue
  for(const [name,pattern] of patterns){
    const match=pattern.exec(content)
    if(match)findings.push({file,name,line:content.slice(0,match.index).split('\n').length})
  }
}
if(findings.length){
  for(const finding of findings)console.error(`Potential ${finding.name} in ${finding.file}:${finding.line}`)
  process.exit(1)
}
console.log(`Secret scan passed: ${files.length} tracked-worktree text files checked; no high-confidence credential patterns found.`)
