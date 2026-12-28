import { IMAGES } from './shared/assets'

export type EditionId = 'brutalist' | 'manga' | 'zine' | 'cubism' | 'health'

export interface EditionMeta {
  id: EditionId
  number: string
  name: string
  approach: string
  motion: string
  palette: [string, string, string]
  image: string
}

export const EDITIONS: EditionMeta[] = [
  {
    id: 'brutalist',
    number: '01',
    name: 'MONOLITH',
    approach: 'Brutalist architecture',
    motion: 'Horizontal corridor · structural parallax · compression',
    palette: ['#e7e4dc', '#121212', '#ff3b1f'],
    image: IMAGES.inkSplat,
  },
  {
    id: 'manga',
    number: '02',
    name: 'ISSUE 08',
    approach: 'Manga',
    motion: 'Rotating panels · page tilt · balloon growth/decay',
    palette: ['#f7f0dc', '#101014', '#00c8e8'],
    image: IMAGES.purplePortrait,
  },
  {
    id: 'zine',
    number: '03',
    name: 'CUT / PASTE / COMPILE',
    approach: 'Photocopy zine',
    motion: 'Z-axis stack · scrap scale · density swell',
    palette: ['#f4f0e6', '#111111', '#f2ff00'],
    image: IMAGES.mudAction,
  },
  {
    id: 'cubism',
    number: '04',
    name: 'FACETS',
    approach: 'Analytic cubism',
    motion: 'Perspective orbit · facet growth/decay',
    palette: ['#d6c3a1', '#1f2a44', '#c4552d'],
    image: IMAGES.tealPortrait,
  },
  {
    id: 'health',
    number: '05',
    name: 'DOSAGE',
    approach: 'Public-health advertising',
    motion: 'Zoom tunnel · capsule-to-billboard expansion',
    palette: ['#f7f8f4', '#d81f2a', '#0f7a6c'],
    image: IMAGES.mudPortrait,
  },
]

export type Route = { kind: 'index' } | { kind: 'legacy' } | { kind: 'edition'; id: EditionId }

export function parseRoute(): Route {
  const params = new URLSearchParams(window.location.search)
  const v = params.get('v')
  if (v === '0' || v === 'legacy') return { kind: 'legacy' }
  if (v === 'index') return { kind: 'index' }
  const found = EDITIONS.find((e) => e.id === v || e.number === v)
  if (found) return { kind: 'edition', id: found.id }
  // Cubism won the design tournament: it is the working CV at the root URL.
  return { kind: 'edition', id: 'cubism' }
}

export function routeUrl(route: Route): string {
  const base = `${window.location.pathname}`
  if (route.kind === 'index') return `${base}?v=index`
  return `${base}?v=${route.kind === 'legacy' ? '0' : route.id}`
}
