import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import heroVideo from './assets/hero-video.mp4'

const ease = [0.16, 1, 0.3, 1]

const copy = {
  pl: {
    meta: {
      title: 'Grzegorz Cieślik — AI, automatyzacja i wdrożenia',
      description:
        'Portfolio Grzegorza Cieślika: automatyzacja procesów, wdrożenia AI i skuteczna transformacja technologiczna.',
    },
    nav: {
      menu: 'Menu',
      about: 'O mnie',
      expertise: 'Obszar działania',
      approach: 'Podejście',
      contact: 'Kontakt',
      linkedin: 'LinkedIn',
      close: 'Zamknij menu',
      open: 'Otwórz menu',
      language: 'Zmień język',
    },
    hero: {
      title: (
        <>
          Automatyzacja i AI,
          <br />
          które działają w biznesie.
        </>
      ),
      lead:
        'Łączę technologię, ludzi i odpowiedzialne delivery — od pomysłu po rozwiązanie gotowe do skalowania.',
      primary: 'Poznaj moje podejście',
      scroll: 'Przewiń, aby poznać więcej',
      tags: ['AI Delivery', 'Automation', 'Leadership'],
    },
    intro: {
      kicker: 'O mnie',
      title: 'Od strategii do działającego rozwiązania.',
      body:
        'Nazywam się Grzegorz Cieślik. Kieruję organizacjami IT i zespołami, które zamieniają złożone potrzeby biznesowe w konkretne rezultaty. Dziś rozwijam portfolio wokół automatyzacji, praktycznych wdrożeń AI oraz modeli pracy, które pozwalają bezpiecznie skalować zmianę.',
      quote:
        'Technologia ma wartość dopiero wtedy, gdy upraszcza pracę, poprawia decyzje i zostaje przyjęta przez ludzi.',
      facts: [
        ['Rola', 'Managing IT Director'],
        ['Specjalizacja', 'AI, automatyzacja, transformacja'],
        ['Sposób pracy', 'Transparentne przywództwo i delivery'],
      ],
    },
    expertise: {
      kicker: 'Obszar działania',
      title: 'Buduję most między możliwościami AI a realnym wdrożeniem.',
      items: [
        {
          title: 'Automatyzacja procesów',
          description:
            'Identyfikacja pracy manualnej, projektowanie przepływów i łączenie narzędzi tak, aby proces był prostszy, szybszy i mierzalny.',
          points: ['Workflow automation', 'Integracje systemów', 'Process discovery'],
          icon: AutomationIcon,
        },
        {
          title: 'Praktyczne wdrożenia AI',
          description:
            'Od wyboru przypadku użycia po prototyp, governance i produkcję — z naciskiem na jakość, bezpieczeństwo i adopcję.',
          points: ['AI use cases', 'Agenci i copiloci', 'Responsible AI'],
          icon: AiDeliveryIcon,
        },
        {
          title: 'Transformacja i delivery',
          description:
            'Porządkowanie odpowiedzialności, priorytetów i sposobu współpracy, aby technologia rzeczywiście dowoziła wynik biznesowy.',
          points: ['Operating model', 'Product & delivery', 'High-performing teams'],
          icon: TransformationIcon,
        },
      ],
    },
    approach: {
      kicker: 'Podejście',
      title: 'Mniej prezentacji. Więcej wartości na produkcji.',
      body:
        'Każde wdrożenie zaczynam od problemu i decyzji, którą trzeba poprawić — nie od narzędzia. Dzięki temu AI staje się częścią procesu, a nie osobnym eksperymentem.',
      steps: [
        ['01', 'Odkryj', 'Zrozum proces, użytkowników, dane i prawdziwy koszt problemu.'],
        ['02', 'Wybierz', 'Ustal przypadek użycia z jasną wartością, ryzykiem i właścicielem.'],
        ['03', 'Wdróż', 'Zbuduj mały, działający produkt i szybko zweryfikuj go w praktyce.'],
        ['04', 'Skaluj', 'Dodaj governance, pomiar efektów i model odpowiedzialności.'],
      ],
    },
    contact: {
      kicker: 'Kontakt',
      title: 'Masz proces, który powinien działać lepiej?',
      body:
        'Porozmawiajmy o automatyzacji, wdrożeniu AI lub transformacji sposobu pracy zespołu technologicznego.',
      cta: 'Napisz do mnie na LinkedIn',
      location: 'Wrocław, Polska',
      copyright: 'Grzegorz Cieślik',
    },
  },
  en: {
    meta: {
      title: 'Grzegorz Cieślik — AI, automation and delivery',
      description:
        'Grzegorz Cieślik portfolio: process automation, applied AI deployments and effective technology transformation.',
    },
    nav: {
      menu: 'Menu',
      about: 'About',
      expertise: 'Expertise',
      approach: 'Approach',
      contact: 'Contact',
      linkedin: 'LinkedIn',
      close: 'Close menu',
      open: 'Open menu',
      language: 'Change language',
    },
    hero: {
      title: (
        <>
          Automation and AI
          <br />
          that work in business.
        </>
      ),
      lead:
        'I connect technology, people and accountable delivery — from an idea to a solution ready to scale.',
      primary: 'Explore my approach',
      scroll: 'Scroll to learn more',
      tags: ['AI Delivery', 'Automation', 'Leadership'],
    },
    intro: {
      kicker: 'About',
      title: 'From strategy to a working solution.',
      body:
        'My name is Grzegorz Cieślik. I lead IT organisations and teams that turn complex business needs into tangible outcomes. I am building my portfolio around automation, practical AI deployments and operating models that help organisations scale change safely.',
      quote:
        'Technology creates value only when it simplifies work, improves decisions and is adopted by people.',
      facts: [
        ['Role', 'Managing IT Director'],
        ['Focus', 'AI, automation, transformation'],
        ['Working style', 'Transparent leadership and delivery'],
      ],
    },
    expertise: {
      kicker: 'Expertise',
      title: 'I bridge the gap between AI potential and real-world delivery.',
      items: [
        {
          title: 'Process automation',
          description:
            'Finding manual work, designing workflows and connecting tools so the process becomes simpler, faster and measurable.',
          points: ['Workflow automation', 'System integrations', 'Process discovery'],
          icon: AutomationIcon,
        },
        {
          title: 'Applied AI delivery',
          description:
            'From use-case selection through prototype, governance and production — with quality, security and adoption built in.',
          points: ['AI use cases', 'Agents and copilots', 'Responsible AI'],
          icon: AiDeliveryIcon,
        },
        {
          title: 'Transformation & delivery',
          description:
            'Clarifying ownership, priorities and collaboration so technology consistently delivers a business outcome.',
          points: ['Operating model', 'Product & delivery', 'High-performing teams'],
          icon: TransformationIcon,
        },
      ],
    },
    approach: {
      kicker: 'Approach',
      title: 'Fewer decks. More value in production.',
      body:
        'Every implementation starts with the problem and the decision that needs to improve — not with the tool. This makes AI part of the workflow rather than a disconnected experiment.',
      steps: [
        ['01', 'Discover', 'Understand the workflow, users, data and the true cost of the problem.'],
        ['02', 'Select', 'Choose a use case with clear value, risk and accountable ownership.'],
        ['03', 'Deliver', 'Build a small working product and validate it quickly in practice.'],
        ['04', 'Scale', 'Add governance, outcome measurement and a clear operating model.'],
      ],
    },
    contact: {
      kicker: 'Contact',
      title: 'Have a process that should work better?',
      body:
        'Let’s talk about automation, an AI implementation or a transformation of how a technology team works.',
      cta: 'Message me on LinkedIn',
      location: 'Wrocław, Poland',
      copyright: 'Grzegorz Cieślik',
    },
  },
}

