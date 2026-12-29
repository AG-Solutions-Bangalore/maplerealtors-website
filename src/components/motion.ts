import { useEffect, useRef, type RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { waapi } from 'animejs'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const motion = '(prefers-reduced-motion: no-preference)'

export function usePageMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add(motion, () => {
      const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.115 })
      lenis.on('scroll', ScrollTrigger.update)

      const select = gsap.utils.selector(scope)
      gsap.from(select('.intro > *'), {
        y: 14, opacity: 0, stagger: 0.065, duration: 0.6, ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
      gsap.from(select('.trust-badge'), {
        scale: 0.94, opacity: 0, delay: 0.3, duration: 0.5, ease: 'power2.out',
        clearProps: 'transform,opacity',
      })

      for (const section of select('[data-reveal]')) {
        gsap.from(section.children, {
          scrollTrigger: { trigger: section, start: 'top 96%', once: true },
          opacity: 0, y: 16, duration: 0.55, stagger: 0.055, ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      }
      return () => lenis.destroy()
    })
    return () => media.revert()
  }, { scope })
}

export function usePanelEntrance(key: string | number) {
  const surface = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!surface.current || !window.matchMedia(motion).matches) return
    const animation = waapi.animate(surface.current, {
      opacity: [0.3, 1], translateY: ['8px', '0px'], duration: 300, ease: 'outCubic',
    })
    return () => { animation.revert() }
  }, [key])
  return surface
}
