import { useRef } from 'react'
import { Outlet } from 'react-router'
import { Header } from './Header'
import { Footer } from './Footer'
import { usePageMotion } from '../motion'

export function SiteLayout() {
  const page = useRef<HTMLDivElement>(null)
  usePageMotion(page)

  return (
    <div ref={page} className="relative isolate max-w-[102.4rem] mx-auto overflow-clip bg-paper text-[1rem] leading-[1.5] tab:text-[1.4rem]">
      <a className="absolute -top-[10rem] z-[20] p-[1rem] bg-white text-ink focus:top-[1rem] focus:left-[1rem]" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
    </div>
  )
}
