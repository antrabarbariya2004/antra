import { useEffect, useRef } from 'react'

import { useLenis } from '@/hooks/useLenis'
import { gsap, useGSAP } from '@/lib/gsap'
import { ACCENTS, accentVar } from '@/lib/motion'

interface PreloaderProps {
  /** Called as the panels start to leave, so the hero can animate in underneath. */
  onReveal: () => void
  /** Called once the overlay has fully gone. */
  onComplete: () => void
}

/** Quadrant each panel fills, and the edge it exits through. */
const PANELS = [
  { accent: ACCENTS[0], area: 'left-0 top-0', origin: '100% 100%', exit: [0, -100] },
  { accent: ACCENTS[1], area: 'right-0 top-0', origin: '0% 100%', exit: [100, 0] },
  { accent: ACCENTS[2], area: 'left-0 bottom-0', origin: '100% 0%', exit: [-100, 0] },
  { accent: ACCENTS[3], area: 'right-0 bottom-0', origin: '0% 0%', exit: [0, 100] },
] as const

const SEED_SIZE = 28

/**
 * Opening sequence: four enamel squares count the page in, grow to fill the
 * screen like Chandigarh's Capitol door panels, then slide apart.
 */
export function Preloader({ onReveal, onComplete }: PreloaderProps) {
  const root = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const lenis = useLenis()

  // Hold the page still until the panels have gone.
  useEffect(() => {
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      lenis?.start()
    }
  }, [lenis])

  useGSAP(
    () => {
      const panels = gsap.utils.toArray<HTMLElement>('[data-panel]')
      const seedScale = () => ({
        scaleX: SEED_SIZE / (window.innerWidth / 2),
        scaleY: SEED_SIZE / (window.innerHeight / 2),
      })
      const progress = { value: 0 }

      gsap.set(panels, { ...seedScale(), autoAlpha: 0 })

      const tl = gsap.timeline({ onComplete })

      tl.to(panels, { autoAlpha: 1, duration: 0.35, stagger: 0.08, ease: 'power2.out' })
        .to(
          progress,
          {
            value: 100,
            duration: 1.5,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (counter.current) {
                counter.current.textContent = String(Math.round(progress.value)).padStart(3, '0')
              }
            },
          },
          '<',
        )
        .to('[data-counter]', { yPercent: -110, duration: 0.6, ease: 'panel' }, '-=0.15')
        .to(panels, { scaleX: 1, scaleY: 1, duration: 1, ease: 'panel', stagger: 0.05 }, '<0.1')
        .set(root.current, { backgroundColor: 'transparent' })
        .add(onReveal, '+=0.05')
        .to(panels, {
          duration: 1,
          ease: 'panel',
          stagger: 0.06,
          xPercent: (i: number) => PANELS[i]?.exit[0] ?? 0,
          yPercent: (i: number) => PANELS[i]?.exit[1] ?? 0,
        })
    },
    { scope: root },
  )

  return (
    <div
      ref={root}
      className="bg-concrete fixed inset-0 z-[100] overflow-hidden"
      role="status"
      aria-label="Loading"
    >
      {PANELS.map(({ accent, area, origin }) => (
        <div
          key={accent}
          data-panel
          className={`absolute h-1/2 w-1/2 ${area}`}
          style={{ background: accentVar(accent), transformOrigin: origin }}
        />
      ))}
      <div className="absolute inset-x-0 top-[calc(50%+3rem)] flex justify-center overflow-hidden">
        <span data-counter className="font-display text-5xl font-extrabold tabular-nums">
          <span ref={counter}>000</span>
        </span>
      </div>
    </div>
  )
}
