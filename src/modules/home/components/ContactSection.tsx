import { ExternalLink } from 'lucide-react'
import { ContactDetails, SocialLinks } from '../../../components/ui/ContactDetails'
import { ContactForm } from '../../../components/ui/ContactForm'
import { company } from '../../../constant/company'

export function ContactSection() {
  const mapQuery = encodeURIComponent(company.mapQuery)
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`
  const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`

  return (
    <section
      id="contact"
      data-reveal
      aria-labelledby="contact-heading"
      className="relative isolate overflow-hidden bg-[#0b131d] px-[4.4rem] py-[4.2rem] text-white tab:px-[5vw] tab:py-[4rem] mob:py-[3.2rem]"
    >
      <img
        src="/maple/original/parallax-1.jpg"
        width={1920}
        height={950}
        loading="lazy"
        decoding="async"
        alt=""
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_18%_25%,rgba(169,210,62,0.12),transparent_65%),linear-gradient(180deg,#0e1720_0%,rgba(11,19,29,0.92)_30%,rgba(11,19,29,0.94)_75%,#0e1720_100%)]"
      />

      <div className="mb-[2.2rem] max-w-[44rem]">
        <p className="text-[0.95rem] font-extrabold uppercase leading-[1.4rem] tracking-[0.08em] text-[#c5e95a] compact:text-[1.2rem]">
          Contact Us
        </p>
        <h2
          id="contact-heading"
          className="mt-[0.35rem] text-[2.3rem] leading-[1.18] tracking-[-0.02em] text-white compact:text-[clamp(2.4rem,4vw,3.2rem)]"
        >
          Let’s Get <span className="text-lime">In Touch</span>
        </h2>
        <p className="mt-[0.55rem] text-[1rem] leading-[1.55] text-white/80 compact:text-[1.35rem]">
          Share your commercial, industrial, residential, or land requirement with {company.name}.
        </p>
      </div>

      <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-stretch gap-[1.8rem] tab:grid-cols-1">
        <div className="rounded-[1.6rem] bg-[#101a26]/90 p-[2rem] shadow-[0_1rem_2.6rem_#0006] ring-1 ring-inset ring-white/12 backdrop-blur-md mob:p-[1.5rem]">
          <ContactForm labelledBy="contact-heading" className="mt-0" />
        </div>

        <div className="flex flex-col overflow-hidden rounded-[1.6rem] bg-[#101a26]/90 shadow-[0_1rem_2.6rem_#0006] ring-1 ring-inset ring-white/12 backdrop-blur-md">
          <div className="relative min-h-[21rem] flex-1 bg-[#131f2b] tab:min-h-[26rem] mob:min-h-[20rem]">
            <iframe
              src={mapEmbedUrl}
              title={`${company.name} office location on Google Maps`}
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>

          <div className="flex flex-col gap-[1.1rem] border-t border-white/10 p-[1.6rem] mob:p-[1.4rem]">
            <ContactDetails variant="panel" />
            <div className="flex flex-wrap items-center justify-between gap-[1rem] pt-[0.2rem]">
              <SocialLinks />
              <a
                href={mapOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-[0.45rem] rounded-full bg-white/10 px-[1.2rem] text-[max(12px,0.85rem)] font-semibold leading-none text-white ring-1 ring-white/20 transition-[background-color,color] duration-150 ease-[var(--ease-out)] hover:bg-[#a9d23e] hover:text-ink compact:text-[1.2rem]"
              >
                Open in Maps <ExternalLink className="h-[0.95em] w-[0.95em]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
