import { useRef } from 'react'

import { Curtain } from '@/components/ui/Curtain'
import { SplitReveal } from '@/components/ui/SplitReveal'
import { skillGroups } from '@/content'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { accentVar, prefersReducedMotion } from '@/lib/motion'

/**
 * Skills as moving rows. Each row loops on its own and speeds up with the
 * scroll, flipping direction when the visitor scrolls back up.
 */
export function Skills() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const rows = gsap.utils.toArray<HTMLElement>('[data-marquee]').map((row, i) => {
        const direction = i % 2 === 0 ? -1 : 1
        gsap.set(row, { xPercent: direction === -1 ? 0 : -50 })
        return gsap.to(row, {
          xPercent: direction === -1 ? -50 : 0,
          duration: 28 + i * 6,
          ease: 'none',
          repeat: -1,
        })
      })

      let lastDirection = 1
      const trigger = ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5)
          if (self.direction !== lastDirection) lastDirection = self.direction
          rows.forEach((tween) => {
            gsap.to(tween, { timeScale: boost * lastDirection, duration: 0.2, overwrite: true })
            gsap.to(tween, { timeScale: lastDirection, duration: 1.2, delay: 0.25 })
          })
        },
      })
      return () => trigger.kill()
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="skills"
      aria-labelledby="skills-title"
      className="bg-paper relative overflow-hidden py-[clamp(5rem,12vw,9rem)]"
    >
      <Curtain colors={['sage', 'butter']} direction="up" />
      <div className="container-x">
        <SplitReveal
          as="h2"
          id="skills-title"
          variant="chars"
          className="text-[clamp(3.25rem,7.5vw,7rem)]"
        >
          What I work with
        </SplitReveal>
      </div>

      <div className="mt-14 grid gap-6">
        {skillGroups.map((group) => (
          <div key={group.title} className="grid gap-3">
            <h3 className="container-x text-ink-soft font-sans text-xs font-medium tracking-[0.14em] uppercase">
              {group.title}
            </h3>
            <div
              className="text-ink overflow-hidden py-4"
              style={{ background: accentVar(group.accent) }}
            >
              <ul className="sr-only">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div data-marquee aria-hidden="true" className="flex w-max">
                {[0, 1].map((copy) => (
                  <div key={copy} className="flex shrink-0 items-center">
                    {[...group.items, ...group.items].map((item, i) => (
                      <span
                        key={`${item}-${i}`}
                        className={`font-display flex items-center gap-8 pr-8 text-[clamp(2.25rem,5vw,4rem)] font-light tracking-tight ${i % 2 ? 'italic' : ''}`}
                      >
                        {item}
                        <span className="size-2.5 rounded-full bg-current opacity-40" />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
