import type { SectionTheme } from './types'

const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}`

export const SECTIONS: SectionTheme[] = [
  {
    id: 'hero',
    label: 'Intro',
    accent: '#38e1ff',
    emissive: '#0aa6d6',
    image: img('minksplat.jpg'),
    tint: 0.12,
  },
  {
    id: 'skills',
    label: 'Skills',
    accent: '#a78bfa',
    emissive: '#7c3aed',
    image: img('minkpurple.jpg'),
    tint: 0.18,
    alignTop: 0.5,
  },
  {
    id: 'experience',
    label: 'Experience',
    accent: '#fbbf24',
    emissive: '#d97706',
    image: img('fb-square.jpg'),
    tint: 0.14,
    alignTop: 1,
    centerX: true,
  },
  {
    id: 'contact',
    label: 'Contact',
    accent: '#fb7185',
    emissive: '#e11d48',
    image: img('img-landscape.jpeg'),
    tint: 0.14,
  },
]

export const SECTION_IDS = SECTIONS.map((s) => s.id)