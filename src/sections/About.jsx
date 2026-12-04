import { motion } from 'motion/react'
import { SectionHeader } from '../components/SectionHeader'

const ease = [0.16, 1, 0.3, 1]

function EducationRows({ items, startIndex = 0 }) {
  return (
    <div className="credential-list education-list">
      {items.map((item, index) => (
        <motion.article
          className="credential-row education-row"
          key={`${item.degree}-${item.years}`}
          initial={false}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: Math.min((startIndex + index) * 0.04, 0.2), ease }}
        >
          <span className="credential-logo">
            <img src={item.logo} alt={item.logoAlt} loading="lazy" />
          </span>
          <span className="credential-date">{item.years}</span>
          <div className="credential-copy">
            <h5>{item.degree}</h5>
            <p>{item.institution}</p>
            {item.note && <small>{item.note}</small>}
          </div>
        </motion.article>
      ))}
    </div>
  )
}

function CertificationRows({ items, startIndex = 0 }) {
  return (
    <div className="credential-list certification-list">
      {items.map((item, index) => (
        <motion.article
          className="credential-row certification-row"
          key={`${item.name}-${item.issued}`}
          initial={false}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: Math.min((startIndex + index) * 0.04, 0.2), ease }}
        >
          <span className="credential-logo">
            <img src={item.logo} alt={item.logoAlt} loading="lazy" />
          </span>
          <div className="credential-copy">
            <h5>{item.name}</h5>
            <p>{item.issuer}</p>
            {item.status && <small>{item.status}</small>}
          </div>
          <span className="credential-date">{item.issued}</span>
        </motion.article>
      ))}
    </div>
  )
}

function HistoryDetails({ className, summary, close, heading, children }) {
  return (
    <details className={`credentials-history ${className}`}>
      <summary>
        <span className="summary-closed">{summary}</span>
        <span className="summary-open">{close}</span>
      </summary>
      <section className="credential-group credentials-history-section">
        <h4>{heading}</h4>
        {children}
      </section>
    </details>
  )
}

function Credentials({ text }) {
  const featuredEducation = text.education.slice(0, text.featuredEducationCount)
  const additionalEducation = text.education.slice(text.featuredEducationCount)
  const featuredCertifications = text.certifications.slice(0, text.featuredCertificationCount)
  const additionalCertifications = text.certifications.slice(text.featuredCertificationCount)

  return (
    <div className="credentials-block">
      <motion.div
        className="credentials-header"
        initial={false}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease }}
      >
        <p className="credentials-kicker">{text.kicker}</p>
        <h3>{text.title}</h3>
        <p className="credentials-lead">{text.lead}</p>
      </motion.div>

      <div className="credential-columns">
        <section className="credential-group" aria-labelledby="education-heading">
          <h4 id="education-heading">{text.educationLabel}</h4>
          <EducationRows items={featuredEducation} />
        </section>

        <section className="credential-group" aria-labelledby="certifications-heading">
          <h4 id="certifications-heading">{text.certificationsLabel}</h4>
          <CertificationRows items={featuredCertifications} />
        </section>
      </div>

      <div className="credentials-history-grid">
        {additionalEducation.length > 0 && (
          <HistoryDetails
            className="education-history"
            summary={text.educationHistorySummary}
            close={text.educationHistoryClose}
            heading={text.historyEducation}
          >
            <EducationRows items={additionalEducation} startIndex={text.featuredEducationCount} />
          </HistoryDetails>
        )}

        {additionalCertifications.length > 0 && (
          <HistoryDetails
            className="certification-history"
            summary={text.certificationHistorySummary}
            close={text.certificationHistoryClose}
            heading={text.historyCertifications}
          >
            <CertificationRows
              items={additionalCertifications}
              startIndex={text.featuredCertificationCount}
            />
          </HistoryDetails>
        )}
      </div>
    </div>
  )
}

export function About({ text, compact=false, actions }) {
  return (
    <section className="about-section" id="about">
      <div className="section-inner">
        <SectionHeader kicker={text.kicker} title={text.title} inverted />

        {text.stats && <dl className="executive-stats">{text.stats.map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
        <div className="about-grid">
          <motion.div
            className="about-copy"
            initial={false}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
          >
            <p>{text.body}</p>
            <blockquote>{text.quote}</blockquote>
          </motion.div>

          {!compact && <div className="fact-list">
            {text.facts.map(([label, value], index) => (
              <motion.div
                className="fact-row"
                key={label}
                initial={false}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.06, ease }}
              >
                <span>{label}</span>
                <strong>{value}</strong>
              </motion.div>
            ))}
          </div>}
        </div>
        {actions}
        {!compact && <Credentials text={text.credentials} />}
      </div>
    </section>
  )
}
