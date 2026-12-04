import { loadArticles,warsawDate } from './content-registry.mjs'
const buildDate=warsawDate()
const articles=loadArticles('content/articles',{buildDate})
console.log('PASS content validation: '+articles.length+' complete published pairs; date '+buildDate)
if(process.argv.includes('--inactive')&&articles.length)throw Error('Article publication not active until WEB-IMP-05; no content copied')
