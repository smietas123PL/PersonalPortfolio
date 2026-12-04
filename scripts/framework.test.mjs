import test from 'node:test'
import assert from 'node:assert/strict'
import {frameworkCopy} from '../src/framework-copy.mjs'
const expected={
 principles:['business-first','people-matter','technology-enabler','evidence-based','ownership','continuous-improvement'],
 lifecycle:['understand','prioritise','design','execute','measure','improve'],
 dimensions:['financial','operational','risk-resilience','people','strategic','innovation']
}
test('approved 3 x 6 framework structure and order, bilingual parity',()=>{
 for(const lang of ['pl','en']){
  const data=frameworkCopy[lang]
  assert.deepEqual(data.layers.map(x=>x.id),Object.keys(expected))
  for(const layer of data.layers){
   assert.deepEqual(layer.items.map(x=>x.id),expected[layer.id])
   for(const item of layer.items){assert.ok(item.title.trim()&&item.description.trim());assert.equal(Boolean(item.indicator),layer.id==='dimensions')}
  }
 }
})
test('approved English labels preserved exactly',()=>{
 assert.deepEqual(frameworkCopy.en.layers.map(x=>x.title),['Leadership Principles','Value Creation Lifecycle','Business Value Dimensions'])
 assert.deepEqual(frameworkCopy.en.layers[0].items.map(x=>x.title),['Business First','People Matter','Technology as an Enabler','Evidence-Based Decisions','Ownership & Accountability','Continuous Improvement'])
 assert.deepEqual(frameworkCopy.en.layers[1].items.map(x=>x.title),['Understand','Prioritise','Design','Execute','Measure','Improve'])
 assert.deepEqual(frameworkCopy.en.layers[2].items.map(x=>x.title),['Financial','Operational','Risk & Resilience','People','Strategic','Innovation'])
})
