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
      className="bg-concrete relative overflow-hidden py-[clamp(5rem,12vw,9rem)]"
    >
      <Curtain colors={['green', 'yellow']} direction="up" />
      <div className="container-x">
        <SplitReveal
          as="h2"
          id="skills-title"
          variant="chars"
          className="text-[clamp(4rem,9vw,8.5rem)] uppercase"
        >
          What I work with
        </SplitReveal>
      </div>

      <div className="mt-14 grid gap-6">
        {skillGroups.map((group) => (
          <div key={group.title} className="grid gap-3">
            <h3 className="container-x font-sans text-base font-semibold">{group.title}</h3>
            <div
              className="text-concrete overflow-hidden py-3"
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
                        className={`font-display flex items-center gap-8 pr-8 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold uppercase ${group.accent === 'yellow' ? 'text-ink' : ''}`}
                      >
                        {item}
                        <span className="size-4 rotate-45 bg-current opacity-60" />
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
