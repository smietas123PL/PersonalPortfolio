import { SectionHeader } from '../components/SectionHeader'
export function Challenges({text}) {
 return <section className="challenge-section" id="challenges">
  <div className="section-inner">
   <SectionHeader kicker={text.kicker} title={text.title}/>
   <div className="challenge-grid">{text.items.map(([title,description],i)=><article className="challenge-card" key={title}>
    <span className="challenge-number" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
    <h3>{title}</h3><p>{description}</p>
   </article>)}</div>
  </div>
 </section>
}
