import { useEffect, useState, type CSSProperties, type RefObject } from 'react'
import { resume } from '../../content/site'
import { IMAGES } from '../shared/assets'
import { EngIcon, type EngIconName } from '../shared/icons'
import { useSpatialScroll } from '../shared/useSpatialScroll'
import './edition.css'

/** Custom-property style helper for per-plane depth, tilt and orbit swing. */
function plane(vars: Record<string, string | number>): CSSProperties {
  return vars as CSSProperties
}

const nameFragments = resume.name.trim().split(/\s+/).map((word) => word.toUpperCase())

const SKILL_ICONS: EngIconName[] = ['brackets', 'database', 'layers']
const CONTACT_ICONS: EngIconName[] = ['key', 'api', 'terminal']
const ROMAN = ['I', 'II', 'III', 'IV']

function useIsMobile(breakpoint = 800): boolean {
  const [mobile, setMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(`(max-width: ${breakpoint}px)`).matches : false,
  )
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`)
    const onChange = () => setMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [breakpoint])
  return mobile
}

/** Mobile interstitial drift: elements move gently only while lingered on. */
function useLinger(rootRef: RefObject<HTMLDivElement | null>, active: boolean) {
  useEffect(() => {
    if (!active || !rootRef.current) return
    const targets = Array.from(rootRef.current.querySelectorAll<HTMLElement>('[data-linger]'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('is-lingered', entry.isIntersecting)
        }
      },
      { threshold: 0.45 },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [rootRef, active])
}

function Shard({
  id,
  cut,
  src,
  chop,
  z,
  swing,
  ry,
  rz,
  imgStyle,
  from,
}: {
  id: string
  cut: string
  src: string
  chop: string
  z: string
  swing: string
  ry: string
  rz: string
  imgStyle?: CSSProperties
  from?: { x: string; y: string; z: string }
}) {
  return (
    <div
      className={`ed-plane ed-shard ed-shard--${id}${from ? ' ed-crop' : ''}`}
      style={plane(
        from
          ? {
              '--z': z,
              '--swing': swing,
              '--ry': ry,
              '--rz': rz,
              '--fx': from.x,
              '--fy': from.y,
              '--fz': from.z,
            }
          : { '--z': z, '--swing': swing, '--ry': ry, '--rz': rz },
      )}
      aria-hidden="true"
    >
      <div className={`ed-shard-clip ${cut} ed-chop--${chop}`}>
        <img src={src} alt="" style={imgStyle} />
      </div>
    </div>
  )
}

/** Props for self-drawing diagram geometry (pathLength normalises every shape to 100). */
function drawProps(delay: number, draw: boolean) {
  return draw
    ? {
        className: 'ed-draw-line',
        pathLength: 100,
        style: plane({ '--delay': delay.toFixed(2) }),
      }
    : {}
}

/** Diagrammatic engineering linework — orthographic, topology, flow and routing. */
function Diagram({
  variant,
  className,
  draw = false,
}: {
  variant: 0 | 1 | 2
  className: string
  draw?: boolean
}) {
  const ticks = Array.from({ length: 23 }, (_, i) => i)
  return (
    <svg
      className={`${className}${draw ? ' ed-draw-diagram' : ''}`}
      viewBox="0 0 1200 900"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <g strokeWidth="1.4" {...drawProps(0, draw)}>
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
          <g strokeWidth="1.4">
            <path d="M120 220H400L460 280H740L800 220H1080" {...drawProps(0.08, draw)} />
            <path d="M120 450H280L340 390H860L920 450H1080" {...drawProps(0.18, draw)} />
            <path d="M120 680H400L460 620H740L800 680H1080" {...drawProps(0.28, draw)} />
            <line
              x1="280"
              y1="120"
              x2="280"
              y2="780"
              strokeDasharray="7 9"
              strokeWidth="0.9"
            />
            <line
              x1="920"
              y1="120"
              x2="920"
              y2="780"
              strokeDasharray="7 9"
              strokeWidth="0.9"
            />
          </g>
          <g strokeWidth="1.2">
            <polygon points="600,150 650,200 600,250 550,200" {...drawProps(0.38, draw)} />
            <polygon points="600,650 650,700 600,750 550,700" {...drawProps(0.48, draw)} />
            <line x1="600" y1="250" x2="600" y2="390" {...drawProps(0.44, draw)} />
            <line x1="600" y1="510" x2="600" y2="650" {...drawProps(0.54, draw)} />
            <rect x="580" y="430" width="40" height="40" {...drawProps(0.58, draw)} />
            <path d="M460 280V620M740 280V620" strokeDasharray="5 7" strokeWidth="0.9" />
          </g>
          <g strokeWidth="1.4">
            {[220, 450, 680].map((y, i) => (
              <g key={`port-${y}`}>
                <rect x="110" y={y - 12} width="24" height="24" {...drawProps(0.62 + i * 0.06, draw)} />
                <rect x="1068" y={y - 12} width="24" height="24" {...drawProps(0.68 + i * 0.06, draw)} />
              </g>
            ))}
          </g>
        </>
      )}
    </svg>
  )
}

/** Section 4: the routing diagram is broken into separate planes that settle on approach. */
function SplitDiagram({ className }: { className: string }) {
  const layers: {
    id: string
    vars: Record<string, string>
    content: React.ReactNode
  }[] = [
    {
      id: 'frame',
      vars: { '--z': '-70px', '--dx': '-70px', '--dy': '-40px', '--ry': '16deg', '--rz': '-9deg', '--swing': '14deg' },
      content: (
        <>
          <circle cx="600" cy="450" r="180" />
          <circle cx="600" cy="450" r="280" strokeDasharray="8 10" strokeWidth="0.9" />
        </>
      ),
    },
    {
      id: 'axes',
      vars: { '--z': '-20px', '--dx': '90px', '--dy': '-55px', '--ry': '-18deg', '--rz': '11deg', '--swing': '12deg' },
      content: (
        <>
          <line x1="120" y1="760" x2="600" y2="140" />
          <line x1="600" y1="140" x2="1080" y2="760" />
          <line x1="120" y1="760" x2="1080" y2="760" />
          <line x1="600" y1="60" x2="600" y2="840" strokeDasharray="6 8" strokeWidth="0.9" />
          <line x1="60" y1="450" x2="1140" y2="450" strokeDasharray="6 8" strokeWidth="0.9" />
        </>
      ),
    },
    {
      id: 'routing',
      vars: { '--z': '35px', '--dx': '-60px', '--dy': '75px', '--ry': '12deg', '--rz': '-14deg', '--swing': '18deg' },
      content: (
        <>
          <path d="M360 595V360H840V595" strokeWidth="1.2" />
          <path d="M600 450L840 360M600 450L360 595" strokeWidth="1.2" />
          <path d="M240 240H960M240 660H960" strokeDasharray="6 8" strokeWidth="0.9" />
        </>
      ),
    },
    {
      id: 'nodes',
      vars: { '--z': '85px', '--dx': '50px', '--dy': '45px', '--ry': '-14deg', '--rz': '8deg', '--swing': '20deg' },
      content: (
        <g strokeWidth="1.2">
          <rect x="350" y="350" width="20" height="20" />
          <rect x="830" y="350" width="20" height="20" />
          <rect x="350" y="585" width="20" height="20" />
          <rect x="830" y="585" width="20" height="20" />
          <rect x="590" y="440" width="20" height="20" />
          <path d="M600 270v40M600 590v40M420 450h40M740 450h40" />
        </g>
      ),
    },
  ]

  return (
    <>
      {layers.map((layer) => (
        <div
          key={layer.id}
          className={`ed-plane ed-diagram-part ed-diagram-part--${layer.id}`}
          style={plane(layer.vars)}
          aria-hidden="true"
        >
          <svg
            className={className}
            viewBox="0 0 1200 900"
            preserveAspectRatio="none"
            fill="none"
            stroke="currentColor"
            focusable="false"
          >
            <g strokeWidth="1.4">{layer.content}</g>
          </svg>
        </div>
      ))}
    </>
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

/** Interstitial 2: overlapping squares, isometric cubes and a tesseract projection. */
function HypercubeDiagram() {
  return (
    <div className="ed-hypercube" aria-hidden="true">
      <svg className="ed-hypercube-svg ed-hypercube-svg--squares" viewBox="0 0 600 600" fill="none" stroke="currentColor">
        <rect x="70" y="70" width="300" height="300" strokeWidth="1.6" />
        <rect x="150" y="130" width="300" height="300" strokeWidth="1.2" strokeDasharray="7 9" />
        <rect x="230" y="200" width="300" height="300" strokeWidth="1.6" />
        <rect x="195" y="165" width="170" height="170" strokeWidth="1" strokeDasharray="4 6" />
      </svg>
      <svg className="ed-hypercube-svg ed-hypercube-svg--cubes" viewBox="0 0 600 600" fill="none" stroke="currentColor">
        <g strokeWidth="1.6">
          <polygon points="180,90 310,165 310,315 180,390 50,315 50,165" />
          <path d="M180 90V240M50 165l130 75 130-75M180 240v150" />
          <polygon points="420,240 520,298 520,414 420,472 320,414 320,298" strokeWidth="1.2" />
          <path d="M420 240v117M320 298l100 59 100-59M420 355v117" />
        </g>
      </svg>
      <svg className="ed-hypercube-svg ed-hypercube-svg--tesseract" viewBox="0 0 600 600" fill="none" stroke="currentColor">
        <g strokeWidth="1.6">
          <rect x="120" y="120" width="360" height="360" />
          <rect x="195" y="195" width="210" height="210" />
          <path d="M120 120l75 75M480 120l-75 75M120 480l75-75M480 480l-75-75" />
          <rect x="255" y="255" width="90" height="90" strokeWidth="1" strokeDasharray="5 7" />
          <path d="M195 195l60 60M405 195l-60 60M195 405l60-60M405 405l-60-60" />
        </g>
      </svg>
    </div>
  )
}

/** Interstitial 3: circle, triangle and line rhombus rotating at distinct speeds. */
function RotatingGeometry() {
  return (
    <div className="ed-rotating-geo" aria-hidden="true">
      <svg className="ed-geo-part ed-geo-part--circle" viewBox="0 0 400 400" fill="none" stroke="currentColor">
        <circle cx="200" cy="200" r="150" strokeWidth="1.6" />
        <circle cx="200" cy="200" r="118" strokeWidth="1" strokeDasharray="6 9" />
        <path d="M200 20v34M200 346v34M20 200h34M346 200h34" strokeWidth="1.4" />
        <circle cx="200" cy="200" r="14" strokeWidth="1.4" />
      </svg>
      <svg className="ed-geo-part ed-geo-part--triangle" viewBox="0 0 400 400" fill="none" stroke="currentColor">
        <polygon points="200,40 355,320 45,320" strokeWidth="1.6" />
        <polygon points="200,115 300,290 100,290" strokeWidth="1" strokeDasharray="6 8" />
        <path d="M200 40v280M45 320l310-280M355 320L90 40" strokeWidth="0.9" opacity="0.6" />
      </svg>
      <svg className="ed-geo-part ed-geo-part--rhombus" viewBox="0 0 400 400" fill="none" stroke="currentColor">
        <polygon points="200,55 340,200 200,345 60,200" strokeWidth="1.6" />
        <polygon points="200,110 285,200 200,290 115,200" strokeWidth="1.2" />
        <path d="M60 200h280M200 55v290" strokeWidth="0.9" strokeDasharray="5 7" />
      </svg>
    </div>
  )
}

/** Mobile-only transitional sections between the four informational sections. */
function Interstitial({ index, isMobile }: { index: 0 | 1 | 2; isMobile: boolean }) {
  if (!isMobile) return null
  return (
    <section
      className={`ed-interstitial ed-interstitial--${index}`}
      data-space-section
      data-linger
      aria-hidden="true"
    >
      {index === 0 && (
        <>
          <div
            className="ed-interstitial-base"
            style={{ backgroundImage: `url(${IMAGES.purplePortrait})` }}
          />
          <div
            className="ed-interstitial-part ed-interstitial-part--eye ed-cut-eye ed-chop--cyan"
            style={{ backgroundImage: `url(${IMAGES.purplePortrait})` }}
          />
          <div
            className="ed-interstitial-part ed-interstitial-part--ear ed-cut-ear ed-chop--terra"
            style={{ backgroundImage: `url(${IMAGES.purplePortrait})` }}
          />
          <div
            className="ed-interstitial-part ed-interstitial-part--mouth ed-cut-mouth ed-chop--ochre"
            style={{ backgroundImage: `url(${IMAGES.purplePortrait})` }}
          />
        </>
      )}
      {index === 1 && <HypercubeDiagram />}
      {index === 2 && <RotatingGeometry />}
    </section>
  )
}

export default function Edition() {
  const isMobile = useIsMobile(800)
  const [active, setActive] = useState(0)
  const ref = useSpatialScroll(
    isMobile ? { axis: 'y' } : { snapPages: 'sections', axis: 'y', snapDuration: 640 },
  )
  useLinger(ref, isMobile)

  useEffect(() => {
    if (isMobile) return
    const onScroll = () => {
      const vh = window.innerHeight || 1
      const next = Math.min(3, Math.max(0, Math.round(window.scrollY / vh)))
      setActive((prev) => (prev === next ? prev : next))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isMobile])

  const jumpTo = (index: number) => {
    window.scrollTo({ top: index * (window.innerHeight || 1), behavior: 'smooth' })
  }

  return (
    <>
      {!isMobile && (
        <nav className="ed-side-nav" aria-label="Sections">
          <span className="ed-side-nav-brand" aria-hidden="true">FACETS</span>
          {ROMAN.map((roman, i) => (
            <button
              key={roman}
              type="button"
              className={i === active ? 'ed-side-nav-btn is-active' : 'ed-side-nav-btn'}
              aria-current={i === active ? 'location' : undefined}
              aria-label={`Section ${i + 1}`}
              onClick={() => jumpTo(i)}
            >
              <span className="ed-side-nav-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="ed-side-nav-roman" aria-hidden="true">{roman}</span>
            </button>
          ))}
          <span className="ed-side-nav-mark" aria-hidden="true" />
        </nav>
      )}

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
                  <span className="ed-name-cut ed-cut-name">{fragment}</span>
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

        <Interstitial index={0} isMobile={isMobile} />

        {/* ── II · Skills: one large portrait with displaced feature crops ── */}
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

            <div className="ed-plane ed-scaffold-plane ed-scaffold-plane--skills" style={plane({ '--z': '-30px', '--swing': '3deg' })} aria-hidden="true">
              <Diagram variant={1} className="ed-scaffold" />
            </div>

            {/* One large source picture */}
            <Shard id="base" cut="ed-cut-base" src={IMAGES.purplePortrait} chop="base" z="-10px" swing="5deg" ry="-8deg" rz="-2deg" />
            {/* Displaced crops of eye, ear and mouth, each on its own z plane and spin */}
            <Shard
              id="eye" cut="ed-cut-eye" src={IMAGES.purplePortrait} chop="cyan"
              z="135px" swing="14deg" ry="18deg" rz="-14deg"
              imgStyle={{ objectPosition: '50% 24%', transform: 'translate(78%, 0) scale(8)' }}
              from={{ x: '-280px', y: '-180px', z: '-340px' }}
            />
            <Shard
              id="ear" cut="ed-cut-ear" src={IMAGES.purplePortrait} chop="terra"
              z="95px" swing="18deg" ry="-16deg" rz="11deg"
              imgStyle={{ objectPosition: '50% 15%', transform: 'translate(168%, 0) scale(6)' }}
              from={{ x: '240px', y: '150px', z: '-280px' }}
            />
            <Shard
              id="mouth" cut="ed-cut-mouth" src={IMAGES.purplePortrait} chop="ochre"
              z="125px" swing="22deg" ry="10deg" rz="-9deg"
              imgStyle={{ objectPosition: '50% 48%', transform: 'translate(3%, 4%) scale(3)' }}
              from={{ x: '-200px', y: '280px', z: '-380px' }}
            />

            <div className="ed-plane ed-wire-icon ed-wire-icon--cpu" style={plane({ '--z': '140px', '--swing': '4deg' })} aria-hidden="true">
              <EngIcon name="cpu" size={130} strokeWidth={0.75} />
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
                      <EngIcon name={SKILL_ICONS[gi % SKILL_ICONS.length]} size={32} strokeWidth={1.1} aria-hidden="true" />
                    </div>
                    <h3 className="ed-category">{group.category}</h3>
                    <ul className="ed-skill-list">
                      {group.skills.map((skill, si) => (
                        <li className="ed-skill-row" key={`${skill.name}-${si}`}>
                          <span className="ed-skill-name">{skill.name}</span>
                          <LevelGlyph level={skill.level ?? 0} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Interstitial index={1} isMobile={isMobile} />

        {/* ── III · Experience: content only, self-drawing line diagram ── */}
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

            <div className="ed-plane ed-scaffold-plane ed-scaffold-plane--exp" style={plane({ '--z': '-40px', '--swing': '2deg' })} aria-hidden="true">
              <Diagram variant={2} className="ed-scaffold ed-exp-draw" draw />
            </div>

            <div className="ed-exp-cards">
              {resume.experience.map((item, ei) => (
                <div
                  key={`${item.company}-${ei}`}
                  className={`ed-plane ed-facet-wrap ed-exp-wrap ed-exp-wrap--${ei}`}
                  style={plane({ '--z': `${90 + ei * 18}px`, '--swing': '1.4deg' })}
                >
                  <div className={`ed-facet ed-facet--${ei === 1 ? 'ink' : 'parchment'} ed-cut-exp keep-together`}>
                    <div className="ed-facet-head">
                      <span className="ed-num">0{ei + 5}</span>
                      <span className="ed-period">{item.period}</span>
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

        <Interstitial index={2} isMobile={isMobile} />

        {/* ── IV · Contact: routing diagram parts interact then settle ── */}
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

            <SplitDiagram className="ed-scaffold" />

            <div className="ed-contact-cards">
              {resume.contact.map((entry, ci) => (
                <div
                  key={entry.label}
                  className={`ed-plane ed-facet-wrap ed-contact-wrap ed-contact-wrap--${ci}`}
                  style={plane({ '--z': `${95 + ci * 18}px`, '--swing': '1.5deg', '--rz': `${[-2.2, 1.8, -1.2][ci]}deg` })}
                >
                  <div className={`ed-facet ed-facet--${ci === 1 ? 'ink' : 'parchment'} ed-cut-contact keep-together`}>
                    <div className="ed-facet-head">
                      <span className="ed-num">{String(ci + 8).padStart(2, '0')}</span>
                      <EngIcon name={CONTACT_ICONS[ci % CONTACT_ICONS.length]} size={30} strokeWidth={1.1} aria-hidden="true" />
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
    </>
  )
}
