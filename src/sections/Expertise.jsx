import { motion } from 'motion/react'
import { SectionHeader } from '../components/SectionHeader'

const ease = [0.16, 1, 0.3, 1]

export function Expertise({ text, actions }) {
  return (
    <section className="expertise-section" id="expertise">
      <div className="section-inner">
        <SectionHeader kicker={text.kicker} title={text.title} />

        <div className="expertise-grid">
          {text.items.map((item, index) => (
            <motion.article
              className="expertise-card"
              key={item.title}
              initial={false}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.08, ease }}
            >
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.challenge && <p className="pillar-challenge"><strong>{text.challengeLabel}</strong> {item.challenge}</p> }
              {item.challenge && <p className="pillar-label">{text.capabilityLabel}</p>}
              <ul>
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              {item.outcome && <p className="pillar-outcome"><strong>{text.outcomeLabel}</strong> {item.outcome}</p>}
            </motion.article>
          ))}
        </div>
        {actions}
      </div>
    </section>
  )
}
