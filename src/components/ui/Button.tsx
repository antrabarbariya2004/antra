import type { AnchorHTMLAttributes } from 'react'

import { Magnetic } from './Magnetic'

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'solid' | 'outline'
}

const STYLES = {
  solid: 'bg-ink text-paper before:bg-clay',
  outline: 'text-ink ring-1 ring-ink/25 ring-inset before:bg-sand',
} as const

/**
 * Call-to-action link. On hover a colour fill wipes up from the bottom and
 * the whole button is drawn toward the pointer.
 */
export function Button({ variant = 'solid', className = '', children, ...props }: ButtonProps) {
  return (
    <Magnetic>
      <a
        {...props}
        className={`group before:ease-out-expo relative isolate inline-flex h-14 items-center overflow-hidden rounded-full px-8 font-medium transition-colors duration-500 before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 hover:before:scale-y-100 focus-visible:before:scale-y-100 ${STYLES[variant]} ${className}`}
      >
        {children}
      </a>
    </Magnetic>
  )
}
