import { existsSync, lstatSync, readFileSync, readdirSync } from 'node:fs'
import { resolve, extname, join } from 'node:path'
import MarkdownIt from 'markdown-it'

const langs=['pl','en']
const slugPattern=/^[a-z0-9]+(?:-[a-z0-9]+)*$/
const segmentPattern=/^[A-Za-z0-9][A-Za-z0-9._-]*$/
const md=new MarkdownIt({html:true,linkify:false,typographer:false})
// Tokenize every destination, including forbidden schemes. Render only after
// validating ALL tokens; raw HTML never reaches the renderer.
md.validateLink=()=>true
const escapeHtml=md.utils.escapeHtml
const originalImage=md.renderer.rules.image
md.renderer.rules.image=(tokens,index,options,env,self)=>{
 const token=tokens[index]
 const image=originalImage(tokens,index,options,env,self)
 const caption=token.meta?.caption
 return image+(caption?'<span class="article-image-caption">'+escapeHtml(caption)+'</span>':'')
}
md.renderer.rules.table_open=()=>'<div class="article-table-scroll" tabindex="0"><table>\\n'
md.renderer.rules.table_close=()=>'</table></div>\\n'
const fail=message=>{throw new Error(message)}
const required=(ok,message)=>{if(!ok)fail(message)}
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
const nonempty=x=>typeof x==='string'&&x.trim().length>0
const checkKeys=(obj,keys,context)=>{
 required(plain(obj),context+' must be an object')
 for(const key of Object.keys(obj))required(keys.includes(key),context+' unknown field '+key)
}
export function warsawDate(now=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(x=>[x.type,x.value]))
 return parts.year+'-'+parts.month+'-'+parts.day
}
function date(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false
 const d=new Date(value+'T00:00:00Z')
 return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value
}
function bilingual(value,context,allowEmpty=false){
 checkKeys(value,langs,context)
 for(const lang of langs)required(typeof value[lang]==='string'&&(allowEmpty||nonempty(value[lang])),context+' missing '+lang)
}
function safeFile(root,path,folder){
 required(typeof path==='string'&&path.startsWith(folder+'/'),'Invalid '+folder+' path')
 const parts=path.split('/')
 required(parts.every(x=>segmentPattern.test(x)&&x!=='.'&&x!=='..'&&!x.includes('..')),'Unsafe path segment')
 let full=root
 for(let i=0;i<parts.length;i++){
  full=join(full,parts[i]);const s=lstatSync(full)
  required(!s.isSymbolicLink(),'Symlink not allowed')
  required(i===parts.length-1?s.isFile():s.isDirectory(),'Unexpected path type')
 }
 return full
}
const begins=(b,hex)=>b.subarray(0,hex.length/2).toString('hex')===hex
function mediaCheck(full,kind){
 const ext=extname(full).toLowerCase(),st=lstatSync(full)
 required(st.size>0&&st.size<=(kind==='media'?5:20)*1024*1024,'Asset size outside approved limit')
 const b=readFileSync(full)
 if(kind==='media'){
  const ok=ext==='.png'?begins(b,'89504e470d0a1a0a'):['.jpg','.jpeg'].includes(ext)?begins(b,'ffd8ff'):ext==='.webp'?b.subarray(0,4).toString()==='RIFF'&&b.subarray(8,12).toString()==='WEBP':ext==='.avif'?b.subarray(4,8).toString()==='ftyp'&&/avif|avis/.test(b.subarray(8,64).toString('ascii')):false
  required(ok,'Unsupported image or invalid signature; SVG needs separate trusted review')
 }else{
  if(ext==='.pdf')required(begins(b,'255044462d'),'Invalid PDF signature')
  else if(['.docx','.xlsx','.pptx'].includes(ext)){
   required(begins(b,'504b0304'),'Invalid Office archive signature')
   // Structural triage, NOT a complete Office or malware inspection.
   const s=b.toString('latin1')
   const prefix={'.docx':'word/','.xlsx':'xl/','.pptx':'ppt/'}[ext]
   required(s.includes('[Content_Types].xml')&&s.includes(prefix),'Unexpected Office archive type')
   required(!/vbaProject\.bin|activeX\/|embeddings\//i.test(s),'Active Office content not allowed')
  }else if(['.txt','.csv'].includes(ext)){
   try{new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{fail('Text resource must be UTF-8')}
   required(!b.includes(0),'Binary text resource')
  }else fail('Unsupported resource extension')
 }
}
function allowedLink(value){
 if(typeof value!=='string'||/[\u0000-\u0020\u007f]/.test(value)||/%0[ad]/i.test(value))return false
 try{const u=new URL(value);return (['https:','http:'].includes(u.protocol)&&!!u.hostname&&!u.username&&!u.password)||(u.protocol==='mailto:'&&u.pathname.includes('@')&&!u.hash)}catch{return false}
}
function validatedMarkdown(source,article,lang,images){
 required(nonempty(source),'Empty Markdown body')
 const tokens=md.parse(source,{})
 const visit=items=>{
  for(const token of items){
   required(!['html_inline','html_block'].includes(token.type),'Raw HTML is forbidden')
   if(token.type==='heading_open'&&token.tag==='h1')token.tag='h2'
   if(token.type==='heading_close'&&token.tag==='h1')token.tag='h2'
   if(token.type==='link_open')required(allowedLink(token.attrGet('href')),'Unsafe Markdown link')
   if(token.type==='image'){
    const path=token.attrGet('src'),asset=images.get(path)
    required(!!asset,'Unregistered or remote Markdown image')
    required(token.content===asset.alt[lang],'Image alt must match localized metadata')
    token.attrSet('src','/media/articles/'+article.id+'/'+path)
    token.attrSet('loading','lazy')
    token.attrSet('decoding','async')
    token.meta={caption:asset.caption?.[lang]}
   }
   if(token.children)visit(token.children)
  }
 }
 visit(tokens)
 return md.renderer.render(tokens,md.options,{})
}
export function loadArticles(root,{buildDate=warsawDate()}={}){
 required(date(buildDate),'Invalid explicit build date')
 if(!existsSync(root))return []
 const rootStat=lstatSync(root)
 required(rootStat.isDirectory()&&!rootStat.isSymbolicLink(),'Invalid articles directory')
 const result=[],ids=new Set(),slugs={pl:new Set(),en:new Set()}
 for(const dir of readdirSync(root,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
  if(dir.name==='.gitkeep'&&dir.isFile())continue
  required(dir.isDirectory()&&!dir.isSymbolicLink()&&slugPattern.test(dir.name),'Invalid article directory')
  const base=resolve(root,dir.name)
  const metadata=join(base,'article.json'),metaStat=lstatSync(metadata)
  required(metaStat.isFile()&&!metaStat.isSymbolicLink(),'Invalid metadata file')
  const article=JSON.parse(readFileSync(metadata,'utf8'))
  checkKeys(article,['schemaVersion','id','status','publishedAt','updatedAt','locales','cover','media','resources','linkedinUrl'],'article')
  required(article.schemaVersion===1&&article.id===dir.name&&slugPattern.test(article.id),'Invalid schema version/id')
  required(!ids.has(article.id.toLowerCase()),'Duplicate article id');ids.add(article.id.toLowerCase())
  required(['draft','published'].includes(article.status),'Invalid publication status')
  if(article.status==='draft')continue // no read/render/copy of draft bodies or assets
  required(date(article.publishedAt)&&article.publishedAt<=buildDate,'Invalid or future publication date')
  if(article.updatedAt!==undefined)required(date(article.updatedAt)&&article.updatedAt>=article.publishedAt&&article.updatedAt<=buildDate,'Invalid update date')
  if(article.linkedinUrl!==undefined){required(allowedLink(article.linkedinUrl),'Invalid LinkedIn URL');const url=new URL(article.linkedinUrl);required(url.protocol==='https:'&&['linkedin.com','www.linkedin.com'].includes(url.hostname),'Invalid LinkedIn host')}
  const paths=new Set(),images=new Map(),assets=[]
  const acceptAsset=(asset,kind)=>{
   checkKeys(asset,kind==='media'?['path','alt','caption']:['path','label','description'],kind)
   required(typeof asset.path==='string','Missing asset path')
   const key=asset.path.toLowerCase();required(!paths.has(key),'Duplicate or case-colliding asset path');paths.add(key)
   const full=safeFile(base,asset.path,kind==='media'?'media':'resources')
   if(kind==='media'){bilingual(asset.alt,'image alt',true);if(asset.caption!==undefined)bilingual(asset.caption,'caption');images.set(asset.path,asset)}
   else{bilingual(asset.label,'resource label');if(asset.description!==undefined)bilingual(asset.description,'resource description')}
   mediaCheck(full,kind)
   assets.push({path:asset.path,kind}) // no source path in public manifest
  }
  if(article.cover!==undefined)acceptAsset(article.cover,'media')
  for(const [key,kind] of [['media','media'],['resources','resource']]){
   const values=article[key]??[];required(Array.isArray(values),key+' must be an array')
   for(const asset of values)acceptAsset(asset,kind)
  }
  checkKeys(article.locales,langs,'locales')
  const rendered={}
  for(const lang of langs){
   const locale=article.locales[lang]
   checkKeys(locale,['slug','title','description','excerpt','body'],lang)
   required(typeof locale.slug==='string'&&slugPattern.test(locale.slug),'Invalid slug '+lang)
   required(!slugs[lang].has(locale.slug.toLowerCase()),'Duplicate localized slug');slugs[lang].add(locale.slug.toLowerCase())
   for(const key of ['title','description','excerpt'])required(nonempty(locale[key]),'Missing '+lang+' '+key)
   required(locale.body===lang+'.md','Invalid body path '+lang)
   const file=join(base,locale.body),st=lstatSync(file)
   required(st.isFile()&&!st.isSymbolicLink()&&st.size<=1024*1024,'Unsafe or oversized Markdown body')
   let source;try{source=new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(file))}catch{fail('Body must be UTF-8')}
   rendered[lang]=validatedMarkdown(source,article,lang,images)
  }
  result.push({metadata:article,html:rendered,assets})
 }
 return result.sort((a,b)=>b.metadata.publishedAt.localeCompare(a.metadata.publishedAt)||a.metadata.id.localeCompare(b.metadata.id))
}
