import { useState } from 'react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { usePanelEntrance } from '../../../components/motion'
import { ContactDetails } from '../../../components/ui/ContactDetails'
import { DetailLink } from '../../../components/ui/DetailLink'
import { Dialog } from '../../../components/ui/Dialog'
import { company, whatsApp } from '../../../constant/company'
import { social } from '../../../constant/navigation'
import { panelContent, projects, services, team } from '../data'
import { copyText, getDetailPath, getShareUrl, wrapIndex } from '../functions'

function Share({ network }: { network: string }) {
  const url = new URL(import.meta.env.BASE_URL, location.origin).href
  const [message, setMessage] = useState('')
  const shareUrl = getShareUrl(network, url)

  async function handleCopy() {
    const ok = await copyText(url)
    setMessage(ok ? panelContent.share.copiedMessage : panelContent.share.fallbackMessage)
  }

  return <>
    <h2 id="panel-title">Share via {network}</h2>
    <p>{panelContent.share.description}</p>
    <input readOnly aria-label="Homepage URL" value={url} onFocus={e => e.target.select()} />
    <div className="panel-actions">
      {shareUrl && <a className="pill glass-border liquid-glass" href={shareUrl} target="_blank" rel="noreferrer">Open {network}</a>}
      <button className="pill glass-border liquid-glass" onClick={handleCopy}>Copy link</button>
      <a href={panelContent.share.downloadHref} download={panelContent.share.downloadName}>{panelContent.share.downloadLabel}</a>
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
    const targetType = type === 'service' ? 'service' : 'gallery'
    navigate(getDetailPath(targetType, entries[i].image), { replace: true, state })
  }

  function move(direction: number) {
    select(wrapIndex(index, direction, projects.length))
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
        <h2 id="panel-title">{panelContent.about.title}</h2>
        {panelContent.about.paragraphs.map(text => <p key={text}>{text}</p>)}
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
        <h2 id="panel-title">{panelContent.video.title}</h2>
        <video aria-label={panelContent.video.ariaLabel} src={panelContent.video.src} muted autoPlay controls playsInline />
      </>}

      {type === 'contact' && <>
        <h2 id="panel-title">{panelContent.contact.title}</h2>
        <p>{panelContent.contact.description}</p>
        <ContactDetails />
        <a className="pill glass-border liquid-glass" href={whatsApp} target="_blank" rel="noreferrer">{panelContent.contact.ctaLabel} <ArrowRight /></a>
      </>}

      {type === 'privacy' && <>
        <h2 id="panel-title">{panelContent.privacy.title}</h2>
        {panelContent.privacy.paragraphs.map(text => <p key={text}>{text}</p>)}
        <p>Questions about your information? Email <a href={'mailto:' + company.email}>{company.email}</a>.</p>
      </>}

      {type === 'share' && network && <Share network={network} />}

      {!['contact', 'share', 'privacy'].includes(type) &&
        <DetailLink className="pill glass-border liquid-glass" to={panelContent.defaultCta.to}>{panelContent.defaultCta.label} <ArrowRight /></DetailLink>}
    </Dialog>
  )
}
