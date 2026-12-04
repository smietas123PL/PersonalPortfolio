import assert from 'node:assert/strict'
import { readFileSync,existsSync } from 'node:fs'
import { routes,absolute,partnerFor,sitemap,canonicalOrigin,gateway } from '../src/routes/registry.mjs'
for(const route of routes){
 const language=route.language
 const html=readFileSync('dist/'+route.file,'utf8')
 assert.ok(html.includes('data-prerendered="true"'))
 assert.match(html,/<h1(?:\s[^>]*)?>[\s\S]*?<\/h1>/)
 assert.match(html,/id="main-content"/)
 assert.ok(!/<h1[^>]*opacity:\s*0(?:;|")/.test(html))
 assert.ok(html.includes('rel="canonical" href="'+absolute(route.path)+'"'))
 assert.ok(html.includes('hreflang="'+partnerFor(route).language+'" href="'+absolute(partnerFor(route).path)+'"'))
 assert.ok(html.includes('hreflang="x-default" href="'+absolute('/')+'"'))
 assert.ok(!html.includes('https://www.gregcieslik.pl'))
 assert.ok(html.includes('id="challenges"')&&html.includes('class="executive-stats"'))
 assert.equal((html.match(/class="expertise-card"/g)||[]).length,6)
 assert.equal((html.match(/class="step-row"/g)||[]).length,6)
 assert.ok(!/id="proof"|proof-slider|assets\/projects/.test(html))
 assert.ok(html.includes('href="#approach"'))
 for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes('id="'+id+'"'),'Broken anchor '+id)
 console.log('PASS Business Value home /'+language+'/')
}
assert.ok(!existsSync('dist/.vite')&&!existsSync('dist/entry-server.js')&&!existsSync('.pb4-ssg'))
console.log('PASS server bundle isolation')

assert.equal(readFileSync('dist/sitemap.xml','utf8'),sitemap())
assert.match(readFileSync('dist/404.html','utf8'),/noindex/)
assert.ok(readFileSync('dist/robots.txt','utf8').includes(canonicalOrigin+'/sitemap.xml'))
console.log('PASS sitemap, canonical, alternate, 404 foundations')

const gatewayHtml=readFileSync('dist/'+gateway.file,'utf8')
assert.ok(gatewayHtml.includes('rel="canonical" href="'+absolute('/')+'"'))
assert.ok(gatewayHtml.includes('href="/pl/"')&&gatewayHtml.includes('href="/en/"'))
assert.ok(!/http-equiv=["']refresh|window\.location|navigator\.language/i.test(gatewayHtml))
console.log('PASS explicit gateway and x-default')
