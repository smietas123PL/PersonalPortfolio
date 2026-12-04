import assert from 'node:assert/strict'
import { readFileSync,existsSync } from 'node:fs'
for(const language of ['pl','en']){
 const html=readFileSync('dist/'+language+'/index.html','utf8')
 assert.ok(html.includes('data-prerendered="true"'))
 assert.match(html,/<h1(?:\s[^>]*)?>[\s\S]*?<\/h1>/)
 assert.match(html,/id="main-content"/)
 assert.ok(!/<h1[^>]*opacity:\s*0(?:;|")/.test(html))
 console.log('PASS prerendered /'+language+'/')
}
assert.ok(!existsSync('dist/.vite')&&!existsSync('dist/entry-server.js')&&!existsSync('.pb4-ssg'))
console.log('PASS server bundle isolation')
