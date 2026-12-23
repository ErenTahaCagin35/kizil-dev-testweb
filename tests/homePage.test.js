import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const app=readFileSync('src/App.jsx','utf8')
const routes=readFileSync('src/PublicRoutes.jsx','utf8')
const module=readFileSync('src/pages/Home.jsx','utf8')

test('Home page is extracted and wired to the root route',()=>{
 assert.ok(routes.includes("import {Home} from './pages/Home.jsx'"))
 assert.ok(routes.includes('<Route path="/" element={<Home/>}/>'))
 assert.ok(!app.includes('function Home('))
 assert.ok(module.includes('export function Home('))
})

test('Home page preserves core sections and extracted child components',()=>{
 for(const token of ['INDEPENDENT DIGITAL STUDIO','OUR MANIFESTO','hizmet-ekosistemi','digital-universe','<ScrollStory/>','<ProductPreview/>','<ProductCard']) assert.ok(module.includes(token),token+' must remain')
})
