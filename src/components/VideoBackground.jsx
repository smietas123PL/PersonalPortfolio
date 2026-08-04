import { motion, useReducedMotion } from 'motion/react'
import heroVideo from '../assets/hero-video.mp4'

const ease = [0.16, 1, 0.3, 1]

export function VideoBackground() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="video-stage" aria-hidden="true">
      <motion.div
        className="video-wrap"
        initial={reduceMotion ? false : { opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 1.8, ease }}
      >
        <video
          autoPlay={!reduceMotion}
          muted
          playsInline
          loop={!reduceMotion}
          preload="metadata"
          poster="/hero-poster.webp"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      </motion.div>
      <div className="video-wash" />
    </div>
  )
}
