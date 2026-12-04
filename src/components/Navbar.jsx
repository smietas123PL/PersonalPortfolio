import { forwardRef } from 'react'
import { motion } from 'motion/react'
import { BrandMark, PlusIcon } from '../icons'
import { languages, homeFor, homeNavigation } from '../routes/registry.mjs'

const ease = [0.16, 1, 0.3, 1]

const languageUrls = Object.fromEntries(languages.map(code=>[code,homeFor(code).path]))

export const Navbar = forwardRef(function Navbar(
  { language, menuOpen, setMenuOpen, text },
  menuButtonRef,
) {
  return (
    <motion.header
      className="navbar"
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
    >
      <div className="nav-left">
        <a className="brand" href="#top" aria-label={text.home}>
          <BrandMark />
          <span className="brand-name">Grzegorz Cieślik</span>
          <span className="brand-name-mobile">GC</span>
        </a>
      </div>

      <nav className="desktop-navigation" aria-label={text.primaryNavigation} inert={menuOpen?true:undefined}>
        {homeNavigation.map(item=><a key={item.id} href={item.href}>{item.id==='home'?text.homeLabel:text[item.id]}</a>)}
      </nav>
      <div className="nav-right">
        <div className="language-switch" role="group" aria-label={text.language}>
          {['pl', 'en'].map((code) => (
            <a
              key={code}
              href={languageUrls[code]}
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
