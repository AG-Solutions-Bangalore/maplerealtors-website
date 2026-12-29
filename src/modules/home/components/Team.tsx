import { ArrowRight } from 'lucide-react'
import { DetailLink } from '../../../components/ui/DetailLink'
import { team, teamContent } from '../data'

export function Team() {
  return (
    <section className="team" id="team" data-reveal>
      <div className="team-copy">
        <p className="label">{teamContent.label}</p>
        <h2>{teamContent.title}</h2>
        <p>A dedicated team of real estate professionals<br className="desktop-break" /> working towards your success.</p>
        <DetailLink className="pill glass-border liquid-glass" to={teamContent.cta.to}>{teamContent.cta.label} <ArrowRight /></DetailLink>
      </div>
      <div className="portraits">
        {team.map(({ name, image, role }) => (
          <figure key={image}>
            <img src={'/maple/' + image + '.png'} alt="" />
            <figcaption><strong>{name}</strong>{role}</figcaption>
          </figure>
        ))}
      </div>
      <div className="contact-banner">
        <h2>Let’s Find Your<br /> Perfect Space</h2>
        <p>Get in touch with us today for expert advice<br className="desktop-break" /> and personalized solutions.</p>
        <DetailLink className="pill glass-border liquid-glass" to={teamContent.contactBanner.cta.to}>{teamContent.contactBanner.cta.label} <ArrowRight /></DetailLink>
      </div>
    </section>
  )
}
