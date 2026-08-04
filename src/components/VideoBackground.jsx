import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import heroVideo from '../assets/hero-video.mp4'
import heroVideoMobile from '../assets/hero-video-mobile.mp4'

const ease = [0.16, 1, 0.3, 1]
const mobileQuery = '(max-width: 767px)'

export function VideoBackground() {
  const reduceMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState(() => (
    typeof window !== 'undefined' ? window.matchMedia(mobileQuery).matches : false
  ))

  useEffect(() => {
    const media = window.matchMedia(mobileQuery)
    const updateViewport = () => setIsMobile(media.matches)

    updateViewport()
    media.addEventListener?.('change', updateViewport)

    return () => media.removeEventListener?.('change', updateViewport)
  }, [])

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
          poster={isMobile ? '/hero-poster-mobile.webp' : '/hero-poster.webp'}
        >
          <source src={heroVideoMobile} type="video/mp4" media={mobileQuery} />
          <source src={heroVideo} type="video/mp4" />
        </video>
      </motion.div>
      <div className="video-wash" />
    </div>
  )
}
