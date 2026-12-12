export type Accent = 'red' | 'yellow' | 'blue' | 'green'

export interface Link {
  label: string
  href: string
}

export interface Project {
  /** URL-safe id, also used as the hash route for the detail view. */
  slug: string
  name: string
  kind: string
  summary: string
  /** Longer write-up shown in the detail view, one paragraph per entry. */
  story: string[]
  highlights: string[]
  stack: string[]
  accent: Accent
  links?: Link[]
}

export interface SkillGroup {
  title: string
  accent: Accent
  items: string[]
}

export interface Milestone {
  title: string
  body: string
  accent: Accent
}
