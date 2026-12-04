export const insightBases=Object.freeze({pl:'/pl/artykuly/',en:'/en/insights/'})
export const insightLabels=Object.freeze({
 pl:{title:'Artykuły',description:'Perspektywa biznesowa na strategię, przywództwo i technologię.',latest:'Najnowsze artykuły',more:'Zobacz wszystkie artykuły',read:'Czytaj artykuł',back:'Wszystkie artykuły',resources:'Materiały do pobrania',share:'Udostępnij na LinkedIn',discussion:'Dyskusja na LinkedIn',published:'Opublikowano',updated:'Aktualizacja',author:'Autor',caption:'Artykuły i analizy'},
 en:{title:'Insights',description:'A business perspective on strategy, leadership and technology.',latest:'Latest insights',more:'Explore all insights',read:'Read article',back:'All insights',resources:'Resources',share:'Share on LinkedIn',discussion:'Discussion on LinkedIn',published:'Published',updated:'Updated',author:'Author',caption:'Articles and perspectives'}
})
export function articlePath(article,language){return insightBases[language]+article.locales[language].slug+'/'}
export function articleRoutes(articles){
 if(!articles.length)return []
 const routes=[]
 for(const language of ['pl','en']){
  const other=language==='pl'?'en':'pl',base=insightBases[language],label=insightLabels[language]
  routes.push({id:'insights-'+language,language,path:base,file:base.slice(1)+'index.html',partner:'insights-'+other,layout:'insights',title:label.title,description:label.description})
  for(const a of articles){
   const path=articlePath(a,language),loc=a.locales[language]
   routes.push({id:'article-'+a.id+'-'+language,language,path,file:path.slice(1)+'index.html',partner:'article-'+a.id+'-'+other,layout:'article',articleId:a.id,title:loc.title,description:loc.description})
  }
 }
 return routes
}
export const assetUrl=(article,asset)=>'/media/articles/'+article.id+'/'+asset.path
