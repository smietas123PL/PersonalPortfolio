import { readFileSync } from 'node:fs';
const [file, language, profile]=process.argv.slice(2);
const r=JSON.parse(readFileSync(file,'utf8'));
if(r.runtimeError)throw Error('Lighthouse runtime error: '+(r.runtimeError.code||'unknown'));
const scores=Object.fromEntries(['performance','accessibility','best-practices','seo'].map(key=>{
  const score=r.categories?.[key]?.score;
  if(typeof score!=='number'||!Number.isFinite(score))throw Error('Missing score '+key);
  return [key,Math.round(score*100)];
}));
const audits=r.audits||{};
const metrics={};
for(const key of ['largest-contentful-paint','cumulative-layout-shift','total-blocking-time','first-contentful-paint','speed-index']){
 const n=audits[key]?.numericValue;
 if(typeof n!=='number'||!Number.isFinite(n))throw Error('Missing metric '+key);
 metrics[key]=Math.round(n*1000)/1000;
}
console.log('PB4-LIGHTHOUSE '+JSON.stringify({language,profile,version:r.lighthouseVersion,scores,metrics}));
