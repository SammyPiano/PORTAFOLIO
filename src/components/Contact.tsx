import { ArrowDownToLine, ArrowUpRight, FileDown, Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import type { Translation } from '../data/portfolio'

const contactIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  WhatsApp: MessageCircle,
}

export default function Contact({ copy }: { copy: Translation }) {
  return (
    <section className="contact-section" id="contacto" aria-labelledby="contact-title">
      <div className="section-wrap section-block contact-content">
        <div className="contact-copy">
          <p className="eyebrow">{copy.ui.contact.eyebrow}</p>
          <h2 id="contact-title">{copy.ui.contact.titleFirst}<br />{copy.ui.contact.titleSecond}</h2>
          <p>{copy.ui.contact.description}</p>
          <a className="button button-primary email-button" href={portfolio.contactEmail}>
            <Mail size={17} aria-hidden="true" /> {copy.ui.contact.emailButton} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="contact-links" aria-label={copy.ui.contact.linksLabel}>
          {portfolio.contact.map((item) => {
            const Icon = contactIcons[item.label]
            return (
              <a className="contact-link" key={item.label} href={item.href} target="_blank" rel="noreferrer">
                <span className="contact-link-main"><Icon size={18} aria-hidden="true" /><span>{item.label}</span></span>
                <ArrowUpRight className="contact-link-arrow" size={17} aria-hidden="true" />
              </a>
            )
          })}
          <a className="cv-link" href={portfolio.cv} download="Argenis-Samuel-Castanos-CV.pdf">
            <span className="contact-link-main"><FileDown size={18} aria-hidden="true" /><span>{copy.ui.contact.cvButton}</span></span>
            <ArrowDownToLine className="contact-link-arrow" size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
