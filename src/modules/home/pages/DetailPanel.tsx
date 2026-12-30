import { useState } from 'react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { usePanelEntrance } from '../../../components/motion'
import { CountUp } from '../../../components/ui/CountUp'
import { telHref } from '../../../components/ui/ContactDetails'
import { ContactForm } from '../../../components/ui/ContactForm'
import { DetailLink } from '../../../components/ui/DetailLink'
import { Dialog } from '../../../components/ui/Dialog'
import { company, whatsApp } from '../../../constant/company'
import { original } from '../data/catalog'
import { aboutDetails, aboutExperience, aboutPoints, principles, serviceIntro, valuesIntro, valuesSummary } from '../data/content'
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
    <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[calc(100%-46px)] mt-[8px] mb-[20px]">Share via {network}</h2>
    <p>{panelContent.share.description}</p>
    <input
      readOnly
      aria-label="Homepage URL"
      value={url}
      onFocus={e => e.target.select()}
      className="bg-[#ffffff12] p-[10px] rounded-[14px] w-full mt-[18px]"
    />
    <div className="flex items-center gap-[14px] flex-wrap mt-[20px] mb-[10px]">
      {shareUrl && <a className={panelPillBaseClass} href={shareUrl} target="_blank" rel="noopener noreferrer">Open {network}</a>}
      <button className={panelPillBaseClass} onClick={handleCopy}>Copy link</button>
    </div>
    <span role="status">{message}</span>
  </>
}

type Detail = 'gallery' | 'service' | 'team' | 'contact' | 'about' | 'share'

