import type { CSSProperties } from 'react'
import { resume } from '../../content/site'
import { IMAGES } from '../shared/assets'
import { EngIcon, type EngIconName } from '../shared/icons'
import { useSpatialScroll } from '../shared/useSpatialScroll'
import './edition.css'

/** Custom-property style helper for per-plane depth, tilt and orbit swing. */
function plane(vars: Record<string, string | number>): CSSProperties {
  return vars as CSSProperties
}

const nameFragments = (() => {
  const words = resume.name.trim().split(/\s+/)
  return words.flatMap((word, wordIndex) => {
    const cut = Math.ceil(word.length / 2)
    const halves = [word.slice(0, cut), word.slice(cut)].filter(Boolean)
    if (wordIndex < words.length - 1) halves[halves.length - 1] += ' '
    return halves
  })
})()

const SKILL_ICONS: EngIconName[] = ['brackets', 'database', 'layers']
const EXPERIENCE_ICONS: EngIconName[] = ['workflow', 'pipeline', 'merge']
const CONTACT_ICONS: EngIconName[] = ['key', 'api', 'terminal']
const ROMAN = ['I', 'II', 'III', 'IV']

function Scaffold({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 900"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="0" y1="90" x2="1200" y2="640" />
      <line x1="0" y1="640" x2="1200" y2="90" />
      <line x1="180" y1="0" x2="180" y2="900" />
      <line x1="690" y1="0" x2="690" y2="900" />
      <line x1="1020" y1="0" x2="1020" y2="900" />
      <line x1="0" y1="450" x2="1200" y2="450" />
      <circle cx="690" cy="450" r="230" />
      <circle cx="690" cy="450" r="340" />
      <circle cx="180" cy="450" r="130" />
      <polygon points="180,90 690,450 1020,90 1020,640 180,640" />
      <polygon points="430,210 900,190 1090,570 560,760" />
      <path d="M90 780 430 210 900 190 1090 570 560 760Z" strokeDasharray="6 8" />
      <path d="M0 300 430 210 560 760 1200 810" />
    </svg>
  )
}

function LevelGlyph({ level }: { level: number }) {
  return (
    <span className="ed-level">
      <span className="ed-level-steps" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={i < level ? 'ed-level-step is-on' : 'ed-level-step'} />
        ))}
      </span>
      <span className="ed-level-num">{level}/5</span>
    </span>
  )
}

