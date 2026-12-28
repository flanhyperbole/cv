import { resume } from '../../content/site'
import { IMAGES } from '../shared/assets'
import { EngIcon, type EngIconName } from '../shared/icons'
import { useSpatialScroll } from '../shared/useSpatialScroll'
import './edition.css'

const SKILL_GLYPHS: Record<string, EngIconName> = {
  Languages: 'brackets',
  Frontend: 'layers',
  'Backend & Infra': 'database',
}

const STORY_ART = [IMAGES.mudPortrait, IMAGES.tealPortrait, IMAGES.inkSplat] as const
const STORY_GLYPHS: EngIconName[] = ['merge', 'shield', 'pipeline']
const CONTACT_GLYPHS: EngIconName[] = ['key', 'api', 'terminal']

export default function Edition() {
  const ref = useSpatialScroll()

  return (
    <div className="edition-root edition-manga" ref={ref}>
      <section className="m-spread m-cover" data-space-section>
        <div className="m-issue-bar keep-together">
          <span className="m-issue-tag">ISSUE 08</span>
          <span className="m-folio">P.01</span>
        </div>

        <h1 className="m-masthead keep-together">
          {resume.name.split(' ').map((word) => (
            <span key={word}>{word}</span>
          ))}
        </h1>

        <div className="m-cover-grid">
          <div className="m-panel m-hero-art keep-together">
            <img className="m-art-img m-art-hero" src={IMAGES.purplePortrait} alt="" />
            <div className="m-speedburst" aria-hidden="true" />
            <div className="m-screentone" aria-hidden="true" />
            <div className="m-slash m-slash-cyan" aria-hidden="true" />
            <div className="m-sidebar m-sidebar-black" aria-hidden="true">
              <span>ISSUE 08</span>
            </div>
          </div>

          <div className="m-cover-right">
            <div className="m-panel m-splat-panel keep-together">
              <img className="m-art-img m-art-splat" src={IMAGES.inkSplat} alt="" />
              <div className="m-glyph-row" aria-hidden="true">
                <span className="m-glyph m-glyph-cyan">
                  <EngIcon name="terminal" size={24} strokeWidth={2.2} />
                </span>
                <span className="m-glyph m-glyph-magenta">
                  <EngIcon name="branch" size={24} strokeWidth={2.2} />
                </span>
                <span className="m-glyph">
                  <EngIcon name="shield" size={24} strokeWidth={2.2} />
                </span>
                <span className="m-glyph m-glyph-cyan">
                  <EngIcon name="commit" size={24} strokeWidth={2.2} />
                </span>
              </div>
            </div>

            <div className="m-panel m-cover-copy keep-together">
              <div className="m-caption m-caption-title">
                <span className="m-impact">{resume.title}</span>
                <span className="m-meta">{resume.location}</span>
              </div>

              <div className="m-balloon m-balloon-tag">
                <p>{resume.tagline}</p>
              </div>

              <div className="m-caption m-caption-intro">
                <p>{resume.intro}</p>
              </div>

              {resume.stats.map((stat) => (
                <div className="m-stat-burst keep-together" key={stat.label}>
                  <span className="m-stat-value">{stat.value}</span>
                  <span className="m-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="m-bottom-folio keep-together">
          <span>01</span>
        </div>
      </section>

      <section className="m-spread m-banner" data-space-section>
        <div className="m-banner-head keep-together">
          <span className="m-section-word">SKILLS</span>
          <span className="m-folio">P.02</span>
        </div>

        <div className="m-banner-grid">
          {resume.skills.map((group, i) => (
            <article className={`m-panel m-skill-group m-skill-${i} keep-together`} key={group.category}>
              <div className="m-skill-head">
                <span className="m-skill-icon" aria-hidden="true">
                  <EngIcon name={SKILL_GLYPHS[group.category] ?? 'cpu'} size={26} strokeWidth={2.2} />
                </span>
                <h2>{group.category}</h2>
              </div>
              <ul className="m-skill-list">
                {group.skills.map((skill) => (
                  <li className="m-skill-row" key={`${group.category}-${skill.name}`}>
                    <span className="m-skill-name">{skill.name}</span>
                    <span className="m-stars" aria-label={`${skill.level ?? 0} / 5`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span
                          key={n}
                          className={n <= (skill.level ?? 0) ? 'm-star is-inked' : 'm-star'}
                          aria-hidden="true"
                        >
                          ★
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="m-panel-tone" aria-hidden="true" />
            </article>
          ))}

          <div className="m-panel m-banner-art keep-together">
            <img src={IMAGES.tealPortrait} alt="" />
            <div className="m-screentone" aria-hidden="true" />
          </div>
        </div>

        <div className="m-banner-foot keep-together">
          <div className="m-speed-band" aria-hidden="true" />
          <img className="m-banner-splat" src={IMAGES.inkSplat} alt="" aria-hidden="true" />
        </div>
      </section>

      {resume.experience.map((job, i) => (
        <section className="m-spread m-story" data-space-section key={`${job.company}-${job.period}`}>
          <div className="m-story-bar keep-together">
            <span className="m-folio">P.0{i + 3}</span>
            {i === 0 && <span className="m-section-word">EXPERIENCE</span>}
            <span className="m-panel-num">0{i + 1}</span>
          </div>

          <div className="m-story-grid">
            <div className={`m-panel m-story-art m-story-art-${i} keep-together`}>
              <img src={STORY_ART[i % STORY_ART.length]} alt="" />
              <div className="m-speedburst" aria-hidden="true" />
              <div className="m-screentone" aria-hidden="true" />
              <span className="m-story-num" aria-hidden="true">0{i + 1}</span>
              <span className="m-glyph m-glyph-stamp" aria-hidden="true">
                <EngIcon name={STORY_GLYPHS[i % STORY_GLYPHS.length]} size={32} strokeWidth={2} />
              </span>
              <div className="m-sidebar m-sidebar-cyan" aria-hidden="true">
                <span>P.0{i + 3}</span>
              </div>
            </div>

            <div className="m-panel m-story-copy keep-together">
              <div className="m-caption m-job-head">
                <span className="m-job-period">{job.period}</span>
                <h2 className="m-impact m-job-role">{job.role}</h2>
                <span className="m-job-company">{job.company}</span>
              </div>

              <div className="m-caption m-job-summary">
                <p>{job.summary}</p>
              </div>

              <ul className="m-highlights">
                {job.highlights.map((text, j) => (
                  <li
                    className={j === 0 ? 'm-balloon m-highlight-balloon' : 'm-caption m-highlight-box'}
                    key={text}
                  >
                    <span className="m-bullet" aria-hidden="true">★</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <footer className="m-spread m-contact" data-space-section>
        <div className="m-contact-bar keep-together">
          <span className="m-section-word">CONTACT</span>
          <span className="m-folio">P.06</span>
        </div>

        <div className="m-contact-grid">
          {resume.contact.map((item, i) => (
            <div className={`m-panel m-contact-card m-contact-${i} keep-together`} key={item.label}>
              <span className="m-glyph m-glyph-contact" aria-hidden="true">
                <EngIcon name={CONTACT_GLYPHS[i % CONTACT_GLYPHS.length]} size={28} strokeWidth={2} />
              </span>
              <span className="m-contact-label">{item.label}</span>
              {item.href ? (
                <a className="m-contact-value" href={item.href}>
                  {item.value}
                </a>
              ) : (
                <span className="m-contact-value">{item.value}</span>
              )}
              <div className="m-panel-tone" aria-hidden="true" />
            </div>
          ))}

          <div className="m-panel m-contact-art keep-together">
            <img src={IMAGES.mudAction} alt="" />
            <div className="m-screentone" aria-hidden="true" />
          </div>
        </div>

        <div className="m-colophon keep-together">
          <span className="m-colophon-text">{resume.footer}</span>
          <span className="m-colophon-issue">ISSUE 08</span>
        </div>
      </footer>
    </div>
  )
}
