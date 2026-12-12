import type { Accent } from '@/content'

/** Maps an accent name to its CSS custom property. */
export const accentVar = (accent: Accent) => `var(--color-${accent})`

/** Text colour that stays legible on each accent fill. The accents are soft, so all take ink. */
export const accentInk: Record<Accent, string> = {
  rose: 'var(--color-ink)',
  butter: 'var(--color-ink)',
  sky: 'var(--color-ink)',
  sage: 'var(--color-ink)',
}

export const ACCENTS = ['rose', 'butter', 'sky', 'sage'] as const satisfies readonly Accent[]

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
