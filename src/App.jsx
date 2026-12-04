import { copy } from './content'
import { SiteLayout } from './layouts/SiteLayout'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Expertise } from './sections/Expertise'
import { Challenges } from './sections/Challenges'
import { homeCopy } from './home-copy.mjs'
import { Approach } from './sections/Approach'
import { Contact } from './sections/Contact'

export default function App({language='pl',buildYear=new Date().getFullYear()}) {
  const text=copy[language]||copy.pl
  const home=homeCopy[language]||homeCopy.pl
  return (
    <SiteLayout language={language} navigation={text.nav}
      footer={<Contact text={{...text.contact,...home.contact}} buildYear={buildYear}/>}>
      <Hero text={home.hero}/>
      <Challenges text={home.challenges}/>
      <About text={{...text.intro,...home.intro}}/>
      <Expertise text={home.expertise}/>
      <Approach text={home.approach}/>
    </SiteLayout>
  )
}
