import { useRef } from 'react'
import { Outlet } from 'react-router'
import { Header } from './Header'
import { Footer } from './Footer'
import { usePageMotion } from '../motion'
import './layout.css'

export function SiteLayout() {
  const page = useRef<HTMLDivElement>(null)
  usePageMotion(page)

  return (
    <div ref={page} className="homepage">
      <a className="skip-link" href="#about">Skip to content</a>
      <Header />
      <main><Outlet /></main>
      <Footer />
    </div>
  )
}
