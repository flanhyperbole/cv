import './edition.css'
import { resume } from '../../content/site'
import { IMAGES } from '../shared/assets'
import { EngIcon, type EngIconName } from '../shared/icons'
import { useSpatialScroll } from '../shared/useSpatialScroll'

const GROUP_ICONS: EngIconName[] = ['brackets', 'layers', 'database']
const CLINICAL_ICONS: EngIconName[] = ['shield', 'bug', 'pipeline', 'cpu']
const UNIT_COUNT = 5

function Seal({ icon, code, className = '' }: { icon: EngIconName; code: string; className?: string }) {
  return (
    <div className={`seal ${className}`.trim()}>
      <EngIcon name={icon} size={22} strokeWidth={2} />
      <span>{code}</span>
    </div>
  )
}

function ClinicalPhoto({
  src,
  alt,
  code,
  variant,
  className = '',
}: {
  src: string
  alt: string
  code: string
  variant: 'teal' | 'red'
  className?: string
}) {
  return (
    <figure className={`photo-frame photo-frame--${variant} ${className}`.trim()}>
      <div className="clinical-photo">
        <img src={src} alt={alt} />
      </div>
      <figcaption className="photo-caption">
        <span>{code}</span>
        <span className="photo-caption-ticks" aria-hidden="true">+ + + + +</span>
      </figcaption>
    </figure>
  )
}

