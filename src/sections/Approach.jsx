import { motion } from 'motion/react'
import { SectionHeader } from '../components/SectionHeader'

const ease = [0.16, 1, 0.3, 1]

export function Approach({ text }) {
  return (
    <section className="approach-section" id="approach">
      <div className="section-inner">
        <div className="approach-intro">
          <SectionHeader kicker={text.kicker} title={text.title} />
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.12, ease }}
          >
            {text.body}
          </motion.p>
        </div>

        <div className="steps-list">
          {text.steps.map(([title, description], index) => (
            <motion.article
              className="step-row"
              key={title}
              initial={{ y: 22, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.07, ease }}
            >
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
