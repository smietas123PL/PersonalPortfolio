import { copy } from './content'
import { SiteLayout } from './layouts/SiteLayout'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Expertise } from './sections/Expertise'
import { Proof } from './sections/Proof'
import { Approach } from './sections/Approach'
import { Contact } from './sections/Contact'

export default function App({language='pl',buildYear=new Date().getFullYear()}) {
  const text=copy[language]||copy.pl
  return (
    <SiteLayout language={language} navigation={text.nav}
      footer={<Contact text={text.contact} buildYear={buildYear}/>}>
      <Hero text={text.hero}/>
      <About text={text.intro}/>
      <Expertise text={text.expertise}/>
      <Proof text={text.proof}/>
      <Approach text={text.approach}/>
    </SiteLayout>
  )
}
