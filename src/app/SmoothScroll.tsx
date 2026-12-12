import { ReactLenis, useLenis as useLenisInstance, type LenisRef } from 'lenis/react'
import { useEffect, useRef, type ReactNode } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap, ScrollTrigger } from '@/lib/gsap'

/**
 * Drives smooth scrolling with Lenis on GSAP's ticker, so ScrollTrigger and
 * the scroll position always update in the same frame. Visitors who prefer
 * reduced motion keep native scrolling.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    if (reduced) return
    const tick = (time: number) => lenisRef.current?.lenis?.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(tick)
  }, [reduced])

  useLenisInstance(ScrollTrigger.update)

  if (reduced) return children

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ lerp: 0.085, autoRaf: false, anchors: { offset: -72 } }}
    >
      {children}
    </ReactLenis>
  )
}
