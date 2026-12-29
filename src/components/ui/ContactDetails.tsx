import { Mail, MapPin, Phone } from 'lucide-react'
import { company } from '../../constant/company'

export function ContactDetails() {
  return (
    <address>
      <a href={'tel:' + company.phone.replaceAll(' ', '')}><Phone aria-hidden="true" />{company.phone}</a>
      <a href={'mailto:' + company.email}><Mail aria-hidden="true" />{company.email}</a>
      <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(company.location)} target="_blank" rel="noreferrer">
        <MapPin aria-hidden="true" />{company.location}
      </a>
    </address>
  )
}
