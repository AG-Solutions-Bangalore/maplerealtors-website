import { useState } from 'react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { company, whatsApp } from '../../constant/company'
import { social } from '../../constant/navigation'
import { projects, services, team } from './data'
import { ContactDetails } from '../../components/ui/ContactDetails'
import { Dialog } from '../../components/ui/Dialog'
import { DetailLink } from '../../components/ui/DetailLink'
import { usePanelEntrance } from '../../components/motion'

function Share({ network }: { network: string }) {
  const url = new URL(import.meta.env.BASE_URL, location.origin).href
  const [message, setMessage] = useState('')
  const shareUrl = network === 'Facebook' ? 'https://www.facebook.com/sharer/sharer.php?u='
    : network === 'LinkedIn' ? 'https://www.linkedin.com/sharing/share-offsite/?url=' : undefined

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setMessage('Link copied')
    } catch {
      setMessage('Select and copy the link above.')
    }
  }

  return <>
    <h2 id="panel-title">Share via {network}</h2>
    <p>Share the Maple Realtors homepage or download the property showcase for your post.</p>
    <input readOnly aria-label="Homepage URL" value={url} onFocus={e => e.target.select()} />
    <div className="panel-actions">
      {shareUrl && <a className="pill glass-border liquid-glass" href={shareUrl + encodeURIComponent(url)} target="_blank" rel="noreferrer">Open {network}</a>}
      <button className="pill glass-border liquid-glass" onClick={copy}>Copy link</button>
      <a href="/maple/showcase.mp4" download="Maple-Realtors.mp4">Download video</a>
    </div>
    <span role="status">{message}</span>
  </>
}

type Detail = 'gallery' | 'service' | 'team' | 'video' | 'contact' | 'about' | 'privacy' | 'share'

export function DetailPanel({ type }: { type: Detail }) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { state } = useLocation()
  const entries = type === 'service' ? services : projects
  const index = slug && type !== 'share' ? entries.findIndex(item => item.image === slug) : 0
  const network = social.find(name => name.toLowerCase() === slug)
  const slide = usePanelEntrance(index)
  if (index < 0 || (type === 'share' && !network)) return <Navigate to="/" replace />

  function select(i: number) {
    const path = type === 'service' ? 'services' : 'projects'
    navigate('/' + path + '/' + entries[i].image, { replace: true, state })
  }

  function move(direction: number) {
    select((index + direction + projects.length) % projects.length)
  }

  return (
    <Dialog name={type} onStep={type === 'gallery' ? move : undefined}>
      <p className="label">{company.name}</p>

      {type === 'gallery' && <>
        <h2 id="panel-title">Our projects</h2>
        <div ref={slide} aria-live="polite">
          <img className="gallery-preview" src={'/maple/' + projects[index].image + '.png'} alt={projects[index].name} />
          <p className="gallery-caption">{projects[index].name} · {index + 1} / {projects.length}</p>
        </div>
        <div className="gallery-controls">
          <button aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft /></button>
          {projects.map(({ name, image }, i) => (
            <button key={image} aria-label={name} aria-pressed={index === i} onClick={() => select(i)}>
              <img src={'/maple/' + image + '.png'} alt="" />
            </button>
          ))}
          <button aria-label="Next project" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </>}

      {type === 'service' && <>
        <h2 id="panel-title">Our services</h2>
        <div className="service-choices">
          {services.map(({ name }, i) => (
            <button key={name} aria-pressed={i === index} onClick={() => select(i)}>{name}</button>
          ))}
        </div>
        <div ref={slide} className="service-detail" aria-live="polite">
          <img src={'/maple/' + services[index].image + '.png'} alt="" />
          <p>{services[index].detail}</p>
        </div>
      </>}

      {type === 'about' && <>
        <h2 id="panel-title">Your Vision, Our Expertise</h2>
        <p>For more than 15 years, Maple Realtors has helped clients find commercial spaces, industrial properties and land in Bengaluru.</p>
        <p>Tell us what you need, your preferred location and your timeline. We’ll help you shortlist properties and arrange a site visit with our team.</p>
      </>}

      {type === 'team' && <>
        <h2 id="panel-title">Meet Our Experts</h2>
        {team.map(person => (
          <div className="expert" key={person.name}>
            <img src={'/maple/' + person.image + '.png'} alt="" />
            <div><strong>{person.name}</strong><p>{person.role}</p><p>{person.focus}</p></div>
          </div>
        ))}
      </>}

      {type === 'video' && <>
        <h2 id="panel-title">Property showcase</h2>
        <video aria-label="Silent slideshow of six Maple Realtors projects" src="/maple/showcase.mp4" muted autoPlay controls playsInline />
      </>}

      {type === 'contact' && <>
        <h2 id="panel-title">Let’s Find Your Perfect Space</h2>
        <p>Call, email or send us your preferred location, property type and budget.</p>
        <ContactDetails />
        <a className="pill glass-border liquid-glass" href={whatsApp} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowRight /></a>
      </>}

      {type === 'privacy' && <>
        <h2 id="panel-title">Privacy Policy</h2>
        <p>This page loads its fonts, images and video locally. It does not use analytics cookies or collect your details through a form.</p>
        <p>If you choose to call, email or message us, your contact details and message go to Maple Realtors through the service you choose. External map and sharing services apply their own privacy policies.</p>
        <p>Questions about your information? Email <a href={'mailto:' + company.email}>{company.email}</a>.</p>
      </>}

      {type === 'share' && network && <Share network={network} />}

      {!['contact', 'share', 'privacy'].includes(type) &&
        <DetailLink className="pill glass-border liquid-glass" to="/contact">Get in Touch <ArrowRight /></DetailLink>}
    </Dialog>
  )
}
