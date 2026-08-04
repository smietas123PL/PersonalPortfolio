import { motion } from 'motion/react'
import { SectionHeader } from '../components/SectionHeader'
import { ArrowUpRightIcon } from '../icons'

const ease = [0.16, 1, 0.3, 1]

export function Proof({ text }) {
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

      <div className="proof-grid">
        {text.projects.map((project, index) => (
          <motion.article
            className="proof-card"
            key={project.title}
            initial={{ y: 28, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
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
