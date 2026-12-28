import type { CSSProperties } from 'react'
import { resume } from '../../content/site'
import { IMAGES } from '../shared/assets'
import { EngIcon, type EngIconName } from '../shared/icons'
import { useSpatialScroll } from '../shared/useSpatialScroll'
import './edition.css'

type StyleVars = Record<string, string | number>

const vars = (values: StyleVars): CSSProperties => values as unknown as CSSProperties

interface ScrapSpec {
  x: string
  y: string
  rot: number
  z: number
  spin: number
  swell: number
  opMin: number
}

const scrapStyle = (s: ScrapSpec): CSSProperties =>
  vars({
    '--x': s.x,
    '--y': s.y,
    '--rot': `${s.rot}deg`,
    '--z-travel': `${s.z}px`,
    '--spin': `${s.spin}deg`,
    '--swell': s.swell,
    '--op-min': s.opMin,
    '--op-gain': 1 - s.opMin,
  })

const HERO_FLOATS: ScrapSpec[] = [
  { x: '70%', y: '-2%', rot: 12, z: -400, spin: 13, swell: 0.2, opMin: 0.25 },
  { x: '80%', y: '55%', rot: -5, z: -320, spin: -10, swell: 0.16, opMin: 0.3 },
  { x: '2%', y: '70%', rot: -6, z: -240, spin: -8, swell: 0.12, opMin: 0.4 },
]

const WALL_STAMPS: { icon: EngIconName; spec: ScrapSpec }[] = [
  { icon: 'branch', spec: { x: '2%', y: '4%', rot: -8, z: -380, spin: -12, swell: 0.2, opMin: 0.2 } },
  { icon: 'merge', spec: { x: '31%', y: '1%', rot: 6, z: -260, spin: 10, swell: 0.16, opMin: 0.25 } },
  { icon: 'commit', spec: { x: '68%', y: '6%', rot: -4, z: -440, spin: -14, swell: 0.22, opMin: 0.18 } },
  { icon: 'bug', spec: { x: '89%', y: '20%', rot: 9, z: -300, spin: 12, swell: 0.18, opMin: 0.24 } },
  { icon: 'shield', spec: { x: '4%', y: '39%', rot: 5, z: -340, spin: 9, swell: 0.19, opMin: 0.2 } },
  { icon: 'cloud', spec: { x: '93%', y: '48%', rot: -7, z: -420, spin: -11, swell: 0.21, opMin: 0.18 } },
  { icon: 'workflow', spec: { x: '2%', y: '73%', rot: -9, z: -280, spin: -13, swell: 0.17, opMin: 0.24 } },
  { icon: 'key', spec: { x: '79%', y: '84%', rot: 7, z: -360, spin: 11, swell: 0.2, opMin: 0.2 } },
]

const WALL_PHOTO_SPECS: ScrapSpec[] = [
  { x: '48%', y: '3%', rot: 5, z: -460, spin: 14, swell: 0.22, opMin: 0.15 },
  { x: '0%', y: '57%', rot: -6, z: -320, spin: -10, swell: 0.18, opMin: 0.22 },
  { x: '84%', y: '63%', rot: 4, z: -400, spin: 12, swell: 0.2, opMin: 0.18 },
]

const EXPERIENCE_FLOATS: { icon: EngIconName; spec: ScrapSpec }[] = [
  { icon: 'diff', spec: { x: '3%', y: '12%', rot: -7, z: -360, spin: -10, swell: 0.16, opMin: 0.24 } },
  { icon: 'server', spec: { x: '84%', y: '54%', rot: 6, z: -300, spin: 9, swell: 0.15, opMin: 0.28 } },
]

const CONTACT_FLOATS: { icon: EngIconName; spec: ScrapSpec }[] = [
  { icon: 'api', spec: { x: '3%', y: '18%', rot: -6, z: -340, spin: -9, swell: 0.16, opMin: 0.25 } },
  { icon: 'pipeline', spec: { x: '86%', y: '72%', rot: 7, z: -380, spin: 11, swell: 0.18, opMin: 0.22 } },
]

