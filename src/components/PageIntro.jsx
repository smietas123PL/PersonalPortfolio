export function PageIntro({text}){
 return <section className="page-intro" id="top"><div className="section-inner">
  <p className="section-kicker">{text.kicker}</p><h1>{text.title}</h1><p className="page-lead">{text.lead}</p>
 </div></section>
}
