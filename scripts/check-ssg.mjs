import assert from 'node:assert/strict'
import { readFileSync,existsSync } from 'node:fs'
import { articles } from '../src/generated/articles.mjs'
import { routes,absolute,partnerFor,sitemap,canonicalOrigin,gateway,routeForPath } from '../src/routes/registry.mjs'
for(const route of routes){
 const html=readFileSync('dist/'+route.file,'utf8')
 assert.ok(html.includes('data-prerendered="true"'))
 assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,route.id+' H1')
 assert.match(html,/id="main-content"/)
 assert.ok(!/<h1[^>]*opacity:\s*0(?:;|")/.test(html))
 assert.ok(html.includes('rel="canonical" href="'+absolute(route.path)+'"'))
 assert.ok(html.includes('hreflang="'+partnerFor(route).language+'" href="'+absolute(partnerFor(route).path)+'"'))
 assert.ok(html.includes('hreflang="x-default" href="'+absolute('/')+'"'))
 assert.ok(!html.includes('https://www.gregcieslik.pl'))
 assert.ok(!/id="proof"|proof-slider|assets\/projects/.test(html))
 for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes('id="'+id+'"'),'Broken anchor '+id)
 for(const [,path] of html.matchAll(/<a\b[^>]*href="(\/(?:pl|en)\/[^"]*)"/g)){
  const [base,fragment]=path.split('#'),target=routeForPath(base)
  assert.ok(target,'Unknown destination '+base)
  if(fragment)assert.ok(readFileSync('dist/'+target.file,'utf8').includes('id="'+fragment+'"'),'Broken fragment '+path)
 }
 if(route.layout==='home'){
  assert.ok(html.includes('id="challenges"')&&html.includes('class="executive-stats"'))
  assert.equal((html.match(/class="expertise-card"/g)||[]).length,6)
  assert.equal((html.match(/class="step-row"/g)||[]).length,6)
  assert.ok(!html.includes('class="credentials-block"'))
  assert.ok(html.includes('href="'+(route.language==='pl'?'/pl/moje-podejscie/':'/en/my-approach/')+'"'))
  assert.ok(html.includes('id="approach"'))
  assert.equal((html.match(/class="insight-card"/g)||[]).length,Math.min(3,articles.length))
 }else if(route.layout==='about'){
  assert.ok(html.includes('class="credentials-block"'))
  assert.equal((html.match(/class="credential-row education-row"/g)||[]).length,6)
  assert.equal((html.match(/class="credential-row certification-row"/g)||[]).length,8)
  assert.ok(html.includes('2025')&&html.includes('Executive Master of Business Administration'))
 }else if(route.layout==='expertise'){
  for(const cls of ['expertise-card','pillar-challenge','pillar-outcome'])assert.equal((html.match(new RegExp('class="'+cls+'"','g'))||[]).length,6)
 }else if(route.layout==='approach'){
  for(const id of ['principles','lifecycle','dimensions'])assert.ok(html.includes('id="'+id+'"'))
  assert.equal((html.match(/class="framework-item"/g)||[]).length,18)
  assert.equal((html.match(/class="framework-indicator"/g)||[]).length,6)
  assert.equal((html.match(/class="framework-map-link"/g)||[]).length,3)
 }else if(route.layout==='insights'){
  assert.equal((html.match(/class="insight-card"/g)||[]).length,articles.length)
 }else if(route.layout==='article'){
  const article=articles.find(a=>a.id===route.articleId)
  assert.ok(html.includes('class="article-body"')&&html.includes('class="article-byline"'))
  assert.ok(html.includes('https://www.linkedin.com/sharing/share-offsite/'))
  assert.equal((html.match(/ download=""/g)||[]).length,article.resources?.length??0)
  for(const asset of [article.cover,...(article.media??[]),...(article.resources??[])].filter(Boolean))assert.ok(existsSync('dist/media/articles/'+article.id+'/'+asset.path))
 }else if(route.layout==='privacy'){
  assert.ok(html.includes('class="privacy-content"')&&html.includes('mailto:kontakt@gregcieslik.pl'))
 }else if(route.layout==='contact'){
  assert.ok(html.includes('mailto:kontakt@gregcieslik.pl')&&html.includes('class="clipboard-feedback"'))
  assert.ok(!/<form(?:\s|>)/.test(html))
 }
 assert.ok(html.includes('class="footer-privacy"')&&html.includes('href="'+(route.language==='pl'?'/pl/prywatnosc/':'/en/privacy/')+'"'))
 console.log('PASS static route '+route.path)
}
assert.ok(!existsSync('dist/.vite')&&!existsSync('dist/entry-server.js')&&!existsSync('.pb4-ssg'))
assert.equal(readFileSync('dist/sitemap.xml','utf8'),sitemap())
assert.match(readFileSync('dist/404.html','utf8'),/noindex/)
assert.ok(readFileSync('dist/robots.txt','utf8').includes(canonicalOrigin+'/sitemap.xml'))
const gatewayHtml=readFileSync('dist/'+gateway.file,'utf8')
assert.ok(gatewayHtml.includes('rel="canonical" href="'+absolute('/')+'"'))
assert.ok(gatewayHtml.includes('href="/pl/"')&&gatewayHtml.includes('href="/en/"'))
assert.ok(!/http-equiv=["']refresh|window\.location|navigator\.language/i.test(gatewayHtml))
console.log('PASS static routes, links, sitemap, gateway and server bundle isolation')

if(!articles.length){assert.ok(!existsSync('dist/pl/artykuly')&&!existsSync('dist/en/insights')&&!existsSync('dist/media/articles'))}
