import { SectionHeader } from '../components/SectionHeader'
export function ValueFramework({text,actions}){
 return <div className="value-framework">
  <section className="framework-overview" aria-labelledby="framework-overview-title"><div className="section-inner">
   <h2 id="framework-overview-title">{text.overview}</h2><p>{text.summary}</p>
   <nav className="framework-map" aria-label={text.overview}>{text.layers.map((layer,i)=><a key={layer.id} href={'#'+layer.id} className="framework-map-link"><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><strong>{layer.title}</strong><span>{layer.question}</span></a>)}</nav>
  </div></section>
  {text.layers.map((layer,i)=><section key={layer.id} className={'framework-layer framework-'+layer.id} id={layer.id}><div className="section-inner">
   <SectionHeader kicker={String(i+1).padStart(2,'0')+' / '+layer.question} title={layer.title} inverted={layer.id==='lifecycle'}/>
   <p className="framework-layer-intro">{layer.intro}</p>
   <ol className="framework-grid">{layer.items.map((item,index)=><li className="framework-item" key={item.id} data-framework-id={item.id}><span className="framework-index" aria-hidden="true">{String(index+1).padStart(2,'0')}</span><h3>{item.title}</h3><p>{item.description}</p>{item.indicator&&<p className="framework-indicator"><strong>{text.exampleLabel}</strong>{item.indicator}</p>}</li>)}</ol>
   {i===text.layers.length-1&&actions}
  </div></section>)}
 </div>
}
