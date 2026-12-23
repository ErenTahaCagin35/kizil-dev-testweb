import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const module=readFileSync('src/components/AppErrorBoundary.jsx','utf8')

test('AppErrorBoundary is extracted and wired into App',()=>{
 assert.ok(app.includes("import {AppErrorBoundary} from './components/AppErrorBoundary.jsx'"))
 assert.ok(!app.includes('class AppErrorBoundary extends React.Component'))
 assert.ok(module.includes('export class AppErrorBoundary extends React.Component'))
 assert.ok(app.includes('<AppErrorBoundary>'))
})

test('AppErrorBoundary preserves error capture and recovery UI',()=>{
 for(const token of ['static getDerivedStateFromError()','componentDidCatch(error)','this.setState({errorMessage:error?.message','role="alert"','<details>','Teknik hata ayrıntısı','window.location.reload()','href="/"']) assert.ok(module.includes(token),token+' must remain')
})
