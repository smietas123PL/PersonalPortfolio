import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {inspectDist} from './check-dist.mjs';
function fixture(t) {
 const dir=mkdtempSync(join(tmpdir(),'pb4-dist-'));t.after(()=>rmSync(dir,{recursive:true,force:true}));
 for(const sub of ['pl','en','assets'])mkdirSync(join(dir,sub));
 writeFileSync(join(dir,'index.html'),'<html lang="pl"><head><title>Home</title></head></html>');
 for(const lang of ['pl','en'])writeFileSync(join(dir,lang,'index.html'),'<html lang="'+lang+'"><head><title>Home</title><link rel="canonical" href="https://gregcieslik.pl/'+lang+'/"><script src="/assets/index.js"></script></head><body><div id="root"></div></body></html>');
 for(const path of ['robots.txt','sitemap.xml','favicon.svg','assets/index.js'])writeFileSync(join(dir,path),'fixture');
 return dir;
}
test('synthetic baseline output passes',t=>assert.ok(inspectDist(fixture(t)).every(c=>c.status==='PASS')));
test('missing bundle fails',t=>{const d=fixture(t);rmSync(join(d,'assets/index.js'));assert.ok(inspectDist(d).some(c=>c.id==='en/index.html:bundle'&&c.status==='FAIL'));});
test('missing English page fails',t=>{const d=fixture(t);rmSync(join(d,'en/index.html'));assert.ok(inspectDist(d).some(c=>c.id==='en/index.html:exists'&&c.status==='FAIL'));});
