import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {routes,homeFor} from '../src/routes/registry.mjs'
const {chromium}=createRequire(import.meta.url)(process.env.PB4_PLAYWRIGHT)
const browser=await chromium.launch({executablePath:process.env.PB4_CHROME,headless:true})
const origin='http://127.0.0.1:4173'
let failures=0
async function scenario(label,options,run){
 const page=await browser.newPage(options)
 const errors=[]
 page.on('pageerror',()=>errors.push('pageerror'))
 page.on('console',m=>{if(m.type()==='error'&&/hydrat|Minified React error #4(?:18|19|21|22|23|24|25)/i.test(m.text()))errors.push('hydration-error')})
 await page.addInitScript(()=>{window.__pb4Csp=[];document.addEventListener('securitypolicyviolation',e=>window.__pb4Csp.push(e.effectiveDirective))})
 try{await run(page);assert.deepEqual(errors,[]);assert.deepEqual(await page.evaluate(()=>window.__pb4Csp),[]);console.log('PASS final '+label)}
 catch(e){failures++;console.error('FAIL final '+label+' '+e.message.slice(0,250))}
 finally{await page.close()}
}
async function load(page,path){
 const response=await page.goto(origin+path)
 assert.equal(response.status(),200)
 await page.locator('h1').waitFor({state:'visible'})
 await page.evaluate(()=>document.fonts.ready)
}
async function bounds(page){
 const metrics=await page.evaluate(()=>{
  const h=document.querySelector('h1').getBoundingClientRect()
  const nav=[...document.querySelectorAll('.brand,.menu-pill,.language-switch')].filter(e=>e.getClientRects().length).map(e=>e.getBoundingClientRect())
  const hero=document.querySelector('.hero-shell')?.getBoundingClientRect()
  const action=document.querySelector('.hero-actions')?.getBoundingClientRect()
  return {viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,headingFits:h.left>=-1&&h.right<=innerWidth+1,navFits:nav.every(r=>r.left>=-1&&r.right<=innerWidth+1),heroFits:!hero||!action||action.bottom<=hero.bottom+1}
 })
 assert.ok(metrics.scrollWidth<=metrics.viewport+1&&metrics.headingFits&&metrics.navFits&&metrics.heroFits,JSON.stringify(metrics))
}
try{
 for(const lang of ['pl','en']){
  const path=homeFor(lang).path
  await scenario(lang+' keyboard and modal focus',{viewport:{width:390,height:844},reducedMotion:'reduce'},async page=>{
   await load(page,path)
   await page.keyboard.press('Tab')
   assert.equal(await page.locator('.skip-link').evaluate(e=>e===document.activeElement),true)
   await page.keyboard.press('Enter')
   assert.equal(await page.locator('#main-content').evaluate(e=>e===document.activeElement),true)
   await page.locator('.menu-pill').focus()
   await page.keyboard.press('Enter')
   await page.waitForFunction(()=>document.activeElement?.classList.contains('menu-close'))
   assert.equal(await page.locator('.navbar').evaluate(e=>e.inert),true)
   assert.equal(await page.locator('#main-content').evaluate(e=>e.inert),true)
   await page.keyboard.press('Shift+Tab')
   assert.equal(await page.locator('.menu-linkedin').evaluate(e=>e===document.activeElement),true)
   await page.keyboard.press('Tab')
   assert.equal(await page.locator('.menu-close').evaluate(e=>e===document.activeElement),true)
   await page.keyboard.press('Escape')
   await page.locator('[role="dialog"]').waitFor({state:'detached'})
   await page.waitForFunction(()=>document.activeElement?.classList.contains('menu-pill'))
   assert.equal(await page.locator('.navbar').evaluate(e=>e.inert),false)
  })
  await scenario(lang+' motion controls',{viewport:{width:390,height:844},reducedMotion:'no-preference'},async page=>{
   await load(page,path)
   const control=page.locator('.motion-control')
   await control.waitFor()
   assert.equal(await control.getAttribute('aria-pressed'),'true')
   assert.equal(await page.locator('video').count(),1)
   await control.focus();await page.keyboard.press('Space')
   assert.equal(await control.getAttribute('aria-pressed'),'false')
   assert.equal(await page.locator('video').count(),0)
   await page.setViewportSize({width:844,height:390})
   await page.waitForTimeout(100)
   assert.equal(await page.locator('video').count(),0)
   await control.click()
   assert.equal(await control.getAttribute('aria-pressed'),'true')
   await page.locator('video').waitFor({state:'attached'})
   await page.emulateMedia({reducedMotion:'reduce'})
   await page.locator('video').waitFor({state:'detached'})
   assert.equal(await control.count(),0)
   await bounds(page)
  })
  for(const [width,height] of [[320,568],[844,390],[640,360]]){
   await scenario(lang+' layout '+width+'x'+height,{viewport:{width,height},reducedMotion:'reduce'},async page=>{
    await load(page,path);await bounds(page)
    await page.locator('.menu-pill').click()
    await page.locator('[role="dialog"]').waitFor({state:'visible'})
    await page.locator('.menu-linkedin').scrollIntoViewIfNeeded()
    assert.ok(await page.locator('.menu-linkedin').isVisible())
    await page.keyboard.press('Escape')
    await page.locator('[role="dialog"]').waitFor({state:'detached'})
   })
  }
 }
 for(const route of routes.filter(r=>r.layout!=='home')){
  await scenario(route.path+' landscape',{viewport:{width:640,height:360},reducedMotion:'reduce'},async page=>{await load(page,route.path);await bounds(page)})
 }
}finally{await browser.close()}
if(failures)process.exitCode=1
