import { forwardRef } from 'react'
import { motion } from 'motion/react'
import { BrandMark, PlusIcon } from '../icons'
import { languages, homeFor, partnerFor, navigationFor } from '../routes/registry.mjs'

const ease = [0.16, 1, 0.3, 1]


export const Navbar = forwardRef(function Navbar(
  { route, language, menuOpen, setMenuOpen, text },
  menuButtonRef,
) {
  return (
    <motion.header
      className="navbar"
      inert={menuOpen?true:undefined}
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
    >
      <div className="nav-left">
        <a className="brand" href={homeFor(language).path} aria-label={text.home}>
          <BrandMark />
          <span className="brand-name">Grzegorz Cieślik</span>
          <span className="brand-name-mobile">GC</span>
        </a>
      </div>

      <nav className="desktop-navigation" aria-label={text.primaryNavigation} inert={menuOpen?true:undefined}>
        {navigationFor(route).map(item=><a key={item.id} href={item.href} aria-current={item.current?'page':undefined}>{item.id==='home'?text.homeLabel:text[item.id]}</a>)}
      </nav>
      <div className="nav-right">
        <div className="language-switch" role="group" aria-label={text.language}>
          {['pl', 'en'].map((code) => (
            <a
              key={code}
              href={code===language?route.path:partnerFor(route).path}
              className={language === code ? 'is-active' : ''}
              aria-current={language === code ? 'page' : undefined}
              lang={code}
              hrefLang={code}
            >
              {code.toUpperCase()}
            </a>
          ))}
        </div>

        <button
          ref={menuButtonRef}
          className="menu-pill"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? text.close : text.open}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <motion.span
            className="menu-icon-wrap"
            animate={{ rotate: menuOpen ? 45 : 0 }}
            transition={{ duration: 0.35, ease }}
          >
            <PlusIcon size={13} strokeWidth={3} aria-hidden="true" />
          </motion.span>
          <span>{text.menu}</span>
        </button>
      </div>
    </motion.header>
  )
})
