import type { CSSProperties } from 'react'
import { resume } from '../../content/site'
import { IMAGES } from '../shared/assets'
import { EngIcon, type EngIconName } from '../shared/icons'
import { useSpatialScroll } from '../shared/useSpatialScroll'
import './edition.css'

const CODES = ['A-01', 'S-02', 'E-03', 'C-04'] as const
const ELEVATIONS = ['EL. +0.00', 'EL. +3.60', 'EL. +7.20', 'EL. +10.80'] as const
const SECTIONS = ['SEC. A-A', 'SEC. B-B', 'SEC. C-C', 'SEC. D-D'] as const
const TRUSSES: EngIconName[][] = [
  ['brackets', 'layers', 'cpu'],
  ['terminal', 'database', 'api'],
  ['workflow', 'merge', 'branch'],
  ['key', 'shield', 'package'],
]
const GROUP_ICONS: EngIconName[] = ['brackets', 'layers', 'server']
const JOB_ICONS: EngIconName[] = ['workflow', 'diff', 'pipeline']
const LEVEL_CELLS = [1, 2, 3, 4, 5]

function bayStyle(index: number): CSSProperties {
  return { '--bay-index': index } as CSSProperties
}

function LevelBar({ level }: { level?: 1 | 2 | 3 | 4 | 5 }) {
  return (
    <div className="ed-level" aria-hidden="true">
      {LEVEL_CELLS.map((cell) => (
        <span className={cell <= (level ?? 0) ? 'ed-level-cell is-filled' : 'ed-level-cell'} key={cell} />
      ))}
    </div>
  )
}

