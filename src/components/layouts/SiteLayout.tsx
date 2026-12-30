import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { ContactSection } from '../../modules/home/components/ContactSection'
import { Header } from './Header'
import { Footer } from './Footer'
import { usePageMotion } from '../motion'

export function SiteLayout() {
  const page = useRef<HTMLDivElement>(null)
  const { pathname, hash } = useLocation()
  usePageMotion(page)

  useEffect(() => {
    if (!hash) return
    const id = hash.slice(1)
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return (
    <div ref={page} className="relative isolate max-w-[102.4rem] mx-auto overflow-clip bg-paper text-[1rem] leading-[1.5] tab:text-[1.4rem]">
      <a className="absolute -top-[10rem] z-[50] p-[1rem] bg-white text-ink focus:top-[1rem] focus:left-[1rem]" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
