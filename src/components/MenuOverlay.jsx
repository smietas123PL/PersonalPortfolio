import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRightIcon, LinkedInIcon } from '../icons'
import { LINKEDIN_URL } from '../content'
import { navigationFor } from '../routes/registry.mjs'

const ease = [0.16, 1, 0.3, 1]
const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function MenuOverlay({ open, onClose, text, triggerRef, route }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const links = navigationFor(route).map(item=>[item.href,item.id==='home'?text.homeLabel:text[item.id],item.current])

  useEffect(() => {
    if (!open) return undefined

    const previousActiveElement = document.activeElement
    const frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus())

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = [...dialogRef.current.querySelectorAll(focusableSelector)]
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (!dialogRef.current.contains(document.activeElement)) {
        event.preventDefault()
        ;(event.shiftKey ? last : first).focus()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('keydown', handleKeyDown)
      const target = triggerRef?.current || previousActiveElement
      window.requestAnimationFrame(() => target?.focus?.())
    }
  }, [open, onClose, triggerRef])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="site-menu"
          className="menu-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={dialogRef}
            className="menu-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={text.primaryNavigation}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <button ref={closeButtonRef} className="menu-close" type="button" onClick={onClose}>
              {text.close}
            </button>

            <nav className="menu-panel" aria-label={text.primaryNavigation}>
              {links.map(([href, label, current], index) => (
                <motion.a
                  key={href}
                  href={href}
                  aria-current={current?'page':undefined}
                  onClick={onClose}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.06 * index, duration: 0.5, ease }}
                >
                  {label}
                </motion.a>
              ))}
              <a className="menu-linkedin" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                <LinkedInIcon size={18} aria-hidden="true" />
                {text.linkedin}
                <ArrowUpRightIcon size={18} aria-hidden="true" />
              </a>
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