function IconBase({ size = 20, strokeWidth = 1.8, children, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {children}
    </svg>
  )
}

function PlusIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 5v14M5 12h14" />
    </IconBase>
  )
}

function ArrowDownIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </IconBase>
  )
}

function ArrowUpRightIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </IconBase>
  )
}

function AutomationIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="3" y="4" width="6" height="6" rx="1.5" />
      <rect x="15" y="14" width="6" height="6" rx="1.5" />
      <path d="M9 7h3a3 3 0 0 1 3 3v4M12 17H9a3 3 0 0 1-3-3v-4" />
    </IconBase>
  )
}

function AiDeliveryIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M9.5 4.2a3.2 3.2 0 0 0-3.1 4A3.5 3.5 0 0 0 7 15a3 3 0 0 0 5 2.2V6.6a2.5 2.5 0 0 0-2.5-2.4Z" />
      <path d="M14.5 4.2a3.2 3.2 0 0 1 3.1 4A3.5 3.5 0 0 1 17 15a3 3 0 0 1-5 2.2M8.5 9.5H12M15.5 9.5H12M12 13.5h3" />
      <circle cx="18.5" cy="5.5" r="1.5" />
    </IconBase>
  )
}

function TransformationIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M4 20V9l8-5 8 5v11M8 20v-5h8v5M8 10h.01M12 10h.01M16 10h.01" />
      <path d="M3 20h18" />
    </IconBase>
  )
}

