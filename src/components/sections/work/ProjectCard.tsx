import { motion } from 'motion/react'
import { useRef } from 'react'

import type { Project } from '@/content'
import { gsap } from '@/lib/gsap'
import { accentInk, accentVar, hasFinePointer, prefersReducedMotion } from '@/lib/motion'

interface ProjectCardProps {
  project: Project
  onOpen: (slug: string) => void
}

/** One project in the gallery. Tilts toward the pointer and opens its detail view. */
export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const ref = useRef<HTMLElement>(null)

  const tilt = (event: React.PointerEvent) => {
    const el = ref.current
    if (!el || !hasFinePointer() || prefersReducedMotion()) return
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    gsap.to(el, {
      rotateY: x * 8,
      rotateX: -y * 8,
      transformPerspective: 900,
      duration: 0.6,
      ease: 'power3',
    })
    gsap.to(el.querySelector('[data-letter]'), { x: x * 30, y: y * 30, duration: 0.8 })
  }

  const reset = () => {
    const el = ref.current
    if (!el) return
    gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' })
    gsap.to(el.querySelector('[data-letter]'), { x: 0, y: 0, duration: 0.9 })
  }

  return (
    <article
      ref={ref}
      data-card
      className="group bg-paper text-ink rounded-card relative flex h-full flex-col shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] [transform-style:preserve-3d]"
      onPointerMove={tilt}
      onPointerLeave={reset}
    >
      <motion.div
        layoutId={`project-${project.slug}`}
        className="relative m-2 aspect-[4/3] overflow-hidden rounded-[1.35rem]"
        style={{ background: accentVar(project.accent), color: accentInk[project.accent] }}
      >
        <span
          data-letter
          aria-hidden="true"
          className="font-display absolute -right-2 -bottom-14 text-[15rem] leading-none font-light italic opacity-70"
        >
          {project.name.charAt(0)}
        </span>
      </motion.div>

      <div className="flex flex-1 flex-col gap-3 px-6 pt-4 pb-6">
        <p className="text-ink-soft text-xs font-medium tracking-[0.14em] uppercase">
          {project.kind}
        </p>
        <h3 className="text-[2.35rem] leading-[1.05]">
          <button
            type="button"
            data-cursor="Open"
            onClick={() => onOpen(project.slug)}
            className="text-left after:absolute after:inset-0 after:content-['']"
          >
            {project.name}
          </button>
        </h3>
        <p className="text-ink-soft">{project.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-4" aria-label="Built with">
          {project.stack.map((item) => (
            <li key={item} className="bg-sand rounded-full px-3 py-1 text-sm">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
