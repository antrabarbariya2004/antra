import { useEffect, useRef, type ReactNode } from 'react'

import { gsap } from '@/lib/gsap'
import { hasFinePointer, prefersReducedMotion } from '@/lib/motion'

interface MagneticProps {
  children: ReactNode
  /** How far the element follows the pointer, as a share of the pointer offset. */
  strength?: number
  className?: string
}

/** Pulls its child toward the pointer while hovered, then springs back. */
export function Magnetic({ children, strength = 0.35, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !hasFinePointer() || prefersReducedMotion()) return

    const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })

    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      x((event.clientX - (rect.left + rect.width / 2)) * strength)
      y((event.clientY - (rect.top + rect.height / 2)) * strength)
    }
    const leave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' })
    }

    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [strength])

  return (
    <div ref={ref} className={className ?? 'inline-block'}>
      {children}
    </div>
  )
}