export function DetailPanel({ type }: { type: Detail }) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { state } = useLocation()
  const entries = type === 'service' ? services : projects
  const index = slug && type !== 'share' ? entries.findIndex(item => item.slug === slug) : 0
  const network = social.find(name => name.toLowerCase() === slug)
  const slide = usePanelEntrance(index)
  if (index < 0 || (type === 'share' && !network)) return <Navigate to="/" replace />

  function select(i: number) {
    const targetType = type === 'service' ? 'service' : 'gallery'
    navigate(getDetailPath(targetType, entries[i].slug), { replace: true, state })
  }

  function move(direction: number) {
    select(wrapIndex(index, direction, projects.length))
  }

  return (
    <Dialog name={type} onStep={type === 'gallery' ? move : undefined}>
      <p className="font-extrabold uppercase text-[12px] leading-[1.6] text-lime tracking-[0.1em]">{company.name}</p>

      {type === 'gallery' && <>
        <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[calc(100%-46px)] mt-[8px] mb-[20px]">Our projects</h2>
        <div ref={slide} aria-live="polite">
          <img className="w-full h-[min(52dvh,480px)] panel-sm:h-[min(42dvh,340px)] object-contain bg-[#070c11] rounded-[12px]" src={projects[index].image} width={projects[index].width} height={projects[index].height} decoding="async" alt={projects[index].name} />
          <p className="my-[12px] text-center">
            {projects[index].name} · <CountUp value={index + 1} duration={0.45} /> / <CountUp value={projects.length} duration={0.45} />
          </p>
        </div>
        <div className="mb-[10px] grid grid-cols-2 gap-[8px]">
          <button
            aria-label="Previous project"
            onClick={() => move(-1)}
            className="grid h-[42px] place-items-center rounded-[10px] bg-[#ffffff12] hover:bg-[#b1d83d] hover:text-ink"
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Next project"
            onClick={() => move(1)}
            className="grid h-[42px] place-items-center rounded-[10px] bg-[#ffffff12] hover:bg-[#b1d83d] hover:text-ink"
          >
            <ArrowRight />
          </button>
        </div>
        <div className="grid grid-cols-5 gap-[6px] panel-sm:grid-cols-3">
          {projects.map(({ name, slug, thumb, width, height }, i) => (
            <button
              key={slug}
              aria-label={name}
              aria-pressed={index === i}
              onClick={() => select(i)}
              className="p-[3px] rounded-[7px] bg-[#ffffff12] hover:bg-[#b1d83d] hover:text-ink aria-pressed:bg-[#b1d83d] aria-pressed:text-ink"
            >
              <img className="w-full aspect-[1.2] object-cover rounded-[5px] m-auto" src={thumb} width={width} height={height} loading="lazy" decoding="async" alt="" />
            </button>
          ))}
        </div>
      </>}

      {type === 'service' && <>
        <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[calc(100%-46px)] mt-[8px] mb-[20px]">Our Services</h2>
        <p className="mb-[16px]">{serviceIntro}</p>
        <div className="flex flex-wrap gap-[8px] text-[0.93em] mb-[20px]">
          {services.map(({ name }, i) => (
            <button key={name} aria-pressed={i === index} onClick={() => select(i)} className={panelButtonClass}>{name}</button>
          ))}
        </div>
        <div ref={slide} className="flex items-center gap-[16px] mt-[16px] panel-sm:block" aria-live="polite">
          {services[index].banner && <figure className="relative w-[42%] overflow-hidden rounded-[12px] panel-sm:mb-[14px] panel-sm:w-full">
            <img
              className="w-full rounded-[12px] object-cover min-h-[140px] max-h-[180px]"
              src={services[index].banner.startsWith('/') ? services[index].banner : original + services[index].banner}
              width={services[index].banner.endsWith('.jpg') ? 1920 : services[index].imageWidth}
              height={services[index].banner.endsWith('.jpg') ? 1280 : services[index].imageHeight}
              decoding="async"
              alt=""
            />
            {services[index].caption && <figcaption className="absolute inset-x-0 bottom-0 rounded-b-[12px] bg-gradient-to-t from-[#070e18e6] via-[#070e1877] to-transparent px-[14px] pb-[12px] pt-[28px] font-bold">{services[index].caption}</figcaption>}
          </figure>}
          <div>
            <h3 className="text-lime mb-[8px]">{services[index].name}</h3>
            <ul className="list-disc pl-[20px]">{services[index].items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </>}

      {type === 'about' && <>
        <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[calc(100%-46px)] mt-[8px] mb-[20px]">About Us</h2>
        <div className="space-y-[16px]">
          <figure className="flex items-center gap-[16px]">
            <img src={original + 'about.jpg'} width="154" height="120" decoding="async" alt={company.founder} className="w-[32%] rounded-[12px]" />
            <figcaption>Founder – <strong>{company.founder}</strong></figcaption>
          </figure>
          <p>{company.description}</p>
          <ul className="list-disc pl-[20px]">{aboutPoints.map(point => <li key={point}>{point}</li>)}</ul>
          <p>{aboutDetails}</p>
          <h3 className="text-lime">Our Values</h3>
          <p>{valuesIntro}</p>
          <ul className="list-disc pl-[20px]">{principles.map(point => <li key={point}>{point}</li>)}</ul>
          <p>{valuesSummary}</p>
          <h3 className="text-lime">Our many years of experience</h3>
          <p>{aboutExperience}</p>
        </div>
      </>}

      {type === 'team' && <>
        <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.25] max-w-[calc(100%-46px)] mt-[8px] mb-[20px]">Our Strengths, Follow &amp; Role</h2>
        <p>Founder – {company.founder}</p>
        {team.map(({ title, text, score, label }) => (
          <section className="mt-[22px]" key={title}>
            <h3 className="text-lime mb-[6px]">{title}</h3>
            <p>{text}</p>
            <p className="mt-[8px] text-[14px]">{label} · {score}%</p>
            <div className="h-[5px] rounded-full bg-white/20"><div className="h-full rounded-full bg-lime" style={{ width: score + '%' }} /></div>
          </section>
        ))}
      </>}

      {type === 'contact' && <>
        <h2 id="panel-title" className="text-[clamp(24px,3.2vw,34px)] leading-[1.2] max-w-[calc(100%-46px)] mt-[4px] mb-[8px]">{panelContent.contact.title}</h2>
        <p className="text-white/80">{panelContent.contact.description}</p>
        <div className="my-[10px] flex flex-col gap-[2px] text-lime">
          <a className="inline-flex min-h-[36px] w-fit items-center" href={telHref(company.officePhone)}>Office Telephone · {company.officePhone}</a>
          <a className="inline-flex min-h-[36px] w-fit items-center" href={telHref(company.phone)}>Mobile · {company.phone}</a>
          <a className="inline-flex min-h-[36px] w-fit items-center" href={'mailto:' + company.email}>{company.email}</a>
          <a className="inline-flex min-h-[36px] w-fit items-center" href={whatsApp} target="_blank" rel="noopener noreferrer">{panelContent.contact.ctaLabel}</a>
        </div>
        <ContactForm />
      </>}

      {type === 'share' && network && <Share network={network} />}

      {!['contact', 'share'].includes(type) &&
        <DetailLink className={panelPillClass} to={panelContent.defaultCta.to}>{panelContent.defaultCta.label} <ArrowRight /></DetailLink>}
    </Dialog>
  )
}
