import { Section } from '../Section'
import { resume } from '../../content/site'

export function Hero() {
  return (
    <Section
      id="hero"
      index={0}
      eyebrow="Developer CV"
      title={resume.name}
      blurb={`${resume.title} — ${resume.tagline}`}
    >
      <p className="hero-intro">{resume.intro}</p>

      <div className="hero-stats">
        {resume.stats.map((s) => (
          <div key={s.label} className="hero-stat">
            <span className="hero-stat-value">{s.value}</span>
            <span className="hero-stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="hero-cta">
        <a className="btn btn-primary" href="#contact">
          Say hello
        </a>
        <a className="btn btn-ghost" href="#skills">
          Explore skills
        </a>
      </div>

      <p className="hero-meta">
        <span className="hero-location">{resume.location}</span>
        <span className="hero-scroll-hint" aria-hidden="true">
          scroll to morph ↓
        </span>
      </p>
    </Section>
  )
}