import test from 'node:test'
import assert from 'node:assert/strict'
import {routes,homeFor,partnerFor,sitemap,absolute,indexableRoutes,gateway,homeNavigation} from '../src/routes/registry.mjs'
test('unique active paths and reciprocal partners',()=>{
 assert.equal(new Set(routes.map(r=>r.path)).size,routes.length)
 for(const route of routes){assert.equal(partnerFor(partnerFor(route)).id,route.id);assert.notEqual(partnerFor(route).language,route.language);assert.equal(homeFor(route.language).id,route.id)}
})
test('sitemap only active indexable routes and canonical host',()=>{
 const xml=sitemap()
 assert.equal((xml.match(/<loc>/g)||[]).length,indexableRoutes.length)
 assert.ok(!xml.includes('www.gregcieslik.pl'))
 for(const route of indexableRoutes)assert.ok(xml.includes('<loc>'+absolute(route.path)+'</loc>'))
})

test('gateway and active navigation have no future or removed destinations',()=>{
 assert.equal(gateway.path,'/')
 assert.ok(sitemap().includes('hreflang="x-default" href="'+absolute('/')+'"'))
 assert.deepEqual(homeNavigation.map(x=>x.href),['#top','#about','#expertise','#approach','#contact'])
})
