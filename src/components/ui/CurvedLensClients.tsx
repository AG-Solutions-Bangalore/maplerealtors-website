import { useEffect, useRef } from 'react'
import { useInView } from 'motion/react'

export type CurvedClientItem = {
  src: string
  alt: string
  bgClassName?: string
  paddingClassName?: string
}

export type CurvedLensClientsProps = {
  items: readonly CurvedClientItem[]
  /** How hard the curved lens bends outer cards. 0 is flat. */
  bend?: number
  /** Smoothly auto-scrolls continuously, pausing on hover/drag and resuming after. */
  autoPlay?: boolean
  /** Continuous auto-scroll speed in slides per second. */
  autoSpeed?: number
  className?: string
}

const CARD_ASPECT = 1.48

const wrap = (i: number, n: number) => (n > 0 ? ((i % n) + n) % n : 0)
const offsetOf = (i: number, pos: number, n: number) => (n <= 0 ? 0 : wrap(i - pos + n / 2, n) - n / 2)
const restFor = (pos: number, vel: number, max = 3) => Math.round(pos + Math.max(-max, Math.min(max, velocityClamp(vel))))
const velocityClamp = (vel: number) => vel * 0.16

function springStep(pos: number, vel: number, target: number, dt: number, omega = 10): [number, number] {
  const a = (target - pos) * omega * omega - vel * 2 * omega
  const v = vel + a * dt
  return [pos + v * dt, v]
}

function cardSize(w: number, h: number): [number, number] {
  const ch = Math.max(96, Math.min(h * 0.68, w < 640 ? w * 0.42 : w * 0.175))
  const cw = Math.round(ch * CARD_ASPECT)
  return [cw, Math.round(ch)]
}

