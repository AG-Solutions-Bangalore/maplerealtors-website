import { ArrowRight, ChartNoAxesCombined, Handshake, ShieldCheck } from 'lucide-react'
import { DetailLink } from '../../../components/ui/DetailLink'
import { company } from '../../../constant/company'
import { team, teamContent } from '../data'

const icons = [ShieldCheck, Handshake, ChartNoAxesCombined]

export function Team() {
  return (
    <section
      id="team"
      data-reveal
      className="relative text-white grid grid-cols-[23.8rem_36.1rem_auto] pl-[4.2rem] items-center pt-[4.4rem] pb-[3.3rem] [background:url(/maple/ribbon.webp)_left_bottom/27.8rem_4rem_no-repeat,url(/maple/team-backdrop.svg)_-1.6rem_-1.2rem/65.6rem_calc(100%+2.5rem)_no-repeat,linear-gradient(90deg,#08111a,#080e16_35%,#101923_84%,transparent)_25.3rem_bottom/37rem_2rem_no-repeat] compact:py-[4.4rem] compact:px-[5vw] compact:gap-[2.8rem] compact:grid-cols-[1fr_1.5fr] compact:[background:url(/maple/ribbon.webp)_left_20rem/33rem_auto_no-repeat,#09121d] mob:grid-cols-[minmax(0,1fr)] mob:[background-position:left_20rem]"
    >
      <div className="relative">
        <p className="text-[#c7e75a] text-[0.97rem] font-extrabold leading-[1.4rem] uppercase tracking-[0.0625rem] compact:text-[1.2rem] compact:leading-[1.5] compact:tracking-[0.08em]">
          {teamContent.label}
        </p>
        <h2 className="mt-[0.3rem] mb-[0.4rem] text-[1.76rem] leading-[2.4rem] tracking-[-0.0125rem] compact:text-[clamp(2.55rem,4vw,3.4rem)] compact:mt-[0.7rem] compact:mb-[1.4rem] compact:leading-[1.16] compact:tracking-[-0.025em]">
          {teamContent.title}
        </h2>
        <p className="text-[0.93rem] leading-[1.3rem] tracking-[-0.013rem] compact:text-[1.4rem] compact:leading-[1.65] compact:tracking-normal compact:m-0">
          Founder – {company.founder}
        </p>
        <DetailLink
          className="pill glass-border liquid-glass mt-[1.3rem] w-fit h-[2.6rem] compact:mt-[2rem] compact:text-[1.3rem] compact:h-[4.4rem] compact:w-fit compact:px-[2rem] compact:gap-[0.8rem]"
          to={teamContent.cta.to}
        >
          {teamContent.cta.label} <ArrowRight />
        </DetailLink>
      </div>

      <div className="relative flex gap-[0.7rem] mob:grid mob:grid-cols-3 xs:grid-cols-1 compact:gap-[1rem] mob:gap-[0.6rem]">
        {team.map(({ title, score }, i) => {
          const Icon = icons[i]
          return (
            <DetailLink
              key={title}
              to="/team/"
              className="group flex flex-col items-center justify-center gap-[1.1rem] w-[10.5rem] h-[14.7rem] bg-linear-to-b from-[#1d2b37] to-[#080e15] rounded-[1rem] border border-white/15 shadow-lg hover:border-lime transition-colors compact:flex-1 compact:w-auto compact:min-w-0 compact:h-auto compact:min-h-[14rem] compact:py-[1.5rem] mob:gap-[0.8rem] xs:min-h-[12rem]"
            >
              <Icon className="size-[3.1rem] text-lime transition-transform group-hover:scale-110" aria-hidden="true" />
              <strong className="text-[max(12px,1rem)] text-center px-[0.5rem] text-balance break-words mob:min-h-[3em] mob:flex mob:items-center">{title}</strong>
              <span className="text-[1.65rem] font-extrabold">{score}%</span>
            </DetailLink>
          )
        })}
      </div>

      <div className="pt-[2rem] pl-[2.1rem] min-h-[16.1rem] pb-[1.6rem] rounded-l-[1.3rem] [background:linear-gradient(100deg,#7ea412_0%,#5c7b17ee_34%,#18272cb5_60%,transparent_84%),url(/maple/original/thumb-9.webp)_right_center/auto_100%_no-repeat,#18272c] shadow-[0_0.6rem_1.8rem_#08102036] compact:col-span-full compact:mt-[1rem] compact:mx-0 compact:mb-0 compact:p-[3rem] compact:h-auto compact:rounded-[1.5rem] compact:[background:linear-gradient(100deg,#7ea412_0%,#4b6918e6_38%,#15212c9c_66%,transparent_88%),url(/maple/original/thumb-9.webp)_right_center/auto_100%_no-repeat,#18272c] mob:[background:linear-gradient(95deg,#5a7814f2_0%,#203218f0_52%,#15212c9c_72%,transparent_94%),url(/maple/original/thumb-9.webp)_right_-2rem_center/auto_100%_no-repeat,#18272c] mob:py-[2.5rem] mob:px-[2rem]">
        <h2 className="text-[1.85rem] leading-[2.1rem] tracking-[0.015rem] compact:text-[clamp(2.55rem,4vw,3.4rem)] compact:mt-0 compact:mb-[1.4rem] compact:leading-[1.16] compact:tracking-[-0.025em]">
          Let’s Get<br /> In Touch
        </h2>
        <p className="mt-[0.7rem] mb-[1.2rem] text-[0.95rem] leading-[1.35rem] font-semibold tracking-[-0.0045rem] compact:text-[1.4rem] compact:leading-[1.65] compact:tracking-normal compact:m-0 compact:max-w-[50%] mob:max-w-none">
          {company.phone}<br />{company.email}
        </p>
        <DetailLink
          className="pill glass-border liquid-glass w-fit h-[2.9rem] [background:white] text-ink text-[max(13px,0.95rem)] font-extrabold compact:mt-[2rem]"
          to={teamContent.contactBanner.cta.to}
        >
          {teamContent.contactBanner.cta.label} <ArrowRight />
        </DetailLink>
      </div>
    </section>
  )
}