const SKILL_ICON: Record<string, EngIconName> = {
  Python: 'terminal',
  SQL: 'database',
  Javascript: 'brackets',
  PHP: 'server',
  React: 'layers',
  Vue: 'cpu',
  CSS: 'diff',
  'Node.js': 'pipeline',
  PostgreSQL: 'database',
  'Odoo / Django': 'package',
}

const CATEGORY_ICONS: EngIconName[] = ['brackets', 'layers', 'server']
const EXPERIENCE_ICONS: EngIconName[] = ['pipeline', 'database', 'workflow']
const CONTACT_ICONS: EngIconName[] = ['api', 'key', 'terminal']

function Tape({ pos = 'tl' }: { pos?: 'tl' | 'tr' | 'top' | 'bl' | 'br' }) {
  return <span className={`zine-tape zine-tape--${pos}`} aria-hidden="true" />
}

function Staple({ pos = 'left' }: { pos?: 'left' | 'top' }) {
  return <span className={`zine-staple zine-staple--${pos}`} aria-hidden="true" />
}

function Stamp({ icon, rotate = 0 }: { icon: EngIconName; rotate?: number }) {
  return (
    <span className="zine-icon-stamp" style={vars({ '--stamp-rot': `${rotate}deg` })} aria-hidden="true">
      <EngIcon name={icon} size={28} strokeWidth={2.2} />
    </span>
  )
}

function CutWord({ text, variant = 0 }: { text: string; variant?: number }) {
  let index = 0
  return (
    <span className="zine-cutword">
      <span className="zine-sr-only">{text}</span>
      {text.split(' ').map((word, wi) => (
        <span className="zine-cutword__word" key={`${word}-${wi}`} aria-hidden="true">
          {Array.from(word).map((ch, ci) => {
            const n = index++
            return (
              <span
                className={`zine-cutword__tile zine-cutword__tile--${(n + variant) % 4}`}
                key={`${ch}-${ci}`}
              >
                {ch}
              </span>
            )
          })}
        </span>
      ))}
    </span>
  )
}

