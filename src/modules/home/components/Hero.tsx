import { ArrowRight, Mouse, Play, UsersRound } from 'lucide-react'
import { DetailLink } from '../../../components/ui/DetailLink'
import { heroContent } from '../data'

export function Hero() {
  return (
    <section id="home" className="hero" aria-label="Maple Realtors">
      <div className="hero-art">
        <img className="villa" src={heroContent.image} alt="" fetchPriority="high" />
        <div className="trust-badge">
          <span><UsersRound aria-hidden="true" /></span>
          <p>{heroContent.badge.label}<br /><strong>{heroContent.badge.value}</strong> <small>{heroContent.badge.unit}</small></p>
        </div>
      </div>
      <div className="intro">
        <p className="eyebrow">{heroContent.eyebrow}</p>
        <h1>Building Better<br />Tomorrow <span>Together</span></h1>
        <p className="headline-detail">Your Trusted Real Estate Partner for Commercial,<br className="desktop-break" /> Industrial and Land Investments.</p>
        <div className="hero-actions">
          <a href={heroContent.cta.href} className="pill glass-border liquid-glass">{heroContent.cta.label} <ArrowRight /></a>
          <DetailLink className="watch" to={heroContent.watch.to}>
            <span className="play"><Play /></span>{heroContent.watch.label}
          </DetailLink>
        </div>
      </div>
      <a className="scroll-link" href="#about"><Mouse aria-hidden="true" />{heroContent.scrollLabel}</a>
    </section>
  )
}
