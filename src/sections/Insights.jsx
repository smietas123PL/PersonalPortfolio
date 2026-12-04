import { articles } from '../generated/articles.mjs'
import { articlePath,assetUrl,insightLabels } from '../routes/insights.mjs'
import { absolute } from '../routes/registry.mjs'
import { SectionHeader } from '../components/SectionHeader'

function ArticleCard({article,language}){
 const loc=article.locales[language],label=insightLabels[language]
 return <article className="insight-card">
  {article.cover&&<a href={articlePath(article,language)} tabIndex={-1} aria-hidden="true"><img src={assetUrl(article,article.cover)} alt="" loading="lazy" decoding="async" className="insight-cover"/></a>}
  <div className="insight-card-copy"><time dateTime={article.publishedAt}>{article.publishedAt}</time>
   <h3><a href={articlePath(article,language)}>{loc.title}</a></h3><p>{loc.excerpt}</p>
   <a className="insight-read" href={articlePath(article,language)} aria-label={label.read+': '+loc.title}>{label.read} <span aria-hidden="true">↗</span></a>
  </div>
 </article>
}
export function InsightsList({language,latest=false,href}){
 if(!articles.length)return null
 const label=insightLabels[language],items=latest?articles.slice(0,3):articles
 return <section className={'insights-section'+(latest?' insights-latest':'')} id={latest?'latest-insights':'insights-list'}><div className="section-inner">
  <SectionHeader kicker={label.caption} title={latest?label.latest:label.title}/>
  <div className="insights-grid">{items.map(article=><ArticleCard key={article.id} article={article} language={language}/>)}</div>
  {latest&&<div className="page-actions"><a className="page-action" href={href}>{label.more} <span aria-hidden="true">↗</span></a></div>}
 </div></section>
}
export function ArticlePage({route,html}){
 const article=articles.find(a=>a.id===route.articleId)
 if(!article||typeof html!=='string')throw Error('Missing validated article')
 const lang=route.language,loc=article.locales[lang],label=insightLabels[lang]
 const back=lang==='pl'?'/pl/artykuly/':'/en/insights/'
 return <article className="editorial-article" id="top">
  <header className="article-heading"><a className="article-back" href={back}>← {label.back}</a>
   <p className="section-kicker">{label.title}</p><h1>{loc.title}</h1>
   <p className="article-byline">{label.author}: Grzegorz Cieślik · {label.published}: <time dateTime={article.publishedAt}>{article.publishedAt}</time>{article.updatedAt&&article.updatedAt!==article.publishedAt&&<> · {label.updated}: <time dateTime={article.updatedAt}>{article.updatedAt}</time></>}</p>
  </header>
  {article.cover&&<figure className="article-cover"><img src={assetUrl(article,article.cover)} alt={article.cover.alt[lang]} decoding="async"/>{article.cover.caption?.[lang]&&<figcaption>{article.cover.caption[lang]}</figcaption>}</figure>}
  <div className="article-body" dangerouslySetInnerHTML={{__html:html}}/>
  {article.resources?.length>0&&<section className="article-resources"><h2>{label.resources}</h2><ul>{article.resources.map(asset=><li key={asset.path}><a href={assetUrl(article,asset)} download>{asset.label[lang]}</a>{asset.description?.[lang]&&<p>{asset.description[lang]}</p>}</li>)}</ul></section>}
  <footer className="article-actions"><a className="page-action" href={back}>{label.back}</a><a className="page-action" href={'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(absolute(route.path))} target="_blank" rel="noopener noreferrer">{label.share} ↗</a>{article.linkedinUrl&&<a className="page-action" href={article.linkedinUrl} target="_blank" rel="noopener noreferrer">{label.discussion} ↗</a>}</footer>
 </article>
}
