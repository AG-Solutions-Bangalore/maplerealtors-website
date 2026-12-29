import { Link } from 'react-router'
import { Heart } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa6'
import { company } from '../../constant/company'
import { links } from '../../constant/navigation'
import { ContactDetails } from '../ui/ContactDetails'
import { DetailLink } from '../ui/DetailLink'
import { Dither } from '../ui/Dither'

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
  return (
    <footer id="contact" className="relative isolate overflow-hidden text-white [background:url(/maple/flourish-right.png)_right_7.4rem/13.6rem_5.8rem_no-repeat,url(/maple/flourish-left.png)_left_9.4rem/5.6rem_3.8rem_no-repeat,#0e1720] tab:[background-position:right_bottom,left_bottom]">
      <Dither
        pattern="horizon"
        colors="var(--lime)"
        className="-z-10 opacity-40"
        interactive
      />
      <div className="relative grid grid-cols-[26.3rem_17.2rem_19.1rem_19.8rem_auto] pt-[2.1rem] pl-[4.3rem] min-h-[13.2rem] tab:py-[3.6rem] tab:px-[5vw] tab:grid-cols-[1.4fr_1fr_1fr_1.3fr] tab:gap-y-[2.4rem] tab:gap-x-[1.6rem] mob:grid-cols-2 mob:pb-[2.4rem]">
        <div className="mob:col-span-full">
          <a href="/#home">
            <img className="w-[13.2rem] mt-[0.8rem] mix-blend-lighten tab:mt-0 tab:w-[14rem]" src="/maple/maple-footer.png" alt={company.name} />
          </a>
          <p className="mt-[0.7rem] ml-[0.2rem] font-bold tab:text-[1.1rem]">Building Better Tomorrow Together</p>
        </div>
        {['Quick Links', 'Resources'].map((heading, index) => (
          <nav key={heading} aria-label={heading}>
            <h3 className="text-[1rem] leading-[1.6rem] mb-[0.5rem] tab:text-[1.4rem] tab:leading-[2] mob:text-[1.55rem]">{heading}</h3>
            {links.slice(index * 4, index * 4 + 4).map(([name, id]) => (
              <a key={id} href={'/#' + id} className="block font-semibold text-[0.89rem] leading-[1.3rem] mb-[0.5rem] w-fit hover:text-lime tab:text-[1.18rem] tab:leading-[2.35] tab:mb-0 mob:text-[1.38rem] mob:leading-[2.7]">{name}</a>
            ))}
            {index === 1 && (
              <>
                <Link to="/gallery" className="block font-semibold text-[0.89rem] leading-[1.3rem] mb-[0.5rem] w-fit hover:text-lime tab:text-[1.18rem] tab:leading-[2.35] tab:mb-0 mob:text-[1.38rem] mob:leading-[2.7]">Gallery</Link>
                <DetailLink to="/privacy" className="block font-semibold text-[0.89rem] leading-[1.3rem] mb-[0.5rem] w-fit hover:text-lime tab:text-[1.18rem] tab:leading-[2.35] tab:mb-0 mob:text-[1.38rem] mob:leading-[2.7]">Privacy Policy</DetailLink>
              </>
            )}
          </nav>
        ))}
        <div className="mob:col-span-full">
          <h3 className="text-[1rem] leading-[1.6rem] mb-[0.5rem] tab:text-[1.4rem] tab:leading-[2] mob:text-[1.55rem]">Get In Touch</h3>
          <ContactDetails variant="footer" />
        </div>
        <div className="flex self-start gap-[1.15rem] pt-[0.2rem] tab:col-span-full tab:justify-center tab:gap-[2rem]">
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
        <small className="text-[0.84rem] tracking-[-0.011rem] tab:text-[1.05rem]">© {new Date().getFullYear()} {company.name}. All Rights Reserved.</small>
        <small className="text-[0.78rem] tracking-normal tab:text-[1.05rem]">
          Designed with <Heart aria-label="love" className="inline w-[0.95em] h-[0.95em] align-[-0.12em] text-[#f34636] fill-current" /> for a better tomorrow
        </small>
      </div>
    </footer>
  )
}
