import { useRef } from 'react'

import { SplitReveal } from '@/components/ui/SplitReveal'
import { journey } from '@/content'
import { gsap, useGSAP } from '@/lib/gsap'
import { accentVar, prefersReducedMotion } from '@/lib/motion'

/** The path so far, as a timeline whose line draws itself with the scroll. */
export function Journey() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('[data-line]', {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-steps]',
          start: 'top 70%',
          end: 'bottom 70%',
          scrub: true,
        },
      })
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: step, start: 'top 72%', once: true } })
        tl.from(step.querySelector('[data-marker]'), {
          scale: 0,
          rotate: -180,
          duration: 0.9,
          ease: 'back.out(2)',
        }).from(
          step.querySelectorAll('[data-copy]'),
          { x: 60, autoAlpha: 0, duration: 0.9, stagger: 0.08 },
          '<0.1',
        )
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="journey"
      aria-labelledby="journey-title"
      className="bg-concrete-deep relative py-[clamp(5rem,12vw,9rem)]"
    >
      <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SplitReveal
            as="h2"
            id="journey-title"
            variant="words"
            className="text-[clamp(3.5rem,8vw,7rem)] uppercase"
          >
            How I got here
          </SplitReveal>
          <p className="text-ink-soft mt-6 max-w-[40ch]">
            From the business side of the table to building the product myself.
          </p>
        </div>

        <ol data-steps className="relative grid gap-14 pl-14">
          <span
            data-line
            aria-hidden="true"
            className="bg-ink absolute top-2 bottom-2 left-[0.8rem] w-1 origin-top"
          />
          {journey.map((step, i) => (
            <li key={step.title} data-step className="relative">
              <span
                data-marker
                aria-hidden="true"
                className="font-display absolute top-1 -left-14 grid size-8 place-items-center text-lg font-extrabold"
                style={{
                  background: accentVar(step.accent),
                  color: step.accent === 'yellow' ? 'var(--color-ink)' : 'var(--color-concrete)',
                }}
              >
                {i + 1}
              </span>
              <h3 data-copy className="text-4xl uppercase">
                {step.title}
              </h3>
              <p data-copy className="text-ink-soft mt-2 max-w-[48ch] text-lg">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
