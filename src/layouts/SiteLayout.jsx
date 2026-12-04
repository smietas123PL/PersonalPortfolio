import { useCallback, useRef, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Navbar } from '../components/Navbar'
import { MenuOverlay } from '../components/MenuOverlay'

/** Shared site chrome; page-specific content belongs to the caller. */
export function SiteLayout({route, language, navigation, children, footer}) {
  const [menuOpen,setMenuOpen]=useState(false)
  const menuButtonRef=useRef(null)
  const closeMenu=useCallback(()=>setMenuOpen(false),[])
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content" inert={menuOpen?true:undefined}>{navigation.skip}</a>
      <Navbar ref={menuButtonRef} route={route} language={language} menuOpen={menuOpen}
        setMenuOpen={setMenuOpen} text={navigation}/>
      <MenuOverlay open={menuOpen} onClose={closeMenu}
        text={navigation} triggerRef={menuButtonRef} route={route}/>
      <main id="main-content" tabIndex="-1" inert={menuOpen?true:undefined}
        aria-hidden={menuOpen?'true':undefined}>
        {children}
      </main>
      <div inert={menuOpen?true:undefined} aria-hidden={menuOpen?'true':undefined}>
        {footer}
      </div>
    </MotionConfig>
  )
}
