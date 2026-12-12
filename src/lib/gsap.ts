import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(
  useGSAP,
  ScrollTrigger,
  SplitText,
  DrawSVGPlugin,
  ScrambleTextPlugin,
  CustomEase,
)

/** A long, soft settle used across the site so every motion feels related. */
CustomEase.create('settle', 'M0,0 C0.12,0.72 0.18,1 1,1')
/** A firm in-out used for panels and wipes. */
CustomEase.create('panel', 'M0,0 C0.76,0 0.24,1 1,1')

gsap.defaults({ ease: 'settle', duration: 1 })

export { gsap, ScrollTrigger, SplitText, useGSAP }
