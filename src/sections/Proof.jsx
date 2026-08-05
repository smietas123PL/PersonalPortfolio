import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SectionHeader } from '../components/SectionHeader'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from '../icons'

const ease = [0.16, 1, 0.3, 1]

export function Proof({ text }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const total = text.projects.length

  const activeProject = useMemo(() => text.projects[activeIndex], [activeIndex, text.projects])

  function goTo(index) {
    const normalized = (index + total) % total
    setDirection(normalized > activeIndex || (activeIndex === total - 1 && normalized === 0) ? 1 : -1)
    setActiveIndex(normalized)
  }

  function goNext() {
    goTo(activeIndex + 1)
  }

  function goPrev() {
    goTo(activeIndex - 1)
  }

  useEffect(() => {
    const timer = window.setInterval(() => {
      setDirection(1)
      setActiveIndex((current) => (current + 1) % total)
    }, 6500)

    return () => window.clearInterval(timer)
  }, [total])

  return (
    <section className="proof-section" id="proof">
      <div className="proof-intro">
        <SectionHeader kicker={text.kicker} title={text.title} inverted />
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.12, ease }}
        >
          {text.lead}
        </motion.p>
      </div>

      <div className="proof-slider-shell">
        <div className="proof-slider-head">
          <div className="proof-slider-counter">
            <span>{String(activeIndex + 1).padStart(2, '0')}</span>
            <span>/</span>
            <span>{String(total).padStart(2, '0')}</span>
          </div>

          <div className="proof-slider-controls" aria-label={text.kicker}>
            <button type="button" className="proof-slider-button" onClick={goPrev} aria-label="Previous project">
              <ArrowLeftIcon size={18} aria-hidden="true" />
            </button>
            <button type="button" className="proof-slider-button" onClick={goNext} aria-label="Next project">
              <ArrowRightIcon size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="proof-slider-window">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.article
              className="proof-slide"
              key={activeProject.title}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 34 : -34 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -34 : 34 }}
              transition={{ duration: 0.55, ease }}
            >
              <a
                className="proof-media"
                href={activeProject.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`${text.view}: ${activeProject.title}`}
              >
                <img src={activeProject.image} alt={activeProject.imageAlt} loading="lazy" />
                <span className="proof-view">
                  {text.view}
                  <ArrowUpRightIcon size={16} aria-hidden="true" />
                </span>
              </a>

              <div className="proof-card-copy">
                <p className="proof-eyebrow">{activeProject.eyebrow}</p>
                <h3>{activeProject.title}</h3>
                <p className="proof-description">{activeProject.description}</p>
                <ul className="proof-tags" aria-label={activeProject.title}>
                  {activeProject.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="proof-slider-dots" role="tablist" aria-label={text.kicker}>
          {text.projects.map((project, index) => (
            <button
              type="button"
              key={project.title}
              className={`proof-dot${index === activeIndex ? ' is-active' : ''}`}
              onClick={() => goTo(index)}
              aria-label={project.title}
              aria-selected={index === activeIndex}
              role="tab"
            >
              <span />
            </button>
          ))}
        </div>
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
