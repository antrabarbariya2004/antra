import { useEffect, useRef, useState } from 'react'

import { gsap } from '@/lib/gsap'
import { hasFinePointer, prefersReducedMotion } from '@/lib/motion'

/**
 * A two-part cursor: a dot that tracks exactly and a ring that trails it.
 * Elements with `data-cursor="Label"` grow the ring and show the label.
 * Only shown for mouse and trackpad users who allow motion.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const tag = useRef<HTMLSpanElement>(null)
  const [label, setLabel] = useState('')
  const [enabled] = useState(() => hasFinePointer() && !prefersReducedMotion())

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current || !tag.current) return

    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.08, ease: 'power3' })
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.08, ease: 'power3' })
    const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' })
    const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })
    const tagX = gsap.quickTo(tag.current, 'x', { duration: 0.45, ease: 'power3' })
    const tagY = gsap.quickTo(tag.current, 'y', { duration: 0.45, ease: 'power3' })

    const move = (event: PointerEvent) => {
      dotX(event.clientX)
      dotY(event.clientY)
      ringX(event.clientX)
      ringY(event.clientY)
      tagX(event.clientX)
      tagY(event.clientY)
    }

    const over = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>(
        '[data-cursor], a, button',
      )
      const text = target?.dataset.cursor ?? ''
      setLabel(text)
      gsap.to(ring.current, {
        scale: target ? (text ? 3.2 : 1.8) : 1,
        duration: 0.4,
        ease: 'settle',
      })
      gsap.to(tag.current, { autoAlpha: text ? 1 : 0, duration: 0.25 })
    }

    document.documentElement.classList.add('has-custom-cursor')
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] mix-blend-difference"
    >
      <div
        ref={ring}
        className="border-concrete absolute top-0 left-0 -mt-5 -ml-5 size-10 rounded-full border"
      />
      <span
        ref={tag}
        className="text-concrete invisible absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 text-sm font-semibold opacity-0"
      >
        {label}
      </span>
      <div
        ref={dot}
        className="bg-concrete absolute top-0 left-0 -mt-1 -ml-1 size-2 rounded-full"
      />
    </div>
  )
}
