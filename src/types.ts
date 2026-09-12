export type MorphMode = 'spike' | 'flow' | 'crystal' | 'scatter'

export interface SectionTheme {
  id: string
  label: string
  accent: string
  emissive: string
  mode: MorphMode
  amplitude: number
  frequency: number
  speed: number
}

export interface Skill {
  name: string
  level?: 1 | 2 | 3 | 4 | 5
}

export interface SkillGroup {
  category: string
  skills: Skill[]
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  summary: string
  highlights: string[]
}

export interface ContactLink {
  label: string
  href: string
  value: string
}

export interface Resume {
  name: string
  title: string
  tagline: string
  location: string
  intro: string
  stats: { label: string; value: string }[]
  skills: SkillGroup[]
  experience: ExperienceItem[]
  contact: ContactLink[]
  footer: string
}