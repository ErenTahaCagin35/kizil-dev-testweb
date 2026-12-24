import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const module=readFileSync('src/pages/About.jsx','utf8')

test('About page is extracted and wired to its route',()=>{
 assert.ok(routes.includes("import {About} from './pages/About.jsx'"))
 assert.ok(routes.includes('<Route path="/hakkimizda" element={<About/>}/>'))
 assert.ok(!app.includes('function About('))
 assert.ok(module.includes('export function About('))
})

test('About page preserves the four principles and studio model',()=>{
 for(const token of ['OUR PRINCIPLES','Önce anlamak','Sade tasarlamak','Sağlam inşa etmek','Birlikte geliştirmek','phase2-model-stack']) assert.ok(module.includes(token),token+' must remain')
})

test('About page tells the founders’ 2019 origin story and distinguishes backend/frontend roles',()=>{
 for(const token of ['2019 yılında bir yazılım forumunda','Ali Bartu Uzuner','Eren Taha Çağın','BACKEND DEVELOPMENT','FRONTEND &amp; DESIGN','ortak bir üretim yolculuğu','KIZIL.DEV — OUR STORY','henüz başlangıç']) assert.ok(module.includes(token),token+' must appear in the founders story')
 assert.ok(module.includes('Bizi bir araya getiren şey aynı alanlarda iyi olmamız değil, farklı alanlarda birbirimizi tamamlamamızdı.'))
 assert.ok(module.includes('phase2-about-story-quote'))
 assert.ok(module.includes('phase2-founder-card'))
})
