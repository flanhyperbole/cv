import type { MorphMode, SectionTheme } from './types'

export const SECTIONS: SectionTheme[] = [
  {
    id: 'hero',
    label: 'Intro',
    accent: '#38e1ff',
    emissive: '#0aa6d6',
    mode: 'spike',
    amplitude: 0.9,
    frequency: 2.4,
    speed: 0.55,
  },
  {
    id: 'skills',
    label: 'Skills',
    accent: '#a78bfa',
    emissive: '#7c3aed',
    mode: 'crystal',
    amplitude: 0.7,
    frequency: 4.2,
    speed: 0.85,
  },
  {
    id: 'experience',
    label: 'Experience',
    accent: '#fbbf24',
    emissive: '#d97706',
    mode: 'flow',
    amplitude: 0.5,
    frequency: 1.7,
    speed: 0.45,
  },
  {
    id: 'contact',
    label: 'Contact',
    accent: '#fb7185',
    emissive: '#e11d48',
    mode: 'scatter',
    amplitude: 0.6,
    frequency: 2.8,
    speed: 0.8,
  },
]

export const SECTION_IDS = SECTIONS.map((s) => s.id)

export const MODE_INDEX: Record<MorphMode, number> = {
  spike: 0,
  flow: 1,
  crystal: 2,
  scatter: 3,
}