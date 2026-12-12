import { useRef } from 'react'

import { RollLink } from '@/components/ui/RollLink'
import { profile } from '@/content'
import { gsap, useGSAP } from '@/lib/gsap'
import { ACCENTS, accentVar, prefersReducedMotion } from '@/lib/motion'

export function Footer() {
  const root = useRef<HTMLElement>(null)
  const year = new Intl.DateTimeFormat('en', { year: 'numeric' }).format(new Date())

  // The closing name rises letter by letter, each in its own enamel colour.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('[data-big-letter]', {
        yPercent: 100,
        duration: 1.2,
        ease: 'panel',
        stagger: 0.07,
        scrollTrigger: { trigger: '[data-big-name]', start: 'top 95%', once: true },
      })
    },
    { scope: root },
  )

  return (
    <footer ref={root} className="bg-ink text-concrete overflow-hidden">
      <div className="container-x flex flex-wrap items-center justify-between gap-4 py-10 text-sm">
        <p>
          © {year} {profile.firstName} {profile.lastName}. Designed and built by me.
        </p>
        <RollLink href="#top" label="Back to top" />
      </div>
      <p
        data-big-name
        aria-hidden="true"
        className="font-display flex justify-between overflow-hidden px-(--gutter) text-[clamp(6rem,27vw,26rem)] leading-[0.8] font-black uppercase"
      >
        {[...profile.firstName].map((letter, i) => (
          <span
            key={i}
            data-big-letter
            className="inline-block"
            style={{ color: accentVar(ACCENTS[i % ACCENTS.length] ?? 'red') }}
          >
            {letter}
          </span>
        ))}
      </p>
    </footer>
  )
}