export default function Edition() {
  const ref = useSpatialScroll()

  return (
    <div className="edition-root edition-cubism" ref={ref}>
      <div className="ed-canvas" aria-hidden="true">
        <div className="ed-canvas-weave" />
        <div className="ed-canvas-block ed-canvas-block--a" />
        <div className="ed-canvas-block ed-canvas-block--b" />
        <div className="ed-canvas-block ed-canvas-block--c" />
        <div className="ed-canvas-block ed-canvas-block--d" />
        <div className="ed-canvas-lines" />
      </div>

      <div className="ed-orbit">
        {/* ── I · Portrait / identity ─────────────────────────────── */}
        <section
          className="ed-section ed-hero"
          data-space-section
          style={plane({ '--idx': 0 })}
          aria-label={resume.name}
        >
          <div className="ed-stage ed-hero-stage">
            <div className="ed-plane ed-ground ed-ground--ochre" style={plane({ '--z': '-150px', '--swing': '3deg', '--ry': '-6deg' })} aria-hidden="true" />
            <div className="ed-plane ed-ground ed-ground--ink" style={plane({ '--z': '-135px', '--swing': '4deg', '--ry': '7deg' })} aria-hidden="true" />
            <div className="ed-plane ed-ground ed-ground--terra" style={plane({ '--z': '-120px', '--swing': '5deg', '--ry': '-4deg' })} aria-hidden="true" />

            <div className="ed-plane ed-shard ed-shard--a" style={plane({ '--z': '-70px', '--swing': '7deg', '--ry': '8deg', '--rz': '-6deg' })} aria-hidden="true">
              <div className="ed-shard-clip ed-cut-a">
                <img src={IMAGES.tealPortrait} alt="" />
              </div>
            </div>
            <div className="ed-plane ed-shard ed-shard--b" style={plane({ '--z': '-48px', '--swing': '6deg', '--ry': '-9deg', '--rz': '5deg' })} aria-hidden="true">
              <div className="ed-shard-clip ed-cut-b">
                <img src={IMAGES.purplePortrait} alt="" />
              </div>
            </div>
            <div className="ed-plane ed-shard ed-shard--c" style={plane({ '--z': '-20px', '--swing': '9deg', '--ry': '12deg', '--rz': '-11deg' })} aria-hidden="true">
              <div className="ed-shard-clip ed-cut-c">
                <img src={IMAGES.tealPortrait} alt="" />
              </div>
            </div>
            <div className="ed-plane ed-shard ed-shard--d" style={plane({ '--z': '0px', '--swing': '8deg', '--ry': '-11deg', '--rz': '9deg' })} aria-hidden="true">
              <div className="ed-shard-clip ed-cut-d">
                <img src={IMAGES.purplePortrait} alt="" />
              </div>
            </div>

            <div className="ed-plane ed-scaffold-plane" style={plane({ '--z': '18px', '--swing': '3deg' })} aria-hidden="true">
              <Scaffold className="ed-scaffold" />
            </div>
            <div className="ed-plane ed-wire-icon ed-wire-icon--branch" style={plane({ '--z': '26px', '--swing': '4deg' })} aria-hidden="true">
              <EngIcon name="branch" size={150} strokeWidth={0.75} />
            </div>
            <div className="ed-plane ed-wire-icon ed-wire-icon--layers" style={plane({ '--z': '30px', '--swing': '4deg' })} aria-hidden="true">
              <EngIcon name="layers" size={130} strokeWidth={0.75} />
            </div>
            <div className="ed-plane ed-wire-icon ed-wire-icon--database" style={plane({ '--z': '24px', '--swing': '4deg' })} aria-hidden="true">
              <EngIcon name="database" size={120} strokeWidth={0.75} />
            </div>

            <h1 className="ed-plane ed-name-row" aria-label={resume.name}>
              {nameFragments.map((fragment, i) => (
                <span
                  key={i}
                  className={`ed-name-frag ed-name-frag--${i}`}
                  style={plane({ '--z': `${140 + i * 10}px`, '--swing': '1deg' })}
                >
                  <span className="ed-name-cut ed-cut-name">{fragment === ' ' ? '\u00a0' : fragment.toUpperCase()}</span>
                </span>
              ))}
            </h1>

            <div className="ed-plane ed-facet-wrap ed-identity-wrap" style={plane({ '--z': '190px', '--swing': '1.2deg' })}>
              <div className="ed-facet ed-facet--parchment ed-cut-identity keep-together">
                <div className="ed-facet-index" aria-hidden="true">
                  <span className="ed-roman">{ROMAN[0]}</span>
                  <span className="ed-num">01</span>
                </div>
                <p className="ed-title">{resume.title}</p>
                <p className="ed-tagline">{resume.tagline}</p>
                <p className="ed-location">{resume.location}</p>
                <p className="ed-intro">{resume.intro}</p>
                <div className="ed-stats">
                  {resume.stats.map((stat) => (
                    <div className="ed-stat" key={stat.label}>
                      <span className="ed-stat-value">{stat.value}</span>
                      <span className="ed-stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── II · Skills ─────────────────────────────────────────── */}
        <section
          className="ed-section ed-skills"
          data-space-section
          style={plane({ '--idx': 1 })}
        >
          <div className="ed-stage ed-skills-stage">
            <h2 className="ed-section-mark">
              <span className="ed-roman">{ROMAN[1]}</span>
              <span className="ed-section-word">Skills</span>
            </h2>

            <div className="ed-plane ed-shard ed-shard--e" style={plane({ '--z': '-80px', '--swing': '7deg', '--ry': '9deg', '--rz': '-8deg' })} aria-hidden="true">
              <div className="ed-shard-clip ed-cut-e">
                <img src={IMAGES.purplePortrait} alt="" />
              </div>
            </div>
            <div className="ed-plane ed-shard ed-shard--f" style={plane({ '--z': '-60px', '--swing': '8deg', '--ry': '-8deg', '--rz': '6deg' })} aria-hidden="true">
              <div className="ed-shard-clip ed-cut-f">
                <img src={IMAGES.tealPortrait} alt="" />
              </div>
            </div>
            <div className="ed-plane ed-scaffold-plane ed-scaffold-plane--skills" style={plane({ '--z': '-10px', '--swing': '3deg' })} aria-hidden="true">
              <Scaffold className="ed-scaffold" />
            </div>
            <div className="ed-plane ed-wire-icon ed-wire-icon--cpu" style={plane({ '--z': '10px', '--swing': '4deg' })} aria-hidden="true">
              <EngIcon name="cpu" size={160} strokeWidth={0.75} />
            </div>

            <div className="ed-skill-cards">
              {resume.skills.map((group, gi) => (
                <div
                  key={`${group.category}-${gi}`}
                  className={`ed-plane ed-facet-wrap ed-skill-wrap ed-skill-wrap--${gi}`}
                  style={plane({ '--z': `${85 + gi * 22}px`, '--swing': '1.5deg', '--rz': `${[-2.5, 2, -1.5][gi]}deg` })}
                >
                  <div className={`ed-facet ed-facet--${gi === 1 ? 'ink' : 'parchment'} ed-cut-card keep-together`}>
                    <div className="ed-facet-head">
                      <span className="ed-num">0{gi + 2}</span>
                      <EngIcon name={SKILL_ICONS[gi % SKILL_ICONS.length]} size={38} strokeWidth={1.1} aria-hidden="true" />
                    </div>
                    <h3 className="ed-category">{group.category}</h3>
                    <ul className="ed-skill-list">
                      {group.skills.map((skill, si) => (
                        <li className="ed-skill-row" key={`${skill.name}-${si}`}>
                          <span className="ed-skill-name">{skill.name}</span>
                          <LevelGlyph level={skill.level ?? 1} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── III · Experience ────────────────────────────────────── */}
        <section
          className="ed-section ed-experience"
          data-space-section
          style={plane({ '--idx': 2 })}
        >
          <div className="ed-stage ed-experience-stage">
            <h2 className="ed-section-mark">
              <span className="ed-roman">{ROMAN[2]}</span>
              <span className="ed-section-word">Experience</span>
            </h2>

            <div className="ed-plane ed-shard ed-shard--g" style={plane({ '--z': '-90px', '--swing': '7deg', '--ry': '8deg', '--rz': '7deg' })} aria-hidden="true">
              <div className="ed-shard-clip ed-cut-g">
                <img src={IMAGES.tealPortrait} alt="" />
              </div>
            </div>
            <div className="ed-plane ed-shard ed-shard--h" style={plane({ '--z': '-65px', '--swing': '8deg', '--ry': '-10deg', '--rz': '-5deg' })} aria-hidden="true">
              <div className="ed-shard-clip ed-cut-h">
                <img src={IMAGES.purplePortrait} alt="" />
              </div>
            </div>
            <div className="ed-plane ed-scaffold-plane ed-scaffold-plane--exp" style={plane({ '--z': '-15px', '--swing': '3deg' })} aria-hidden="true">
              <Scaffold className="ed-scaffold" />
            </div>
            <div className="ed-plane ed-wire-icon ed-wire-icon--merge" style={plane({ '--z': '12px', '--swing': '4deg' })} aria-hidden="true">
              <EngIcon name="merge" size={170} strokeWidth={0.75} />
            </div>

            <div className="ed-exp-cards">
              {resume.experience.map((item, ei) => (
                <div
                  key={`${item.company}-${ei}`}
                  className={`ed-plane ed-facet-wrap ed-exp-wrap ed-exp-wrap--${ei}`}
                  style={plane({ '--z': `${90 + ei * 20}px`, '--swing': '1.4deg', '--rz': `${[1.5, -1.8, 1.2][ei]}deg` })}
                >
                  <div className={`ed-facet ed-facet--${ei === 1 ? 'ink' : 'parchment'} ed-cut-trap keep-together`}>
                    <div className="ed-facet-head">
                      <span className="ed-num">0{ei + 5}</span>
                      <span className="ed-period">{item.period}</span>
                      <EngIcon name={EXPERIENCE_ICONS[ei % EXPERIENCE_ICONS.length]} size={34} strokeWidth={1.1} aria-hidden="true" />
                    </div>
                    <h3 className="ed-role">{item.role}</h3>
                    <p className="ed-company">{item.company}</p>
                    <p className="ed-summary">{item.summary}</p>
                    <ul className="ed-highlights">
                      {item.highlights.map((highlight, hi) => (
                        <li key={hi}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── IV · Contact ────────────────────────────────────────── */}
        <section
          className="ed-section ed-contact"
          data-space-section
          style={plane({ '--idx': 3 })}
        >
          <div className="ed-stage ed-contact-stage">
            <h2 className="ed-section-mark">
              <span className="ed-roman">{ROMAN[3]}</span>
              <span className="ed-section-word">Contact</span>
            </h2>

            <div className="ed-plane ed-shard ed-shard--i" style={plane({ '--z': '-75px', '--swing': '7deg', '--ry': '9deg', '--rz': '-7deg' })} aria-hidden="true">
              <div className="ed-shard-clip ed-cut-i">
                <img src={IMAGES.purplePortrait} alt="" />
              </div>
            </div>
            <div className="ed-plane ed-shard ed-shard--j" style={plane({ '--z': '-50px', '--swing': '8deg', '--ry': '-9deg', '--rz': '8deg' })} aria-hidden="true">
              <div className="ed-shard-clip ed-cut-j">
                <img src={IMAGES.tealPortrait} alt="" />
              </div>
            </div>
            <div className="ed-plane ed-scaffold-plane ed-scaffold-plane--contact" style={plane({ '--z': '-8px', '--swing': '3deg' })} aria-hidden="true">
              <Scaffold className="ed-scaffold" />
            </div>

            <div className="ed-contact-cards">
              {resume.contact.map((entry, ci) => (
                <div
                  key={entry.label}
                  className={`ed-plane ed-facet-wrap ed-contact-wrap ed-contact-wrap--${ci}`}
                  style={plane({ '--z': `${95 + ci * 18}px`, '--swing': '1.5deg', '--rz': `${[-2.2, 1.8, -1.2][ci]}deg` })}
                >
                  <div className={`ed-facet ed-facet--${ci === 1 ? 'ink' : 'parchment'} ed-cut-contact keep-together`}>
                    <div className="ed-facet-head">
                      <span className="ed-num">0{ci + 8}</span>
                      <EngIcon name={CONTACT_ICONS[ci % CONTACT_ICONS.length]} size={32} strokeWidth={1.1} aria-hidden="true" />
                    </div>
                    <p className="ed-contact-label">{entry.label}</p>
                    {entry.href ? (
                      <a className="ed-contact-value" href={entry.href} target={entry.href.startsWith('http') ? '_blank' : undefined} rel={entry.href.startsWith('http') ? 'noreferrer' : undefined}>
                        {entry.value}
                      </a>
                    ) : (
                      <span className="ed-contact-value">{entry.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="ed-plane ed-facet-wrap ed-footer-wrap" style={plane({ '--z': '150px', '--swing': '1deg' })}>
              <div className="ed-facet ed-facet--terra ed-cut-footer keep-together">
                <span className="ed-num" aria-hidden="true">11</span>
                <p className="ed-footer">{resume.footer}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
