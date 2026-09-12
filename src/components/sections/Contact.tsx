import { Section } from '../Section'
import { resume } from '../../content/site'

export function Contact() {
  return (
    <Section
      id="contact"
      index={3}
      eyebrow="Reach out"
      title="Contact"
      blurb="Open to roles, collaborations and interesting problems."
    >
      <div className="contact-grid">
        {resume.contact.map((c) => (
          <a key={c.label} className="panel contact-card" href={c.href} target="_blank" rel="noreferrer">
            <span className="contact-label">{c.label}</span>
            <span className="contact-value">{c.value}</span>
            <span className="contact-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} {resume.name}</p>
        <p className="site-footer-note">{resume.footer}</p>
      </footer>
    </Section>
  )
}