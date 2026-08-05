import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SectionHeader } from '../components/SectionHeader'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from '../icons'

const ease = [0.16, 1, 0.3, 1]
const swipeThreshold = 48

export function Proof({ text }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef(null)
  const didSwipe = useRef(false)
  const reduceMotion = useReducedMotion()
  const total = text.projects.length

  const activeProject = useMemo(() => text.projects[activeIndex], [activeIndex, text.projects])

  function goTo(index) {
    const normalized = (index + total) % total
    const movingForward = normalized > activeIndex || (activeIndex === total - 1 && normalized === 0)
    setDirection(movingForward ? 1 : -1)
    setActiveIndex(normalized)
  }

  function goNext() {
    goTo(activeIndex + 1)
  }

  function goPrev() {
    goTo(activeIndex - 1)
  }

  function handleTouchStart(event) {
    touchStartX.current = event.touches[0]?.clientX ?? null
    didSwipe.current = false
    setPaused(true)
  }

  function handleTouchEnd(event) {
    const startX = touchStartX.current
    const endX = event.changedTouches[0]?.clientX
    touchStartX.current = null
    setPaused(false)

    if (startX == null || endX == null) return
    const distance = endX - startX
    if (Math.abs(distance) < swipeThreshold) return

    didSwipe.current = true
    window.setTimeout(() => { didSwipe.current = false }, 450)
    distance < 0 ? goNext() : goPrev()
  }

  function handleMediaClick(event) {
    if (!didSwipe.current) return
    event.preventDefault()
    didSwipe.current = false
  }

  useEffect(() => {
    if (reduceMotion || paused || total < 2) return undefined

    const timer = window.setInterval(() => {
      setDirection(1)
      setActiveIndex((current) => (current + 1) % total)
    }, 7000)

    return () => window.clearInterval(timer)
  }, [paused, reduceMotion, total])

  return (
    <section className="proof-section" id="proof">
      <div className="section-inner">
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

        <div
          className="proof-slider-shell"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="proof-slider-head">
            <div className="proof-slider-counter" aria-live="polite">
              <span>{String(activeIndex + 1).padStart(2, '0')}</span>
              <span>/</span>
              <span>{String(total).padStart(2, '0')}</span>
            </div>

            <div className="proof-slider-controls" aria-label={text.kicker}>
              <button type="button" className="proof-slider-button" onClick={goPrev} aria-label={text.previous}>
                <ArrowLeftIcon size={18} aria-hidden="true" />
              </button>
              <button type="button" className="proof-slider-button" onClick={goNext} aria-label={text.next}>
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
                initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
                transition={{ duration: reduceMotion ? 0 : 0.5, ease }}
              >
                <a
                  className="proof-media"
                  href={activeProject.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${text.view}: ${activeProject.title}`}
                  onClick={handleMediaClick}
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
      </div>
    </section>
  )
}