function LinkedInIcon({ size = 18, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M6.5 8.25H3V21h3.5V8.25ZM4.75 3A2.05 2.05 0 1 0 4.75 7.1 2.05 2.05 0 0 0 4.75 3ZM21 13.69c0-3.84-2.05-5.63-4.79-5.63-2.2 0-3.19 1.21-3.74 2.06V8.25H9V21h3.47v-6.31c0-1.66.31-3.27 2.37-3.27 2.03 0 2.06 1.9 2.06 3.38V21H21v-7.31Z" />
    </svg>
  )
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 30 28" role="img">
        <rect x="4" y="5" width="8" height="20" rx="4" transform="rotate(-35 8 15)" />
        <rect x="17" y="3" width="8" height="20" rx="4" transform="rotate(-35 21 13)" />
      </svg>
    </span>
  )
}

function Navbar({ language, setLanguage, menuOpen, setMenuOpen, text }) {
  const linkedInUrl = 'https://www.linkedin.com/in/grzegorz-cie%C5%9Blik-57751590/'

  return (
    <motion.header
      className="navbar"
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
    >
      <div className="nav-left">
        <a
          className="brand"
          href={linkedInUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Grzegorz Cieślik — LinkedIn"
        >
          <BrandMark />
          <span className="brand-name">Grzegorz Cieślik</span>
          <span className="brand-name-mobile">GC</span>
        </a>
      </div>

      <div className="nav-right">
        <div className="language-switch" role="group" aria-label={text.language}>
          {['pl', 'en'].map((code) => (
            <button
              key={code}
              type="button"
              className={language === code ? 'is-active' : ''}
              aria-pressed={language === code}
              onClick={() => setLanguage(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>

        <button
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
            <PlusIcon size={12} strokeWidth={3} aria-hidden="true" />
          </motion.span>
          <span>{text.menu}</span>
        </button>
      </div>
    </motion.header>
  )
}

function MenuOverlay({ open, onClose, text }) {
  const links = [
    ['#about', text.about],
    ['#expertise', text.expertise],
    ['#approach', text.approach],
    ['#contact', text.contact],
  ]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="site-menu"
          className="menu-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.nav
            className="menu-panel"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.55, ease }}
            aria-label="Primary navigation"
          >
            {links.map(([href, label], index) => (
              <motion.a
                key={href}
                href={href}
                onClick={onClose}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.08 * index, duration: 0.55, ease }}
              >
                {label}
              </motion.a>
            ))}
            <a
              className="menu-linkedin"
              href="https://www.linkedin.com/in/grzegorz-cie%C5%9Blik-57751590/"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedInIcon size={18} aria-hidden="true" />
              {text.linkedin}
              <ArrowUpRightIcon size={18} aria-hidden="true" />
            </a>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function VideoBackground() {
  return (
    <div className="video-stage" aria-hidden="true">
      <motion.div
        className="video-wrap"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease }}
      >
        <video autoPlay muted playsInline loop preload="metadata">
          <source src={heroVideo} type="video/mp4" />
        </video>
      </motion.div>
      <div className="video-wash" />
    </div>
  )
}

function SectionHeader({ kicker, title, inverted = false }) {
  return (
    <motion.div
      className={`section-header${inverted ? ' is-inverted' : ''}`}
      initial={{ y: 24, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.8, ease }}
    >
      <p className="section-kicker">{kicker}</p>
      <h2>{title}</h2>
    </motion.div>
  )
}

function Hero({ text }) {
  return (
    <section className="hero-shell" id="top">
      <VideoBackground />
      <motion.div
        className="hero-content"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1, ease }}
      >
        <div className="hero-copy">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8, ease }}
          >
            {text.title}
          </motion.h1>

          <motion.p
            className="hero-lead"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.95, duration: 0.8, ease }}
          >
            {text.lead}
          </motion.p>

          <motion.div
            className="actions"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8, ease }}
          >
            <a className="button button-primary" href="#approach">
              {text.primary}
              <ArrowDownIcon size={14} aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <div className="hero-bottom">
          <span className="scroll-note">
            <ArrowDownIcon size={13} aria-hidden="true" />
            {text.scroll}
          </span>
          <div className="hero-tags" aria-label="Portfolio tags">
            {text.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function About({ text }) {
  return (
    <section className="about-section" id="about">
      <SectionHeader kicker={text.kicker} title={text.title} inverted />
      <div className="about-grid">
        <motion.div
          className="about-copy"
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
        >
          <p>{text.body}</p>
          <blockquote>{text.quote}</blockquote>
        </motion.div>

        <div className="fact-list">
          {text.facts.map(([label, value], index) => (
            <motion.div
              className="fact-row"
              key={label}
              initial={{ x: 24, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: index * 0.1, ease }}
            >
              <span>{label}</span>
              <strong>{value}</strong>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Expertise({ text }) {
  return (
    <section className="expertise-section" id="expertise">
      <SectionHeader kicker={text.kicker} title={text.title} />
      <div className="expertise-grid">
        {text.items.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.article
              className="expertise-card"
              key={item.title}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease }}
            >
              <div className="card-topline">
                <span className="card-icon">
                  <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

function Approach({ text }) {
  return (
    <section className="approach-section" id="approach">
      <div className="approach-intro">
        <SectionHeader kicker={text.kicker} title={text.title} />
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
        >
          {text.body}
        </motion.p>
      </div>

      <div className="steps-list">
        {text.steps.map(([number, title, description], index) => (
          <motion.article
            className="step-row"
            key={number}
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.7, delay: index * 0.08, ease }}
          >
            <span className="step-number">{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function Contact({ text }) {
  return (
    <footer className="contact-section" id="contact">
      <motion.div
        className="contact-inner"
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease }}
      >
        <p className="section-kicker">{text.kicker}</p>
        <h2>{text.title}</h2>
        <p className="contact-copy">{text.body}</p>
        <a
          className="contact-cta"
          href="https://www.linkedin.com/in/grzegorz-cie%C5%9Blik-57751590/"
          target="_blank"
          rel="noreferrer"
        >
          <span>{text.cta}</span>
          <span className="contact-cta-icon">
            <ArrowUpRightIcon size={22} aria-hidden="true" />
          </span>
        </a>
      </motion.div>

      <div className="footer-meta">
        <span>© {new Date().getFullYear()} {text.copyright}</span>
        <span>{text.location}</span>
      </div>
    </footer>
  )
}

export default function App() {
  const [language, setLanguage] = useState(() => {
    const saved = window.localStorage.getItem('portfolio-language')
    if (saved === 'pl' || saved === 'en') return saved
    return window.navigator.language.toLowerCase().startsWith('pl') ? 'pl' : 'en'
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const text = copy[language]

  useEffect(() => {
    window.localStorage.setItem('portfolio-language', language)
    document.documentElement.lang = language
    document.title = text.meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', text.meta.description)
  }, [language, text.meta.description, text.meta.title])

  useEffect(() => {
    document.body.classList.toggle('menu-is-open', menuOpen)
    return () => document.body.classList.remove('menu-is-open')
  }, [menuOpen])

  return (
    <main>
      <Navbar
        language={language}
        setLanguage={setLanguage}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        text={text.nav}
      />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} text={text.nav} />
      <AnimatePresence mode="wait">
        <motion.div
          key={language}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <Hero text={text.hero} />
          <About text={text.intro} />
          <Expertise text={text.expertise} />
          <Approach text={text.approach} />
          <Contact text={text.contact} />
        </motion.div>
      </AnimatePresence>
    </main>
  )
}
