import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {createRequire} from 'node:module'
import {join} from 'node:path'
import {articles} from '../src/generated/articles.mjs'
import {routes,partnerFor,sitemap} from '../src/routes/registry.mjs'
assert.equal(process.env.PB4_ISOLATED_FIXTURE,'1')
assert.deepEqual(articles.map(a=>a.id),['sample-new','sample-a','sample-z','sample-old'])
assert.equal(routes.length,20)
assert.equal((sitemap().match(/<loc>/g)||[]).length,21)
assert.ok(!sitemap().includes('never-publish'))
assert.ok(!existsSync('dist/media/articles/never-publish')&&!existsSync('dist/media/articles/sample-new/media/unlisted.png'))
const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)])
for(const file of walk('dist').filter(f=>/\.(html|js|xml)$/.test(f))){
 const body=readFileSync(file,'utf8')
 assert.ok(!body.includes('PB4-PRIVATE-DRAFT-MARKER')&&!body.includes('never-publish'))
 if(file.endsWith('.js'))assert.ok(!body.includes('PB4-BODY-ONLY-'),'body must not be duplicated in client bundle')
}
assert.equal(readFileSync('dist/media/articles/sample-new/resources/sample.txt','utf8'),'Fixture resource bytes\n')
const require=createRequire(import.meta.url),{chromium}=require(process.env.PB4_PLAYWRIGHT)
const browser=await chromium.launch({executablePath:process.env.PB4_CHROME,headless:true})
const origin='http://127.0.0.1:4174'
try{
 for(const lang of ['pl','en']){
  const base=lang==='pl'?'/pl/artykuly/':'/en/insights/'
  for(const enabled of [true,false]){
   const page=await browser.newPage({javaScriptEnabled:enabled,viewport:{width:320,height:900},reducedMotion:'reduce'})
   const errors=[]
   page.on('pageerror',()=>errors.push('pageerror'))
   page.on('console',m=>{if(m.type()==='error'&&/hydrat|Minified React error #4(?:18|19|21|22|23|24|25)/i.test(m.text()))errors.push('hydration-error')})
   try{
    assert.equal((await page.goto(origin+'/'+lang+'/')).status(),200)
    assert.equal(await page.locator('#latest-insights .insight-card').count(),3)
    await page.goto(origin+base)
    assert.equal(await page.locator('.insight-card').count(),4)
    assert.deepEqual(await page.locator('.insight-card h3').allTextContents(),articles.map(a=>a.locales[lang].title))
    await page.locator('.insight-card h3 a').first().click()
    const route=routes.find(r=>r.path===new URL(page.url()).pathname)
    assert.equal(route.articleId,'sample-new')
    assert.equal(await page.locator('.article-body').count(),1)
    assert.match(await page.locator('.article-body').innerText(),new RegExp('PB4-BODY-ONLY-sample-new-'+lang))
    assert.equal(await page.locator('.article-body table').count(),1)
    assert.equal(await page.locator('.article-body blockquote').count(),1)
    assert.equal(await page.locator('.article-body pre code').count(),1)
    assert.equal(await page.locator('.article-body img').getAttribute('alt'),lang==='pl'?'Wykres':'Chart')
    assert.equal(await page.locator('.article-image-caption').innerText(),lang==='pl'?'Podpis wykresu':'Chart caption')
    assert.equal(await page.locator('.article-resources a[download]').count(),1)
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
    assert.equal(await page.locator('.language-switch a[lang="'+partnerFor(route).language+'"]').getAttribute('href'),partnerFor(route).path)
    await page.locator('.language-switch a[lang="'+partnerFor(route).language+'"]').click()
    assert.equal(new URL(page.url()).pathname,partnerFor(route).path)
    assert.match(await page.locator('.article-body').innerText(),new RegExp('PB4-BODY-ONLY-sample-new-'+partnerFor(route).language))
    await page.waitForTimeout(300)
    assert.equal(errors.length,0)
    console.log('PASS isolated article journey '+lang+' JS='+enabled)
   }finally{await page.close()}
  }
 }
 const response=await fetch(origin+'/media/articles/sample-new/resources/sample.txt')
 assert.equal(response.status,200);assert.equal(await response.text(),'Fixture resource bytes\n')
 console.log('PASS isolated chronological list, latest three, static articles, resource bytes and draft exclusion')
}finally{await browser.close()}
