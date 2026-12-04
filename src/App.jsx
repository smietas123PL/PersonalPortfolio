import { useCallback, useRef, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { copy } from './content'
import { Navbar } from './components/Navbar'
import { MenuOverlay } from './components/MenuOverlay'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Expertise } from './sections/Expertise'
import { Proof } from './sections/Proof'
import { Approach } from './sections/Approach'
import { Contact } from './sections/Contact'

export default function App({ language = 'pl', buildYear = new Date().getFullYear() }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const text = copy[language] || copy.pl
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">{text.nav.skip}</a>

      <Navbar
        ref={menuButtonRef}
        language={language}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        text={text.nav}
      />

      <MenuOverlay
        open={menuOpen}
        onClose={closeMenu}
        text={text.nav}
        triggerRef={menuButtonRef}
      />

      <main
        id="main-content"
        tabIndex="-1"
        inert={menuOpen ? true : undefined}
        aria-hidden={menuOpen ? 'true' : undefined}
      >
        <Hero text={text.hero} />
        <About text={text.intro} />
        <Expertise text={text.expertise} />
        <Proof text={text.proof} />
        <Approach text={text.approach} />
      </main>

      <div inert={menuOpen ? true : undefined} aria-hidden={menuOpen ? 'true' : undefined}>
        <Contact text={text.contact} buildYear={buildYear} />
      </div>
    </MotionConfig>
  )
}
