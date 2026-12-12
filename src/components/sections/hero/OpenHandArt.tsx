import type { Ref } from 'react'

/**
 * A soft poster of Chandigarh's Open Hand on its mast, set in front of rounded
 * panels in the site's accent colours. Groups carry data attributes the hero
 * uses to animate them.
 */
export function OpenHandArt({ ref }: { ref?: Ref<SVGSVGElement> }) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 400 480"
      className="h-full w-full overflow-visible"
      role="img"
      aria-label="Illustration of Chandigarh's Open Hand monument in front of soft coloured panels"
    >
      <g data-depth="0.4">
        <rect data-block x="18" y="40" width="168" height="196" rx="28" fill="var(--color-rose)" />
        <circle
          data-glyph
          cx="102"
          cy="132"
          r="44"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="2.5"
        />
      </g>
      <g data-depth="0.9">
        <rect
          data-block
          x="196"
          y="12"
          width="186"
          height="120"
          rx="28"
          fill="var(--color-butter)"
        />
        <path
          data-glyph
          d="M214 80 q20 -20 40 0 t40 0 t40 0 t40 0"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
      <g data-depth="0.6">
        <rect data-block x="196" y="142" width="96" height="236" rx="48" fill="var(--color-sky)" />
      </g>
      <g data-depth="1.2">
        <rect data-block x="302" y="142" width="80" height="128" rx="40" fill="var(--color-sage)" />
      </g>
      <g data-depth="0.3">
        <rect data-block x="18" y="246" width="168" height="132" rx="28" fill="var(--color-sand)" />
        <path data-glyph d="M46 350 l36 -58 l36 58 z" fill="var(--color-clay)" opacity="0.85" />
      </g>
      <g data-depth="1.5">
        <rect data-block x="302" y="280" width="80" height="98" rx="28" fill="var(--color-clay)" />
      </g>

      <g data-hand>
        <path
          data-hand-shape
          d="M165 300 L157 227 L106 188 L87 154 L102 145 L157 180 L148 90 L167 87 L181 166 L189 56 L207 56 L210 163 L230 76 L248 80 L235 168 L269 115 L284 125 L249 205 L241 300 Z"
          fill="var(--color-paper)"
          stroke="var(--color-ink)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </g>
      <path
        data-mast
        d="M203 300 V460"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        data-mast
        d="M176 460 H230"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}
