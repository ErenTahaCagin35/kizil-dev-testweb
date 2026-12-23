import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const home=readFileSync('src/pages/Home.jsx','utf8')
const module=readFileSync('src/components/ScrollStory.jsx','utf8')

test('ScrollStory is extracted and rendered by Home',()=>{
 assert.ok(home.includes("import {ScrollStory} from '../components/ScrollStory.jsx'"))
 assert.ok(home.includes('<ScrollStory/>'))
 assert.ok(!app.includes('function ScrollStory('))
 assert.ok(module.includes('export function ScrollStory('))
})

test('ScrollStory preserves the three-stage process content and structure',()=>{
 for(const token of ['THE IDEA','THE DESIGN','THE BUILD','story-step','story-tags','story-progress-track']) assert.ok(module.includes(token),token+' must remain')
})
