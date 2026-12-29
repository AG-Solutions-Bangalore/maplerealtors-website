import { CurvedLensClients } from '../../../components/ui/CurvedLensClients'
import { clients, clientsContent } from '../data'

export function Clients() {
  return (
    <section
      id="clients"
      data-reveal
      className="relative border-t border-[#e2e7ee] bg-paper py-[2.8rem] tab:py-[3.6rem] mob:py-[3rem]"
    >
      <div className="mb-[1.2rem] px-[4.4rem] text-center tab:px-[5vw] mob:mb-[1rem]">
       
        <h2 className="mt-[0.25rem] text-[1.9rem] leading-[2.4rem] tracking-[-0.015em] text-ink tab:text-[clamp(2.4rem,3.8vw,3.2rem)] tab:leading-[1.18]">
          {clientsContent.titlePrefix} <span className="text-[#90bb1c]">{clientsContent.titleAccent}</span>
        </h2>
       
      </div>
      <CurvedLensClients items={clients} autoPlay />
    </section>
  )
}
