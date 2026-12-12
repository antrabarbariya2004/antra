import { createContext, useContext } from 'react'

/** True once the opening sequence has handed the page over to the visitor. */
export const IntroContext = createContext(false)

export const useIntroDone = () => useContext(IntroContext)
