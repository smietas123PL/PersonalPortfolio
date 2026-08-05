import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SectionHeader } from '../components/SectionHeader'

const ease = [0.16, 1, 0.3, 1]

export function Approach({ text }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeStep = text.steps[activeIndex]

  return (
    <section className="approach-section" id="approach">
      <div className="approach-intro">
        <SectionHeader kicker={text.kicker} title={text.title} />
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
        >
          {text.body}
        </motion.p>
      </div>

      <div className="approach-layout">
        <div className="approach-steps" role="tablist" aria-label={text.kicker}>
          {text.steps.map(([title], index) => (
            <button
              type="button"
              key={title}
              className={`approach-step-button${index === activeIndex ? ' is-active' : ''}`}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              role="tab"
              aria-selected={index === activeIndex}
              aria-controls={`approach-panel-${index}`}
              id={`approach-tab-${index}`}
            >
              <span className="approach-step-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="approach-step-title">{title}</span>
            </button>
          ))}
        </div>

        <div className="approach-panel-wrap">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeStep[0]}
              id={`approach-panel-${activeIndex}`}
              className="approach-panel"
              role="tabpanel"
              aria-labelledby={`approach-tab-${activeIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.42, ease }}
            >
              <span className="approach-panel-kicker">{text.kicker}</span>
              <h3>{activeStep[0]}</h3>
              <p>{activeStep[1]}</p>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
