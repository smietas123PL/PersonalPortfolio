import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { articles } from '../src/generated/articles.mjs';
import { routes,partnerFor } from '../src/routes/registry.mjs';
const require=createRequire(import.meta.url);
if (!process.env.PB4_PLAYWRIGHT || !process.env.PB4_CHROME) throw Error('Browser tooling unavailable');
const { chromium }=require(process.env.PB4_PLAYWRIGHT);
const browser=await chromium.launch({executablePath:process.env.PB4_CHROME,headless:true});
let failures=0;
function observe(page){
 const bad=[];
 page.on('request',req=>{const u=new URL(req.url());if(/^https?:$/.test(u.protocol)&&(u.origin!=='http://127.0.0.1:4173'||req.method()!=='GET'||['fetch','xhr','ping'].includes(req.resourceType())))bad.push(req.method()+' '+u.origin+u.pathname)});
 return async()=>{assert.deepEqual(bad,[],'Unexpected network requests');assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0,'Browser storage not empty');assert.equal((await page.context().cookies()).length,0,'Unexpected cookies in local preview')};
}

try {
  for (const language of ['pl','en']) {
    for (const width of [320,390,768,1024,1440,1920,2560]) {
      const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
      const checkPrivacy=observe(page);
      const errors=[];
      await page.addInitScript(() => { window.__pb4CspViolations=[]; document.addEventListener('securitypolicyviolation', event => window.__pb4CspViolations.push(event.effectiveDirective)); });
      const externalHosts=new Set();
      page.on('request',req=>{try {const u=new URL(req.url());if(/^https?:$/.test(u.protocol)&&u.hostname!=='127.0.0.1')externalHosts.add(u.hostname);}catch{}});
      page.on('pageerror',()=>errors.push('pageerror'));
      page.on('console',msg=>{if(msg.type()==='error' && /hydrat|Minified React error #4(?:18|19|21|22|23|24|25)/i.test(msg.text()))errors.push('hydration-error')});
      try {
        const response=await page.goto('http://127.0.0.1:4173/'+language+'/',{waitUntil:'domcontentloaded',timeout:15000});
        assert.equal(response.status(),200);
        assert.ok(response.headers()['content-security-policy']?.includes("object-src 'none'"), 'CSP header missing');
        await page.locator('h1').waitFor({state:'visible',timeout:10000});
        await page.locator('.menu-pill').waitFor();
        await page.waitForTimeout(1700);
        const metrics=await page.evaluate(()=>({language:document.documentElement.lang,viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,heading:!!document.querySelector('h1')?.textContent?.trim(),nav:performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd??null}));
        assert.equal(metrics.language,language);
        assert.equal(await page.locator('#root').getAttribute('data-prerendered'),'true');
        assert.equal(await page.locator('video').count(),0,'reduced motion must not load video');
        assert.ok(metrics.heading);
        assert.equal(await page.locator('#proof,.proof-slider-shell').count(),0);
        assert.equal(await page.locator('.challenge-card').count(),4);
        assert.equal(await page.locator('.executive-stats dd').count(),3);
        assert.equal(await page.locator('.expertise-card').count(),6);
        assert.equal(await page.locator('.step-row').count(),6);
        assert.equal(await page.locator('.hero-actions a').getAttribute('href'),language==='pl'?'/pl/moje-podejscie/':'/en/my-approach/');
        assert.equal(await page.locator('.desktop-navigation').isVisible(),width>=1200);
        assert.equal(await page.locator('a[href="#proof"]').count(),0);
        assert.ok(metrics.scrollWidth<=metrics.viewport+1,'horizontal document overflow');
        const trigger=page.locator('.menu-pill');
        await trigger.click();
        await page.locator('[role="dialog"]').waitFor({state:'visible'});
        assert.equal(await trigger.getAttribute('aria-expanded'),'true');
        assert.equal(await page.locator('.menu-panel a:not(.menu-linkedin)').count(),articles.length?6:5);
        assert.equal(await page.locator('.menu-panel a[href="#proof"]').count(),0);
        await page.keyboard.press('Escape');
        await page.locator('[role="dialog"]').waitFor({state:'detached'});
        assert.equal(await trigger.getAttribute('aria-expanded'),'false');
        assert.equal(await trigger.evaluate(e=>document.activeElement===e),true,'focus restoration');
        assert.equal(await page.locator('.language-switch a[lang="'+(language==='pl'?'en':'pl')+'"]').getAttribute('href'),language==='pl'?'/en/':'/pl/');
        assert.equal(errors.length,0);
        assert.deepEqual(await page.evaluate(()=>window.__pb4CspViolations), [], 'CSP violation');
        await page.evaluate(()=>document.fonts.ready);
        assert.ok(await page.evaluate(()=>[...document.fonts].some(f=>f.family==='Inter'&&f.status==='loaded')),'Local Inter did not load');
        await checkPrivacy();
        if(width===390||width===1440) {
          const image=await page.screenshot({fullPage:false,animations:'disabled'});
          if(process.env.RUNNER_TEMP)writeFileSync(join(process.env.RUNNER_TEMP,'pb4-'+language+'-'+width+'.png'),image);
        }
        console.log('PASS browser '+language+' '+width+' '+JSON.stringify({...metrics,externalHosts:[...externalHosts].sort()}));
      } catch(e) {failures++;console.error('FAIL browser '+language+' '+width+' '+e.message.slice(0,200));}
      finally {await page.close();}
    }
  }
  for (const language of ['pl','en']) {
    const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'no-preference',locale:language==='pl'?'pl-PL':'en-US'});
    const checkPrivacy=observe(page);
    const errors=[];
    page.on('pageerror',()=>errors.push('pageerror'));
      page.on('console',msg=>{if(msg.type()==='error' && /hydrat|Minified React error #4(?:18|19|21|22|23|24|25)/i.test(msg.text()))errors.push('hydration-error')});
    await page.addInitScript(()=>{window.__pb4CspViolations=[];document.addEventListener('securitypolicyviolation',e=>window.__pb4CspViolations.push(e.effectiveDirective));});
    try {
      const gateway=await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});
      assert.equal(gateway.status(),200);
      assert.equal(new URL(page.url()).pathname,'/');
      await page.locator('a[hreflang="'+language+'"]').click();
      await page.waitForURL('**/'+language+'/');
      await page.locator('h1').waitFor({state:'visible'});
      await page.waitForTimeout(1700);
      assert.equal(await page.locator('video').count(),1);
      const video=await page.locator('video').evaluate(v=>({poster:v.getAttribute('poster'),src:v.getAttribute('src'),error:!!v.error}));
      assert.equal(video.poster,'/hero-poster-mobile.webp');
      assert.ok(video.src && !video.error);
      assert.deepEqual(await page.evaluate(()=>window.__pb4CspViolations), []);
      const alternate=language==='pl'?'en':'pl';
      await page.locator('.language-switch a[lang="'+alternate+'"]').click();
      await page.waitForURL('**/'+alternate+'/');
      await page.locator('h1').waitFor({state:'visible'});
      assert.equal(await page.locator('html').getAttribute('lang'),alternate);
      assert.deepEqual(await page.evaluate(()=>window.__pb4CspViolations), []);
      assert.equal(errors.length,0);
      await checkPrivacy();
      console.log('PASS animated root and language navigation '+language);
    } catch(e) {failures++;console.error('FAIL animated root and language navigation '+language+' '+e.message.slice(0,200));}
    finally {await page.close();}
  }
  for(const language of ['pl','en']){
    const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
    const checkPrivacy=observe(page);
    try{
      const gateway=await page.goto('http://127.0.0.1:4173/');
      assert.equal(gateway.status(),200);
      assert.equal(new URL(page.url()).pathname,'/');
      assert.equal(await page.locator('nav a').count(),2);
      const [response]=await Promise.all([page.waitForNavigation(),page.locator('a[hreflang="'+language+'"]').click()]);
      assert.equal(response.status(),200);
      assert.equal(await page.locator('#root').getAttribute('data-prerendered'),'true');
      for(const selector of ['h1','#challenges h2','#about h2','#expertise h2','#approach h2','#contact h2']){
        const node=page.locator(selector).first();
        assert.ok(await node.isVisible(),selector+' missing without JS');
        assert.ok(await node.evaluate(e=>{for(let n=e;n;n=n.parentElement){if(Number(getComputedStyle(n).opacity)===0)return false}return true}),selector+' hidden');
      }
      assert.equal(await page.locator('video').count(),0);
      assert.ok(await page.locator('.nojs-navigation').isVisible());
      assert.equal(await page.locator('.nojs-navigation a').count(),articles.length?5:4);
      await checkPrivacy();
      console.log('PASS no JavaScript '+language);
    } catch(e){failures++;console.error('FAIL no JavaScript '+language+' '+e.message.slice(0,200));}
    finally{await page.close();}
  }
  for(const route of routes.filter(r=>r.layout!=='home')){
    for(const width of [320,1440]){
      const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
      const checkPrivacy=observe(page);
      const errors=[];
      page.on('pageerror',()=>errors.push('pageerror'));
      page.on('console',m=>{if(m.type()==='error'&&/hydrat|Minified React error #4(?:18|19|21|22|23|24|25)/i.test(m.text()))errors.push('hydration-error')});
      await page.addInitScript(()=>{window.__pb4CspViolations=[];document.addEventListener('securitypolicyviolation',e=>window.__pb4CspViolations.push(e.effectiveDirective));});
      try{
        const response=await page.goto('http://127.0.0.1:4173'+route.path);
        assert.equal(response.status(),200);
        assert.equal(await page.locator('h1').count(),1);
        assert.ok(await page.locator('h1').isVisible());
        await page.waitForTimeout(500);
        assert.equal(await page.locator('html').getAttribute('lang'),route.language);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        assert.equal(await page.locator('.language-switch a[lang="'+partnerFor(route).language+'"]').getAttribute('href'),partnerFor(route).path);
        if(route.layout==='about'){
          assert.equal(await page.locator('.education-row').count(),6);
          assert.equal(await page.locator('.certification-row').count(),8);
          await page.locator('.certification-history summary').click();
          assert.ok(await page.locator('.certification-history').getAttribute('open')!==null);
          assert.equal(await page.locator('.certification-row small').count(),2);
        }else if(route.layout==='expertise'){
          assert.equal(await page.locator('.pillar-challenge').count(),6);
          assert.equal(await page.locator('.pillar-outcome').count(),6);
        }else if(route.layout==='approach'){
          assert.equal(await page.locator('.framework-layer').count(),3);
          assert.equal(await page.locator('.framework-item').count(),18);
          assert.equal(await page.locator('.framework-indicator').count(),6);
          for(const id of ['principles','lifecycle','dimensions'])assert.equal(await page.locator('#'+id+' .framework-item').count(),6);
          await page.locator('.framework-map a[href="#dimensions"]').click();
          assert.equal(new URL(page.url()).hash,'#dimensions');
          assert.ok(await page.locator('#dimensions h2').isVisible());
        }else if(route.layout==='privacy'){
          assert.ok(await page.locator('.privacy-content').isVisible());
          assert.equal(await page.locator('.footer-privacy').getAttribute('aria-current'),'page');
          assert.equal(await page.locator('.privacy-content a[href="mailto:kontakt@gregcieslik.pl"]').count(),1);
        }else if(route.layout==='contact'){
          assert.ok(await page.locator('main a[href="mailto:kontakt@gregcieslik.pl"]').count()>0);
          assert.equal(await page.locator('main form').count(),0);
          const copy=page.locator('main button.contact-button');
          await page.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('test denied')}}});document.execCommand=()=>false});
          await copy.click();
          await page.locator('.clipboard-feedback').filter({hasText:route.language==='pl'?'Nie udało':'Could not copy'}).waitFor();
          await page.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>{window.__copied=value}}})});
          await copy.click();
          assert.equal(await page.evaluate(()=>window.__copied),'kontakt@gregcieslik.pl');
          await page.locator('.clipboard-feedback').filter({hasText:route.language==='pl'?'Skopiowano':'Copied'}).waitFor();
        }
        await page.locator('.menu-pill').click();
        await page.locator('[role="dialog"]').waitFor({state:'visible'});
        if(route.layout==='privacy')assert.equal(await page.locator('.menu-panel a[aria-current="page"]').count(),0);
        else assert.equal(await page.locator('.menu-panel a[aria-current="page"]').getAttribute('href'),(route.layout==='article'?(route.language==='pl'?'/pl/artykuly/':'/en/insights/'):route.path));
        await page.keyboard.press('Escape');
        await page.locator('[role="dialog"]').waitFor({state:'detached'});
        assert.equal(errors.length,0);
        assert.deepEqual(await page.evaluate(()=>window.__pb4CspViolations),[]);
        await page.locator('.language-switch a[lang="'+partnerFor(route).language+'"]').click();
        await page.waitForURL('**'+partnerFor(route).path);
        assert.equal(await page.locator('html').getAttribute('lang'),partnerFor(route).language);
        await checkPrivacy();
        console.log('PASS identity '+route.path+' '+width);
      }catch(e){failures++;console.error('FAIL identity '+route.path+' '+width+' '+e.message.slice(0,200));}
      finally{await page.close()}
    }
  }
  for(const route of routes.filter(r=>r.layout!=='home')){
   const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
   const checkPrivacy=observe(page);
   try{
    assert.equal((await page.goto('http://127.0.0.1:4173'+route.path)).status(),200);
    assert.ok(await page.locator('h1').isVisible());
    assert.ok(await page.locator('.nojs-navigation').isVisible());
    assert.ok(await page.locator('main').isVisible());
    if(route.layout==='approach'){assert.equal(await page.locator('.framework-item').count(),18);assert.ok(await page.locator('#dimensions h2').isVisible());}
    assert.equal(await page.locator('.language-switch a[lang="'+partnerFor(route).language+'"]').getAttribute('href'),partnerFor(route).path);
    await checkPrivacy();
    console.log('PASS identity no JavaScript '+route.path)
   }catch(e){failures++;console.error('FAIL identity no JavaScript '+route.path+' '+e.message.slice(0,200))}
   finally{await page.close()}
  }
} finally {await browser.close();}
if(failures) process.exitCode=1;
