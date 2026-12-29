import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { company, whatsApp } from '../../constant/company'
import { FaWhatsapp } from 'react-icons/fa6'
import { links } from '../../constant/navigation'
import { projects, services } from '../../modules/home/data'
import { DetailLink } from '../ui/DetailLink'

export function Header() {
  const [expanded, setExpanded] = useState(false)
  const [dropdown, setDropdown] = useState('')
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
    <header ref={header} className="site-header">
      <a href="#home" onClick={close}><img className="logo" src="/maple/maple.png" alt={company.name} /></a>
      <button className="menu-toggle" ref={menu} aria-expanded={expanded} aria-controls="navigation"
        aria-label={expanded ? 'Close menu' : 'Open menu'} onClick={() => { setExpanded(!expanded); setDropdown('') }}>
        {expanded ? <X /> : <Menu />}
      </button>
      <nav data-lenis-prevent aria-label="Main navigation" className={expanded ? 'is-open' : ''} id="navigation">
        {links.map(([name, id]) => {
          const entries = id === 'services' ? services : id === 'projects' ? projects : null
          return (
            <div className="nav-item" key={id}>
              <a href={'#' + id} onClick={close}>{name}</a>
              {entries && <>
                <button aria-label={name + ' menu'} aria-expanded={dropdown === id} aria-controls={id + '-links'}
                  onClick={() => setDropdown(dropdown === id ? '' : id)}><ChevronDown /></button>
                <div className="nav-options" id={id + '-links'} hidden={dropdown !== id}>
                  {entries.map(entry => (
                    <DetailLink key={entry.name} to={'/' + id + '/' + entry.image} onClick={() => {
                      close()
                      if (expanded) menu.current?.focus()
                      else header.current?.querySelector<HTMLButtonElement>('[aria-controls="' + id + '-links"]')?.focus()
                    }}>{entry.name}</DetailLink>
                  ))}
                </div>
              </>}
            </div>
          )
        })}
      </nav>
      <div className="header-actions">
        <DetailLink className="pill glass-border liquid-glass" to="/contact" onClick={close}>Get in Touch <ArrowRight /></DetailLink>
        <a className="whatsapp glass-border liquid-glass" href={whatsApp} aria-label="Chat on WhatsApp" target="_blank" rel="noreferrer">
          <FaWhatsapp aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
