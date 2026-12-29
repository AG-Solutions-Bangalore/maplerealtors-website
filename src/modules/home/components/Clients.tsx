import { LogoMarquee } from '../../../components/ui/LogoMarquee'
import { clients, clientsContent } from '../data'

export function Clients() {
  return (
    <section
      id="clients"
      data-reveal
      className="relative border-t border-[#e2e7ee] bg-paper py-[2.8rem] tab:py-[3.6rem] mob:py-[3rem]"
    >
      <div className="mb-[1.8rem] px-[4.4rem] text-center tab:px-[5vw] mob:mb-[1.6rem]">
        <p className="text-[0.95rem] font-extrabold uppercase leading-[1.4rem] tracking-[0.06em] text-[#90bb1c] tab:text-[1.2rem] tab:tracking-[0.08em]">
          {clientsContent.label}
        </p>
        <h2 className="mt-[0.25rem] text-[1.9rem] leading-[2.4rem] tracking-[-0.015em] text-ink tab:text-[clamp(2.4rem,3.8vw,3.2rem)] tab:leading-[1.18]">
          {clientsContent.titlePrefix} <span className="text-[#90bb1c]">{clientsContent.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-[0.45rem] max-w-[42rem] text-[0.95rem] leading-[1.45rem] text-[#3a424c] tab:text-[1.3rem] tab:leading-[1.55]">
          {clientsContent.subtitle}
        </p>
      </div>
      <LogoMarquee items={clients} />
    </section>
  )
}
