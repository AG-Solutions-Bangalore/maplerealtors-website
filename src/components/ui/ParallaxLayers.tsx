import { useRef, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export type ParallaxLayerConfig = {
  layer: string
  yPercent?: number
  scale?: number
  opacity?: number
}

const defaultLayers: readonly ParallaxLayerConfig[] = [
  { layer: '1', yPercent: 70 },
  { layer: '2', yPercent: 55 },
  { layer: '3', yPercent: 40 },
  { layer: '4', yPercent: 10 },
]

type ParallaxLayersProps = {
  children: ReactNode
  layers?: readonly ParallaxLayerConfig[]
  className?: string
  start?: string
  end?: string
  mediaQuery?: string
}

export function ParallaxLayers({
  children,
  layers = defaultLayers,
  className,
  start = 'top top',
  end = 'bottom top',
  mediaQuery = '(prefers-reduced-motion: no-preference)',
}: ParallaxLayersProps) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add(mediaQuery, () => {
      const container = scope.current
      if (!container) return

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start,
          end,
          scrub: true,
        },
      })

      layers.forEach(({ layer, yPercent, scale, opacity }, index) => {
        const targets = container.querySelectorAll(`[data-parallax-layer="${layer}"]`)
        if (!targets.length) return

        const vars: gsap.TweenVars = { ease: 'none' }
        if (yPercent !== undefined) vars.yPercent = yPercent
        if (scale !== undefined) vars.scale = scale
        if (opacity !== undefined) vars.opacity = opacity

        timeline.to(targets, vars, index === 0 ? undefined : '<')
      })
    })
    return () => media.revert()
  }, { scope, dependencies: [layers, start, end, mediaQuery] })

  return (
    <div ref={scope} data-parallax-layers className={className}>
      {children}
    </div>
  )
}
