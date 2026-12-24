import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {buildCampaignUrl,createMarketingEvent,MARKETING_EVENTS} from '../src/lib/marketingMeasurement.js'
const article=readFileSync('src/pages/BlogArticle.jsx','utf8')
const app=readFileSync('src/App.jsx','utf8')
const components=readFileSync('src/components/Phase8Enhancements.jsx','utf8')
const styles=readFileSync('src/styles.css','utf8')
test('campaign URLs use explicit, encoded UTM dimensions without changing the origin',()=>{const result=buildCampaignUrl('/demo-randevu',{source:'blog',medium:'content-cta',campaign:'phase-8',content:'yazi-1'});assert.equal(result,'/demo-randevu?utm_source=blog&utm_medium=content-cta&utm_campaign=phase-8&utm_content=yazi-1');assert.ok(!result.includes('https://'))})
test('measurement events are allow-listed, structured and provider-free',()=>{const event=createMarketingEvent(MARKETING_EVENTS.contentCtaClick,{destination:'demo'});assert.equal(event.event,'content_cta_click');assert.equal(event.measurementMode,'local-demo-no-provider');assert.throws(()=>createMarketingEvent('unknown_event'))})
test('article includes conversion and social distribution modules',()=>{assert.ok(article.includes('BlogConversionCta'));assert.ok(article.includes('BlogConversionKit'));assert.ok(components.includes('instagram')&&components.includes('linkedin')&&components.includes('blog-distribution'));assert.ok(components.includes('MARKETING_EVENTS.documentDownload'))})
test('cookie preferences are opt-in, locally stored and transparently described',()=>{assert.ok(app.includes('CookiePreferenceCenter'));assert.ok(components.includes('localStorage'));assert.ok(components.includes('analytics:false,marketing:false'));assert.ok(components.includes('hukuki uyumluluk'));assert.ok(components.includes('open?<section'));assert.ok(components.includes('onClick={()=>setOpen(true)}'));assert.ok(!components.includes('document.cookie'))})
test('enhancement styles include mobile and reduced motion support',()=>{for(const token of ['.phase8-conversion-cta','.phase8-distribution','.phase8-cookie-panel','@media(max-width:680px){.phase8-conversion-cta','@media(prefers-reduced-motion:reduce){.phase8-cookie-center'])assert.ok(styles.includes(token),'Missing style: '+token)})
