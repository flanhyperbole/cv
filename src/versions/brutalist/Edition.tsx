import { useEffect, useState, type CSSProperties } from 'react'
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
const NET_ICONS: EngIconName[] = ['brackets', 'layers', 'database']

/** Orthogonal conduit routing for a hub → skill node connection. */
function netPath(spine: number, sy: number, ty: number): string {
  const ch = Math.min(14, Math.max(4, Math.abs(ty - sy) / 2))
  const dir = ty >= sy ? 1 : -1
  return `M270 ${sy} H${spine - ch} L${spine} ${sy + ch * dir} V${ty - ch * dir} L${spine + ch} ${ty} H900`
}

function NetworkDiagram() {
  const flatSkills = resume.skills.flatMap((group, gi) =>
    group.skills.map((skill) => ({ skill, gi })),
  )
  const hubY = [40, 160, 280]
  const nodeY = flatSkills.map((_, i) => 12 + i * 31)
  const spines = [380, 490, 600]
  // Cross-domain relations: shared / adjacent capabilities across categories.
  const relations: [number, number][] = [
    [0, 10], // Python → Python
    [1, 7], // SQL → PostgreSQL
    [2, 5], // Javascript → React
    [2, 6], // Javascript → Vue
  ]

  return (
    <div className="ed-network">
      <svg
        className="ed-network-svg"
        viewBox="0 0 1260 360"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={`${resume.name} skill network`}
      >
        <g className="ed-net-grid" aria-hidden="true">
          {Array.from({ length: 13 }, (_, i) => (
            <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="360" />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 90} x2="1260" y2={i * 90} />
          ))}
          <line x1="270" y1="0" x2="270" y2="360" className="ed-net-datum" />
          <line x1="900" y1="0" x2="900" y2="360" className="ed-net-datum" />
        </g>

        <g className="ed-net-wires" aria-hidden="true">
          {flatSkills.map(({ gi }, i) => (
            <path
              key={`${resume.skills[gi].category}-${i}`}
              className={gi === 2 ? 'ed-net-wire ed-net-wire--accent' : 'ed-net-wire'}
              d={netPath(spines[gi], hubY[gi] + 26, nodeY[i] + 17)}
              pathLength="100"
              style={{ '--delay': (0.06 + (i % 5) * 0.08).toFixed(2) } as CSSProperties}
            />
          ))}
        </g>

        <g className="ed-net-junctions" aria-hidden="true">
          {spines.map((x, i) => (
            <rect key={i} x={x - 4} y={hubY[i] + 22} width="8" height="8" />
          ))}
          {flatSkills.map((_, i) => (
            <rect key={`j-${i}`} x="896" y={nodeY[i] + 13} width="8" height="8" />
          ))}
        </g>

        {resume.skills.map((group, gi) => (
          <g
            key={group.category}
            className="ed-net-hub"
            style={{ '--delay': (0.02 + gi * 0.08).toFixed(2) } as CSSProperties}
          >
            <rect x="30" y={hubY[gi]} width="240" height="52" />
            <EngIcon name={NET_ICONS[gi] ?? 'layers'} size={26} strokeWidth={1.6} x={44} y={hubY[gi] + 13} />
            <text x="80" y={hubY[gi] + 32}>{group.category}</text>
          </g>
        ))}

        {flatSkills.map(({ skill, gi }, i) => (
          <g
            key={`${groupKey(gi, i, skill.name)}-node`}
            className="ed-net-node"
            style={{ '--delay': (0.14 + (i % 6) * 0.07).toFixed(2) } as CSSProperties}
          >
            <rect x="900" y={nodeY[i]} width="250" height="34" />
            <text x="914" y={nodeY[i] + 22}>{skill.name}</text>
            {LEVEL_CELLS.map((cell) => (
              <rect
                key={cell}
                className={cell <= (skill.level ?? 0) ? 'ed-net-pip is-on' : 'ed-net-pip'}
                x={1055 + cell * 18}
                y={nodeY[i] + 12}
                width="12"
                height="10"
              />
            ))}
          </g>
        ))}

        {/* Cross-domain links rendered after nodes so they stay visible */}
        <g className="ed-net-relations" aria-hidden="true">
          {relations.map(([a, b], i) => (
            <path
              key={`rel-${i}`}
              d={`M1150 ${nodeY[a] + 17} H${1185 + i * 12} V${nodeY[b] + 17} H1150`}
              pathLength="100"
              style={{ '--delay': (0.42 + i * 0.06).toFixed(2) } as CSSProperties}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}

function groupKey(gi: number, si: number, name: string): string {
  return `${gi}-${si}-${name}`
}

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
  const [stacked, setStacked] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 899px)').matches : false,
  )
  const [active, setActive] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)')
    const onChange = () => setStacked(mq.matches)
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const p = window.scrollY / max
      const next = Math.min(3, Math.max(0, Math.round(p * 3)))
      setActive((prev) => (prev === next ? prev : next))
    }
    mq.addEventListener('change', onChange)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      mq.removeEventListener('change', onChange)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const ref = useSpatialScroll(
    stacked
      ? { snapPages: 'sections', axis: 'y', snapDuration: 560 }
      : { snapPages: 4, axis: 'x', snapDuration: 560 },
  )

  const jumpTo = (index: number) => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    window.scrollTo({ top: (max * index) / 3, behavior: 'smooth' })
  }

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

                <NetworkDiagram />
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

          <div className="ed-datum">
            <nav className="ed-datum-top" aria-label="Bay navigation">
              {['01', '02', '03', '04'].map((label, i) => (
                <button
                  key={label}
                  type="button"
                  className={i === active ? 'ed-datum-num is-active' : 'ed-datum-num'}
                  aria-current={i === active ? 'step' : undefined}
                  onClick={() => jumpTo(i)}
                >
                  {label}
                </button>
              ))}
            </nav>
            <div className="ed-datum-rail" aria-hidden="true">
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
