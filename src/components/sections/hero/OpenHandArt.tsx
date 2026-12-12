import type { Ref } from 'react'

/**
 * A poster of Chandigarh: Le Corbusier's Open Hand on its mast, in front of
 * enamel panels like the Capitol's ceremonial door. Groups carry data
 * attributes the hero uses to animate them.
 */
export function OpenHandArt({ ref }: { ref?: Ref<SVGSVGElement> }) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 400 480"
      className="h-full w-full overflow-visible"
      role="img"
      aria-label="Illustration of Chandigarh's Open Hand monument in front of coloured enamel panels"
    >
      <g data-depth="0.4">
        <rect data-block x="18" y="40" width="168" height="196" fill="var(--color-red)" />
        <circle
          data-glyph
          cx="102"
          cy="132"
          r="44"
          fill="none"
          stroke="var(--color-concrete)"
          strokeWidth="6"
        />
      </g>
      <g data-depth="0.9">
        <rect data-block x="196" y="12" width="186" height="120" fill="var(--color-yellow)" />
        <path
          data-glyph
          d="M214 92 q20 -24 40 0 t40 0 t40 0 t40 0"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="6"
        />
      </g>
      <g data-depth="0.6">
        <rect data-block x="196" y="142" width="96" height="236" fill="var(--color-blue)" />
      </g>
      <g data-depth="1.2">
        <rect data-block x="302" y="142" width="80" height="128" fill="var(--color-green)" />
      </g>
      <g data-depth="0.3">
        <rect data-block x="18" y="246" width="168" height="132" fill="var(--color-ink)" />
        <path data-glyph d="M42 352 l40 -64 l40 64 z" fill="var(--color-yellow)" />
      </g>
      <g data-depth="1.5">
        <rect data-block x="302" y="280" width="80" height="98" fill="var(--color-red)" />
      </g>

      <g data-hand>
        <path
          data-hand-shape
          d="M165 300 L157 227 L106 188 L87 154 L102 145 L157 180 L148 90 L167 87 L181 166 L189 56 L207 56 L210 163 L230 76 L248 80 L235 168 L269 115 L284 125 L249 205 L241 300 Z"
          fill="var(--color-concrete)"
          stroke="var(--color-ink)"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>
      <path data-mast d="M203 300 V460" stroke="var(--color-ink)" strokeWidth="11" />
      <path data-mast d="M170 460 H236" stroke="var(--color-ink)" strokeWidth="11" />
    </svg>
  )
}
