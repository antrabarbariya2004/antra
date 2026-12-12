import { useRef, type ElementType, type ReactNode } from 'react'

import { useIntroDone } from '@/app/IntroContext'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'

type Variant = 'chars' | 'words' | 'lines'

interface SplitRevealProps {
  as?: ElementType
  id?: string
  children: ReactNode
  className?: string
  /** How the text is broken up before it rises into place. */
  variant?: Variant
  /** Play after the opening sequence instead of on scroll. */
  onIntro?: boolean
  delay?: number
}

const VARIANTS: Record<Variant, { stagger: number; from: gsap.TweenVars }> = {
  chars: { stagger: 0.025, from: { yPercent: 110, rotate: 8 } },
  words: { stagger: 0.05, from: { yPercent: 105 } },
  lines: { stagger: 0.1, from: { yPercent: 100 } },
}

/**
 * Text that rises out of a mask, split by characters, words or lines.
 * Screen readers get the original text; the split pieces are hidden from them.
 */
export function SplitReveal({
  as: Tag = 'p',
  id,
  children,
  className,
  variant = 'lines',
  onIntro = false,
  delay = 0,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const introDone = useIntroDone()
  const ready = !onIntro || introDone

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      if (!ready) {
        gsap.set(el, { autoAlpha: 0 })
        return
      }

      const { stagger, from } = VARIANTS[variant]
      const split = SplitText.create(el, {
        type: variant === 'lines' ? 'lines' : `lines,${variant}`,
        mask: variant === 'lines' ? 'lines' : variant,
        aria: 'auto',
        autoSplit: true,
        onSplit: (self) => {
          const targets = self[variant]
          gsap.set(el, { autoAlpha: 1 })
          return gsap.from(targets, {
            ...from,
            duration: 1.1,
            stagger,
            delay,
            scrollTrigger: onIntro ? undefined : { trigger: el, start: 'top 88%', once: true },
          })
        },
      })

      return () => split.revert()
    },
    { dependencies: [ready, variant, delay, onIntro] },
  )

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  )
}
