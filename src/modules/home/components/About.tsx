import { ArrowRight, Play, ShieldCheck } from 'lucide-react'
import { DetailLink } from '../../../components/ui/DetailLink'
import { FeatureList } from '../../../components/ui/FeatureList'
import { aboutContent, benefits } from '../data'

export function About() {
  return (
    <section id="about" className="about" data-reveal>
      <div className="office-photo">
        <img className="offices" src={aboutContent.image.src} alt={aboutContent.image.alt} />
        <DetailLink className="film" aria-label={aboutContent.filmAriaLabel} to="/video">
          <span className="play"><Play /></span>
        </DetailLink>
        <div className="experience">
          <ShieldCheck aria-hidden="true" />
          <p><strong>{aboutContent.experience.value}</strong> {aboutContent.experience.unit}<br /><span>{aboutContent.experience.detail}</span></p>
        </div>
      </div>
      <div className="about-copy">
        <p className="label">{aboutContent.label}</p>
        <h2>{aboutContent.title}</h2>
        <p>Maple Realtors is a premier real estate consultancy, committed to<br className="desktop-break" /> delivering innovative and reliable solutions in commercial, industrial<br className="desktop-break" /> and land investments. With years of experience, we help you find the<br className="desktop-break" /> right space for a smarter future.</p>
        <DetailLink className="pill glass-border liquid-glass" to={aboutContent.cta.to}>{aboutContent.cta.label} <ArrowRight /></DetailLink>
      </div>
      <FeatureList items={benefits} className="benefits" />
    </section>
  )
}
