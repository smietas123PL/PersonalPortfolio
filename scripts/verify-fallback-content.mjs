import assert from 'node:assert/strict'
import {existsSync,readdirSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
const marker=Buffer.from('PB4_RECOVERY_PRIVATE_FIXTURE_MARKER')
assert.ok(existsSync('content/articles/test-private/pl.md'),'fixture missing')
const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)])
const files=walk('dist')
assert.ok(files.length>0)
for(const file of files){
 assert.ok(!/(^|\/)\.env(?:\.|$)|\/content\/|\/media\/articles\/|\/artykuly\/|\/insights\//.test(file),'Unexpected output path')
 assert.ok(!readFileSync(file).includes(marker),'Fixture leaked to output')
}
const sitemap=readFileSync('dist/sitemap.xml','utf8')
assert.ok(!/insights|artykuly|test-private/.test(sitemap))
if(process.argv.includes('--http')){
 const origin='http://127.0.0.1:4174'
 for(const path of ['/pl/','/en/']){
  const r=await fetch(origin+path);assert.equal(r.status,200)
  assert.ok(!(await r.text()).includes(marker.toString()))
 }
 // Vite SPA fallback may answer unknown paths with HTML; require no fixture bytes,
 // not false claims of real hosted 404. Vercel HTTP status verified separately.
 for(const path of ['/content/articles/test-private/pl.md','/media/articles/test-private/resources/sample.txt','/en/insights/test-private/','/pl/artykuly/test-private/','/.env.local']){
  const r=await fetch(origin+path);assert.ok(!(await r.text()).includes(marker.toString()))
 }
 console.log('PASS legacy fallback HTTP fixture isolation')
}
console.log('PASS legacy fallback artifact and sitemap fixture isolation')
