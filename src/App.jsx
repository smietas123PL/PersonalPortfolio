import { copy, EMAIL, LINKEDIN_URL } from './content'
import { SiteLayout } from './layouts/SiteLayout'
import { SiteFooter } from './components/SiteFooter'
import { PageIntro } from './components/PageIntro'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Expertise } from './sections/Expertise'
import { Challenges } from './sections/Challenges'
import { homeCopy } from './home-copy.mjs'
import { identityCopy } from './identity-copy.mjs'
import { Approach } from './sections/Approach'
import { ValueFramework } from './sections/ValueFramework'
import { frameworkCopy } from './framework-copy.mjs'
import { Contact } from './sections/Contact'
import { InsightsList, ArticlePage } from './sections/Insights'
import { insightLabels } from './routes/insights.mjs'
import { PrivacyPage } from './sections/PrivacyPage'
import { routeFor } from './routes/registry.mjs'

const Actions=({children})=><div className="page-actions">{children}</div>
const Action=({href,children,external=false})=><a className="page-action" href={href} {...(external?{target:'_blank',rel:'noreferrer'}:{})}>{children}<span aria-hidden="true">↗</span></a>
export default function App({route,articleHtml,buildYear=new Date().getFullYear()}) {
 const language=route.language,text=copy[language],home=homeCopy[language],identity=identityCopy[language]
 const url=layout=>routeFor(language,layout).path
 const framework=frameworkCopy[language]
 const insights=routeFor(language,'insights')
 const label=insightLabels[language]
 const about={...text.intro,...home.intro}
 const contact={...text.contact,...home.contact,copyError:identity.contact.copyError}
 const detailed={...home.expertise,...identity.expertise,title:home.expertise.title,kicker:home.expertise.kicker,items:home.expertise.items.map((item,i)=>({...item,challenge:identity.expertise.details[i][0],outcome:identity.expertise.details[i][1]}))}
 let page
 switch(route.layout){
  case 'home':
   page=<><Hero language={language} text={home.hero} primaryHref={url('approach')}/><Challenges text={home.challenges}/>
    <About text={about} compact actions={<Actions><Action href={url('about')}>{identity.about.more}</Action></Actions>}/>
    <Expertise text={home.expertise} actions={<Actions><Action href={url('expertise')}>{identity.expertise.more}</Action></Actions>}/>
    <Approach text={home.approach} actions={<Actions><Action href={url('approach')}>{framework.more}</Action></Actions>}/>
    {insights&&<InsightsList language={language} latest href={insights.path}/>}
    <section id="contact" className="contact-teaser"><div className="section-inner"><p className="section-kicker">{contact.kicker}</p><h2>{contact.title}</h2><p>{contact.body}</p><Actions><Action href={url('contact')}>{identity.contact.more}</Action><Action href={'mailto:'+EMAIL}>{contact.write}</Action></Actions></div></section>
   </>;break
  case 'about':
   page=<><PageIntro text={identity.about}/><About text={about} actions={<Actions><Action href={url('expertise')}>{identity.about.expertise}</Action><Action href={LINKEDIN_URL} external>{identity.about.linkedin}</Action></Actions>}/></>;break
  case 'expertise':
   page=<><PageIntro text={identity.expertise}/><Expertise text={detailed} actions={<Actions><Action href={url('approach')}>{identity.expertise.approach}</Action><Action href={url('contact')}>{identity.contact.more}</Action></Actions>}/></>;break
  case 'approach':
   page=<><PageIntro text={framework}/><ValueFramework text={framework} actions={<Actions><Action href={url('expertise')}>{framework.back}</Action>{insights&&<Action href={insights.path}>{label.more}</Action>}<Action href={url('contact')}>{framework.contact}</Action></Actions>}/></>;break
  case 'insights':
   page=<><PageIntro text={{kicker:label.caption,title:label.title,lead:label.description}}/><InsightsList language={language}/></>;break
  case 'article':
   page=<ArticlePage route={route} html={articleHtml}/>;break
  case 'privacy':
   page=<PrivacyPage language={language}/>;break
  case 'contact':
   page=<><PageIntro text={identity.contact}/><Contact text={contact} standalone buildYear={buildYear}/></>;break
  default:throw Error('Unknown layout '+route.layout)
 }
 return <SiteLayout route={route} language={language} navigation={text.nav} footer={<SiteFooter route={route} text={text} buildYear={buildYear}/>}>{page}</SiteLayout>
}
