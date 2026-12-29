import { useState } from 'react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { usePanelEntrance } from '../../../components/motion'
import { CountUp } from '../../../components/ui/CountUp'
import { ContactDetails } from '../../../components/ui/ContactDetails'
import { DetailLink } from '../../../components/ui/DetailLink'
import { Dialog } from '../../../components/ui/Dialog'
import { company, whatsApp } from '../../../constant/company'
import { social } from '../../../constant/navigation'
import { panelContent, projects, services, team } from '../data'
import { copyText, getDetailPath, getShareUrl, wrapIndex } from '../functions'

const panelPillBaseClass = 'pill glass-border liquid-glass text-[14px] px-[20px] h-[44px] gap-[8px] font-bold [&_svg]:h-[16px] [&_svg]:w-[16px]'
const panelPillClass = `${panelPillBaseClass} mt-[24px]`
const panelButtonClass = 'bg-[#ffffff12] p-[10px] rounded-[14px] hover:bg-[#b1d83d] hover:text-ink aria-pressed:bg-[#b1d83d] aria-pressed:text-ink'

function Share({ network }: { network: string }) {
  const url = new URL(import.meta.env.BASE_URL, location.origin).href
  const [message, setMessage] = useState('')
  const shareUrl = getShareUrl(network, url)

  async function handleCopy() {
    const ok = await copyText(url)
    setMessage(ok ? panelContent.share.copiedMessage : panelContent.share.fallbackMessage)
  }

  return <>
    <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[90%] mt-[8px] mb-[20px]">Share via {network}</h2>
    <p>{panelContent.share.description}</p>
    <input
      readOnly
      aria-label="Homepage URL"
      value={url}
      onFocus={e => e.target.select()}
      className="bg-[#ffffff12] p-[10px] rounded-[14px] w-full mt-[18px]"
    />
    <div className="flex items-center gap-[14px] flex-wrap mt-[20px] mb-[10px]">
      {shareUrl && <a className={panelPillBaseClass} href={shareUrl} target="_blank" rel="noreferrer">Open {network}</a>}
      <button className={panelPillBaseClass} onClick={handleCopy}>Copy link</button>
      <a className="text-[#cae688]" href={panelContent.share.downloadHref} download={panelContent.share.downloadName}>{panelContent.share.downloadLabel}</a>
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
      <p className="font-extrabold uppercase text-[12px] leading-[1.6] text-lime tracking-[0.1em]">{company.name}</p>

      {type === 'gallery' && <>
        <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[90%] mt-[8px] mb-[20px]">Our projects</h2>
        <div ref={slide} aria-live="polite">
          <img className="w-full aspect-video object-contain bg-[#070c11] rounded-[12px]" src={'/maple/' + projects[index].image + '.png'} alt={projects[index].name} />
          <p className="my-[12px] text-center">
            {projects[index].name} · <CountUp value={index + 1} duration={0.45} /> / <CountUp value={projects.length} duration={0.45} />
          </p>
        </div>
        <div className="flex items-center gap-[5px] panel-sm:flex-wrap panel-sm:justify-between">
          <button
            aria-label="Previous project"
            onClick={() => move(-1)}
            className="flex-1 p-[3px] rounded-[7px] bg-[#ffffff12] hover:bg-[#b1d83d] hover:text-ink [&_svg]:m-auto panel-sm:flex-[1_0_10%] panel-sm:order-1 panel-sm:basis-[45%] panel-sm:h-[42px]"
          >
            <ArrowLeft />
          </button>
          {projects.map(({ name, image }, i) => (
            <button
              key={image}
              aria-label={name}
              aria-pressed={index === i}
              onClick={() => select(i)}
              className="flex-1 p-[3px] rounded-[7px] bg-[#ffffff12] hover:bg-[#b1d83d] hover:text-ink aria-pressed:bg-[#b1d83d] aria-pressed:text-ink panel-sm:flex-[1_0_10%]"
            >
              <img className="w-full aspect-[1.2] object-cover rounded-[5px] m-auto" src={'/maple/' + image + '.png'} alt="" />
            </button>
          ))}
          <button
            aria-label="Next project"
            onClick={() => move(1)}
            className="flex-1 p-[3px] rounded-[7px] bg-[#ffffff12] hover:bg-[#b1d83d] hover:text-ink [&_svg]:m-auto panel-sm:flex-[1_0_10%] panel-sm:order-1 panel-sm:basis-[45%] panel-sm:h-[42px]"
          >
            <ArrowRight />
          </button>
        </div>
      </>}

      {type === 'service' && <>
        <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[90%] mt-[8px] mb-[20px]">Our services</h2>
        <div className="flex flex-wrap gap-[8px] text-[0.93em] mb-[20px]">
          {services.map(({ name }, i) => (
            <button key={name} aria-pressed={i === index} onClick={() => select(i)} className={panelButtonClass}>{name}</button>
          ))}
        </div>
        <div ref={slide} className="flex items-center gap-[16px] mt-[16px] panel-sm:block" aria-live="polite">
          <img className="w-[38%] rounded-[12px] panel-sm:w-full panel-sm:max-h-[180px] panel-sm:object-cover panel-sm:mb-[14px]" src={'/maple/' + services[index].image + '.png'} alt="" />
          <p>{services[index].detail}</p>
        </div>
      </>}

      {type === 'about' && <>
        <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[90%] mt-[8px] mb-[20px]">{panelContent.about.title}</h2>
        <div className="space-y-[16px]">
          {panelContent.about.paragraphs.map(text => <p key={text}>{text}</p>)}
        </div>
      </>}

      {type === 'team' && <>
        <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[90%] mt-[8px] mb-[20px]">Meet Our Experts</h2>
        {team.map(person => (
          <div className="flex items-center gap-[16px] mt-[16px]" key={person.name}>
            <img className="w-[18%] rounded-[10px]" src={'/maple/' + person.image + '.png'} alt="" />
            <div>
              <strong>{person.name}</strong>
              <p className="text-[0.9em] text-[#cae688]">{person.role}</p>
              <p className="text-[0.9em]">{person.focus}</p>
            </div>
          </div>
        ))}
      </>}

      {type === 'video' && <>
        <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[90%] mt-[8px] mb-[20px]">{panelContent.video.title}</h2>
        <video className="w-full rounded-[12px] mt-[16px]" aria-label={panelContent.video.ariaLabel} src={panelContent.video.src} muted autoPlay controls playsInline />
      </>}

      {type === 'contact' && <>
        <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[90%] mt-[8px] mb-[20px]">{panelContent.contact.title}</h2>
        <p>{panelContent.contact.description}</p>
        <ContactDetails variant="panel" />
        <a className={panelPillClass} href={whatsApp} target="_blank" rel="noreferrer">{panelContent.contact.ctaLabel} <ArrowRight /></a>
      </>}

      {type === 'privacy' && <>
        <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[90%] mt-[8px] mb-[20px]">{panelContent.privacy.title}</h2>
        <div className="space-y-[16px]">
          {panelContent.privacy.paragraphs.map(text => <p key={text}>{text}</p>)}
          <p>Questions about your information? Email <a className="text-[#cae688]" href={'mailto:' + company.email}>{company.email}</a>.</p>
        </div>
      </>}

      {type === 'share' && network && <Share network={network} />}

      {!['contact', 'share', 'privacy'].includes(type) &&
        <DetailLink className={panelPillClass} to={panelContent.defaultCta.to}>{panelContent.defaultCta.label} <ArrowRight /></DetailLink>}
    </Dialog>
  )
}
