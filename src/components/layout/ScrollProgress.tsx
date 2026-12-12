import { useRef } from 'react'

import { gsap, useGSAP } from '@/lib/gsap'
import { ACCENTS, accentVar } from '@/lib/motion'

/** Four enamel segments across the top that fill as the page is read. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        ref.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
        },
      )
    },
    { scope: ref },
  )

  return (
    <div ref={ref} aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] flex h-1 origin-left">
      {ACCENTS.map((accent) => (
        <span key={accent} className="flex-1" style={{ background: accentVar(accent) }} />
      ))}
    </div>
  )
}
