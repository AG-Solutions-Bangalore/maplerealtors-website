import { useEffect, useRef, useState } from 'react'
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

const VERT =
  'attribute vec2 aPos;' +
  'uniform vec2 uRes;uniform vec2 uSize;uniform float uX;uniform float uBend;uniform float uVel;uniform float uIntro;' +
  'varying vec2 vUv;varying float vX;' +
  'void main(){' +
  'vec2 p=vec2(uX+(aPos.x-.5)*uSize.x,(aPos.y-.5)*uSize.y);' +
  'p.y-=(1.-uIntro)*uSize.y*.65;' +
  'vec2 n=p/(uRes*.5);' +
  'float x=clamp(n.x,-1.4,1.4);' +
  'n.y*=1.+uBend*x*x;' +
  'n.y+=uVel*.035*sin(aPos.x*3.14159)*(aPos.y-.5);' +
  'n.x*=1.-.05*uBend*x*x;' +
  'vUv=aPos;vX=x;' +
  'gl_Position=vec4(n,0.,1.);}'

const FRAG =
  'precision highp float;' +
  'uniform sampler2D uTex;uniform vec2 uSize;uniform float uVel;uniform float uIntro;uniform float uReady;' +
  'varying vec2 vUv;varying float vX;' +
  'float box(vec2 q,vec2 b,float r){vec2 d=abs(q)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}' +
  'void main(){' +
  'float ca=(.0004+.0018*vX*vX)*(1.+abs(uVel)*.6);' +
  'vec4 base=texture2D(uTex,vUv);' +
  'vec3 c=vec3(texture2D(uTex,vUv+vec2(ca,0.)).r,base.g,texture2D(uTex,vUv-vec2(ca,0.)).b);' +
  'c=mix(vec3(.96,.97,.98),c,uReady);' +
  'c*=1.-.12*min(1.,vX*vX);' +
  'float d=box((vUv-.5)*uSize,uSize*.5,18.);' +
  'float al=smoothstep(.85,-.85,d)*uIntro*mix(1.,base.a,uReady);' +
  'gl_FragColor=vec4(c*al,al);}'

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

function tileBgHex(bgClassName?: string) {
  const m = /bg-\[(#[0-9a-f]{3,6})\]/i.exec(bgClassName ?? '')
  return m ? m[1] : '#ffffff'
}

function createShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type)
  if (!s) return null
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s)
    return null
  }
  return s
}

function createGrid(segX: number, segY: number): Float32Array {
  const out: number[] = []
  for (let y = 0; y < segY; y++) {
    for (let x = 0; x < segX; x++) {
      const x0 = x / segX
      const x1 = (x + 1) / segX
      const y0 = y / segY
      const y1 = (y + 1) / segY
      out.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1)
    }
  }
  return new Float32Array(out)
}

