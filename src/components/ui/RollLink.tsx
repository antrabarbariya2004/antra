import type { AnchorHTMLAttributes } from 'react'

interface RollLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  label: string
}

/** A link whose label rolls up to a second copy on hover, letter by letter. */
export function RollLink({ label, className = '', ...props }: RollLinkProps) {
  const letters = [...label]
  return (
    <a {...props} className={`roll-link ${className}`} aria-label={props['aria-label'] ?? label}>
      <span aria-hidden="true" className="roll-link__track">
        {[0, 1].map((copy) => (
          <span key={copy} className="roll-link__row">
            {letters.map((letter, i) => (
              <span key={i} style={{ transitionDelay: `${i * 18}ms` }}>
                {letter === ' ' ? ' ' : letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </a>
  )
}
