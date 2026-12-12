import { useRef } from 'react'

import type { Accent } from '@/content'
import { gsap, useGSAP } from '@/lib/gsap'
import { accentVar, prefersReducedMotion } from '@/lib/motion'

type Direction = 'up' | 'down' | 'left' | 'right'

interface CurtainProps {
  /** Two enamel colours that sweep away, one after the other. */
  colors: [Accent, Accent]
  direction?: Direction
}

const ORIGIN: Record<Direction, string> = {
  up: '50% 0%',
  down: '50% 100%',
  left: '0% 50%',
  right: '100% 50%',
}

/**
 * Two stacked colour panels that cover a section and sweep away as it
 * scrolls into view, so every section opens like a door. Place it as the
 * first child of a `relative` element.
 */
export function Curtain({ colors, direction = 'up' }: CurtainProps) {
  const ref = useRef<HTMLDivElement>(null)
  const horizontal = direction === 'left' || direction === 'right'

  useGSAP(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      gsap.set(el, { display: 'none' })
      return
    }

    const panels = el.querySelectorAll('[data-curtain]')
    gsap.to(panels, {
      [horizontal ? 'scaleX' : 'scaleY']: 0,
      duration: 1.2,
      ease: 'panel',
      stagger: { each: 0.14, from: 'end' },
      scrollTrigger: { trigger: el, start: 'top 75%', once: true },
      onComplete: () => gsap.set(el, { display: 'none' }),
    })
  })

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
      {[...colors].reverse().map((color, index) => (
        <div
          key={`${color}-${index}`}
          data-curtain
          className="absolute inset-0"
          style={{ background: accentVar(color), transformOrigin: ORIGIN[direction] }}
        />
      ))}
    </div>
  )
}
