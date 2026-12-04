import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync,mkdirSync,writeFileSync,rmSync,symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { loadArticles,warsawDate } from './content-registry.mjs'
const buildDate='2026-12-04'
const root=t=>{const dir=mkdtempSync(join(tmpdir(),'pb4-content-'));t.after(()=>rmSync(dir,{recursive:true,force:true}));return dir}
const fixture=(dir,id='sample',update=x=>x,body='## Heading\n\nText with **emphasis** and [link](https://example.com).')=>{
 const base=join(dir,id);mkdirSync(base,{recursive:true})
 const m={schemaVersion:1,id,status:'published',publishedAt:'2026-12-01',locales:{pl:{slug:id+'-pl',title:'Tytuł',description:'Opis',excerpt:'Fragment',body:'pl.md'},en:{slug:id+'-en',title:'Title',description:'Description',excerpt:'Excerpt',body:'en.md'}}}
 const changed=update(m)||m
 writeFileSync(join(base,'article.json'),JSON.stringify(changed))
 for(const lang of ['pl','en'])writeFileSync(join(base,lang+'.md'),body)
 return base
}
const load=dir=>loadArticles(dir,{buildDate})
test('paired Markdown renders headings, tables and safe links',t=>{const dir=root(t);fixture(dir,'sample',x=>x,'## Heading\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n[Link](https://example.com)');const rows=load(dir);assert.equal(rows.length,1);assert.match(rows[0].html.pl,/<h2>Heading<\/h2>/);assert.match(rows[0].html.en,/<table>/);assert.match(rows[0].html.en,/href="https:\/\/example.com"/)})
test('draft excluded even if body absent',t=>{const dir=root(t);const base=fixture(dir,'draft',m=>{m.status='draft';delete m.locales});rmSync(join(base,'pl.md'));assert.deepEqual(load(dir),[])})
test('missing locale blocks publication',t=>{const dir=root(t);fixture(dir,'sample',m=>{delete m.locales.en});assert.throws(()=>load(dir),/en must be an object/)})
test('invalid slug blocked',t=>{const dir=root(t);fixture(dir,'sample',m=>{m.locales.pl.slug='../escape'});assert.throws(()=>load(dir),/Invalid slug/)})
test('duplicate localized slug blocked',t=>{const dir=root(t);fixture(dir,'one');fixture(dir,'two',m=>{m.locales.pl.slug='one-pl'});assert.throws(()=>load(dir),/Duplicate localized slug/)})
test('real calendar and future dates checked',t=>{const dir=root(t);fixture(dir,'one',m=>{m.publishedAt='2026-02-30'});assert.throws(()=>load(dir),/Invalid or future/);const other=root(t);fixture(other,'one',m=>{m.publishedAt='2026-12-05'});assert.throws(()=>load(other),/Invalid or future/)})
test('sort date descending and id ascending',t=>{const dir=root(t);fixture(dir,'z');fixture(dir,'a');fixture(dir,'new',m=>{m.publishedAt='2026-12-02'});assert.deepEqual(load(dir).map(x=>x.metadata.id),['new','a','z'])})
test('raw HTML and unsafe URI blocked; fenced code allowed',t=>{for(const body of ['<script>alert(1)</script>','[bad](javascript:alert%281%29)','![remote](https://example.com/x.png)']){const dir=root(t);fixture(dir,'one',x=>x,body);assert.throws(()=>load(dir),/Raw HTML|Unsafe Markdown link|Unregistered/)}const dir=root(t);fixture(dir,'one',x=>x,'```html\n<script>example</script>\n```');assert.match(load(dir)[0].html.en,/&lt;script&gt;/)})
test('traversal rejected before read',t=>{const dir=root(t);fixture(dir,'one',m=>{m.media=[{path:'media/../file.png',alt:{pl:'x',en:'x'}}]});assert.throws(()=>load(dir),/Unsafe path segment/)})
test('symlink rejected',t=>{const dir=root(t);const base=fixture(dir,'one',m=>{m.media=[{path:'media/a.png',alt:{pl:'x',en:'x'}}]});mkdirSync(join(base,'media'));writeFileSync(join(dir,'outside.png'),Buffer.from('89504e470d0a1a0a','hex'));symlinkSync(join(dir,'outside.png'),join(base,'media/a.png'));rmSync(join(dir,'outside.png'));assert.throws(()=>load(dir),/Symlink not allowed/)})
test('local image registration and signature',t=>{const dir=root(t);const base=fixture(dir,'one',m=>{m.media=[{path:'media/a.png',alt:{pl:'image',en:'image'}}]},'![image](media/a.png)');mkdirSync(join(base,'media'));writeFileSync(join(base,'media/a.png'),Buffer.from('89504e470d0a1a0a','hex'));assert.match(load(dir)[0].html.pl,/src="\/media\/articles\/one\/media\/a.png"/);writeFileSync(join(base,'media/a.png'),'not png');assert.throws(()=>load(dir),/invalid signature/)})
test('Warsaw build date explicit at UTC boundary',()=>assert.equal(warsawDate(new Date('2026-12-03T23:30:00Z')),'2026-12-04'))
