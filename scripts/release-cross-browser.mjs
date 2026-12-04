import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const {routes,partnerFor}=await import(pathToFileURL(resolve(process.env.PB4_CANDIDATE_DIR,'src/routes/registry.mjs')).href)
const engine=process.env.PB4_ENGINE
assert.ok(['firefox','webkit'].includes(engine))
const pw=createRequire(import.meta.url)(process.env.PB4_PLAYWRIGHT)
const browser=await pw[engine].launch({headless:true})
const origin='http://127.0.0.1:4173'
let passed=0,failed=0
async function scenario(label,options,run){
 const page=await browser.newPage(options)
 const errors=[],bad=[]
 page.on('pageerror',()=>errors.push('pageerror'))
 page.on('console',m=>{if(m.type()==='error'&&/hydrat|Minified React error #4(?:18|19|21|22|23|24|25)/i.test(m.text()))errors.push('hydration-error')})
 page.on('request',req=>{const u=new URL(req.url());if(/^https?:$/.test(u.protocol)&&(u.origin!==origin||req.method()!=='GET'||['fetch','xhr','ping'].includes(req.resourceType())))bad.push(req.method()+' '+u.origin+u.pathname)})
 await page.addInitScript(()=>{window.__pb4Csp=[];document.addEventListener('securitypolicyviolation',e=>window.__pb4Csp.push(e.effectiveDirective))})
 try{
  await run(page)
  assert.deepEqual(errors,[])
  assert.deepEqual(bad,[])
  if(options.javaScriptEnabled!==false)assert.deepEqual(await page.evaluate(()=>window.__pb4Csp),[])
  assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0)
  assert.equal((await page.context().cookies()).length,0)
  passed++;console.log('PASS cross-browser '+engine+' '+label)
 }catch(e){failed++;console.error('FAIL cross-browser '+engine+' '+label+' '+e.message.slice(0,250))}
 finally{await page.close()}
}
async function load(page,path){
 const response=await page.goto(origin+path)
 assert.equal(response.status(),200)
 assert.equal(await page.locator('h1').count(),1)
 assert.ok(await page.locator('h1').isVisible())
 await page.evaluate(()=>document.fonts.ready)
}
async function reflow(page){
 const m=await page.evaluate(()=>({w:innerWidth,sw:document.documentElement.scrollWidth,h:document.querySelector('h1').getBoundingClientRect().toJSON()}))
 assert.ok(m.sw<=m.w+1&&m.h.left>=-1&&m.h.right<=m.w+1,JSON.stringify(m))
}
try{
 for(const lang of ['pl','en']){
  await scenario('gateway '+lang,{viewport:{width:320,height:568},javaScriptEnabled:false},async page=>{
   await load(page,'/');await page.locator('a[hreflang="'+lang+'"]').click();await page.waitForURL('**/'+lang+'/');await reflow(page)
  })
 }
 for(const route of routes){
  for(const [width,height] of [[320,568],[1440,900]]){
   await scenario(route.path+' '+width,{viewport:{width,height},reducedMotion:'reduce'},async page=>{
    await load(page,route.path);await reflow(page)
    assert.equal(await page.locator('html').getAttribute('lang'),route.language)
    assert.equal(await page.locator('video').count(),0)
    await page.locator('.menu-pill').click()
    await page.locator('[role="dialog"]').waitFor({state:'visible'})
    assert.equal(await page.locator('#main-content').evaluate(e=>e.inert),true)
    await page.keyboard.press('Escape')
    await page.locator('[role="dialog"]').waitFor({state:'detached'})
    const partner=partnerFor(route)
    const link=page.locator('.language-switch a[lang="'+partner.language+'"]')
    assert.equal(await link.getAttribute('href'),partner.path)
    await link.click();await page.waitForURL('**'+partner.path)
    await reflow(page)
   })
  }
  await scenario(route.path+' no JS',{viewport:{width:320,height:568},javaScriptEnabled:false},async page=>{
   await load(page,route.path);await reflow(page)
   assert.ok(await page.locator('.nojs-navigation').isVisible())
   const partner=partnerFor(route)
   await page.locator('.language-switch a[lang="'+partner.language+'"]').click()
   await page.waitForURL('**'+partner.path)
  })
 }
 console.log('PB4 cross-browser summary '+engine+' PASS='+passed+' FAIL='+failed)
}finally{await browser.close()}
if(failed)process.exitCode=1
