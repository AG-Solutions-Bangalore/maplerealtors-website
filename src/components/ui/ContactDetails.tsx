import { Building2, Mail, MapPin, Phone } from 'lucide-react'
import { company } from '../../constant/company'

export function telHref(phone: string) {
  const digits = phone.replace(/\D/g, '')
  if (phone.trim().startsWith('+')) return 'tel:+' + digits
  if (company.country === 'IN' && digits.startsWith('0')) return 'tel:+91' + digits.slice(1)
  return 'tel:' + digits
}

export function ContactDetails({ variant = 'panel' }: { variant?: 'footer' | 'panel' }) {
  const isFooter = variant === 'footer'
  const addressClass = isFooter ? 'not-italic -mt-[0.25rem] -ml-[0.1rem] compact:m-0' : 'not-italic mt-[16px]'
  const linkClass = isFooter
    ? 'flex gap-[0.9rem] items-center w-fit text-[max(12px,0.9rem)] font-semibold min-h-[24px] h-[2.2rem] hover:text-lime compact:text-[1.18rem] compact:h-auto compact:leading-[2.35] mob:text-[1.38rem] mob:leading-[2.7]'
    : 'flex items-center w-fit min-h-[44px] gap-[12px] text-[#cae688]'
  const iconClass = isFooter
    ? 'w-[1.4rem] h-[1.4rem] text-[#97bd2f] stroke-[2.5] mob:w-[1.8rem] mob:h-[1.8rem]'
    : 'w-[20px] shrink-0 text-lime'

  return (
    <address className={addressClass}>
      <a className={linkClass} href={telHref(company.phone)}>
        <Phone className={iconClass} aria-hidden="true" />
        {company.phone}
      </a>
      {!isFooter && (
        <a className={linkClass} href={telHref(company.officePhone)}>
          <Building2 className={iconClass} aria-hidden="true" />
          Office: {company.officePhone}
        </a>
      )}
      <a className={linkClass} href={'mailto:' + company.email}>
        <Mail className={iconClass} aria-hidden="true" />
        {company.email}
      </a>
      <a
        className={linkClass}
        href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(company.mapQuery)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MapPin className={iconClass} aria-hidden="true" />
        {isFooter ? company.location : company.address}
      </a>
    </address>
  )
}
