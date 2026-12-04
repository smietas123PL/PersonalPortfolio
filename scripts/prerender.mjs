import { readFileSync,writeFileSync,existsSync,rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { render } from '../.pb4-ssg/entry-server.js'
import { routes,sitemap,absolute,canonicalOrigin } from '../src/routes/registry.mjs'
const dist=resolve('dist')
const manifest=JSON.parse(readFileSync(resolve(dist,'.vite/manifest.json'),'utf8'))
const clientFiles=new Set(Object.values(manifest).flatMap(entry=>[entry.file,...(entry.assets||[]),...(entry.css||[])]))
const year=new Date().getUTCFullYear()
for(const route of routes){
  const language=route.language
  const file=resolve(dist,route.file)
  let html=readFileSync(file,'utf8')
  const markup=render(language,year)
  if(!/<h1(?:\s|>)/.test(markup)||!markup.includes('id="main-content"'))throw Error('Missing prerendered content '+language)
  for(const [,asset] of markup.matchAll(/(?:src|href)="\/(assets\/[^"?#]+)"/g)){
    if(!clientFiles.has(asset)||!existsSync(resolve(dist,asset)))throw Error('SSR/client asset mismatch: '+asset)
  }
  if(!html.includes('<div id="root"></div>'))throw Error('Missing root placeholder '+language)
  html=html.replace('<div id="root"></div>',()=>`<div id="root" data-prerendered="true" data-build-year="${year}">${markup}</div>`)
  if(!html.includes('rel="canonical" href="'+absolute(route.path)+'"'))throw Error('canonical mismatch '+route.id)
  writeFileSync(file,html)
  console.log('PASS SSG /'+language+'/')
}
writeFileSync(resolve(dist,'sitemap.xml'),sitemap())
const robots=readFileSync(resolve('public/robots.txt'),'utf8').replaceAll('https://www.gregcieslik.pl',canonicalOrigin)
writeFileSync(resolve(dist,'robots.txt'),robots)
writeFileSync(resolve(dist,'404.html'),'<!doctype html><html lang="pl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404 — Nie znaleziono / Not found</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><style>body{font-family:system-ui,sans-serif;color:#0a0a0a;background:#fff;margin:0;padding:clamp(1rem,5vw,4rem)}main{max-width:45rem;margin:10vh auto}a{display:inline-block;margin:.5rem 1rem .5rem 0;color:inherit;text-underline-offset:.25em}a:focus-visible{outline:3px solid currentColor;outline-offset:4px}</style></head><body><main><p>Grzegorz Cieślik</p><h1>404 — Nie znaleziono strony</h1><p lang="en">Page not found.</p><p><a href="/pl/">Strona główna</a><a href="/en/" lang="en">Home</a></p></main></body></html>')
rmSync(resolve(dist,'.vite'),{recursive:true,force:true})
rmSync(resolve('.pb4-ssg'),{recursive:true,force:true})
