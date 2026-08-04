import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import heroVideo from './assets/hero-video.mp4'
import uewLogo from './assets/logos/uew-crop.png'
import wsbLogo from './assets/logos/wsb-merito-crop.png'
import pwrLogo from './assets/logos/pwr.png'
import zsmLogo from './assets/logos/zsm.png'
import peopleCertLogo from './assets/logos/peoplecert.svg'
import scrumStudyLogo from './assets/logos/scrumstudy-crop.png'
import apmgLogo from './assets/logos/apmg-crop.png'
import axelosLogo from './assets/logos/axelos-crop.png'
import ckeLogo from './assets/logos/cke-crop.png'
import presenseProject from './assets/projects/presense-roadmap.webp'
import aiAgentsProject from './assets/projects/ai-agents-team.webp'
import financeDashboardProject from './assets/projects/finance-dashboard.webp'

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
      proof: 'Dowody wdrożeniowe',
      approach: 'Podejście',
      contact: 'Kontakt',
      linkedin: 'LinkedIn',
      close: 'Zamknij menu',
      open: 'Otwórz menu',
      language: 'Zmień język',
      primaryNavigation: 'Główna nawigacja',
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
        'Łączę technologię, ludzi i odpowiedzialne delivery - od pomysłu po rozwiązanie gotowe do skalowania.',
      primary: 'Poznaj moje podejście',
      scroll: 'Przewiń, aby poznać więcej',
      tags: ['AI Delivery', 'Automation', 'Leadership'],
    },
    intro: {
      kicker: 'O mnie',
      title: 'Od strategii do działającego rozwiązania.',
      body:
        'Nazywam się Grzegorz Cieślik. Kieruję organizacjami IT i zespołami, które zamieniają złożone potrzeby biznesowe w konkretne, mierzalne rezultaty. Rozwijam portfolio wokół automatyzacji, praktycznych wdrożeń AI oraz modeli pracy, które pomagają organizacjom bezpiecznie przechodzić od pomysłu do stabilnego rozwiązania produkcyjnego.',
      quote:
        'Technologia ma wartość dopiero wtedy, gdy upraszcza pracę, poprawia decyzje i zostaje przyjęta przez ludzi.',
      facts: [
        ['Rola', 'Managing IT Director'],
        ['Specjalizacja', 'AI, automatyzacja, transformacja'],
        ['Sposób pracy', 'Transparentne przywództwo i delivery'],
      ],
      credentials: {
        kicker: 'Rozwój zawodowy',
        title: 'Edukacja i certyfikaty.',
        lead:
          'Łączę techniczne wykształcenie z zarządzaniem, delivery i metodykami prowadzenia zmiany. Poniżej znajdują się ukończone programy oraz historia certyfikacji.',
        educationLabel: 'Wykształcenie i programy',
        certificationsLabel: 'Certyfikaty i kwalifikacje',
        education: [
          {
            years: '2022–2024',
            logo: uewLogo,
            logoAlt: 'Uniwersytet Ekonomiczny we Wrocławiu',
            degree: 'Executive Master of Business Administration',
            institution: 'Uniwersytet Ekonomiczny we Wrocławiu',
            note:
              '1. miejsce w polskiej ścieżce oraz Nagroda Specjalna Dyrektora Programu EMBA. Blisko 700 godzin i 21 bloków tematycznych.',
          },
          {
            years: '2019–2020',
            logo: wsbLogo,
            logoAlt: 'Uniwersytet WSB Merito',
            degree: 'Studia podyplomowe — Studia Menadżerskie',
            institution: 'Uniwersytet WSB Merito Wrocław',
          },
          {
            years: '2017–2018',
            logo: pwrLogo,
            logoAlt: 'Politechnika Wrocławska',
            degree: 'Studia podyplomowe — Team Leader / Kierownik Zespołu',
            institution: 'Politechnika Wrocławska',
          },
          {
            years: '2014–2015',
            logo: pwrLogo,
            logoAlt: 'Politechnika Wrocławska',
            degree: 'Magister — Teleinformatyka',
            institution: 'Politechnika Wrocławska',
          },
          {
            years: '2010–2014',
            logo: pwrLogo,
            logoAlt: 'Politechnika Wrocławska',
            degree: 'Inżynier — Teleinformatyka',
            institution: 'Politechnika Wrocławska',
          },
          {
            years: '2006–2010',
            logo: zsmLogo,
            logoAlt: 'Zespół Szkół Mechanicznych w Świdnicy',
            degree: 'Technik informatyk',
            institution: 'Technikum nr 6 w Świdnicy',
          },
        ],
        certifications: [
          {
            logo: peopleCertLogo,
            logoAlt: 'PeopleCert',
            name: 'PRINCE2 Agile® Practitioner',
            issuer: 'PeopleCert',
            issued: '2022',
            status: 'Ważność poświadczenia zakończona w 2025',
          },
          {
            logo: peopleCertLogo,
            logoAlt: 'PeopleCert',
            name: 'PRINCE2 Agile® Foundation',
            issuer: 'PeopleCert',
            issued: '2022',
          },
          {
            logo: scrumStudyLogo,
            logoAlt: 'SCRUMstudy',
            name: 'Scrum Master Certified (SMC)',
            issuer: 'SCRUMstudy',
            issued: '2022',
            status: 'Ważność poświadczenia zakończona w 2025',
          },
          {
            logo: apmgLogo,
            logoAlt: 'APMG International',
            name: 'AgilePM® Foundation',
            issuer: 'APMG International',
            issued: '2021',
          },
          {
            logo: apmgLogo,
            logoAlt: 'APMG International',
            name: 'AgileBA® Foundation',
            issuer: 'APMG International',
            issued: '2019',
          },
          {
            logo: axelosLogo,
            logoAlt: 'AXELOS',
            name: 'PRINCE2® Foundation',
            issuer: 'AXELOS Global Best Practice',
            issued: '2017',
          },
          {
            logo: axelosLogo,
            logoAlt: 'AXELOS',
            name: 'ITIL® Foundation v3',
            issuer: 'AXELOS Global Best Practice',
            issued: '2014',
          },
          {
            logo: ckeLogo,
            logoAlt: 'Centralna Komisja Egzaminacyjna',
            name: 'Dyplom potwierdzający kwalifikacje zawodowe',
            issuer: 'Centralna Komisja Egzaminacyjna',
            issued: '2010',
          },
        ],
      },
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
        },
        {
          title: 'Praktyczne wdrożenia AI',
          description:
            'Od wyboru przypadku użycia po prototyp, governance i produkcję - z naciskiem na jakość, bezpieczeństwo i adopcję.',
          points: ['AI use cases', 'Agenci i copiloci', 'Responsible AI'],
        },
        {
          title: 'Transformacja i delivery',
          description:
            'Porządkowanie odpowiedzialności, priorytetów i sposobu współpracy, aby technologia rzeczywiście dowoziła wynik biznesowy.',
          points: ['Operating model', 'Product & delivery', 'High-performing teams'],
        },
      ],
    },
    proof: {
      kicker: 'Dowody wdrożeniowe',
      title: 'Od koncepcji do konkretnego artefaktu.',
      lead:
        'Wybrane materiały pokazujące, jak przekładam strategię AI na architekturę rozwiązania, model pracy i plan wdrożenia. Zakres publiczny został ograniczony do informacji, które mogą być pokazane w portfolio.',
      view: 'Zobacz materiał',
      note: 'Materiały koncepcyjne i wdrożeniowe. Szczegóły organizacyjne oraz dane wrażliwe pozostają poza zakresem publicznym.',
      projects: [
        {
          title: 'PreSense — plan wdrożeniowy 2027',
          eyebrow: 'Koncepcja wdrożeniowa · AI + operacje',
          description:
            'Czteroetapowa mapa przejścia od strategii i przygotowania, przez integrację oraz pilotaż, do skalowania rozwiązania AI wspierającego predykcję, alerty i automatyzację operacji.',
          tags: ['Strategia i KPI', 'Integracja danych', 'Pilotaż i skalowanie'],
          image: presenseProject,
          imageAlt: 'Koncepcja wdrożeniowa PreSense z planem etapów na 2027 rok',
        },
        {
          title: 'AI Agents Team — website building',
          eyebrow: 'Prototyp platformy · multi-agent workflow',
          description:
            'Koncepcja orkiestracji wyspecjalizowanych agentów AI odpowiedzialnych za strategię, UX/UI, treść, frontend, backend, QA, SEO i publikację strony - od briefu do wdrożenia.',
          tags: ['Orkiestracja agentów', 'Human-in-the-loop', 'QA i publikacja'],
          image: aiAgentsProject,
          imageAlt: 'Dashboard zespołu agentów AI budujących stronę internetową',
        },
        {
          title: 'Finance dashboard',
          eyebrow: 'Agent AI · analityka finansowa',
          description:
            'Koncepcja agenta finansowego łączącego monitoring KPI, prognozy, scenariusze, alerty ryzyka i rekomendacje zarządcze w jednym dashboardzie wspierającym decyzje w czasie rzeczywistym.',
          tags: ['Monitoring KPI', 'Forecast i scenariusze', 'Alerty i rekomendacje'],
          image: financeDashboardProject,
          imageAlt: 'Koncepcja agenta AI i zaawansowanego dashboardu finansowego',
        },
      ],
    },
    approach: {
      kicker: 'Podejście',
      title: 'Mniej prezentacji. Więcej wartości na produkcji.',
      body:
        'Każde wdrożenie zaczynam od problemu i decyzji, którą trzeba poprawić - nie od narzędzia. Dzięki temu AI staje się częścią procesu, a nie osobnym eksperymentem.',
      steps: [
        ['Odkryj', 'Mapuję proces, użytkowników, dane i rzeczywisty koszt problemu. Wspólnie ustalamy, gdzie automatyzacja lub AI może przynieść mierzalną zmianę.'],
        ['Wybierz', 'Priorytetyzuję przypadek użycia według wartości, ryzyka, dostępności danych i gotowości organizacji. Każdy temat otrzymuje właściciela oraz jasne kryteria sukcesu.'],
        ['Wdróż', 'Buduję najmniejszy użyteczny produkt, integruję go z procesem i sprawdzam na realnych użytkownikach. Feedback trafia bezpośrednio do kolejnych iteracji.'],
        ['Skaluj', 'Po potwierdzeniu wartości dodaję governance, pomiar efektów, bezpieczeństwo i model operacyjny, który pozwala rozwiązaniu działać stabilnie w produkcji.'],
      ],
    },
    contact: {
      kicker: 'Kontakt',
      title: 'Masz proces, który powinien działać lepiej?',
      body:
        'Opisz krótko wyzwanie, proces lub pomysł na wdrożenie. Formularz przygotuje wiadomość w Twoim domyślnym programie pocztowym - bez zapisywania danych na stronie.',
      cta: 'kontakt@gregcieslik.pl',
      form: {
        name: 'Imię i nazwisko',
        email: 'E-mail',
        company: 'Firma / organizacja',
        topic: 'Temat rozmowy',
        topics: ['Automatyzacja procesu', 'Wdrożenie AI', 'Transformacja i delivery', 'Inny temat'],
        message: 'Wiadomość',
        messagePlaceholder: 'Jaki proces lub problem warto usprawnić? Jaki efekt chcesz osiągnąć?',
        submit: 'Przygotuj e-mail',
        note: 'Po kliknięciu otworzy się Twój domyślny program pocztowy.',
        subject: 'Zapytanie ze strony gregcieslik.pl',
      },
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
      proof: 'Implementation proof',
      approach: 'Approach',
      contact: 'Contact',
      linkedin: 'LinkedIn',
      close: 'Close menu',
      open: 'Open menu',
      language: 'Change language',
      primaryNavigation: 'Primary navigation',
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
        'I connect technology, people and accountable delivery - from an idea to a solution ready to scale.',
      primary: 'Explore my approach',
      scroll: 'Scroll to learn more',
      tags: ['AI Delivery', 'Automation', 'Leadership'],
    },
    intro: {
      kicker: 'About',
      title: 'From strategy to a working solution.',
      body:
        'My name is Grzegorz Cieślik. I lead IT organisations and teams that turn complex business needs into concrete, measurable outcomes. I am building my portfolio around automation, applied AI delivery and operating models that help organisations move safely from an idea to a stable production solution.',
      quote:
        'Technology creates value only when it simplifies work, improves decisions and is adopted by people.',
      facts: [
        ['Role', 'Managing IT Director'],
        ['Focus', 'AI, automation, transformation'],
        ['Working style', 'Transparent leadership and delivery'],
      ],
      credentials: {
        kicker: 'Professional development',
        title: 'Education and certifications.',
        lead:
          'I combine a technical foundation with management, delivery and structured change methods. Below are completed programmes and my certification history.',
        educationLabel: 'Education and programmes',
        certificationsLabel: 'Certifications and qualifications',
        education: [
          {
            years: '2022–2024',
            logo: uewLogo,
            logoAlt: 'Uniwersytet Ekonomiczny we Wrocławiu',
            degree: 'Executive Master of Business Administration',
            institution: 'Wrocław University of Economics and Business',
            note:
              'First place in the Polish track and the Executive MBA Programme Director’s Special Award. Nearly 700 teaching hours across 21 modules.',
          },
          {
            years: '2019–2020',
            logo: wsbLogo,
            logoAlt: 'Uniwersytet WSB Merito',
            degree: 'Postgraduate Managerial Studies',
            institution: 'WSB Merito University in Wrocław',
          },
          {
            years: '2017–2018',
            logo: pwrLogo,
            logoAlt: 'Politechnika Wrocławska',
            degree: 'Postgraduate Team Leader / Team Manager programme',
            institution: 'Wrocław University of Science and Technology',
          },
          {
            years: '2014–2015',
            logo: pwrLogo,
            logoAlt: 'Politechnika Wrocławska',
            degree: 'Master’s degree — Teleinformatics',
            institution: 'Wrocław University of Science and Technology',
          },
          {
            years: '2010–2014',
            logo: pwrLogo,
            logoAlt: 'Politechnika Wrocławska',
            degree: 'Engineer’s degree — Teleinformatics',
            institution: 'Wrocław University of Science and Technology',
          },
          {
            years: '2006–2010',
            logo: zsmLogo,
            logoAlt: 'Zespół Szkół Mechanicznych w Świdnicy',
            degree: 'IT Technician',
            institution: 'Technical School No. 6 in Świdnica',
          },
        ],
        certifications: [
          {
            logo: peopleCertLogo,
            logoAlt: 'PeopleCert',
            name: 'PRINCE2 Agile® Practitioner',
            issuer: 'PeopleCert',
            issued: '2022',
            status: 'Credential validity ended in 2025',
          },
          {
            logo: peopleCertLogo,
            logoAlt: 'PeopleCert',
            name: 'PRINCE2 Agile® Foundation',
            issuer: 'PeopleCert',
            issued: '2022',
          },
          {
            logo: scrumStudyLogo,
            logoAlt: 'SCRUMstudy',
            name: 'Scrum Master Certified (SMC)',
            issuer: 'SCRUMstudy',
            issued: '2022',
            status: 'Credential validity ended in 2025',
          },
          {
            logo: apmgLogo,
            logoAlt: 'APMG International',
            name: 'AgilePM® Foundation',
            issuer: 'APMG International',
            issued: '2021',
          },
          {
            logo: apmgLogo,
            logoAlt: 'APMG International',
            name: 'AgileBA® Foundation',
            issuer: 'APMG International',
            issued: '2019',
          },
          {
            logo: axelosLogo,
            logoAlt: 'AXELOS',
            name: 'PRINCE2® Foundation',
            issuer: 'AXELOS Global Best Practice',
            issued: '2017',
          },
          {
            logo: axelosLogo,
            logoAlt: 'AXELOS',
            name: 'ITIL® Foundation v3',
            issuer: 'AXELOS Global Best Practice',
            issued: '2014',
          },
          {
            logo: ckeLogo,
            logoAlt: 'Central Examination Commission',
            name: 'Vocational qualification diploma',
            issuer: 'Central Examination Commission',
            issued: '2010',
          },
        ],
      },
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
        },
        {
          title: 'Applied AI delivery',
          description:
            'From use-case selection through prototype, governance and production - with quality, security and adoption built in.',
          points: ['AI use cases', 'Agents and copilots', 'Responsible AI'],
        },
        {
          title: 'Transformation & delivery',
          description:
            'Clarifying ownership, priorities and collaboration so technology consistently delivers a business outcome.',
          points: ['Operating model', 'Product & delivery', 'High-performing teams'],
        },
      ],
    },
    proof: {
      kicker: 'Implementation proof',
      title: 'From an idea to a tangible delivery artefact.',
      lead:
        'Selected materials showing how I translate an AI strategy into solution architecture, an operating model and an implementation plan. The public scope is limited to information that can be shared in a portfolio.',
      view: 'View artefact',
      note: 'Concept and implementation materials. Organisational details and sensitive data remain outside the public scope.',
      projects: [
        {
          title: 'PreSense — 2027 implementation roadmap',
          eyebrow: 'Implementation concept · AI + operations',
          description:
            'A four-stage roadmap moving from strategy and preparation through integration and pilot delivery to scaling an AI solution for prediction, intelligent alerts and operational automation.',
          tags: ['Strategy and KPIs', 'Data integration', 'Pilot and scale'],
          image: presenseProject,
          imageAlt: 'PreSense implementation concept with a four-stage roadmap for 2027',
        },
        {
          title: 'AI Agents Team — website building',
          eyebrow: 'Platform prototype · multi-agent workflow',
          description:
            'A concept for orchestrating specialised AI agents responsible for strategy, UX/UI, content, frontend, backend, QA, SEO and publishing - from the initial brief to deployment.',
          tags: ['Agent orchestration', 'Human-in-the-loop', 'QA and publishing'],
          image: aiAgentsProject,
          imageAlt: 'Dashboard of an AI agent team building and deploying a website',
        },
        {
          title: 'Finance dashboard',
          eyebrow: 'AI agent · financial analytics',
          description:
            'A financial-agent concept combining KPI monitoring, forecasts, scenarios, risk alerts and management recommendations in one dashboard supporting real-time decisions.',
          tags: ['KPI monitoring', 'Forecast and scenarios', 'Alerts and recommendations'],
          image: financeDashboardProject,
          imageAlt: 'Concept of an AI agent and an advanced financial dashboard',
        },
      ],
    },
    approach: {
      kicker: 'Approach',
      title: 'Fewer decks. More value in production.',
      body:
        'Every implementation starts with the problem and the decision that needs to improve - not with the tool. This makes AI part of the workflow rather than a disconnected experiment.',
      steps: [
        ['Discover', 'I map the workflow, users, data and the real cost of the problem. Together we identify where automation or AI can create a measurable improvement.'],
        ['Select', 'I prioritise the use case by value, risk, data availability and organisational readiness. Every initiative receives an accountable owner and clear success criteria.'],
        ['Deliver', 'I build the smallest useful product, connect it to the workflow and validate it with real users. Feedback moves directly into the next iterations.'],
        ['Scale', 'Once value is proven, I add governance, outcome measurement, security and an operating model that keeps the solution reliable in production.'],
      ],
    },
    contact: {
      kicker: 'Contact',
      title: 'Have a process that should work better?',
      body:
        'Briefly describe the challenge, workflow or implementation idea. The form will prepare a message in your default email application - no data is stored by the website.',
      cta: 'kontakt@gregcieslik.pl',
      form: {
        name: 'Full name',
        email: 'Email',
        company: 'Company / organisation',
        topic: 'Conversation topic',
        topics: ['Process automation', 'AI implementation', 'Transformation and delivery', 'Other'],
        message: 'Message',
        messagePlaceholder: 'Which process or problem should improve? What outcome are you looking for?',
        submit: 'Prepare email',
        note: 'Your default email application will open after clicking the button.',
        subject: 'Enquiry from gregcieslik.pl',
      },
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
    ['#proof', text.proof],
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
            aria-label={text.primaryNavigation}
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

function Credentials({ text }) {
  return (
    <div className="credentials-block">
      <motion.div
        className="credentials-header"
        initial={{ y: 28, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease }}
      >
        <p className="credentials-kicker">{text.kicker}</p>
        <h3>{text.title}</h3>
        <p className="credentials-lead">{text.lead}</p>
      </motion.div>

      <div className="credential-group">
        <div className="credential-group-heading">
          <h4>{text.educationLabel}</h4>
        </div>

        <div className="education-list">
          {text.education.map((item, index) => (
            <motion.article
              className="education-row"
              key={`${item.degree}-${item.years}`}
              initial={{ y: 18, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: Math.min(index * 0.05, 0.25), ease }}
            >
              <span className="credential-logo credential-logo-education">
                <img src={item.logo} alt={item.logoAlt} loading="lazy" />
              </span>
              <span className="credential-date">{item.years}</span>
              <div className="education-row-copy">
                <h5>{item.degree}</h5>
                <p>{item.institution}</p>
                {item.note && <small>{item.note}</small>}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="credential-group credential-group-certifications">
        <div className="credential-group-heading">
          <h4>{text.certificationsLabel}</h4>
        </div>

        <div className="certification-list">
          {text.certifications.map((item, index) => (
            <motion.article
              className="certification-row"
              key={`${item.name}-${item.issued}`}
              initial={{ y: 16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: Math.min(index * 0.04, 0.24), ease }}
            >
              <span className="credential-logo credential-logo-certification">
                <img src={item.logo} alt={item.logoAlt} loading="lazy" />
              </span>
              <div className="certification-row-copy">
                <h5>{item.name}</h5>
                <p>{item.issuer}</p>
                {item.status && <small>{item.status}</small>}
              </div>
              <span className="credential-date">{item.issued}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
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

      <Credentials text={text.credentials} />
    </section>
  )
}

function Expertise({ text }) {
  return (
    <section className="expertise-section" id="expertise">
      <SectionHeader kicker={text.kicker} title={text.title} />
      <div className="expertise-grid">
        {text.items.map((item, index) => (
          <motion.article
            className="expertise-card"
            key={item.title}
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: index * 0.08, ease }}
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function Proof({ text }) {
  return (
    <section className="proof-section" id="proof">
      <div className="proof-intro">
        <SectionHeader kicker={text.kicker} title={text.title} inverted />
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, delay: 0.12, ease }}
        >
          {text.lead}
        </motion.p>
      </div>

      <div className="proof-grid">
        {text.projects.map((project, index) => (
          <motion.article
            className="proof-card"
            key={project.title}
            initial={{ y: 28, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: index * 0.08, ease }}
          >
            <a
              className="proof-media"
              href={project.image}
              target="_blank"
              rel="noreferrer"
              aria-label={`${text.view}: ${project.title}`}
            >
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
              <span className="proof-view">
                {text.view}
                <ArrowUpRightIcon size={16} aria-hidden="true" />
              </span>
            </a>
            <div className="proof-card-copy">
              <p className="proof-eyebrow">{project.eyebrow}</p>
              <h3>{project.title}</h3>
              <p className="proof-description">{project.description}</p>
              <ul className="proof-tags" aria-label={project.title}>
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>

      <motion.p
        className="proof-note"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        {text.note}
      </motion.p>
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
        {text.steps.map(([title, description], index) => (
          <motion.article
            className="step-row"
            key={title}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: index * 0.07, ease }}
          >
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function Contact({ text }) {
  function handleSubmit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const subject = `${text.form.subject}: ${data.topic}`
    const body = [
      `${text.form.name}: ${data.name}`,
      `${text.form.email}: ${data.email}`,
      `${text.form.company}: ${data.company || '-'}`,
      `${text.form.topic}: ${data.topic}`,
      '',
      `${text.form.message}:`,
      data.message,
    ].join('\n')

    window.location.href = `mailto:kontakt@gregcieslik.pl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <footer className="contact-section" id="contact">
      <motion.div
        className="contact-heading"
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease }}
      >
        <p className="section-kicker">{text.kicker}</p>
        <h2>{text.title}</h2>
      </motion.div>

      <div className="contact-layout">
        <motion.div
          className="contact-info"
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.08, ease }}
        >
          <p className="contact-copy">{text.body}</p>
          <a className="contact-cta" href="mailto:kontakt@gregcieslik.pl">
            <span>{text.cta}</span>
            <span className="contact-cta-icon">
              <ArrowUpRightIcon size={22} aria-hidden="true" />
            </span>
          </a>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.12, ease }}
        >
          <div className="form-grid">
            <label>
              <span>{text.form.name}</span>
              <input type="text" name="name" required maxLength="120" autoComplete="name" />
            </label>
            <label>
              <span>{text.form.email}</span>
              <input type="email" name="email" required maxLength="160" autoComplete="email" />
            </label>
            <label>
              <span>{text.form.company}</span>
              <input type="text" name="company" maxLength="160" autoComplete="organization" />
            </label>
            <label>
              <span>{text.form.topic}</span>
              <select name="topic" defaultValue={text.form.topics[0]}>
                {text.form.topics.map((topic) => (
                  <option key={topic} value={topic}>{topic}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="form-message">
            <span>{text.form.message}</span>
            <textarea
              name="message"
              required
              minLength="20"
              maxLength="3000"
              rows="6"
              placeholder={text.form.messagePlaceholder}
            />
          </label>

          <div className="form-footer">
            <button type="submit">
              {text.form.submit}
              <ArrowUpRightIcon size={18} aria-hidden="true" />
            </button>
            <p className="mailto-note">{text.form.note}</p>
          </div>
        </motion.form>
      </div>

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
    if (!menuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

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
          <Proof text={text.proof} />
          <Approach text={text.approach} />
          <Contact text={text.contact} />
        </motion.div>
      </AnimatePresence>
    </main>
  )
}
