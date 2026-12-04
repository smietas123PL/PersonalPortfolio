import { readFileSync, existsSync } from 'node:fs';
import { resolve, relative, isAbsolute, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
export function inspectDist(root) {
  const checks=[];
  const check=(id,ok)=>checks.push({id,status:ok?'PASS':'FAIL'});
  for(const [route,lang] of [['index.html','pl'],['pl/index.html','pl'],['en/index.html','en']]) {
    const path=resolve(root,route);
    check(route+':exists',existsSync(path));
    if(!existsSync(path)) continue;
    const html=readFileSync(path,'utf8');
    check(route+':lang',new RegExp('<html\\b[^>]*\\blang=["\']'+lang+'["\']','i').test(html));
    check(route+':title',/<title>\s*[^<\s][^<]*<\/title>/i.test(html));
    if(route!=='index.html') {
      check(route+':root',/\bid=["']root["']/.test(html));
      check(route+':canonical',/<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=["']https:\/\//i.test(html));
      const scripts=[...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(m=>m[1]);
      check(route+':bundle',scripts.some(s=>s.startsWith('/assets/') && !s.includes('..') && existsSync(resolve(root,s.slice(1)))));
    }
    for (const m of html.matchAll(/\b(?:src|href)=["'](\/assets\/[^"'#?]+)["']/gi)) {
      const file=resolve(root,m[1].slice(1)), rel=relative(root,file);
      check(route+':asset',!isAbsolute(rel)&&rel!=='..'&&!rel.startsWith('..'+sep)&&existsSync(file));
    }
  }
  for(const file of ['robots.txt','sitemap.xml','favicon.svg']) check(file+':exists',existsSync(resolve(root,file)));
  return checks;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  try {const checks=inspectDist(resolve(process.argv[2]||'dist'));for(const c of checks)console.log(c.status+' '+c.id);process.exitCode=checks.every(c=>c.status==='PASS')?0:1;}
  catch {console.error('FAIL DIST: required output missing or unreadable');process.exitCode=1;}
}
