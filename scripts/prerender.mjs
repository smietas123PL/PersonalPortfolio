import { readFileSync,writeFileSync,existsSync,rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { render } from '../.pb4-ssg/entry-server.js'
const dist=resolve('dist')
const manifest=JSON.parse(readFileSync(resolve(dist,'.vite/manifest.json'),'utf8'))
const clientFiles=new Set(Object.values(manifest).flatMap(entry=>[entry.file,...(entry.assets||[]),...(entry.css||[])]))
const year=new Date().getUTCFullYear()
for(const language of ['pl','en']){
  const file=resolve(dist,language,'index.html')
  let html=readFileSync(file,'utf8')
  const markup=render(language,year)
  if(!/<h1(?:\s|>)/.test(markup)||!markup.includes('id="main-content"'))throw Error('Missing prerendered content '+language)
  for(const [,asset] of markup.matchAll(/(?:src|href)="\/(assets\/[^"?#]+)"/g)){
    if(!clientFiles.has(asset)||!existsSync(resolve(dist,asset)))throw Error('SSR/client asset mismatch: '+asset)
  }
  if(!html.includes('<div id="root"></div>'))throw Error('Missing root placeholder '+language)
  html=html.replace('<div id="root"></div>',()=>`<div id="root" data-prerendered="true" data-build-year="${year}">${markup}</div>`)
  writeFileSync(file,html)
  console.log('PASS SSG /'+language+'/')
}
rmSync(resolve(dist,'.vite'),{recursive:true,force:true})
rmSync(resolve('.pb4-ssg'),{recursive:true,force:true})
