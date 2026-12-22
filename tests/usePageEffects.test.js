import test from 'node:test'
import assert from 'node:assert/strict'
import {setupPageEffects} from '../src/hooks/usePageEffects.js'

function makeNode(){
 const listeners={}
 return {
  classes:[],properties:{},listeners,
  classList:{add(value){this.owner.classes.push(value)},owner:null},
  style:{setProperty(name,value){this.owner.properties[name]=value},owner:null},
  addEventListener(name,handler){listeners[name]=handler},
  removeEventListener(name,handler){if(listeners[name]===handler)delete listeners[name]},
  getBoundingClientRect(){return {left:10,top:20}}
 }
}
function node(){const value=makeNode();value.classList.owner=value;value.style.owner=value;return value}
function environment(withObserver=true){
 const reveal=[node(),node(),node(),node(),node()]
 const glow=[node()]
 const state={scroll:[],observer:null}
 const documentRef={querySelectorAll(selector){return selector.includes('.section-head')?reveal:glow}}
 const windowRef={scrollTo(...args){state.scroll.push(args)}}
 if(withObserver){windowRef.IntersectionObserver=class{
  constructor(callback,options){this.callback=callback;this.options=options;this.observed=[];this.unobserved=[];this.disconnected=false;state.observer=this}
  observe(target){this.observed.push(target)}
  unobserve(target){this.unobserved.push(target)}
  disconnect(){this.disconnected=true}
 }}
 return {documentRef,windowRef,reveal,glow,state}
}

test('page effects preserve the no-IntersectionObserver fallback',()=>{
 const env=environment(false)
 const cleanup=setupPageEffects('/',env)
 assert.deepEqual(env.state.scroll,[[0,0]])
 assert.ok(env.reveal.every(item=>item.classes.includes('is-visible')))
 assert.equal(env.glow[0].listeners.pointermove,undefined)
 cleanup()
})

test('page effects observe reveal elements and stagger their entrance',()=>{
 const env=environment()
 setupPageEffects('/hizmetler',env)
 assert.equal(env.state.observer.options.threshold,.12)
 assert.equal(env.state.observer.options.rootMargin,'0px 0px -45px 0px')
 assert.deepEqual(env.state.observer.observed,env.reveal)
 assert.deepEqual(env.reveal.map(item=>item.properties['--reveal-delay']),['0ms','85ms','170ms','255ms','0ms'])
 assert.ok(env.reveal.every(item=>item.classes.includes('reveal-on-scroll')))
 env.state.observer.callback([{isIntersecting:true,target:env.reveal[0]}])
 assert.ok(env.reveal[0].classes.includes('is-visible'))
 assert.deepEqual(env.state.observer.unobserved,[env.reveal[0]])
})

test('page effects update glow coordinates and clean up observers/listeners',()=>{
 const env=environment()
 const cleanup=setupPageEffects('/urunler',env)
 const handler=env.glow[0].listeners.pointermove
 assert.equal(typeof handler,'function')
 handler({currentTarget:env.glow[0],clientX:34,clientY:61})
 assert.equal(env.glow[0].properties['--mx'],'24px')
 assert.equal(env.glow[0].properties['--my'],'41px')
 cleanup()
 assert.equal(env.state.observer.disconnected,true)
 assert.equal(env.glow[0].listeners.pointermove,undefined)
})
