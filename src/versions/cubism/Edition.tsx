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

function Shard({
  id,
  cut,
  src,
  chop,
  z,
  swing,
  ry,
  rz,
}: {
  id: string
  cut: string
  src: string
  chop: string
  z: string
  swing: string
  ry: string
  rz: string
}) {
  return (
    <div
      className={`ed-plane ed-shard ed-shard--${id}`}
      style={plane({ '--z': z, '--swing': swing, '--ry': ry, '--rz': rz })}
      aria-hidden="true"
    >
      <div className={`ed-shard-clip ${cut} ed-chop--${chop}`}>
        <img src={src} alt="" />
      </div>
    </div>
  )
}

/** Diagrammatic engineering linework — orthographic, topology, flow and routing. */
function Diagram({ variant, className }: { variant: 0 | 1 | 2 | 3; className: string }) {
  const ticks = Array.from({ length: 23 }, (_, i) => i)
  return (
    <svg
      className={className}
      viewBox="0 0 1200 900"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {/* shared coordinate frame */}
      <g strokeWidth="1.4">
        <line x1="60" y1="60" x2="1140" y2="60" />
        <line x1="60" y1="840" x2="1140" y2="840" />
        <line x1="60" y1="60" x2="60" y2="840" />
        <line x1="1140" y1="60" x2="1140" y2="840" />
      </g>
      <g strokeWidth="0.9" opacity="0.7">
        {ticks.map((i) => (
          <line key={`tx-${i}`} x1={60 + i * 49} y1="52" x2={60 + i * 49} y2="68" />
        ))}
        {ticks.map((i) => (
          <line key={`ty-${i}`} x1="52" y1={60 + i * 35.45} x2="68" y2={60 + i * 35.45} />
        ))}
      </g>

      {variant === 0 && (
        <>
          {/* orthographic projection + dimensioned triangulation */}
          <g strokeWidth="1.4">
            <line x1="60" y1="450" x2="1140" y2="450" />
            <line x1="600" y1="60" x2="600" y2="840" />
            <polygon points="240,180 600,120 960,240 880,720 320,760" />
            <circle cx="600" cy="450" r="240" />
            <circle cx="600" cy="450" r="330" strokeDasharray="8 10" strokeWidth="0.9" />
          </g>
          <g strokeWidth="0.9" strokeDasharray="6 8">
            <line x1="240" y1="180" x2="880" y2="720" />
            <line x1="960" y1="240" x2="320" y2="760" />
            <line x1="240" y1="180" x2="60" y2="180" />
            <line x1="960" y1="240" x2="1140" y2="240" />
          </g>
          <g strokeWidth="1.2">
            <line x1="240" y1="140" x2="600" y2="140" />
            <line x1="960" y1="200" x2="960" y2="240" />
            <path d="M240 130v20M600 130v20M950 200h20" />
            <rect x="232" y="172" width="16" height="16" />
            <rect x="592" y="112" width="16" height="16" />
            <rect x="952" y="232" width="16" height="16" />
            <rect x="872" y="712" width="16" height="16" />
            <rect x="312" y="752" width="16" height="16" />
            <path d="M582 450h36M600 432v36" />
          </g>
        </>
      )}

      {variant === 1 && (
        <>
          {/* dependency topology / bus routing */}
          <g strokeWidth="1.4">
            <line x1="180" y1="60" x2="180" y2="840" />
            <line x1="600" y1="60" x2="600" y2="840" />
            <line x1="1020" y1="60" x2="1020" y2="840" />
          </g>
          <g strokeWidth="1.2">
            <path d="M180 220H420L480 280H600L660 220H1020" />
            <path d="M180 450H360L420 390H780L840 450H1020" />
            <path d="M180 680H480L540 620H900L960 680H1020" />
            <path d="M600 280V620M420 280V390M780 390V620" />
          </g>
          <g strokeWidth="0.9" strokeDasharray="5 7">
            <line x1="240" y1="120" x2="960" y2="120" />
            <line x1="240" y1="780" x2="960" y2="780" />
            <path d="M180 220V680M1020 220V680" />
          </g>
          <g strokeWidth="1.4">
            {[220, 450, 680].map((y) => (
              <g key={`hub-${y}`}>
                <rect x="160" y={y - 20} width="40" height="40" />
                <rect x="1000" y={y - 20} width="40" height="40" />
                <rect x="580" y={y - 20} width="40" height="40" />
              </g>
            ))}
            <rect x="412" y="272" width="16" height="16" />
            <rect x="772" y="382" width="16" height="16" />
            <rect x="532" y="612" width="16" height="16" />
          </g>
        </>
      )}

      {variant === 2 && (
        <>
          {/* phase flow / branch-merge schematic */}
          <g strokeWidth="1.4">
            <path d="M120 220H400L460 280H740L800 220H1080" />
            <path d="M120 450H280L340 390H860L920 450H1080" />
            <path d="M120 680H400L460 620H740L800 680H1080" />
            <line x1="280" y1="120" x2="280" y2="780" strokeDasharray="7 9" strokeWidth="0.9" />
            <line x1="920" y1="120" x2="920" y2="780" strokeDasharray="7 9" strokeWidth="0.9" />
          </g>
          <g strokeWidth="1.2">
            <polygon points="600,150 650,200 600,250 550,200" />
            <polygon points="600,650 650,700 600,750 550,700" />
            <line x1="600" y1="250" x2="600" y2="390" />
            <line x1="600" y1="510" x2="600" y2="650" />
            <rect x="580" y="430" width="40" height="40" />
            <path d="M460 280V620M740 280V620" strokeDasharray="5 7" strokeWidth="0.9" />
          </g>
          <g strokeWidth="1.4">
            {[220, 450, 680].map((y) => (
              <g key={`port-${y}`}>
                <rect x="110" y={y - 12} width="24" height="24" />
                <rect x="1068" y={y - 12} width="24" height="24" />
              </g>
            ))}
          </g>
        </>
      )}

      {variant === 3 && (
        <>
          {/* isometric routing / terminal callouts */}
          <g strokeWidth="1.4">
            <line x1="120" y1="760" x2="600" y2="140" />
            <line x1="600" y1="140" x2="1080" y2="760" />
            <line x1="120" y1="760" x2="1080" y2="760" />
            <circle cx="600" cy="450" r="180" />
            <circle cx="600" cy="450" r="280" strokeDasharray="8 10" strokeWidth="0.9" />
          </g>
          <g strokeWidth="0.9" strokeDasharray="6 8">
            <line x1="600" y1="60" x2="600" y2="840" />
            <line x1="60" y1="450" x2="1140" y2="450" />
            <path d="M240 240H960M240 660H960" />
          </g>
          <g strokeWidth="1.2">
            <path d="M360 595V360H840V595" />
            <path d="M600 450L840 360M600 450L360 595" />
            <rect x="350" y="350" width="20" height="20" />
            <rect x="830" y="350" width="20" height="20" />
            <rect x="350" y="585" width="20" height="20" />
            <rect x="830" y="585" width="20" height="20" />
            <rect x="590" y="440" width="20" height="20" />
            <path d="M600 270v40M600 590v40M420 450h40M740 450h40" />
          </g>
        </>
      )}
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
  const ref = useSpatialScroll({ snapPages: 'sections', snapDuration: 720 })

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

            <Shard id="a" cut="ed-cut-a" src={IMAGES.tealPortrait} chop="ochre" z="-70px" swing="7deg" ry="8deg" rz="-6deg" />
            <Shard id="b" cut="ed-cut-b" src={IMAGES.tealPortrait} chop="terra" z="-48px" swing="6deg" ry="-9deg" rz="5deg" />
            <Shard id="c" cut="ed-cut-c" src={IMAGES.tealPortrait} chop="ink" z="-20px" swing="9deg" ry="12deg" rz="-11deg" />
            <Shard id="d" cut="ed-cut-d" src={IMAGES.tealPortrait} chop="cyan" z="0px" swing="8deg" ry="-11deg" rz="9deg" />

            <div className="ed-plane ed-scaffold-plane" style={plane({ '--z': '18px', '--swing': '3deg' })} aria-hidden="true">
              <Diagram variant={0} className="ed-scaffold" />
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

            <Shard id="e" cut="ed-cut-e" src={IMAGES.purplePortrait} chop="terra" z="-80px" swing="7deg" ry="9deg" rz="-8deg" />
            <Shard id="f" cut="ed-cut-f" src={IMAGES.purplePortrait} chop="cyan" z="-60px" swing="8deg" ry="-8deg" rz="6deg" />

            <div className="ed-plane ed-scaffold-plane ed-scaffold-plane--skills" style={plane({ '--z': '-10px', '--swing': '3deg' })} aria-hidden="true">
              <Diagram variant={1} className="ed-scaffold" />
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

            <Shard id="g" cut="ed-cut-g" src={IMAGES.mudAction} chop="ochre" z="-90px" swing="7deg" ry="8deg" rz="7deg" />
            <Shard id="h" cut="ed-cut-h" src={IMAGES.mudAction} chop="ink" z="-65px" swing="8deg" ry="-10deg" rz="-5deg" />

            <div className="ed-plane ed-scaffold-plane ed-scaffold-plane--exp" style={plane({ '--z': '-15px', '--swing': '3deg' })} aria-hidden="true">
              <Diagram variant={2} className="ed-scaffold" />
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

            <Shard id="i" cut="ed-cut-i" src={IMAGES.mudPortrait} chop="terra" z="-75px" swing="7deg" ry="9deg" rz="-7deg" />
            <Shard id="j" cut="ed-cut-j" src={IMAGES.mudPortrait} chop="cyan" z="-50px" swing="8deg" ry="-9deg" rz="8deg" />

            <div className="ed-plane ed-scaffold-plane ed-scaffold-plane--contact" style={plane({ '--z': '-8px', '--swing': '3deg' })} aria-hidden="true">
              <Diagram variant={3} className="ed-scaffold" />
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