export default function Edition() {
  const ref = useSpatialScroll()

  return (
    <div className="edition-root edition-brutalist" ref={ref}>
      <div className="ed-corridor">
        <div className="ed-stage">
          <div className="ed-track">
            {/* 01 — ELEVATION */}
            <section className="ed-bay" data-space-section style={bayStyle(0)} aria-label={resume.name}>
              <div className="ed-bay-bg" aria-hidden="true">
                <div className="ed-ghost-numeral">01</div>
                <div className="ed-rebar ed-rebar--h" />
                <div className="ed-rebar ed-rebar--v" />
                <div className="ed-truss">
                  {TRUSSES[0].map((icon) => (
                    <EngIcon name={icon} size={150} strokeWidth={0.55} className="ed-truss-icon" key={icon} />
                  ))}
                </div>
              </div>

              <div className="ed-bay-content ed-hero">
                <div className="ed-beam ed-beam--top">
                  <span>{CODES[0]}</span>
                  <span>{ELEVATIONS[0]}</span>
                  <span>01 / 04</span>
                </div>

                <div className="ed-hero-stage">
                  <div className="ed-hero-slab">
                    <img className="ed-photo ed-photo--splat" src={IMAGES.inkSplat} alt="" />
                    <span className="ed-slab-code">{SECTIONS[0]}</span>
                  </div>
                  <div className="ed-hero-axis" aria-hidden="true" />
                  <h1 className="ed-hero-name">
                    <span className="ed-hero-name-line">{resume.name.split(' ')[0]}</span>
                    <span className="ed-hero-name-line ed-hero-name-line--band">{resume.name.split(' ').slice(1).join(' ')}</span>
                  </h1>
                </div>

                <div className="ed-hero-data">
                  <div className="ed-hero-identity keep-together">
                    <p className="ed-hero-title">{resume.title}</p>
                    <p className="ed-hero-tagline">{resume.tagline}</p>
                    <p className="ed-hero-location">{resume.location}</p>
                  </div>
                  <p className="ed-hero-intro keep-together">{resume.intro}</p>
                  <div className="ed-stats keep-together">
                    {resume.stats.map((stat) => (
                      <div className="ed-stat" key={stat.label}>
                        <span className="ed-stat-value">{stat.value}</span>
                        <span className="ed-stat-label">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 02 — SKILLS */}
            <section className="ed-bay" data-space-section style={bayStyle(1)} aria-label="Skills">
              <div className="ed-bay-bg" aria-hidden="true">
                <div className="ed-ghost-numeral">02</div>
                <div className="ed-rebar ed-rebar--h" />
                <div className="ed-truss ed-truss--right">
                  {TRUSSES[1].map((icon) => (
                    <EngIcon name={icon} size={130} strokeWidth={0.6} className="ed-truss-icon" key={icon} />
                  ))}
                </div>
              </div>

              <div className="ed-bay-content ed-skills">
                <div className="ed-beam ed-beam--top">
                  <span>{CODES[1]}</span>
                  <span>{ELEVATIONS[1]}</span>
                  <span>02 / 04</span>
                </div>

                <div className="ed-section-head">
                  <h2 className="ed-section-title">Skills</h2>
                  <div className="ed-photo-pair">
                    <div className="ed-photo-window ed-photo-window--tall">
                      <img className="ed-photo" src={IMAGES.tealPortrait} alt="" />
                    </div>
                    <div className="ed-photo-window ed-photo-window--small">
                      <img className="ed-photo" src={IMAGES.purplePortrait} alt="" />
                    </div>
                  </div>
                </div>

                <div className="ed-skills-grid">
                  {resume.skills.map((group, groupIndex) => (
                    <article className="ed-skill-group keep-together" key={group.category}>
                      <header className="ed-skill-head">
                        <span className="ed-index-mark">0{groupIndex + 1}</span>
                        <h3>{group.category}</h3>
                        <EngIcon name={GROUP_ICONS[groupIndex] ?? 'layers'} size={42} strokeWidth={1.2} className="ed-stamp-icon" />
                      </header>
                      <ul className="ed-skill-list">
                        {group.skills.map((skill) => (
                          <li className="ed-skill-row" key={skill.name}>
                            <span className="ed-skill-name">{skill.name}</span>
                            <LevelBar level={skill.level} />
                            <span className="ed-level-num">0{skill.level ?? 0}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 03 — EXPERIENCE */}
            <section className="ed-bay" data-space-section style={bayStyle(2)} aria-label="Experience">
              <div className="ed-bay-bg" aria-hidden="true">
                <div className="ed-ghost-numeral">03</div>
                <div className="ed-rebar ed-rebar--v ed-rebar--left" />
                <div className="ed-truss ed-truss--low">
                  {TRUSSES[2].map((icon) => (
                    <EngIcon name={icon} size={120} strokeWidth={0.6} className="ed-truss-icon" key={icon} />
                  ))}
                </div>
              </div>

              <div className="ed-bay-content ed-exp">
                <div className="ed-beam ed-beam--top">
                  <span>{CODES[2]}</span>
                  <span>{ELEVATIONS[2]}</span>
                  <span>03 / 04</span>
                </div>

                <div className="ed-section-head ed-section-head--exp">
                  <h2 className="ed-section-title">Experience</h2>
                  <div className="ed-photo-window ed-photo-window--strip">
                    <img className="ed-photo" src={IMAGES.mudAction} alt="" />
                    <span className="ed-slab-code">{SECTIONS[2]}</span>
                  </div>
                </div>

                <div className="ed-exp-grid">
                  {resume.experience.map((job, jobIndex) => (
                    <article className="ed-job keep-together" key={`${job.company}-${job.period}`}>
                      <div className="ed-job-top">
                        <span className="ed-index-mark">0{jobIndex + 1}</span>
                        <span className="ed-job-period">{job.period}</span>
                      </div>
                      <EngIcon name={JOB_ICONS[jobIndex] ?? 'workflow'} size={64} strokeWidth={1.1} className="ed-stamp-icon ed-job-stamp" />
                      <h3 className="ed-job-role">{job.role}</h3>
                      <p className="ed-job-company">{job.company}</p>
                      <p className="ed-job-summary">{job.summary}</p>
                      <ul className="ed-job-highlights">
                        {job.highlights.map((highlight, hi) => (
                          <li key={hi}>{highlight}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 04 — CONTACT */}
            <section className="ed-bay" data-space-section style={bayStyle(3)} aria-label="Contact">
              <div className="ed-bay-bg" aria-hidden="true">
                <div className="ed-ghost-numeral">04</div>
                <div className="ed-rebar ed-rebar--h ed-rebar--low" />
                <div className="ed-truss ed-truss--right">
                  {TRUSSES[3].map((icon) => (
                    <EngIcon name={icon} size={140} strokeWidth={0.55} className="ed-truss-icon" key={icon} />
                  ))}
                </div>
              </div>

              <div className="ed-bay-content ed-contact">
                <div className="ed-beam ed-beam--top">
                  <span>{CODES[3]}</span>
                  <span>{ELEVATIONS[3]}</span>
                  <span>04 / 04</span>
                </div>

                <div className="ed-contact-stage">
                  <h2 className="ed-contact-title">Contact</h2>
                  <div className="ed-contact-slab">
                    <img className="ed-photo" src={IMAGES.mudPortrait} alt="" />
                    <span className="ed-slab-code">{SECTIONS[3]}</span>
                  </div>
                </div>

                <div className="ed-contact-list">
                  {resume.contact.map((entry, entryIndex) => (
                    <div className="ed-contact-item keep-together" key={entry.label}>
                      <span className="ed-index-mark">0{entryIndex + 1}</span>
                      <span className="ed-contact-label">{entry.label}</span>
                      {entry.href ? (
                        <a className="ed-contact-value" href={entry.href}>
                          {entry.value}
                        </a>
                      ) : (
                        <span className="ed-contact-value">{entry.value}</span>
                      )}
                    </div>
                  ))}
                </div>

                <footer className="ed-footer">
                  <span>04 / 04</span>
                  <span>{resume.footer}</span>
                </footer>
              </div>
            </section>
          </div>

          <div className="ed-datum" aria-hidden="true">
            <div className="ed-datum-top">
              <span>01</span>
              <span>02</span>
              <span>03</span>
              <span>04</span>
            </div>
            <div className="ed-datum-rail">
              <div className="ed-datum-ticks" />
              <div className="ed-datum-fill" />
              <div className="ed-datum-cursor" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