export default function Edition() {
  const ref = useSpatialScroll()

  return (
    <div className="edition-health" ref={ref}>
      <div className="tunnel-field" aria-hidden="true">
        <span className="tunnel-ring tunnel-ring--a" />
        <span className="tunnel-ring tunnel-ring--b" />
        <span className="tunnel-ring tunnel-ring--c" />
        <span className="tunnel-ring tunnel-ring--d" />
        <span className="tunnel-cross tunnel-cross--h" />
        <span className="tunnel-cross tunnel-cross--v" />
      </div>
      <div className="crosshair-overlay" aria-hidden="true" />

      <main className="dosage-main">
        <section className="sheet-section sheet-section--hero" data-space-section>
          <div className="sheet-stage">
            <div className="poster-sheet poster-sheet--hero keep-together">
              <div className="hazard-band" aria-hidden="true" />
              <div className="hero-reg">
                <span className="lot-code">LOT 05 · DOSAGE</span>
                <span>{resume.location}</span>
              </div>

              <div className="hero-headline">
                <h1 className="hero-name">{resume.name}</h1>
                <div className="hero-title-band">
                  <span>{resume.title}</span>
                </div>
              </div>

              <p className="hero-tagline">{resume.tagline}</p>

              <div className="hero-body">
                <div className="hero-copy-col">
                  <div className="dose-display keep-together">
                    {resume.stats.map((stat) => (
                      <div className="dose-item" key={stat.label}>
                        <span className="dose-value">{stat.value}</span>
                        <span className="dose-label">{stat.label}</span>
                      </div>
                    ))}
                    <Seal icon="shield" code="Rx" className="seal--hero" />
                  </div>
                  <div className="rx-intro keep-together">
                    <span className="rx-mark" aria-hidden="true">Rx</span>
                    <p>{resume.intro}</p>
                  </div>
                </div>
                <ClinicalPhoto
                  src={IMAGES.mudPortrait}
                  alt="Duotone clinical portrait"
                  code="LOT 05-A"
                  variant="teal"
                  className="hero-photo"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="sheet-section sheet-section--skills" data-space-section>
          <div className="sheet-stage">
            <div className="poster-sheet poster-sheet--skills keep-together">
              <div className="hazard-band" aria-hidden="true" />
              <header className="sheet-header">
                <div className="sheet-title-wrap">
                  <span className="lot-code">LOT 05 / 02</span>
                  <h2>SKILLS</h2>
                </div>
                <div className="seal-row" aria-hidden="true">
                  {CLINICAL_ICONS.map((icon, i) => (
                    <Seal key={icon} icon={icon} code={`0${i + 1}`} />
                  ))}
                </div>
              </header>

              <div className="skills-grid">
                {resume.skills.map((group, groupIndex) => (
                  <article className="rx-card keep-together" key={group.category}>
                    <div className="rx-card-head">
                      <Seal icon={GROUP_ICONS[groupIndex % GROUP_ICONS.length]} code={`0${groupIndex + 1}`} />
                      <h3>{group.category}</h3>
                    </div>
                    <ul className="dose-list">
                      {group.skills.map((skill, skillIndex) => {
                        const level = skill.level ?? 0
                        return (
                          <li className="dose-row" key={`${group.category}-${skill.name}-${skillIndex}`}>
                            <span className="dose-row-name">{skill.name}</span>
                            <span className="dose-units" aria-hidden="true">
                              {Array.from({ length: UNIT_COUNT }, (_, unitIndex) => (
                                <span
                                  className={`dose-pill${unitIndex < level ? ' is-filled' : ''}`}
                                  key={unitIndex}
                                />
                              ))}
                            </span>
                            <span className="dose-row-code">{String(level).padStart(2, '0')} U</span>
                          </li>
                        )
                      })}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="skills-foot">
                <div className="warning-strip keep-together">
                  <span className="warning-mark" aria-hidden="true">!</span>
                  <span className="lot-code">LOT 05-C · 0{UNIT_COUNT} U</span>
                </div>
                <ClinicalPhoto
                  src={IMAGES.inkSplat}
                  alt="Ink contamination graphic"
                  code="LOT 05-C"
                  variant="red"
                  className="warning-photo"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="sheet-section sheet-section--experience" data-space-section>
          <div className="sheet-stage">
            <div className="poster-sheet poster-sheet--experience keep-together">
              <div className="hazard-band" aria-hidden="true" />
              <header className="sheet-header">
                <div className="sheet-title-wrap">
                  <span className="lot-code">LOT 05 / 03 · CASE HISTORY</span>
                  <h2>EXPERIENCE</h2>
                </div>
                <div className="seal-row" aria-hidden="true">
                  <Seal icon="pipeline" code="01" />
                  <Seal icon="bug" code="02" />
                  <Seal icon="cpu" code="03" />
                </div>
              </header>

              <div className="case-list">
                {resume.experience.map((job, jobIndex) => (
                  <article className="case-row keep-together" key={`${job.company}-${jobIndex}`}>
                    <div className="case-meta">
                      <span className="case-index">0{jobIndex + 1}</span>
                      <span className="case-period">{job.period}</span>
                    </div>
                    <h3 className="case-role">{job.role}</h3>
                    <div className="case-company">
                      <span>{job.company}</span>
                    </div>
                    <p className="case-summary">{job.summary}</p>
                    <ul className="case-highlights">
                      {job.highlights.map((highlight, highlightIndex) => (
                        <li key={highlightIndex}>{highlight}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <ClinicalPhoto
                src={IMAGES.mudAction}
                alt="Duotone case-study photograph"
                code="LOT 05-B"
                variant="teal"
                className="case-photo"
              />
            </div>
          </div>
        </section>

        <section className="sheet-section sheet-section--contact" data-space-section>
          <div className="sheet-stage">
            <div className="poster-sheet poster-sheet--contact keep-together">
              <div className="hazard-band" aria-hidden="true" />
              <header className="sheet-header">
                <div className="sheet-title-wrap">
                  <span className="lot-code">LOT 05 / 04</span>
                  <h2>CONTACT</h2>
                </div>
                <span className="rx-mark rx-mark--large" aria-hidden="true">Rx</span>
              </header>

              <div className="contact-layout">
                <div className="contact-form keep-together">
                  <Seal icon="key" code="Rx" className="seal--contact" />
                  <ul className="contact-list">
                    {resume.contact.map((item) => (
                      <li className="contact-row" key={item.label}>
                        <span className="contact-label">{item.label}</span>
                        {item.href ? (
                          <a
                            className="contact-value"
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="contact-value">{item.value}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="specimen-pair">
                  <ClinicalPhoto
                    src={IMAGES.tealPortrait}
                    alt="Duotone clinical specimen"
                    code="LOT 05-D"
                    variant="teal"
                  />
                  <ClinicalPhoto
                    src={IMAGES.purplePortrait}
                    alt="Duotone clinical specimen"
                    code="LOT 05-E"
                    variant="red"
                  />
                </div>
              </div>

              <footer className="colophon">
                <span>{resume.footer}</span>
                <span className="lot-code">LOT 05 · DOSAGE</span>
              </footer>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
