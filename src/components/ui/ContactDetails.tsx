import { Building2, Mail, MapPin, Phone } from 'lucide-react'
import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaWhatsapp } from 'react-icons/fa6'
import { company, whatsApp } from '../../constant/company'

export function telHref(phone: string) {
  const digits = phone.replace(/\D/g, '')
  if (phone.trim().startsWith('+')) return 'tel:+' + digits
  if (company.country === 'IN' && digits.startsWith('0')) return 'tel:+91' + digits.slice(1)
  return 'tel:' + digits
}

const socialItems = [
  { key: 'facebook', label: `${company.name} on Facebook`, href: company.social.facebook, Icon: FaFacebookF, bg: 'bg-[#4262a4]', external: true },
  { key: 'twitter', label: `${company.name} on Twitter`, href: company.social.twitter, Icon: FaTwitter, bg: 'bg-[#1d9bf0]', external: true },
  { key: 'linkedin', label: `${company.name} on LinkedIn`, href: company.social.linkedin, Icon: FaLinkedinIn, bg: 'bg-[#0a78b4]', external: true },
  {
    key: 'instagram',
    label: `${company.name} on Instagram`,
    href: company.social.instagram,
    Icon: FaInstagram,
    bg: 'bg-[radial-gradient(circle_at_28%_104%,#ffdc80,#f56040_32%,#c13584_62%,#5851db)]',
    external: true,
  },
  { key: 'email', label: `Email ${company.name}`, href: `mailto:${company.email}`, Icon: FaEnvelope, bg: 'bg-[#c93b2b]', external: false },
  { key: 'whatsapp', label: `Chat with ${company.name} on WhatsApp`, href: whatsApp, Icon: FaWhatsapp, bg: 'bg-[#1a7f3c]', external: true },
] as const

export function SocialLinks({ className = '', itemClassName = '' }: { className?: string; itemClassName?: string }) {
  return (
    <div className={`relative z-10 flex flex-wrap gap-[0.85rem] ${className}`}>
      {socialItems.map(({ key, label, href, Icon, bg, external }) => (
        <a
          key={key}
          className={`${bg} grid place-items-center w-[2.35rem] h-[2.35rem] text-white rounded-full text-[1.15rem] transition-transform duration-[250ms] hover:scale-[1.12] compact:w-[3.4rem] compact:h-[3.4rem] compact:text-[1.75rem] glass-border liquid-glass ${itemClassName}`}
          aria-label={label}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
        >
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}

export function ContactDetails({ variant = 'panel' }: { variant?: 'footer' | 'panel' }) {
  const isFooter = variant === 'footer'
  const addressClass = isFooter
    ? 'not-italic flex flex-col gap-[0.45rem] compact:m-0'
    : 'not-italic flex flex-col gap-[0.25rem]'
  const linkClass = isFooter
    ? 'flex gap-[0.75rem] items-start w-fit text-[max(12px,0.88rem)] font-semibold leading-[1.45] hover:text-lime compact:text-[1.18rem] compact:leading-[1.55] mob:text-[1.35rem]'
    : 'flex items-start w-fit min-h-[36px] py-[0.25rem] gap-[0.75rem] text-[max(13px,0.92rem)] leading-[1.45] text-[#d9f18a] hover:text-white transition-colors compact:text-[1.25rem]'
  const iconClass = isFooter
    ? 'w-[1.25rem] h-[1.25rem] mt-[0.12rem] shrink-0 text-[#97bd2f] stroke-[2.3] compact:w-[1.6rem] compact:h-[1.6rem] mob:w-[1.75rem] mob:h-[1.75rem]'
    : 'w-[1.25rem] h-[1.25rem] mt-[0.15rem] shrink-0 text-lime compact:w-[1.6rem] compact:h-[1.6rem]'

  return (
    <address className={addressClass}>
      <a className={linkClass} href={telHref(company.phone)}>
        <Phone className={iconClass} aria-hidden="true" />
        <span>{company.phone}</span>
      </a>
      <a className={linkClass} href={telHref(company.officePhone)}>
        <Building2 className={iconClass} aria-hidden="true" />
        <span>Office: {company.officePhone}</span>
      </a>
      <a className={linkClass} href={'mailto:' + company.email}>
        <Mail className={iconClass} aria-hidden="true" />
        <span>{company.email}</span>
      </a>
      <a
        className={linkClass}
        href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(company.mapQuery)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MapPin className={iconClass} aria-hidden="true" />
        <span>{company.address}</span>
      </a>
    </address>
  )
}
