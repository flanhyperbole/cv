import type { CSSProperties, ReactNode } from 'react'
import { SECTIONS } from '../theme'

interface SectionProps {
  id: string
  index: number
  eyebrow: string
  title: string
  blurb?: string
  children: ReactNode
}

export function Section({ id, index, eyebrow, title, blurb, children }: SectionProps) {
  const theme = SECTIONS.find((s) => s.id === id)
  if (!theme) return null

  const style = {
    '--accent': theme.accent,
    '--accent-soft': `${theme.accent}33`,
  } as CSSProperties

  return (
    <section id={id} data-section className="section" style={style}>
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">
            <span className="eyebrow-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="eyebrow-slash">/</span>
            {eyebrow}
          </p>
          <h2 className="section-title">{title}</h2>
          {blurb ? <p className="section-blurb">{blurb}</p> : null}
        </header>
        {children}
      </div>
    </section>
  )
}