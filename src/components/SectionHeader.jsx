import { motion } from 'motion/react'

const ease = [0.16, 1, 0.3, 1]

export function SectionHeader({ kicker, title, inverted = false }) {
  return (
    <motion.div
      className={`section-header${inverted ? ' is-inverted' : ''}`}
      initial={{ y: 24, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease }}
    >
      <p className="section-kicker">{kicker}</p>
      <h2>{title}</h2>
    </motion.div>
  )
}
