import { original } from '../../constant/images'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { ArrowRight, Menu, X } from 'lucide-react'
import { company, whatsApp } from '../../constant/company'
import { FaWhatsapp } from 'react-icons/fa6'
import { links } from '../../constant/navigation'
import { normalizeRoutePath } from '../../seo/routes'

export function Header() {
  const [expanded, setExpanded] = useState(false)
  const [stuck, setStuck] = useState(false)
  const { pathname } = useLocation()
  const currentPath = normalizeRoutePath(pathname)
  const isHome = currentPath === '/'
  const sectionHref = (id: string) => (isHome || id === 'contact' ? '#' + id : '/#' + id)
  const header = useRef<HTMLElement>(null)
  const menu = useRef<HTMLButtonElement>(null)
  const close = () => setExpanded(false)

  useEffect(() => {
    const syncStuck = () => setStuck(window.scrollY > 40)
    syncStuck()
    window.addEventListener('scroll', syncStuck, { passive: true })
    return () => window.removeEventListener('scroll', syncStuck)
  }, [])

  useEffect(() => {
    if (!expanded) return
    const outside = (e: Event) => {
      if (e.target instanceof Node && !header.current?.contains(e.target)) close()
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      close()
      menu.current?.focus()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [expanded])

  return (
    <div className="site-header-sticky sticky top-0 z-40 h-0 overflow-visible">
      <header
        ref={header}
        data-stuck={stuck}
        className="site-header-bar group relative w-full text-white flex items-center pt-[1.4rem] pb-[1rem] pr-[3.7rem] pl-[4.4rem] border-b border-transparent transition-[background-color,border-color,box-shadow,padding] duration-300 ease-[var(--ease-out)] data-[stuck=true]:bg-[#09111d]/92 data-[stuck=true]:backdrop-blur-xl data-[stuck=true]:border-white/12 data-[stuck=true]:shadow-[0_0.6rem_2rem_rgb(0_0_0/0.3)] data-[stuck=true]:py-[0.8rem] tab:justify-between tab:py-[1.4rem] tab:px-[4vw] tab:gap-[1.4rem] tab:data-[stuck=true]:py-[0.9rem] mob:py-[1.2rem] mob:px-[4vw] mob:gap-[0.65rem] mob:data-[stuck=true]:py-[0.8rem]"
      >
        <a href={sectionHref('home')} onClick={close}>
          <img className="w-[10.2rem] h-auto transition-[width] duration-300 ease-[var(--ease-out)] group-data-[stuck=true]:w-[9rem] tab:w-[12rem] mob:w-[clamp(8.8rem,24vw,11.2rem)]" src={original + 'w_logo.png'} width={314} height={135} alt={company.name} />
        </a>
        <button
          className="hidden tab:grid tab:place-items-center tab:order-3 tab:w-[4.4rem] tab:h-[4.4rem] tab:rounded-full tab:bg-[#ffffff14] mob:w-[4.4rem] mob:h-[4.4rem]"
          ref={menu}
          aria-expanded={expanded}
          aria-controls="navigation"
          aria-label={expanded ? 'Close menu' : 'Open menu'}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X /> : <Menu />}
        </button>
        <nav
          data-lenis-prevent
          data-open={expanded}
          aria-label="Main navigation"
          id="navigation"
          className="flex items-center ml-auto w-[47rem] compact:w-[51rem] tab:w-[min(92vw,36rem)] justify-between tab:hidden tab:data-[open=true]:block tab:absolute tab:top-full tab:right-[4vw] tab:m-0 tab:max-h-[calc(100dvh-8rem)] tab:overflow-auto tab:overscroll-contain tab:py-[1rem] tab:px-[2rem] tab:bg-[#0e1720] tab:rounded-[1.6rem] tab:border tab:border-[#ffffff29] tab:shadow-[0_1rem_3rem_#0004] mob:w-[92vw]"
        >
          {links.map(([name, id]) => (
            <a
              key={id}
              href={id.startsWith('/') ? id : sectionHref(id)}
              onClick={close}
              className={`relative block py-[0.65rem] text-[max(13px,1rem)] leading-[1.6rem] tracking-[-0.02em] font-bold ${(isHome && id === 'home') || (id.startsWith('/') && currentPath === normalizeRoutePath(id)) ? 'text-[#b3da45] after:scale-x-100' : 'after:scale-x-0'} hover:text-[#b3da45] focus-visible:text-[#b3da45] after:content-[''] after:absolute after:inset-x-0 after:-bottom-[0.1rem] after:h-[0.17rem] after:rounded-[2px] after:bg-[#b0d945] after:origin-left after:transition-transform after:duration-[250ms] hover:after:scale-x-100 focus-visible:after:scale-x-100 tab:text-[1.5rem] tab:tracking-normal tab:py-[1.5rem] tab:after:hidden`}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-[1.5rem] ml-auto tab:gap-[1.2rem] mob:gap-[0.65rem]">
          <a
            className="pill glass-border liquid-glass w-auto min-h-[40px] h-[2.9rem] px-[1.25rem] text-[max(13px,0.95rem)] tab:text-[1.3rem] tab:w-auto tab:px-[1.5rem] tab:h-[4.4rem] mob:text-[13px] mob:px-[0.95rem] mob:[&>svg]:hidden xs:px-[0.9rem]"
            href={sectionHref('contact')}
            onClick={close}
          >
            <span className="xs:hidden">Get in Touch</span>
            <span className="hidden xs:inline">Contact</span>
            <ArrowRight />
          </a>
          <a
            className="grid place-items-center w-[max(40px,2.65rem)] aspect-square rounded-full text-white bg-[#1a7f3c] [&>svg]:w-[71%] [&>svg]:h-[71%] tab:w-[4.4rem] glass-border liquid-glass"
            href={whatsApp}
            aria-label="Chat on WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp aria-hidden="true" />
          </a>
        </div>
      </header>
    </div>
  )
}
