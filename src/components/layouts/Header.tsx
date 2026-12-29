import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { company, whatsApp } from '../../constant/company'
import { FaWhatsapp } from 'react-icons/fa6'
import { links } from '../../constant/navigation'
import { projects, services } from '../../modules/home/data'
import { DetailLink } from '../ui/DetailLink'

export function Header() {
  const [expanded, setExpanded] = useState(false)
  const [dropdown, setDropdown] = useState('')
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const sectionHref = (id: string) => (isHome ? '#' + id : '/#' + id)
  const header = useRef<HTMLElement>(null)
  const menu = useRef<HTMLButtonElement>(null)
  const close = () => { setExpanded(false); setDropdown('') }

  useEffect(() => {
    if (!expanded && !dropdown) return
    const outside = (e: Event) => {
      if (e.target instanceof Node && !header.current?.contains(e.target)) close()
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (dropdown) {
        header.current?.querySelector<HTMLButtonElement>('[aria-controls="' + dropdown + '-links"]')?.focus()
        setDropdown('')
      } else {
        close()
        menu.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [expanded, dropdown])

  return (
    <header ref={header} className="absolute inset-x-0 top-0 text-white z-[4] flex items-center pt-[1.6rem] pr-[3.7rem] pb-0 pl-[4.4rem] tab:justify-between tab:py-[1.6rem] tab:px-[4vw] tab:gap-[1.4rem] mob:py-[1.5rem] mob:px-[5vw] mob:gap-[1rem]">
      <a href={sectionHref('home')} onClick={close}>
        <img className="w-[11.2rem] mix-blend-lighten tab:w-[13.5rem] mob:w-[clamp(10rem,32vw,14rem)]" src="/maple/maple.webp" alt={company.name} />
      </a>
      <button
        className="hidden tab:grid tab:place-items-center tab:order-3 tab:w-[4.4rem] tab:h-[4.4rem] tab:rounded-full tab:bg-[#ffffff14] mob:w-[3.8rem] mob:h-[3.8rem]"
        ref={menu}
        aria-expanded={expanded}
        aria-controls="navigation"
        aria-label={expanded ? 'Close menu' : 'Open menu'}
        onClick={() => { setExpanded(!expanded); setDropdown('') }}
      >
        {expanded ? <X /> : <Menu />}
      </button>
      <nav
        data-lenis-prevent
        data-open={expanded}
        aria-label="Main navigation"
        id="navigation"
        className="flex items-center -mt-[0.75rem] ml-[13rem] w-[44.3rem] justify-between tab:hidden tab:data-[open=true]:block tab:absolute tab:top-full tab:right-[4vw] tab:m-0 tab:w-[min(92vw,36rem)] tab:max-h-[calc(100dvh-10rem)] tab:overflow-auto tab:overscroll-contain tab:py-[1rem] tab:px-[2rem] tab:bg-[#0e1720] tab:rounded-[1.6rem] tab:border tab:border-[#ffffff29] tab:shadow-[0_1rem_3rem_#0004] mob:right-[5vw] mob:w-[90vw]"
      >
        {links.map(([name, id]) => {
          const entries = id === 'services' ? services : id === 'projects' ? projects : null
          return (
            <div className="group relative flex items-center gap-[0.2rem] text-[1rem] leading-[1.6rem] tracking-[-0.05em] font-bold tab:text-[1.5rem] tab:tracking-normal tab:flex-wrap" key={id}>
              <a
                href={sectionHref(id)}
                onClick={close}
                className="py-[0.65rem] px-0 group-first:text-[#b3da45] group-hover:text-[#b3da45] group-focus-within:text-[#b3da45] after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[0.1rem] after:h-[0.17rem] after:rounded-[2px] after:bg-[#b0d945] after:scale-x-0 after:origin-left after:transition-transform after:duration-[250ms] group-first:after:scale-x-100 group-hover:after:scale-x-100 group-focus-within:after:scale-x-100 tab:flex-1 tab:py-[1.5rem] tab:after:hidden"
              >
                {name}
              </a>
              {entries && <>
                <button
                  aria-label={name + ' menu'}
                  aria-expanded={dropdown === id}
                  aria-controls={id + '-links'}
                  onClick={() => setDropdown(dropdown === id ? '' : id)}
                  className="py-[0.8rem] px-[0.5rem] -my-[0.8rem] -mx-[0.5rem] aria-expanded:[&>svg]:rotate-180 tab:w-[4.5rem] tab:h-[4.5rem] tab:grid tab:place-items-center tab:m-0"
                >
                  <ChevronDown className="w-[0.9rem] h-[0.9rem] transition-transform duration-200 tab:w-[1.8rem] tab:h-[1.8rem]" />
                </button>
                <div
                  className="absolute top-full -left-[1.5rem] min-w-[15rem] p-[0.6rem] rounded-[1rem] bg-[#101a27f7] border border-[#ffffff24] shadow-[0_0.8rem_2rem_#0004] tab:static tab:w-full tab:bg-[#ffffff08] tab:shadow-none"
                  id={id + '-links'}
                  hidden={dropdown !== id}
                >
                  {entries.map(entry => (
                    <DetailLink
                      key={entry.name}
                      to={'/' + id + '/' + entry.image}
                      onClick={() => {
                        close()
                        if (expanded) menu.current?.focus()
                        else header.current?.querySelector<HTMLButtonElement>('[aria-controls="' + id + '-links"]')?.focus()
                      }}
                      className="block py-[0.8rem] px-[1rem] text-left w-full rounded-[0.6rem] hover:text-lime hover:bg-[#ffffff0d] focus-visible:text-lime focus-visible:bg-[#ffffff0d] tab:min-h-[4.4rem]"
                    >
                      {entry.name}
                    </DetailLink>
                  ))}
                </div>
              </>}
            </div>
          )
        })}
      </nav>
      <div className="flex items-center -mt-[0.75rem] gap-[1.5rem] ml-auto tab:mt-0 tab:gap-[1.2rem] mob:gap-[1rem]">
        <DetailLink
          className="pill glass-border liquid-glass w-[9.3rem] h-[2.7rem] tab:text-[1.2rem] tab:px-[1.5rem] tab:h-[4rem] mob:text-[1.1rem] mob:h-[3.6rem] mob:px-[1.1rem] mob:[&>svg]:hidden xs:hidden"
          to="/contact"
          onClick={close}
        >
          Get in Touch <ArrowRight />
        </DetailLink>
        <a
          className="grid place-items-center w-[2.65rem] aspect-square rounded-full text-white bg-[#42c768] [&>svg]:w-[71%] [&>svg]:h-[71%] tab:w-[3.6rem] glass-border liquid-glass"
          href={whatsApp}
          aria-label="Chat on WhatsApp"
          target="_blank"
          rel="noreferrer"
        >
          <FaWhatsapp aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
