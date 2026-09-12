import { Section } from '../Section'
import { resume } from '../../content/site'

export function Experience() {
  return (
    <Section
      id="experience"
      index={2}
      eyebrow="Career"
      title="Experience"
      blurb="Where I've built things and grown."
    >
      <ol className="timeline">
        {resume.experience.map((job) => (
          <li key={`${job.role}-${job.company}`} className="timeline-item">
            <span className="timeline-marker" aria-hidden="true" />
            <div className="panel timeline-card">
              <header className="timeline-head">
                <div>
                  <h3 className="timeline-role">{job.role}</h3>
                  <p className="timeline-company">{job.company}</p>
                </div>
                <span className="timeline-period">{job.period}</span>
              </header>
              <p className="timeline-summary">{job.summary}</p>
              <ul className="timeline-highlights">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}