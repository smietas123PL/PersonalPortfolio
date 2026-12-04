import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
const require=createRequire(import.meta.url);
if (!process.env.PB4_PLAYWRIGHT || !process.env.PB4_CHROME) throw Error('Browser tooling unavailable');
const { chromium }=require(process.env.PB4_PLAYWRIGHT);
const browser=await chromium.launch({executablePath:process.env.PB4_CHROME,headless:true});
let failures=0;
try {
  for (const language of ['pl','en']) {
    for (const width of [320,390,768,1024,1440,1920,2560]) {
      const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
      const errors=[];
      const externalHosts=new Set();
      page.on('request',req=>{try {const u=new URL(req.url());if(/^https?:$/.test(u.protocol)&&u.hostname!=='127.0.0.1')externalHosts.add(u.hostname);}catch{}});
      page.on('pageerror',()=>errors.push('pageerror'));
      try {
        const response=await page.goto('http://127.0.0.1:4173/'+language+'/',{waitUntil:'domcontentloaded',timeout:15000});
        assert.equal(response.status(),200);
        await page.locator('h1').waitFor({state:'visible',timeout:10000});
        await page.locator('.menu-pill').waitFor();
        await page.waitForTimeout(1700);
        const metrics=await page.evaluate(()=>({language:document.documentElement.lang,viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,heading:!!document.querySelector('h1')?.textContent?.trim(),nav:performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd??null}));
        assert.equal(metrics.language,language);
        assert.ok(metrics.heading);
        assert.ok(metrics.scrollWidth<=metrics.viewport+1,'horizontal document overflow');
        const trigger=page.locator('.menu-pill');
        await trigger.click();
        await page.locator('[role="dialog"]').waitFor({state:'visible'});
        assert.equal(await trigger.getAttribute('aria-expanded'),'true');
        await page.keyboard.press('Escape');
        await page.locator('[role="dialog"]').waitFor({state:'detached'});
        assert.equal(await trigger.getAttribute('aria-expanded'),'false');
        assert.equal(await trigger.evaluate(e=>document.activeElement===e),true,'focus restoration');
        assert.equal(await page.locator('.language-switch a[lang="'+(language==='pl'?'en':'pl')+'"]').getAttribute('href'),language==='pl'?'/en/':'/pl/');
        assert.equal(errors.length,0);
        if(width===390||width===1440) {
          const image=await page.screenshot({fullPage:false,animations:'disabled'});
          if(process.env.RUNNER_TEMP)writeFileSync(join(process.env.RUNNER_TEMP,'pb4-'+language+'-'+width+'.png'),image);
        }
        console.log('PASS browser '+language+' '+width+' '+JSON.stringify({...metrics,externalHosts:[...externalHosts].sort()}));
      } catch(e) {failures++;console.error('FAIL browser '+language+' '+width+' '+e.message.slice(0,200));}
      finally {await page.close();}
    }
  }
} finally {await browser.close();}
if(failures) process.exitCode=1;
