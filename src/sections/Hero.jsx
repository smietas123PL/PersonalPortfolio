import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowDownIcon, ArrowUpRightIcon } from '../icons'
import { VideoBackground, useVideoMode } from '../components/VideoBackground'

const ease = [0.16, 1, 0.3, 1]

export function Hero({ text, language, primaryHref='#approach' }) {
  const mode=useVideoMode()
  const [stopped,setStopped]=useState(false)
  const label=language==='pl'?'Animacja tła':'Background animation'
  return (
    <section className="hero-shell" id="top">
      <VideoBackground mode={mode} stopped={stopped}/>
      <motion.div
        className="hero-content"
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.9, ease }}
      >
        <div className="hero-copy">
          <motion.p
            className="hero-eyebrow"
            initial={false}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7, ease }}
          >
            {text.eyebrow}
          </motion.p>

          <motion.h1
            initial={false}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.8, ease }}
          >
            {text.title.map((line) => <span key={line}>{line}</span>)}
          </motion.h1>

          <motion.p
            className="hero-lead"
            initial={false}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.82, duration: 0.8, ease }}
          >
            {text.lead}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={false}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.98, duration: 0.8, ease }}
          >
            <a className="button button-primary" href={primaryHref}>
              {text.primary}
              <ArrowUpRightIcon size={15} aria-hidden="true" />
            </a>
          </motion.div>

          <div className="motion-control-slot">
            {mode&&<button type="button" className="motion-control" aria-pressed={!stopped} onClick={()=>setStopped(value=>!value)}>
              <span aria-hidden="true">{stopped?'▶':'Ⅱ'}</span><span>{label}</span>
            </button>}
          </div>
        </div>

        <div className="hero-bottom">
          <span className="scroll-note">
            <ArrowDownIcon size={14} aria-hidden="true" />
            {text.scroll}
          </span>
        </div>
      </motion.div>
    </section>
  )
}
