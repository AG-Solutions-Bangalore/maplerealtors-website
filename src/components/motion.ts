import { useEffect, useRef, type RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Observer } from 'gsap/Observer'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import { waapi } from 'animejs'

// Single registration seam for all GSAP plugins used across the app.
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, Observer)

export { gsap, Observer, ScrollTrigger, SplitText, useGSAP }

const motionQuery = '(prefers-reduced-motion: no-preference)'

export function usePageMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add(motionQuery, () => {
      // Drive Lenis from GSAP's ticker so ScrollTrigger and smooth scroll share one frame clock.
      const lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.115 })
      lenis.on('scroll', ScrollTrigger.update)
      const onTick = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(onTick)
      gsap.ticker.lagSmoothing(0)

      const select = gsap.utils.selector(scope)
      const introItems = select('.intro > :not([data-split])')
      if (introItems.length) {
        gsap.from(introItems, {
          y: 14,
          opacity: 0,
          stagger: 0.055,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      }
      const trustBadge = select('.trust-badge')
      if (trustBadge.length) {
        gsap.from(trustBadge, {
          scale: 0.94,
          opacity: 0,
          delay: 0.25,
          duration: 0.48,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      }

      for (const heading of select('[data-split]')) {
        SplitText.create(heading, {
          type: 'words',
          autoSplit: true,
          aria: 'auto',
          onSplit(self) {
            return gsap.from(self.words, {
              y: 18,
              opacity: 0,
              duration: 0.58,
              stagger: 0.045,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            })
          },
        })
      }

      const revealItems = select('[data-reveal] > *')
      if (revealItems.length) {
        gsap.set(revealItems, { opacity: 0, y: 16, scale: 0.985 })
        ScrollTrigger.batch(revealItems, {
          start: 'top 94%',
          once: true,
          interval: 0.08,
          batchMax: 6,
          onEnter(batch) {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.52,
              stagger: 0.05,
              ease: 'power3.out',
              overwrite: true,
              clearProps: 'transform,opacity',
            })
          },
        })
      }

      let cancelled = false
      document.fonts?.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh()
      })

      return () => {
        cancelled = true
        gsap.ticker.remove(onTick)
        lenis.destroy()
      }
    })
    return () => media.revert()
  }, { scope })
}

export function usePanelEntrance(key: string | number) {
  const surface = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!surface.current || !window.matchMedia(motionQuery).matches) return
    const animation = waapi.animate(surface.current, {
      opacity: [0.3, 1],
      translateY: ['8px', '0px'],
      duration: 280,
      ease: 'outCubic',
    })
    return () => { animation.revert() }
  }, [key])
  return surface
}
