import { Link } from 'react-router'
import { ExternalLink, Heart } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa6'
import { company } from '../../constant/company'
import { links } from '../../constant/navigation'
import { ContactDetails } from '../ui/ContactDetails'
import { lazy, Suspense, useRef } from 'react'
import { useInView } from 'motion/react'
import { TextRoll } from '../ui/TextRoll'

const Dither = lazy(() => import('../ui/Dither').then(module => ({ default: module.Dither })))

const socialLinks = [
  { key: 'facebook', label: 'Facebook', href: company.social.facebook, Icon: FaFacebookF, bg: 'bg-[#4262a4]' },
  { key: 'linkedin', label: 'LinkedIn', href: company.social.linkedin, Icon: FaLinkedinIn, bg: 'bg-[#0a78b4]' },
  { key: 'twitter', label: 'Twitter', href: company.social.twitter, Icon: FaTwitter, bg: 'bg-[#1d9bf0]' },
  {
    key: 'instagram',
    label: 'Instagram',
    href: company.social.instagram,
    Icon: FaInstagram,
    bg: 'bg-[radial-gradient(circle_at_28%_104%,#ffdc80,#f56040_32%,#c13584_62%,#5851db)]',
  },
] as const

export function Footer() {
  const footer = useRef<HTMLElement>(null)
  const nearFooter = useInView(footer, { once: true, margin: '600px' })
  const mapQuery = encodeURIComponent(company.mapQuery)
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`
  const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`

  return (
    <footer ref={footer} id="contact" className="dark relative isolate overflow-x-clip text-white [background:url(/maple/flourish-right.webp)_right_7.4rem/13.6rem_5.8rem_no-repeat,url(/maple/flourish-left.webp)_left_9.4rem/5.6rem_3.8rem_no-repeat,#0e1720] compact:[background-position:right_calc(100%_-_6rem),left_calc(100%_-_6rem)] mob:[background-position:right_calc(100%_-_8rem),left_calc(100%_-_8rem)]">
      {nearFooter && (
        <Suspense fallback={null}>
          <Dither
            pattern="horizon"
            colors="var(--lime)"
            className="-z-10 opacity-50 [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.45)_36%,black_64%)]"
            style={{ top: '-4rem' }}
            interactive
          />
        </Suspense>
      )}
      <div className="relative grid grid-cols-[19rem_10.5rem_10.5rem_14.5rem_1fr_auto] items-start gap-x-[1.5rem] pt-[2.1rem] pr-[3.5rem] pl-[4.3rem] pb-[0.8rem] min-h-[13.2rem] compact:py-[3.6rem] compact:px-[5vw] compact:grid-cols-[1.1fr_0.9fr_0.9fr_1.5fr] compact:gap-y-[2.4rem] compact:gap-x-[1.6rem] mob:grid-cols-2 mob:pb-[2.4rem]">
        <div className="mob:col-span-full">
          <a href="/#home">
            <img className="w-[11.5rem] h-auto compact:w-[13rem]" src="/maple/original/w_logo.png" width={314} height={135} alt={company.name} />
          </a>
          <p className="mt-[0.7rem] ml-[0.2rem] font-bold compact:text-[1.1rem]">Real estate advisory services since {company.since}</p>
        </div>
        {['Quick Links', 'Resources'].map((heading, index) => (
          <nav key={heading} aria-label={heading}>
            <h2 className="text-[1rem] leading-[1.6rem] mb-[0.5rem] compact:text-[1.4rem] compact:leading-[2] mob:text-[1.55rem]">{heading}</h2>
            {links.slice(index * 4, index * 4 + 4).map(([name, id]) => (
              <a key={id} href={'/#' + id} className="group flex items-center min-h-[24px] py-[0.25rem] font-semibold text-[0.89rem] leading-[1.3rem] mb-[0.1rem] w-fit hover:text-lime compact:text-[1.18rem] compact:leading-[2.35] compact:mb-0 compact:py-0 mob:text-[1.38rem] mob:leading-[2.7]">
                <TextRoll text={name} />
              </a>
            ))}
            {index === 1 && (
              <Link to="/gallery/" className="group flex items-center min-h-[24px] py-[0.25rem] font-semibold text-[0.89rem] leading-[1.3rem] mb-[0.1rem] w-fit hover:text-lime compact:text-[1.18rem] compact:leading-[2.35] compact:mb-0 compact:py-0 mob:text-[1.38rem] mob:leading-[2.7]">
                <TextRoll text="Gallery" />
              </Link>
            )}
          </nav>
        ))}
        <div className="mob:col-span-full">
          <h2 className="text-[1rem] leading-[1.6rem] mb-[0.5rem] compact:text-[1.4rem] compact:leading-[2] mob:text-[1.55rem]">Get In Touch</h2>
          <ContactDetails variant="footer" />
        </div>
        <div className="relative flex flex-col items-center gap-[0.65rem] compact:col-span-full">
          <div className="relative isolate h-[9.8rem] w-full max-w-[23rem] overflow-hidden rounded-[1.2rem] bg-[#131f2b] shadow-[0_0.5rem_1.5rem_#0006] compact:h-[15rem] compact:max-w-[44rem] mob:h-[16rem] mob:max-w-none">
            <iframe
              src={mapEmbedUrl}
              title={`${company.name} location on Google Maps`}
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/15" />
          </div>
          <a
            href={mapOpenUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[34px] items-center gap-[0.35rem] rounded-full bg-white/10 px-[1.1rem] text-[max(12px,0.82rem)] font-semibold leading-none text-white ring-1 ring-white/20 transition-[background-color,color] duration-150 ease-[var(--ease-out)] hover:bg-[#a9d23e] hover:text-ink compact:text-[1.2rem]"
          >
            Open in Maps <ExternalLink className="h-[0.95em] w-[0.95em]" aria-hidden="true" />
          </a>
        </div>
        <div className="relative z-10 flex gap-[1.15rem] pt-[0.2rem] compact:col-span-full compact:justify-center compact:gap-[2rem]">
          {socialLinks.map(({ key, label, href, Icon, bg }) => (
            <a
              key={key}
              className={`${bg} grid place-items-center w-[2rem] h-[2rem] text-white rounded-full text-[1.12rem] transition-transform duration-[250ms] hover:scale-[1.12] compact:w-[3.6rem] compact:h-[3.6rem] compact:text-[2rem] glass-border liquid-glass`}
              aria-label={company.name + ' on ' + label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <div className="relative ml-[4rem] pr-[4.3rem] pl-[0.5rem] min-h-[3.8rem] py-[0.8rem] border-t border-t-[#ffffff4f] flex items-center justify-between font-semibold compact:mx-[5vw] compact:px-0 compact:min-h-[6rem] compact:py-[1.2rem] mob:flex-col mob:justify-center mob:gap-[0.4rem] mob:min-h-[8rem] mob:py-[1.4rem]">
        <small className="text-[max(12px,0.85rem)] tracking-[-0.011rem] compact:text-[1.2rem]">{company.name} · {company.location}</small>
        <small className="text-[max(12px,0.85rem)] tracking-normal compact:text-[1.2rem]">
          © 2021 <a href="https://ag-solutions.in/" target="_blank" rel="noopener noreferrer">AG Solutions</a>. Made With <Heart aria-label="love" className="inline w-[0.95em] h-[0.95em] align-[-0.12em] text-[#f34636] fill-current" />
        </small>
      </div>
    </footer>
  )
}
