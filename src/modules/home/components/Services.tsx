import { ArrowRight } from 'lucide-react'
import { DetailLink } from '../../../components/ui/DetailLink'
import { services, servicesContent } from '../data'

export function Services() {
  return (
    <section id="services" className="services" data-reveal>
      <div className="services-copy">
        <p className="label">{servicesContent.label}</p>
        <h2>Comprehensive<br /> Real Estate <span>Solutions</span></h2>
        <p>From commercial spaces to industrial facilities<br className="desktop-break" /> and premium lands, we offer tailored solutions<br className="desktop-break" /> for your diverse real estate needs.</p>
        <DetailLink className="pill glass-border liquid-glass" to={servicesContent.cta.to}>{servicesContent.cta.label} <ArrowRight /></DetailLink>
      </div>
      <div className="service-cards">
        {services.map(({ name, image, summary }) => (
          <DetailLink className="service" key={name} to={'/services/' + image}>
            <img src={'/maple/' + image + '.png'} alt="" />
            <strong>{name}</strong><span>{summary}</span>
            <span className="round-arrow"><ArrowRight /></span>
          </DetailLink>
        ))}
      </div>
    </section>
  )
}
