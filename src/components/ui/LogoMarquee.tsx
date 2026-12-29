import { useRef } from 'react'
import { gsap, Observer, useGSAP } from '../motion'

export type MarqueeLogo = {
  src: string
  alt: string
  bgClassName?: string
  paddingClassName?: string
}

export type LogoMarqueeProps = {
  items: readonly MarqueeLogo[]
  /** Loop speed in seconds for one full cycle across the track. */
  duration?: number
  className?: string
}

function LogoTile({ item }: { item: MarqueeLogo }) {
  return (
    <li className="shrink-0">
      <div
        className={`grid h-[7.2rem] w-[11.8rem] place-items-center overflow-hidden rounded-[1.2rem] shadow-[0_0.3rem_1rem_#0810200d] ring-1 ring-inset ring-black/[0.06] transition-[transform,box-shadow] duration-200 ease-[var(--ease-out)] hover:-translate-y-[0.15rem] hover:shadow-[0_0.7rem_1.8rem_#0810201a] active:scale-[0.98] tab:h-[8.2rem] tab:w-[13.5rem] mob:h-[7.4rem] mob:w-[12rem] ${item.bgClassName ?? 'bg-white'} ${item.paddingClassName ?? 'p-[0.8rem]'}`}
      >
        <img
          src={item.src}
          alt={item.alt}
          draggable={false}
          loading="lazy"
          className="h-full w-full select-none object-contain"
        />
      </div>
    </li>
  )
}

export function LogoMarquee({ items, duration = 28, className = '' }: LogoMarqueeProps) {
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const root = viewport.current
    const strip = track.current
    if (!root || !strip) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const loop = gsap.to(strip, {
        xPercent: -50,
        duration,
        ease: 'none',
        repeat: -1,
      })

      const wrapProgress = gsap.utils.wrap(0, 1)
      let pausedByHover = false
      let dragging = false
      let resumeTimer: ReturnType<typeof setTimeout> | undefined

      const pause = (event: Event) => {
        if (event instanceof PointerEvent && event.pointerType !== 'mouse') return
        pausedByHover = true
        loop.pause()
      }
      const resume = (event: Event) => {
        if (event instanceof PointerEvent && event.pointerType !== 'mouse') return
        pausedByHover = false
        if (!dragging) loop.play()
      }

      root.addEventListener('pointerenter', pause)
      root.addEventListener('pointerleave', resume)
      root.addEventListener('focusin', pause)
      root.addEventListener('focusout', resume)

      const observer = Observer.create({
        target: root,
        type: 'touch,pointer',
        lockAxis: true,
        dragMinimum: 4,
        onPress() {
          dragging = true
          clearTimeout(resumeTimer)
          loop.pause()
        },
        onChangeX(self) {
          if (!dragging) return
          const width = strip.scrollWidth / 2
          if (!width) return
          const delta = -self.deltaX / width
          loop.progress(wrapProgress(loop.progress() + delta))
        },
        onRelease() {
          dragging = false
          if (!pausedByHover) {
            resumeTimer = setTimeout(() => {
              if (!pausedByHover && !dragging) loop.play()
            }, 450)
          }
        },
      })

      return () => {
        clearTimeout(resumeTimer)
        observer.kill()
        root.removeEventListener('pointerenter', pause)
        root.removeEventListener('pointerleave', resume)
        root.removeEventListener('focusin', pause)
        root.removeEventListener('focusout', resume)
      }
    })

    return () => media.revert()
  }, { scope: viewport, dependencies: [duration, items.length] })

  return (
    <div
      ref={viewport}
      className={`relative overflow-hidden py-[0.8rem] [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] motion-reduce:[mask-image:none] ${className}`}
    >
      <div
        ref={track}
        className="flex w-max cursor-grab touch-pan-y select-none active:cursor-grabbing motion-reduce:w-full motion-reduce:cursor-default motion-reduce:justify-center"
      >
        <ul className="flex shrink-0 items-center gap-[1.3rem] pr-[1.3rem] tab:gap-[1.2rem] tab:pr-[1.2rem] mob:gap-[1rem] mob:pr-[1rem] motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0">
          {items.map((item) => (
            <LogoTile key={item.src} item={item} />
          ))}
        </ul>
        <ul
          aria-hidden="true"
          className="flex shrink-0 items-center gap-[1.3rem] pr-[1.3rem] tab:gap-[1.2rem] tab:pr-[1.2rem] mob:gap-[1rem] mob:pr-[1rem] motion-reduce:hidden"
        >
          {items.map((item) => (
            <LogoTile key={item.src + '-dup'} item={item} />
          ))}
        </ul>
      </div>
    </div>
  )
}
