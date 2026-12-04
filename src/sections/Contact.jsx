import { useState, useRef, useEffect } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRightIcon, CheckIcon, CopyIcon, LinkedInIcon, MailIcon } from '../icons'
import { EMAIL, LINKEDIN_URL } from '../content'

const ease = [0.16, 1, 0.3, 1]

export function Contact({ text, buildYear, standalone=false }) {
  const [status,setStatus]=useState('idle')
  const timer=useRef(null)
  useEffect(()=>()=>window.clearTimeout(timer.current),[])
  const copied=status==='success'
  const Wrapper=standalone?'section':'footer'
  async function copyEmail() {
    window.clearTimeout(timer.current)
    let success=false
    try {
      if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(EMAIL);success=true}
    } catch {}
    if(!success){
      const active=document.activeElement
      const input=document.createElement('textarea')
      try{
        input.value=EMAIL;input.setAttribute('readonly','');input.style.position='fixed';input.style.opacity='0'
        document.body.appendChild(input);input.select()
        success=document.execCommand('copy')===true
      }catch{}finally{input.remove();active?.focus?.()}
    }
    setStatus(success?'success':'error')
    timer.current=window.setTimeout(()=>setStatus('idle'),4000)
  }

  return (
    <Wrapper className="contact-section" id="contact">
      <div className="section-inner contact-inner">
        <div className="contact-layout">
          <motion.div
            className="contact-heading"
            initial={false}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease }}
          >
            <p className="section-kicker">{text.kicker}</p>
            <h2>{text.title}</h2>
          </motion.div>

          <motion.div
            className="contact-card"
            initial={false}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
          >
            <div className="contact-primary">
              <p className="contact-copy">{text.body}</p>
              <div className="contact-actions">
                <a className="contact-button contact-button-primary" href={`mailto:${EMAIL}`}>
                  <MailIcon size={17} aria-hidden="true" />
                  {text.write}
                </a>
                <button type="button" className="contact-button" onClick={copyEmail}>
                  {copied ? <CheckIcon size={17} aria-hidden="true" /> : <CopyIcon size={17} aria-hidden="true" />}
                  {copied ? text.copied : text.copy}
                </button>
                <a className="contact-button" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                  <LinkedInIcon size={17} aria-hidden="true" />
                  {text.linkedin}
                  <ArrowUpRightIcon size={15} aria-hidden="true" />
                </a>
              </div>
              <p role="status" aria-live="polite" className="clipboard-feedback">{status==='success'?text.copied:status==='error'?text.copyError:''}</p>
            </div>

            <div className="contact-email-row">
              <span>{text.emailLabel}</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </motion.div>
        </div>

        {!standalone && <div className="footer-meta">
          <span>© {buildYear} {text.copyright}</span>
          <span>{text.location}</span>
        </div>}
      </div>
    </Wrapper>
  )
}
