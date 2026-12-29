import { Link } from 'react-router'
import { ExternalLink, Heart } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa6'
import { company } from '../../constant/company'
import { links } from '../../constant/navigation'
import { ContactDetails } from '../ui/ContactDetails'
import { CountUp } from '../ui/CountUp'
import { Dither } from '../ui/Dither'
import { TextRoll } from '../ui/TextRoll'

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
  const mapQuery = encodeURIComponent(company.mapQuery)
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`
  const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`

  return (
    <footer id="contact" className="dark relative isolate overflow-x-clip text-white [background:url(/maple/flourish-right.webp)_right_7.4rem/13.6rem_5.8rem_no-repeat,url(/maple/flourish-left.webp)_left_9.4rem/5.6rem_3.8rem_no-repeat,#0e1720] tab:[background-position:right_bottom,left_bottom]">
      <Dither
        pattern="horizon"
        colors="var(--lime)"
        className="-z-10 opacity-50 [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.45)_36%,black_64%)]"
        style={{ top: '-13rem' }}
        interactive
      />
      <div className="relative grid grid-cols-[19rem_10.5rem_10.5rem_14.5rem_1fr_auto] items-start gap-x-[1.5rem] pt-[2.1rem] pr-[3.5rem] pl-[4.3rem] pb-[0.8rem] min-h-[13.2rem] tab:py-[3.6rem] tab:px-[5vw] tab:grid-cols-[1.4fr_1fr_1fr_1.3fr] tab:gap-y-[2.4rem] tab:gap-x-[1.6rem] mob:grid-cols-2 mob:pb-[2.4rem]">
        <div className="mob:col-span-full">
          <a href="/#home">
            <img className="w-[13.2rem] mt-[0.8rem] mix-blend-lighten tab:mt-0 tab:w-[14rem]" src="/maple/maple-footer.webp" alt={company.name} />
          </a>
          <p className="mt-[0.7rem] ml-[0.2rem] font-bold tab:text-[1.1rem]">Building Better Tomorrow Together</p>
        </div>
        {['Quick Links', 'Resources'].map((heading, index) => (
          <nav key={heading} aria-label={heading}>
            <h3 className="text-[1rem] leading-[1.6rem] mb-[0.5rem] tab:text-[1.4rem] tab:leading-[2] mob:text-[1.55rem]">{heading}</h3>
            {links.slice(index * 4, index * 4 + 4).map(([name, id]) => (
              <a key={id} href={'/#' + id} className="group block font-semibold text-[0.89rem] leading-[1.3rem] mb-[0.5rem] w-fit hover:text-lime tab:text-[1.18rem] tab:leading-[2.35] tab:mb-0 mob:text-[1.38rem] mob:leading-[2.7]">
                <TextRoll text={name} />
              </a>
            ))}
            {index === 1 && (
              <Link to="/gallery" className="group block font-semibold text-[0.89rem] leading-[1.3rem] mb-[0.5rem] w-fit hover:text-lime tab:text-[1.18rem] tab:leading-[2.35] tab:mb-0 mob:text-[1.38rem] mob:leading-[2.7]">
                <TextRoll text="Gallery" />
              </Link>
            )}
          </nav>
        ))}
        <div className="mob:col-span-full">
          <h3 className="text-[1rem] leading-[1.6rem] mb-[0.5rem] tab:text-[1.4rem] tab:leading-[2] mob:text-[1.55rem]">Get In Touch</h3>
          <ContactDetails variant="footer" />
        </div>
        <div className="relative flex justify-center tab:col-span-full">
          <div className="relative h-[9.8rem] w-full max-w-[23rem] overflow-hidden rounded-[1.2rem] bg-[#131f2b] shadow-[0_0.5rem_1.5rem_#0006] ring-1 ring-inset ring-white/15 tab:h-[15rem] tab:max-w-[44rem] mob:h-[15.5rem] mob:max-w-none">
            <iframe
              src={mapEmbedUrl}
              title={`${company.name} location on Google Maps`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full w-full border-0 brightness-90 contrast-105 grayscale-[0.2] transition-[filter] duration-300 ease-[var(--ease-out)] hover:brightness-100 hover:grayscale-0"
            />
            <a
              href={mapOpenUrl}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-[0.55rem] right-[0.55rem] inline-flex items-center gap-[0.35rem] rounded-full bg-[#0e1720]/90 px-[0.8rem] py-[0.32rem] text-[0.72rem] font-semibold leading-none text-white ring-1 ring-white/20 backdrop-blur-sm transition-[background-color,color] duration-150 ease-[var(--ease-out)] hover:bg-[#a9d23e] hover:text-ink tab:px-[1.1rem] tab:py-[0.45rem] tab:text-[1rem]"
            >
              Open in Maps <ExternalLink className="h-[0.95em] w-[0.95em]" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="relative z-10 flex gap-[1.15rem] pt-[0.2rem] tab:col-span-full tab:justify-center tab:gap-[2rem]">
          {socialLinks.map(({ key, label, href, Icon, bg }) => (
            <a
              key={key}
              className={`${bg} grid place-items-center w-[2rem] h-[2rem] text-white rounded-full text-[1.12rem] transition-transform duration-[250ms] hover:scale-[1.12] tab:w-[3.6rem] tab:h-[3.6rem] tab:text-[2rem] glass-border liquid-glass`}
              aria-label={company.name + ' on ' + label}
              href={href}
              target="_blank"
              rel="noreferrer"
            >
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <div className="relative ml-[4rem] pr-[4.3rem] pl-[0.5rem] h-[3.8rem] border-t border-t-[#ffffff4f] flex items-center justify-between font-semibold tab:mx-[5vw] tab:px-0 tab:h-[6rem] mob:flex-col mob:justify-center mob:gap-[0.4rem] mob:h-[8rem]">
        <small className="text-[0.84rem] tracking-[-0.011rem] tab:text-[1.05rem]">© <CountUp value={new Date().getFullYear()} separator="" duration={1.4} /> {company.name}. All Rights Reserved.</small>
        <small className="text-[0.78rem] tracking-normal tab:text-[1.05rem]">
          Designed with <Heart aria-label="love" className="inline w-[0.95em] h-[0.95em] align-[-0.12em] text-[#f34636] fill-current" /> for a better tomorrow
        </small>
      </div>
    </footer>
  )
}
