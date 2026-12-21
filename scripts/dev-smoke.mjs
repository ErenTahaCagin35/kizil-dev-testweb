import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'

const port=4174
const baseURL=`http://127.0.0.1:${port}`
const command=process.platform==='win32'?'npm.cmd':'npm'
const server=spawn(command,['run','dev','--','--host','127.0.0.1','--port',String(port),'--strictPort'],{
  stdio:'ignore',
  env:{...process.env,CI:'true'}
})

const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))

try {
  let ready=false
  let lastError
  const deadline=Date.now()+30000
  while(Date.now()<deadline){
    if(server.exitCode!==null)throw new Error(`Vite dev server exited with code ${server.exitCode}`)
    try {
      const response=await fetch(baseURL)
      if(response.ok){ready=true;break}
    } catch(error) {
      lastError=error
    }
    await wait(250)
  }
  assert.ok(ready,`Vite dev server did not become ready: ${lastError?.message||'timeout'}`)

  const home=await fetch(baseURL)
  assert.equal(home.status,200)
  assert.match(await home.text(),/id="root"/)

  const deepRoute=await fetch(`${baseURL}/admin-giris`)
  assert.equal(deepRoute.status,200)
  assert.match(await deepRoute.text(),/id="root"/)

  const entry=await fetch(`${baseURL}/src/main.jsx`)
  assert.equal(entry.status,200)
  assert.match(entry.headers.get('content-type')||'',/javascript/)
  console.log('Vite dev smoke passed: home, SPA deep-route fallback and transformed entry module.')
} finally {
  server.kill('SIGTERM')
}
