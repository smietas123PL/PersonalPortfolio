import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {indexableRoutes,gateway,homeFor,partnerFor,absolute,canonicalOrigin,sitemap} from '../src/routes/registry.mjs'
const dist=resolve('dist'),titles=new Set(),descriptions=new Set()
function attributes(tag){
 return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*["']([^"']*)["']/g)].map(m=>[m[1],m[2]]))
}
function value(tags,key,name,field='content'){
 const matches=tags.filter(t=>t[key]===name)
 assert.equal(matches.length,1,'Expected one '+name)
 assert.ok(matches[0][field]?.trim(),'Missing value '+name)
 return matches[0][field]
}
for(const route of indexableRoutes){
 const html=readFileSync(join(dist,route.file),'utf8'),head=html.split('</head>')[0]
 const tags=[...head.matchAll(/<(?:meta|link)\b[^>]*>/gi)].map(m=>attributes(m[0]))
 const title=[...head.matchAll(/<title>([^<]+)<\/title>/gi)]
 assert.equal(title.length,1)
 assert.ok(!titles.has(title[0][1]),'Duplicate title '+route.path);titles.add(title[0][1])
 const description=value(tags,'name','description')
 assert.ok(!descriptions.has(description),'Duplicate description '+route.path);descriptions.add(description)
 assert.equal(value(tags,'rel','canonical','href'),absolute(route.path))
 assert.equal(value(tags,'property','og:url'),absolute(route.path))
 for(const key of ['og:title','og:description','og:type','og:image:alt'])value(tags,'property',key)
 const image=new URL(value(tags,'property','og:image'))
 assert.equal(image.origin,canonicalOrigin);assert.ok(existsSync(join(dist,image.pathname.slice(1))),'Missing OG asset')
 for(const key of ['twitter:card','twitter:title','twitter:description','twitter:image'])value(tags,'name',key)
 const alt=tags.filter(t=>t.rel==='alternate')
 const pair=route===gateway?[homeFor('pl'),homeFor('en')]:[route,partnerFor(route)]
 assert.equal(alt.length,3)
 for(const p of pair)assert.equal(value(alt,'hreflang',p.language,'href'),absolute(p.path))
 assert.equal(value(alt,'hreflang','x-default','href'),absolute('/'))
 assert.match(value(tags,'name','robots'),/^index,\s*follow/)
 const schema=[...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
 assert.equal(schema.length,1)
 const data=JSON.parse(schema[0][1]);assert.equal(data['@context'],'https://schema.org');assert.equal(data.url,absolute(route.path))
 assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1)
 for(const [,tag] of html.matchAll(/(<(?:script|img|source|video|link)\b[^>]*>)/gi)){
  const a=attributes(tag),resource=a.src??(a.rel==='stylesheet'||a.rel==='modulepreload'||a.rel==='preload'?a.href:null)
  if(resource)assert.ok(resource.startsWith('/')&&!resource.startsWith('//')||resource.startsWith('data:image/'),'External runtime resource '+route.path)
 }
 console.log('PASS SEO '+route.path)
}
assert.equal(readFileSync(join(dist,'sitemap.xml'),'utf8'),sitemap())
assert.match(readFileSync(join(dist,'robots.txt'),'utf8'),/Sitemap:\s*https:\/\/gregcieslik\.pl\/sitemap\.xml/)
assert.ok(existsSync(join(dist,'fonts/inter-v4.1.woff2'))&&existsSync(join(dist,'fonts/OFL-Inter.txt')))
assert.equal(readFileSync(join(dist,'fonts/inter-v4.1.woff2')).subarray(0,4).toString(),'wOF2')
const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)])
for(const file of walk(dist).filter(f=>/\.(html|css)$/.test(f))){
 const content=readFileSync(file,'utf8')
 assert.ok(!/https?:\/\/fonts\.(googleapis|gstatic)\.com|googletagmanager\.com|google-analytics\.com|_vercel\/insights\/script/i.test(content),'External font or tracker '+file)
}
const config=JSON.parse(readFileSync('vercel.json','utf8')),csp=config.headers.find(r=>r.source==='/(.*)').headers.find(h=>h.key==='Content-Security-Policy').value
assert.ok(csp.includes("font-src 'self';")&&csp.includes("connect-src 'self';")&&csp.includes("script-src 'self';"))
assert.ok(!csp.includes('https://fonts.'))
for(const route of indexableRoutes.filter(r=>r!==gateway&&!['article','insights'].includes(r.layout)))assert.ok(config.redirects.some(r=>r.source===route.path.slice(0,-1)&&r.destination===route.path&&r.permanent===true),'Missing canonical redirect '+route.path)
console.log('PASS local fonts, SEO contract, static network policy and canonical redirects')
