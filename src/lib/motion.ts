import type { Accent } from '@/content'

/** Maps an accent name to its CSS custom property. */
export const accentVar = (accent: Accent) => `var(--color-${accent})`

/** Text colour that stays legible on each accent fill. */
export const accentInk: Record<Accent, string> = {
  red: 'var(--color-concrete)',
  yellow: 'var(--color-ink)',
  blue: 'var(--color-concrete)',
  green: 'var(--color-concrete)',
}

export const ACCENTS = ['red', 'yellow', 'blue', 'green'] as const satisfies readonly Accent[]

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
