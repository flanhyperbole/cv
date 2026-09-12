import { SECTIONS } from '../theme'
import { clamp01, sectionWeights, useScrollStore } from '../store/scroll'

export function SectionNav() {
  const t = useScrollStore((s) => s.t)
  const metrics = useScrollStore((s) => s.metrics)

  let active = 0
  if (metrics) {
    const { index } = sectionWeights(metrics.segments, t)
    active = index
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <aside className="page-readout" aria-hidden="true">
        <span className="page-readout-index">{String(active + 1).padStart(2, '0')}</span>
        <span className="page-readout-total">
          {' / '}
          {String(SECTIONS.length).padStart(2, '0')}
        </span>
        <span className="page-readout-label" style={{ color: SECTIONS[active].accent }}>
          {SECTIONS[active].label.toUpperCase()}
        </span>
      </aside>

      <nav className="dot-nav" aria-label="Sections">
        {SECTIONS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className="dot-nav-item"
            aria-label={s.label}
            aria-current={i === active ? 'true' : undefined}
            onClick={() => scrollTo(s.id)}
          >
            <span
              className="dot-nav-dot"
              style={{
                background: i === active ? s.accent : undefined,
                boxShadow: i === active ? `0 0 12px ${s.accent}` : undefined,
              }}
            />
            <span className="dot-nav-label">{s.label}</span>
          </button>
        ))}
      </nav>
    </>
  )
}

export function ScrollProgressBar() {
  const t = useScrollStore((s) => s.t)
  return (
    <div className="scroll-progress" aria-hidden="true">
      <div
        className="scroll-progress-fill"
        style={{ transform: `scaleX(${clamp01(t)})` }}
      />
    </div>
  )
}