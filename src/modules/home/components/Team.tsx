import { ArrowRight } from 'lucide-react'
import { DetailLink } from '../../../components/ui/DetailLink'
import { team, teamContent } from '../data'

export function Team() {
  return (
    <section
      id="team"
      data-reveal
      className="relative text-white grid grid-cols-[23.8rem_36.1rem_auto] pl-[4.2rem] min-h-[18.1rem] [background:url(/maple/ribbon.webp)_left_bottom/27.8rem_4rem_no-repeat,url(/maple/team-backdrop.svg)_-1.6rem_-1.2rem/65.6rem_20.7rem_no-repeat,linear-gradient(90deg,#08111a,#080e16_35%,#101923_84%,transparent)_25.3rem_bottom/37rem_2rem_no-repeat] tab:py-[4.4rem] tab:px-[5vw] tab:gap-[2.8rem] tab:grid-cols-[1fr_1.5fr] tab:items-center tab:[background:url(/maple/ribbon.webp)_left_20rem/33rem_auto_no-repeat,#09121d] mob:grid-cols-[minmax(0,1fr)] mob:pt-[3.8rem] mob:[background-position:left_20rem]"
    >
      <div className="relative pt-[3rem] tab:p-0">
        <p className="text-[#c7e75a] text-[0.97rem] font-extrabold leading-[1.4rem] uppercase tracking-[0.0625rem] tab:text-[1.2rem] tab:leading-[1.5] tab:tracking-[0.08em]">
          {teamContent.label}
        </p>
        <h2 className="mt-[0.3rem] mb-[0.4rem] text-[1.76rem] leading-[2.4rem] tracking-[-0.0125rem] tab:text-[clamp(2.55rem,4vw,3.4rem)] tab:mt-[0.7rem] tab:mb-[1.4rem] tab:leading-[1.16] tab:tracking-[-0.025em]">
          {teamContent.title}
        </h2>
        <p className="text-[0.93rem] leading-[1.3rem] tracking-[-0.013rem] tab:text-[1.4rem] tab:leading-[1.65] tab:tracking-normal tab:m-0">
          A dedicated team of real estate professionals<br className="tab:hidden" /> working towards your success.
        </p>
        <DetailLink
          className="pill glass-border liquid-glass mt-[1.3rem] w-[8.2rem] h-[2.6rem] tab:mt-[2rem] tab:text-[1.3rem] tab:h-[4.4rem] tab:w-fit tab:px-[2rem] tab:gap-[0.8rem]"
          to={teamContent.cta.to}
        >
          {teamContent.cta.label} <ArrowRight />
        </DetailLink>
      </div>

      <div className="relative flex gap-[0.7rem] mt-[1.7rem] tab:m-0 tab:gap-[1rem] mob:gap-[0.6rem]">
        {team.map(({ name, image, role }) => (
          <figure
            key={image}
            className="group relative w-[10.5rem] h-[14.7rem] bg-[linear-gradient(#151c24,#080e15)] rounded-[1rem] overflow-hidden shadow-[0_0.3rem_0.9rem_#08102033] after:content-[''] after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_0.07rem_#ffffff38] tab:flex-1 tab:min-w-0 tab:w-auto tab:h-auto"
          >
            <img
              className="w-full transition-transform duration-[550ms] ease-[cubic-bezier(.2,.75,.2,1)] group-hover:scale-[1.06]"
              src={'/maple/' + image + '.webp'}
              alt=""
            />
            <figcaption className="absolute inset-x-0 bottom-0 pt-[2.1rem] pb-[1rem] pl-[1.2rem] text-[0.82rem] font-semibold leading-[1.1rem] bg-[linear-gradient(transparent,#0d121aab_32%,#05090ef0)] tab:static tab:py-[0.8rem] tab:pb-[1rem] tab:px-0 tab:text-center tab:text-[1.05rem] tab:leading-[1.4] mob:text-[clamp(0.93rem,2.55vw,1.25rem)]">
              <strong className="block text-[1.02rem] leading-[1.4rem] mb-[0.1rem] tab:text-[1.18rem] tab:leading-[1.4] mob:text-[clamp(1.1rem,3vw,1.5rem)]">{name}</strong>
              {role}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-[1.3rem] pt-[2rem] pl-[2.1rem] h-[16.1rem] rounded-l-[1.3rem] [background:linear-gradient(100deg,#7ea412_0%,#5c7b17ee_34%,#18272cb5_60%,transparent_84%),url(/maple/skyline.webp)_right_center/auto_100%_no-repeat,#18272c] shadow-[0_0.6rem_1.8rem_#08102036] tab:col-span-full tab:mt-[1rem] tab:mx-0 tab:mb-0 tab:p-[3rem] tab:h-auto tab:rounded-[1.5rem] tab:[background:linear-gradient(100deg,#7ea412_0%,#4b6918e6_38%,#15212c9c_66%,transparent_88%),url(/maple/skyline.webp)_right_center/auto_100%_no-repeat,#18272c] mob:[background:linear-gradient(95deg,#5a7814f2_0%,#203218dc_45%,#15212c9c_72%,transparent_94%),url(/maple/skyline.webp)_right_-2rem_center/auto_100%_no-repeat,#18272c] mob:py-[2.5rem] mob:px-[2rem]">
        <h2 className="text-[1.85rem] leading-[2.1rem] tracking-[0.015rem] tab:text-[clamp(2.55rem,4vw,3.4rem)] tab:mt-0 tab:mb-[1.4rem] tab:leading-[1.16] tab:tracking-[-0.025em]">
          Let’s Find Your<br /> Perfect Space
        </h2>
        <p className="mt-[0.7rem] mb-[1.2rem] text-[0.95rem] leading-[1.35rem] font-semibold tracking-[-0.0045rem] tab:text-[1.4rem] tab:leading-[1.65] tab:tracking-normal tab:m-0 tab:max-w-[50%] mob:max-w-[65%]">
          Get in touch with us today for expert advice<br className="tab:hidden" /> and personalized solutions.
        </p>
        <DetailLink
          className="pill glass-border liquid-glass w-[9.6rem] h-[2.9rem] [background:white] text-ink text-[0.95rem] font-extrabold tab:mt-[2rem]"
          to={teamContent.contactBanner.cta.to}
        >
          {teamContent.contactBanner.cta.label} <ArrowRight />
        </DetailLink>
      </div>
    </section>
  )
}
