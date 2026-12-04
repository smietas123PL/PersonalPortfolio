import test from 'node:test'
import assert from 'node:assert/strict'
import { articles } from '../src/generated/articles.mjs'
import {routes,homeFor,partnerFor,sitemap,absolute,indexableRoutes,gateway,navigationFor,routeForPath,routeFor} from '../src/routes/registry.mjs'
test('unique active paths and reciprocal partners',()=>{
 assert.equal(routes.length,12+(articles.length?2+articles.length*2:0))
 assert.equal(new Set(routes.map(r=>r.path)).size,routes.length)
 for(const route of routes){assert.equal(partnerFor(partnerFor(route)).id,route.id);assert.notEqual(partnerFor(route).language,route.language);assert.equal(partnerFor(route).layout,route.layout);assert.equal(routeForPath(route.path).id,route.id);assert.equal(homeFor(route.language).layout,'home')}
})
test('sitemap only active indexable routes and canonical host',()=>{
 const xml=sitemap()
 assert.equal((xml.match(/<loc>/g)||[]).length,indexableRoutes.length)
 assert.ok(!xml.includes('www.gregcieslik.pl'))
 for(const route of indexableRoutes)assert.ok(xml.includes('<loc>'+absolute(route.path)+'</loc>'))
 for(const route of routes){const section=xml.split('<url>').find(x=>x.includes('<loc>'+absolute(route.path)+'</loc>'));assert.ok(section.includes(absolute(partnerFor(route).path)))}
})
test('gateway and active navigation have no future or removed destinations',()=>{
 assert.equal(gateway.path,'/')
 assert.ok(sitemap().includes('hreflang="x-default" href="'+absolute('/')+'"'))
 for(const route of routes){
  const nav=navigationFor(route)
  assert.equal(nav.length,articles.length?6:5)
  assert.equal(nav.filter(x=>x.current).length,route.layout==='privacy'?0:1)
  assert.equal(nav.find(x=>x.id==='approach').href,routeFor(route.language,'approach').path)
  for(const item of nav)assert.ok(routeForPath(item.href.split('#')[0]))
 }
 assert.equal(Boolean(routeFor('en','insights')),articles.length>0)
 assert.equal(routeForPath('/en/unknown/'),undefined)
})
