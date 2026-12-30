import { original } from '../../../constant/images'
import { Building2, MapPin, Target } from 'lucide-react'
import { experience, mission, presence } from '../data/content'

const sections = [
  { id: 'experience', title: 'Our many years of experience', text: experience, Icon: Building2 },
  { id: 'mission', title: 'Motive & Mission', text: mission, Icon: Target },
  { id: 'presence', title: 'Our Presence', text: presence, Icon: MapPin },
]

export function CompanyStory() {
  return (
    <div data-reveal className="grid grid-cols-[1fr_1fr_0.76fr] gap-[1.6rem] px-[4.4rem] pb-[3rem] bg-paper compact:px-[5vw] compact:grid-cols-2 tab:grid-cols-1">
      {sections.map(({ id, title, text, Icon }) => (
        <section key={id} id={id} className={`relative overflow-hidden compact:last:col-span-full rounded-[1.3rem] p-[2rem] shadow-[inset_0_0_0_0.08rem_#d8dee6b3,0_0.5rem_1rem_#0810200d] ${id === 'mission' ? 'bg-[#081421] text-white' : 'bg-white'}`}>
          {id === 'mission' && (
            <>
              <img src={original + 'parallax-1.jpg'} width={1920} height={950} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none" alt="" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#081421]/65 via-[#081421]/55 to-[#081421]/80 pointer-events-none" />
            </>
          )}
          <Icon className={`relative ${id === 'mission' ? 'text-lime' : 'text-[#577a12]'} w-[2.6rem] h-[2.6rem] mb-[1rem]`} aria-hidden="true" />
          <h2 className="relative text-[1.55rem] leading-[1.3] mb-[1rem] compact:text-[2rem]">{title}</h2>
          <p className="relative text-[1.04rem] leading-[1.65] compact:text-[1.4rem]">{text}</p>
          {id === 'presence' && <a href="#contact" className="pill glass-border liquid-glass mt-[1.6rem] compact:text-[1.3rem] compact:h-[4.4rem]">Contact Us</a>}
        </section>
      ))}
    </div>
  )
}