export function CurvedLensClients({
  items,
  bend = 0.42,
  autoPlay = true,
  autoSpeed = 0.38,
  className = '',
}: CurvedLensClientsProps) {
  const n = items.length
  const rootRef = useRef<HTMLDivElement>(null)
  const nearby = useInView(rootRef, { once: true, margin: '600px' })
  const hovered = useRef(false)
  const focused = useRef(false)
  const resumeAt = useRef(0)

  useEffect(() => {
    const root = rootRef.current
    if (!nearby || !root || n === 0) return

    // Native images can display remote logos even when the host disallows WebGL texture reads.
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-client-card]'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let disposed = false
    let W = 1
    let H = 1
    let cw = 1
    let ch = 1
    let gap = 1
    let pos = 0
    let vel = 0
    let target = 0
    let intro = reduced.matches ? 1 : 0
    let introStart = -1
    let dragging = false
    let dragX = 0
    let dragPos = 0
    let lastX = 0
    let lastT = 0
    let flick = 0
    let raf = 0
    let last = 0
    let visible = true

    const resize = (w: number, h: number) => {
      W = Math.max(1, w)
      H = Math.max(1, h)
      ;[cw, ch] = cardSize(W, H)
      gap = Math.max(14, cw * 0.14)
      for (const card of cards) {
        card.style.width = cw + 'px'
        card.style.height = ch + 'px'
      }
      kick()
    }

    const draw = () => {
      const step = cw + gap
      cards.forEach((card, i) => {
        const distance = offsetOf(i, pos, n)
        const x = distance * step
        const offscreen = Math.abs(x) > W / 2 + step
        if (card.hidden !== offscreen) card.hidden = offscreen
        if (offscreen) return

        const edge = Math.max(-1.4, Math.min(1.4, x / (W / 2)))
        const curve = bend * edge * edge
        const reveal = Math.max(0, Math.min(1, (intro - Math.abs(distance) * 0.1) / 0.6))
        const opacity = 1 - Math.pow(1 - reveal, 3)
        const left = x * (1 - 0.05 * curve) - cw / 2
        const top = (1 - opacity) * ch * 0.65 - ch / 2
        card.style.opacity = String(opacity)
        card.style.transform = `translate3d(${left}px, ${top}px, 0) perspective(${cw * 2}px) rotateY(${-edge * bend * 28}deg) scaleY(${1 + curve})`
      })
    }

    const frame = (now: number) => {
      raf = 0
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now
      if (intro < 1) {
        if (introStart < 0) introStart = now
        intro = Math.min(1.5, (now - introStart) / 900)
        if (intro >= 1.5) intro = 1
      }
      const autoActive =
        autoPlay && n > 1 && !reduced.matches && !dragging && !hovered.current && !focused.current && now >= resumeAt.current
      if (autoActive) {
        target += autoSpeed * dt
      }
      if (!dragging) {
        if (reduced.matches) {
          pos = target
          vel = 0
        } else {
          ;[pos, vel] = springStep(pos, vel, target, dt)
        }
      }
      draw()
      const waitingResume = autoPlay && n > 1 && !reduced.matches && !hovered.current && !focused.current && now < resumeAt.current
      const settled =
        !autoActive && !waitingResume && !dragging && Math.abs(target - pos) < 0.0005 && Math.abs(vel) < 0.001 && (intro >= 1 || reduced.matches)
      if (settled) {
        pos = target
        draw()
        last = 0
      } else if (visible) {
        raf = requestAnimationFrame(frame)
      } else {
        last = 0
      }
    }

    function kick() {
      if (!raf && visible && !disposed) raf = requestAnimationFrame(frame)
    }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      resumeAt.current = performance.now() + 1800
      dragging = true
      dragX = lastX = e.clientX
      lastT = e.timeStamp
      dragPos = pos
      flick = 0
      root.setPointerCapture(e.pointerId)
      kick()
    }

    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      const step = cw + gap
      const p = dragPos - (e.clientX - dragX) / step
      const dts = Math.max(1, e.timeStamp - lastT) / 1000
      flick = flick * 0.6 + (-(e.clientX - lastX) / step / dts) * 0.4
      vel = flick
      lastX = e.clientX
      lastT = e.timeStamp
      pos = p
      kick()
    }

    const onUp = () => {
      if (!dragging) return
      dragging = false
      resumeAt.current = performance.now() + 1800
      target = restFor(pos, flick)
      vel = flick
      kick()
    }

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || !e.deltaX) return
      e.preventDefault()
      resumeAt.current = performance.now() + 1800
      target += e.deltaX > 0 ? 0.35 : -0.35
      kick()
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') target = Math.round(target) + 1
      else if (e.key === 'ArrowLeft') target = Math.round(target) - 1
      else return
      resumeAt.current = performance.now() + 2200
      kick()
      e.preventDefault()
    }

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hovered.current = true
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      hovered.current = false
      kick()
    }
    const onFocusIn = () => {
      if (root.matches(':focus-visible')) focused.current = true
    }
    const onFocusOut = () => {
      focused.current = false
      kick()
    }
    const onMotion = () => kick()

    root.addEventListener('pointerdown', onDown)
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerup', onUp)
    root.addEventListener('pointercancel', onUp)
    root.addEventListener('wheel', onWheel, { passive: false })
    root.addEventListener('pointerenter', onEnter)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('focusin', onFocusIn)
    root.addEventListener('focusout', onFocusOut)
    root.addEventListener('keydown', onKey)
    reduced.addEventListener('change', onMotion)

    const ro = new ResizeObserver((entries) => {
      const r = entries[0]?.contentRect
      if (r) resize(r.width, r.height)
    })
    ro.observe(root)

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
      if (visible) {
        last = 0
        kick()
      }
    })
    io.observe(root)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      root.removeEventListener('pointerdown', onDown)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointercancel', onUp)
      root.removeEventListener('wheel', onWheel)
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('focusin', onFocusIn)
      root.removeEventListener('focusout', onFocusOut)
      root.removeEventListener('keydown', onKey)
      reduced.removeEventListener('change', onMotion)
    }
  }, [nearby, n, items, bend, autoPlay, autoSpeed])

  if (!n) return null

  return (
    <div className={`relative ${className}`}>
      <div
        ref={rootRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Client logos. Drag, flick or use arrow keys."
        className="relative h-[16.5rem] w-full cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#438bf5] tab:h-[18.5rem] mob:h-[15.5rem]"
      >
        {nearby && items.map((item) => (
          <div
            key={item.src}
            data-client-card
            className={`pointer-events-none absolute left-1/2 top-1/2 overflow-hidden rounded-[1rem] opacity-0 ring-1 ring-inset ring-black/10 ${item.bgClassName ?? 'bg-white'} ${item.paddingClassName ?? 'p-[1.2rem]'}`}
          >
            <img
              src={item.src}
              alt={item.alt}
              width={300}
              height={194}
              decoding="async"
              className="size-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
