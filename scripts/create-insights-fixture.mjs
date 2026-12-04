import {mkdirSync,writeFileSync,existsSync,rmSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {createHash} from 'node:crypto'
if(process.env.PB4_ISOLATED_FIXTURE!=='1'||process.env.VERCEL||!process.env.RUNNER_TEMP||!process.cwd().startsWith(resolve(process.env.RUNNER_TEMP)+'/pb4-fixture-')||existsSync('.git'))throw Error('Fixtures allowed only in isolated CI archive')
rmSync('content/articles',{recursive:true,force:true})
rmSync('content/asset-approvals.json',{force:true})
const approvals={}
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=','base64')
const add=(id,date,cover=false)=>{
 const base=resolve('content/articles',id)
 mkdirSync(join(base,'media'),{recursive:true});mkdirSync(join(base,'resources'),{recursive:true})
 const metadata={schemaVersion:1,id,status:'published',publishedAt:date,locales:{pl:{slug:id+'-pl',title:'Fixture '+id+' PL',description:'Test PL '+id,excerpt:'Fragment PL',body:'pl.md'},en:{slug:id+'-en',title:'Fixture '+id+' EN',description:'Test EN '+id,excerpt:'Excerpt EN',body:'en.md'}}}
 const asset=(path,bytes)=>{writeFileSync(join(base,path),bytes);approvals[id+'/'+path]={sha256:createHash('sha256').update(bytes).digest('hex'),reviewed:true,reviewedBy:'isolated synthetic fixture only'}}
 if(cover){
  metadata.cover={path:'media/cover.png',alt:{pl:'Okładka',en:'Cover'},caption:{pl:'Podpis okładki',en:'Cover caption'}}
  metadata.media=[{path:'media/chart.png',alt:{pl:'Wykres',en:'Chart'},caption:{pl:'Podpis wykresu',en:'Chart caption'}}]
  metadata.resources=[{path:'resources/sample.txt',label:{pl:'Materiał',en:'Resource'}}]
  asset('media/cover.png',png);asset('media/chart.png',png);asset('resources/sample.txt',Buffer.from('Fixture resource bytes\n'))
  writeFileSync(join(base,'media/unlisted.png'),png)
 }
 writeFileSync(join(base,'article.json'),JSON.stringify(metadata))
 for(const lang of ['pl','en'])writeFileSync(join(base,lang+'.md'),'## '+(lang==='pl'?'Treść próbna':'Fixture heading')+'\n\nPB4-BODY-ONLY-'+id+'-'+lang+' **bold**.\n\n> Quoted text\n\n- Item one\n- Item two\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n[Reference](https://example.com)\n\n```text\ncode sample\n```\n'+(cover?'\n!['+(lang==='pl'?'Wykres':'Chart')+'](media/chart.png)\n':''))
}
add('sample-z','2026-01-02');add('sample-a','2026-01-02');add('sample-old','2026-01-01');add('sample-new','2026-01-03',true)
const draft=resolve('content/articles/never-publish');mkdirSync(draft,{recursive:true})
writeFileSync(join(draft,'article.json'),JSON.stringify({schemaVersion:1,id:'never-publish',status:'draft'}))
writeFileSync(join(draft,'pl.md'),'PB4-PRIVATE-DRAFT-MARKER')
writeFileSync('content/asset-approvals.json',JSON.stringify(approvals))
console.log('PASS isolated fixtures created')