function NameTiles({ name }: { name: string }) {
  let index = 0
  return (
    <h1 className="zine-name">
      <span className="zine-sr-only">{name}</span>
      {name.split(' ').map((word, wi) => (
        <span className="zine-name__word" key={`${word}-${wi}`} aria-hidden="true">
          {Array.from(word).map((letter, li) => {
            const n = index++
            return (
              <span className={`zine-tile zine-tile--${n % 6}`} key={`${letter}-${li}`}>
                {letter}
              </span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}

function SkillBars({ level, name }: { level: number; name: string }) {
  return (
    <span className="zine-level" role="img" aria-label={`${name}: ${level} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          className={`zine-level__bar${n <= level ? ' zine-level__bar--on' : ''}`}
          key={n}
          aria-hidden="true"
        />
      ))}
    </span>
  )
}

export default function Edition() {
  const ref = useSpatialScroll()

  return (
    <div className="edition-root edition-zine" ref={ref}>
      <main>
        {/* FOLIO 01 — sparse cover collage */}
        <section className="zine-section zine-hero" data-space-section>
          <div className="zine-folio">
            <span className="zine-folio__issue">ISSUE 03</span>
            <span className="zine-folio__num">FOLIO 01</span>
          </div>

          <div className="zine-hero__stage">
            <div className="zine-scrap zine-scrap--float zine-float--splat" aria-hidden="true" style={scrapStyle(HERO_FLOATS[0])}>
              <div className="zine-photo zine-photo--splat">
                <img src={IMAGES.inkSplat} alt="" />
              </div>
            </div>

            <div className="zine-scrap zine-scrap--float" aria-hidden="true" style={scrapStyle(HERO_FLOATS[1])}>
              <div className="zine-icon-stamp-row">
                <Stamp icon="commit" rotate={-8} />
                <Stamp icon="branch" rotate={7} />
                <Stamp icon="bug" rotate={-3} />
              </div>
            </div>

            <div className="zine-scrap zine-scrap--float" aria-hidden="true" style={scrapStyle(HERO_FLOATS[2])}>
              <div className="zine-ink-slash" />
            </div>

            <div
              className="zine-scrap zine-scrap--id"
              style={vars({ '--rot': '-1.3deg', '--z-travel': '-180px', '--spin': '-3deg', '--swell': '0.04' })}
            >
              <Tape pos="top" />
              <div className="zine-paper zine-paper--tear-a zine-id keep-together">
                <NameTiles name={resume.name} />
                <p className="zine-title"><span className="zine-mark">{resume.title}</span></p>
                <p className="zine-tagline">{resume.tagline}</p>
                <span className="zine-stamp-label zine-stamp-label--loc">{resume.location}</span>
              </div>
            </div>

            <div
              className="zine-scrap zine-scrap--cover"
              style={vars({ '--rot': '2.8deg', '--z-travel': '-300px', '--spin': '6deg', '--swell': '0.07' })}
            >
              <Tape pos="tl" />
              <Tape pos="br" />
              <Staple pos="top" />
              <div className="zine-cover-back" aria-hidden="true" />
              <div className="zine-photo zine-photo--cover">
                <img src={IMAGES.mudAction} alt="" />
              </div>
            </div>

            <div
              className="zine-scrap zine-scrap--intro"
              style={vars({ '--rot': '1.6deg', '--z-travel': '-210px', '--spin': '4deg', '--swell': '0.06' })}
            >
              <Tape pos="tr" />
              <Staple pos="left" />
              <div className="zine-paper zine-paper--tear-b zine-intro keep-together">
                <p className="zine-intro__copy">{resume.intro}</p>
                {resume.stats.map((stat) => (
                  <div className="zine-stat" key={stat.label}>
                    <span className="zine-stat__value">{stat.value}</span>
                    <span className="zine-stat__label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="zine-scrap zine-scrap--sheet-strip"
              style={vars({ '--rot': '-3.4deg', '--z-travel': '-350px', '--spin': '-8deg', '--swell': '0.13', '--op-min': '0.62', '--op-gain': '0.38' })}
            >
              <Tape pos="tl" />
              <div className="zine-contact-strip" aria-hidden="true">
                <div className="zine-contact-strip__frames">
                  <div className="zine-contact-strip__frame"><img src={IMAGES.mudPortrait} alt="" /></div>
                  <div className="zine-contact-strip__frame zine-contact-strip__frame--alt"><img src={IMAGES.mudPortrait} alt="" /></div>
                  <div className="zine-contact-strip__frame"><img src={IMAGES.tealPortrait} alt="" /></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOLIO 02 — overcrowded wall of clippings */}
        <section className="zine-section zine-skills" data-space-section>
          <div className="zine-folio">
            <span className="zine-folio__issue">FOLIO 02</span>
            <CutWord text="SKILLS" variant={1} />
          </div>

          <div className="zine-skills__stage">
            {WALL_STAMPS.map(({ icon, spec }, i) => (
              <div className="zine-scrap zine-scrap--float zine-scrap--wall" key={`wall-stamp-${icon}-${i}`} aria-hidden="true" style={scrapStyle(spec)}>
                <Stamp icon={icon} rotate={spec.rot} />
              </div>
            ))}

            <div className="zine-scrap zine-scrap--float zine-scrap--wall" aria-hidden="true" style={scrapStyle(WALL_PHOTO_SPECS[0])}>
              <div className="zine-photo zine-photo--splat zine-photo--wall">
                <img src={IMAGES.inkSplat} alt="" />
              </div>
            </div>
            <div className="zine-scrap zine-scrap--float zine-scrap--wall" aria-hidden="true" style={scrapStyle(WALL_PHOTO_SPECS[1])}>
              <div className="zine-photo zine-photo--wall">
                <img src={IMAGES.mudAction} alt="" />
              </div>
            </div>
            <div className="zine-scrap zine-scrap--float zine-scrap--wall" aria-hidden="true" style={scrapStyle(WALL_PHOTO_SPECS[2])}>
              <div className="zine-photo zine-photo--wall">
                <img src={IMAGES.purplePortrait} alt="" />
              </div>
            </div>

            {resume.skills.map((group, gi) => (
              <div
                className={`zine-scrap zine-scrap--skill-sheet zine-scrap--skill-${gi}`}
                key={group.category}
                style={vars({
                  '--rot': `${gi % 2 === 0 ? -2.2 : 1.9}deg`,
                  '--z-travel': `${-220 - gi * 70}px`,
                  '--spin': `${gi % 2 === 0 ? -4 : 5}deg`,
                  '--swell': '0.05',
                })}
              >
                <Tape pos={gi === 1 ? 'tr' : 'tl'} />
                <Staple pos="left" />
                <div className="zine-paper zine-paper--tear-c zine-skill-sheet keep-together">
                  <h2 className="zine-skill-sheet__head">
                    <CutWord text={group.category} variant={gi} />
                    <EngIcon name={CATEGORY_ICONS[gi % CATEGORY_ICONS.length]} size={30} strokeWidth={2.2} aria-hidden="true" />
                  </h2>
                  <ul className="zine-skill-list">
                    {group.skills.map((skill, si) => (
                      <li className="zine-skill-row" key={`${group.category}-${skill.name}-${si}`}>
                        <span className="zine-skill-row__icon">
                          <EngIcon name={SKILL_ICON[skill.name] ?? 'terminal'} size={20} strokeWidth={2} aria-hidden="true" />
                        </span>
                        <span className={`zine-skill-row__name${(gi + si) % 3 === 0 ? ' zine-mark' : ''}`}>
                          {skill.name}
                        </span>
                        <SkillBars level={skill.level ?? 0} name={skill.name} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOLIO 03 — stacked pile of torn sheets */}
        <section className="zine-section zine-experience" data-space-section>
          <div className="zine-folio">
            <span className="zine-folio__issue">FOLIO 03</span>
            <CutWord text="EXPERIENCE" variant={2} />
          </div>

          <div className="zine-experience__stage">
            <div className="zine-scrap zine-scrap--float zine-scrap--wall" aria-hidden="true" style={scrapStyle({ x: '1%', y: '2%', rot: 9, z: -420, spin: 12, swell: 0.18, opMin: 0.2 })}>
              <div className="zine-photo zine-photo--splat zine-photo--wall">
                <img src={IMAGES.inkSplat} alt="" />
              </div>
            </div>
            <div className="zine-scrap zine-scrap--float zine-scrap--wall" aria-hidden="true" style={scrapStyle({ x: '83%', y: '78%', rot: -5, z: -340, spin: -9, swell: 0.16, opMin: 0.24 })}>
              <div className="zine-contact-strip zine-contact-strip--mini">
                <div className="zine-contact-strip__frames">
                  <div className="zine-contact-strip__frame"><img src={IMAGES.mudPortrait} alt="" /></div>
                  <div className="zine-contact-strip__frame"><img src={IMAGES.tealPortrait} alt="" /></div>
                </div>
              </div>
            </div>
            {EXPERIENCE_FLOATS.map(({ icon, spec }, i) => (
              <div className="zine-scrap zine-scrap--float zine-scrap--wall" key={`exp-stamp-${icon}-${i}`} aria-hidden="true" style={scrapStyle(spec)}>
                <Stamp icon={icon} rotate={spec.rot} />
              </div>
            ))}

            <div className="zine-pile">
              {resume.experience.map((job, i) => (
                <article
                  className={`zine-scrap zine-scrap--job zine-job--${i}`}
                  key={`${job.company}-${job.period}`}
                  style={vars({
                    '--rot': `${[-2.2, 1.6, -1.3][i % 3]}deg`,
                    '--z-travel': `${-200 - i * 80}px`,
                    '--spin': `${[-4, 4, -3][i % 3]}deg`,
                    '--swell': '0.04',
                  })}
                >
                  <Tape pos={i === 1 ? 'tr' : 'tl'} />
                  <Staple pos="left" />
                  <div className="zine-paper zine-paper--tear-a zine-job keep-together">
                    <div className="zine-job__top">
                      <span className="zine-stamp-label zine-stamp-label--period">{job.period}</span>
                      <span className="zine-job__icon" aria-hidden="true">
                        <EngIcon name={EXPERIENCE_ICONS[i % EXPERIENCE_ICONS.length]} size={30} strokeWidth={2.1} />
                      </span>
                    </div>
                    <h2 className="zine-job__role">{job.role}</h2>
                    <p className="zine-job__company"><span className="zine-mark">{job.company}</span></p>
                    <p className="zine-job__summary">{job.summary}</p>
                    <ul className="zine-job__highlights">
                      {job.highlights.map((point, hi) => (
                        <li key={`${job.company}-${hi}`}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FOLIO 04 — one giant taped poster */}
        <section className="zine-section zine-contact" data-space-section>
          <div className="zine-folio">
            <span className="zine-folio__issue">FOLIO 04</span>
            <CutWord text="CONTACT" variant={3} />
          </div>

          <div className="zine-contact__stage">
            <div className="zine-scrap zine-scrap--float zine-scrap--wall" aria-hidden="true" style={scrapStyle({ x: '6%', y: '6%', rot: -8, z: -400, spin: -12, swell: 0.18, opMin: 0.2 })}>
              <div className="zine-photo zine-photo--splat zine-photo--wall">
                <img src={IMAGES.inkSplat} alt="" />
              </div>
            </div>
            {CONTACT_FLOATS.map(({ icon, spec }, i) => (
              <div className="zine-scrap zine-scrap--float zine-scrap--wall" key={`contact-stamp-${icon}-${i}`} aria-hidden="true" style={scrapStyle(spec)}>
                <Stamp icon={icon} rotate={spec.rot} />
              </div>
            ))}

            <div
              className="zine-scrap zine-scrap--poster"
              style={vars({ '--rot': '-0.8deg', '--z-travel': '-240px', '--spin': '-2deg', '--swell': '0.05' })}
            >
              <Tape pos="tl" />
              <Tape pos="tr" />
              <Tape pos="bl" />
              <Tape pos="br" />
              <Staple pos="top" />
              <div className="zine-paper zine-paper--tear-b zine-poster keep-together">
                <div className="zine-poster__head">
                  <CutWord text="CONTACT" variant={0} />
                  <div className="zine-photo zine-photo--portrait">
                    <img src={IMAGES.purplePortrait} alt="" />
                  </div>
                </div>
                <ul className="zine-contact-list">
                  {resume.contact.map((item, i) => {
                    const row = (
                      <>
                        <span className="zine-contact-row__stamp">{item.label}</span>
                        <span className="zine-contact-row__value"><span className="zine-mark">{item.value}</span></span>
                        <EngIcon name={CONTACT_ICONS[i % CONTACT_ICONS.length]} size={26} strokeWidth={2.1} aria-hidden="true" />
                      </>
                    )
                    return (
                      <li className="zine-contact-row" key={item.label}>
                        {item.href ? (
                          <a className="zine-contact-row__link" href={item.href}>{row}</a>
                        ) : (
                          <span className="zine-contact-row__link">{row}</span>
                        )}
                      </li>
                    )
                  })}
                </ul>
                <footer className="zine-footer">
                  <span>{resume.footer}</span>
                  <span className="zine-footer__folio">FOLIO 04 / 04</span>
                </footer>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
