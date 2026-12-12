import { useLenis as useLenisInstance } from 'lenis/react'

/** The active Lenis instance, or undefined when smooth scrolling is off. */
export const useLenis = () => useLenisInstance()