function paintCardCanvas(canvas: HTMLCanvasElement, item: CurvedClientItem, img?: HTMLImageElement) {
  const W = 600
  const H = 406
  const rx = 40
  const bg = tileBgHex(item.bgClassName)
  const isLight = bg.toLowerCase() === '#ffffff' || bg.toLowerCase() === '#fff'
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.clearRect(0, 0, W, H)
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(0, 0, W, H, rx)
  ctx.clip()

  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  if (img && img.naturalWidth > 0) {
    const padX = isLight ? W * 0.11 : W * 0.05
    const padY = isLight ? H * 0.12 : H * 0.06
    const maxW = W - padX * 2
    const maxH = H - padY * 2
    const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight)
    const dw = img.naturalWidth * scale
    const dh = img.naturalHeight * scale
    ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh)
  }

  ctx.restore()
  ctx.beginPath()
  ctx.roundRect(1, 1, W - 2, H - 2, rx - 1)
  ctx.strokeStyle = isLight ? 'rgba(8, 16, 32, 0.12)' : 'rgba(255, 255, 255, 0.2)'
  ctx.lineWidth = 2.5
  ctx.stroke()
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
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [index, setIndex] = useState(0)
  const [noGL, setNoGL] = useState(false)
  const api = useRef<{ go: (d: number) => void }>({ go: () => { } })
  const hovered = useRef(false)
  const focused = useRef(false)
  const resumeAt = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const root = rootRef.current
    if (!nearby || !canvas || !root || n === 0) return

    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: true, alpha: true })
    if (!gl || gl.isContextLost()) {
      setNoGL(true)
      return
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const prog = gl.createProgram()
    const vs = createShader(gl, gl.VERTEX_SHADER, VERT)
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!prog || !vs || !fs) {
      if (vs) gl.deleteShader(vs)
      if (fs) gl.deleteShader(fs)
      if (prog) gl.deleteProgram(prog)
      setNoGL(true)
      return
    }
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.deleteShader(vs)
    gl.deleteShader(fs)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog)
      setNoGL(true)
      return
    }

    gl.useProgram(prog)
    const mesh = createGrid(32, 10)
    const buf = gl.createBuffer()
    if (!buf) {
      gl.deleteProgram(prog)
      setNoGL(true)
      return
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'aPos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const u: Record<string, WebGLUniformLocation | null> = {}
    for (const k of ['uRes', 'uSize', 'uX', 'uBend', 'uVel', 'uIntro', 'uTex', 'uReady']) {
      u[k] = gl.getUniformLocation(prog, k)
    }

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)

    let disposed = false
    const tex = items.map((item) => {
      const t = gl.createTexture() as WebGLTexture
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([245, 247, 250, 255]))
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

      const entry = { t, ready: false }
      const offscreen = document.createElement('canvas')
      offscreen.width = 600
      offscreen.height = 406
      paintCardCanvas(offscreen, item)

      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        if (disposed) return
        paintCardCanvas(offscreen, item, img)
        gl.bindTexture(gl.TEXTURE_2D, t)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, offscreen)
        entry.ready = true
        kick()
      }
      img.src = item.src
      return entry
    })

    let W = 1
    let H = 1
    let dpr = 1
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
    let current = 0

    const resize = (w: number, h: number) => {
      W = Math.max(1, w)
      H = Math.max(1, h)
      dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
        ;[cw, ch] = cardSize(W, H)
      gap = Math.max(14, cw * 0.14)
      gl.viewport(0, 0, canvas.width, canvas.height)
      kick()
    }

    const draw = () => {
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(u.uRes, W, H)
      gl.uniform2f(u.uSize, cw, ch)
      gl.uniform1f(u.uBend, bend)
      gl.uniform1f(u.uVel, reduced.matches ? 0 : Math.max(-1, Math.min(1, vel * 0.12)))
      const step = cw + gap
      for (let i = 0; i < n; i++) {
        const d = offsetOf(i, pos, n)
        const x = d * step
        if (Math.abs(x) > W * 0.5 + step * 1.4) continue
        const order = Math.abs(d)
        const t = Math.max(0, Math.min(1, (intro - order * 0.1) / 0.6))
        const e = 1 - Math.pow(1 - t, 3)
        gl.bindTexture(gl.TEXTURE_2D, tex[i].t)
        gl.uniform1f(u.uX, x)
        gl.uniform1f(u.uIntro, e)
        gl.uniform1f(u.uReady, tex[i].ready ? 1 : 0)
        gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 2)
      }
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
      const idx = wrap(Math.round(pos), n)
      if (idx !== current) {
        current = idx
        setIndex(idx)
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

    api.current.go = (dir: number) => {
      target = Math.round(target) + dir
      kick()
    }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      resumeAt.current = performance.now() + 1800
      dragging = true
      dragX = lastX = e.clientX
      lastT = e.timeStamp
      dragPos = pos
      flick = 0
      canvas.setPointerCapture(e.pointerId)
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
      if (e.key === 'ArrowRight') api.current.go(1)
      else if (e.key === 'ArrowLeft') api.current.go(-1)
      else return
      resumeAt.current = performance.now() + 2200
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
    const onContextLost = (e: Event) => {
      e.preventDefault()
      disposed = true
      cancelAnimationFrame(raf)
      setNoGL(true)
    }

    canvas.addEventListener('webglcontextlost', onContextLost)
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    canvas.addEventListener('wheel', onWheel, { passive: false })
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
      canvas.removeEventListener('webglcontextlost', onContextLost)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      canvas.removeEventListener('wheel', onWheel)
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('focusin', onFocusIn)
      root.removeEventListener('focusout', onFocusOut)
      root.removeEventListener('keydown', onKey)
      reduced.removeEventListener('change', onMotion)
      for (const entry of tex) gl.deleteTexture(entry.t)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
    }
  }, [nearby, n, items, bend, autoPlay, autoSpeed])

  const current = items[index] ?? items[0]
  if (!current) return null

  return (
    <div className={`relative ${className}`}>
      <div
        ref={rootRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Client logos. Drag, flick or use arrow keys."
        className="relative h-[16.5rem] w-full select-none overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#438bf5] tab:h-[18.5rem] mob:h-[15.5rem]"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 block h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
        />
        <ul className="sr-only">
          {items.map((item) => (
            <li key={item.src}>{item.alt}</li>
          ))}
        </ul>
        {noGL && (
          <div className="flex h-full items-center gap-[1.2rem] overflow-x-auto px-[4.4rem] tab:px-[5vw]">
            {items.map((item) => (
              <div
                key={item.src}
                className={`grid h-[10.5rem] border-none! w-[15.5rem] shrink-0 place-items-center overflow-hidden rounded-[1.2rem] shadow-[0_0.4rem_1.2rem_#08102014] ring-1 ring-inset ring-black/[0.06] ${item.bgClassName ?? 'bg-white'} ${item.paddingClassName ?? 'p-[0.9rem]'}`}
              >
                <img src={item.src} alt={item.alt} width={300} height={194} decoding="async" className="h-full border-none w-full object-contain" />
              </div>
            ))}
          </div>
        )}
      </div>


    </div>
  )
}
