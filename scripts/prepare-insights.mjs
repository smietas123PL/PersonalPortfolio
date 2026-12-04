import { loadArticles,warsawDate } from './content-registry.mjs'
import { mkdirSync,writeFileSync,readFileSync,existsSync,lstatSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { resolve } from 'node:path'
const root=resolve('content/articles')
const rows=loadArticles(root,{buildDate:warsawDate()})
const approvalPath=resolve('content/asset-approvals.json')
let approvals={}
if(existsSync(approvalPath)){
 const st=lstatSync(approvalPath)
 if(!st.isFile()||st.isSymbolicLink())throw Error('Invalid asset approval ledger')
 approvals=JSON.parse(readFileSync(approvalPath,'utf8'))
}
for(const row of rows){
 for(const asset of row.assets){
  const key=row.metadata.id+'/'+asset.path
  const sha256=createHash('sha256').update(readFileSync(resolve(root,key))).digest('hex')
  const review=approvals[key]
  if(!review||review.sha256!==sha256||review.reviewed!==true||typeof review.reviewedBy!=='string'||!review.reviewedBy.trim())throw Error('Missing matching asset review: '+key)
 }
}
mkdirSync('src/generated',{recursive:true})
mkdirSync('.pb4-content',{recursive:true})
writeFileSync('src/generated/articles.mjs','export const articles='+JSON.stringify(rows.map(r=>r.metadata))+'\n')
writeFileSync('.pb4-content/articles.json',JSON.stringify(rows))
console.log('PASS prepared '+rows.length+' published bilingual pairs; all listed assets have matching review records')
