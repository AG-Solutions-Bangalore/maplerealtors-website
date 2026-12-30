import { imageBase, original } from '../../constant/images'
import { Link } from 'react-router'
import { Heart } from 'lucide-react'
import { company } from '../../constant/company'
import { links } from '../../constant/navigation'
import { ContactDetails, SocialLinks } from '../ui/ContactDetails'
import { lazy, Suspense, useRef } from 'react'
import { useInView } from 'motion/react'
import { TextRoll } from '../ui/TextRoll'

const Dither = lazy(() => import('../ui/Dither').then(module => ({ default: module.Dither })))

export function Footer() {
  const footer = useRef<HTMLElement>(null)
  const nearFooter = useInView(footer, { once: true, margin: '600px' })

  return (
    <footer
      ref={footer}
      style={{ backgroundImage: `url(${imageBase}flourish-right.webp), url(${imageBase}flourish-left.webp)` }}
      className="dark relative isolate overflow-x-clip text-white bg-[#0e1720] bg-no-repeat [background-size:13.6rem_5.8rem,5.6rem_3.8rem] [background-position:right_7.4rem,left_9.4rem] compact:[background-position:right_calc(100%_-_6rem),left_calc(100%_-_6rem)] mob:[background-position:right_calc(100%_-_8rem),left_calc(100%_-_8rem)]"
    >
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
      <div className="relative grid grid-cols-[17.5rem_10rem_10rem_minmax(0,1fr)_auto] items-start gap-x-[2rem] pt-[2.8rem] pr-[3.8rem] pl-[4.4rem] pb-[2rem] min-h-[13.2rem] compact:py-[3.6rem] compact:px-[5vw] compact:grid-cols-[1.15fr_0.9fr_0.9fr_1.6fr] compact:gap-y-[2.4rem] compact:gap-x-[1.6rem] mob:grid-cols-2 mob:pb-[2.4rem]">
        <div className="mob:col-span-full">
          <a href="/#home">
            <img className="w-[11.5rem] h-auto compact:w-[13rem]" src={original + 'w_logo.png'} width={314} height={135} alt={company.name} />
          </a>
          <p className="mt-[0.7rem] ml-[0.2rem] font-bold compact:text-[1.1rem]">Real estate advisory services since {company.since}</p>
        </div>
        {['Quick Links', 'Resources'].map((heading, index) => (
          <nav key={heading} aria-label={heading}>
            <h2 className="text-[1rem] leading-[1.6rem] mb-[0.5rem] compact:text-[1.4rem] compact:leading-[2] mob:text-[1.55rem]">{heading}</h2>
            {links.slice(index * 4, index * 4 + 4).map(([name, id]) => (
              <a key={id} href={id === 'contact' ? '#contact' : '/#' + id} className="group flex items-center min-h-[24px] py-[0.25rem] font-semibold text-[0.89rem] leading-[1.3rem] mb-[0.1rem] w-fit hover:text-lime compact:text-[1.18rem] compact:leading-[2.35] compact:mb-0 compact:py-0 mob:text-[1.38rem] mob:leading-[2.7]">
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
          <h2 className="text-[1rem] leading-[1.6rem] mb-[0.6rem] compact:text-[1.4rem] compact:leading-[2] mob:text-[1.55rem]">Get In Touch</h2>
          <ContactDetails variant="footer" />
        </div>
        <div className="relative z-10 compact:col-span-full compact:text-center">
          <h2 className="text-[1rem] leading-[1.6rem] mb-[0.65rem] compact:text-[1.4rem] compact:leading-[2] mob:text-[1.55rem]">Follow Us</h2>
          <SocialLinks
            className="grid grid-cols-3 gap-[0.85rem] compact:flex compact:flex-wrap compact:justify-center compact:gap-[1.4rem]"
            itemClassName="w-[2.4rem] h-[2.4rem] text-[1.15rem] compact:w-[3.5rem] compact:h-[3.5rem] compact:text-[1.8rem]"
          />
        </div>
      </div>
      <div className="relative ml-[4rem] pr-[4.3rem] pl-[0.5rem] min-h-[3.8rem] py-[0.8rem] border-t border-t-[#ffffff4f] flex items-center justify-between font-semibold compact:mx-[5vw] compact:px-0 compact:min-h-[6rem] compact:py-[1.2rem] mob:flex-col mob:justify-center mob:gap-[0.4rem] mob:min-h-[8rem] mob:py-[1.4rem]">
        <small className="text-[max(12px,0.85rem)] tracking-[-0.011rem] compact:text-[1.2rem]">{company.name} · {company.location}</small>
        <small className="text-[max(12px,0.85rem)] tracking-normal compact:text-[1.2rem]">
          © 2021 <a href="https://ag-solutions.in/" target="_blank" rel="noopener noreferrer">AG Solutions</a>. Made With <Heart aria-label="love" className="inline w-[0.95em] h-[0.95em] align-[-0.12em] text-[#f34636] fill-current" />
        </small>
      </div>
      <div aria-hidden="true" className="relative whitespace-nowrap text-center font-heading text-[10.3vw] font-extrabold uppercase leading-[1.15] tracking-[-0.045em] text-white/20 min-[2048px]:text-[211px]">
        {company.name}
      </div>
    </footer>
  )
}
