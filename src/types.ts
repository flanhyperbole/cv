export interface SectionTheme {
  id: string
  label: string
  accent: string
  emissive: string
  /** Public image used as this section's full-background plane. */
  image: string
  /** 0..1 — how strongly the plane's colour is pulled toward the section accent. */
  tint: number
  /** 0..1 — where the image is pinned vertically: 0 centred, 1 top edge = viewport top. */
  alignTop?: number
  /** Keep the image composition horizontally centred (no left/right drift). */
  centerX?: boolean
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