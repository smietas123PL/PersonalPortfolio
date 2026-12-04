import test from 'node:test'
import assert from 'node:assert/strict'
import {articleRoutes,articlePath,assetUrl} from '../src/routes/insights.mjs'
const item={id:'example',locales:{pl:{slug:'przyklad',title:'PL',description:'PL'},en:{slug:'example',title:'EN',description:'EN'}}}
test('no articles means no public insights routes',()=>assert.deepEqual(articleRoutes([]),[]))
test('published pairs have independent slugs and reciprocal identifiers',()=>{
 const routes=articleRoutes([item])
 assert.equal(routes.length,4)
 assert.equal(articlePath(item,'pl'),'/pl/artykuly/przyklad/')
 assert.equal(articlePath(item,'en'),'/en/insights/example/')
 for(const r of routes){const partner=routes.find(p=>p.id===r.partner);assert.equal(partner.partner,r.id);assert.notEqual(partner.language,r.language)}
 assert.equal(assetUrl(item,{path:'media/cover.webp'}),'/media/articles/example/media/cover.webp')
})
