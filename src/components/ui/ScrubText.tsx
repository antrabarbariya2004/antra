import { useRef } from 'react'

import { gsap, SplitText, useGSAP } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'

interface ScrubTextProps {
  text: string
  className?: string
}

/** A paragraph that lights up word by word as it scrolls through the viewport. */
export function ScrubText({ text, className }: ScrubTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)

  useGSAP(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    const split = SplitText.create(el, { type: 'words', aria: 'auto' })
    gsap.fromTo(
      split.words,
      { opacity: 0.14 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
      },
    )
    return () => split.revert()
  })

  return (
    <p ref={ref} className={className}>
      {text}
    </p>
  )
}
