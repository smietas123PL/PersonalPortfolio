import { motion } from 'motion/react'
import { ArrowDownIcon, ArrowUpRightIcon, LinkedInIcon } from '../icons'
import { LINKEDIN_URL } from '../content'
import { VideoBackground } from '../components/VideoBackground'

const ease = [0.16, 1, 0.3, 1]

export function Hero({ text }) {
  return (
    <section className="hero-shell" id="top">
      <VideoBackground />
      <motion.div
        className="hero-content"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.9, ease }}
      >
        <div className="hero-copy">
          <motion.p
            className="hero-eyebrow"
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7, ease }}
          >
            {text.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.8, ease }}
          >
            {text.title.map((line) => <span key={line}>{line}</span>)}
          </motion.h1>

          <motion.p
            className="hero-lead"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.82, duration: 0.8, ease }}
          >
            {text.lead}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.98, duration: 0.8, ease }}
          >
            <a className="button button-primary" href="#contact">
              {text.primary}
              <ArrowDownIcon size={15} aria-hidden="true" />
            </a>
            <a className="button button-secondary" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              <LinkedInIcon size={16} aria-hidden="true" />
              {text.secondary}
              <ArrowUpRightIcon size={14} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.a
            className="hero-tertiary"
            href="#approach"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.7 }}
          >
            {text.tertiary}
            <ArrowDownIcon size={13} aria-hidden="true" />
          </motion.a>
        </div>

        <div className="hero-bottom">
          <span className="scroll-note">
            <ArrowDownIcon size={14} aria-hidden="true" />
            {text.scroll}
          </span>
          <div className="hero-tags" aria-label="Portfolio tags">
            {text.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
