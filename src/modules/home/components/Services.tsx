import { ArrowRight } from 'lucide-react'
import { DetailLink } from '../../../components/ui/DetailLink'
import { services, servicesContent } from '../data'

export function Services() {
  return (
    <section
      id="services"
      data-reveal
      className="relative text-white grid grid-cols-[28.8rem_1fr] pt-[3.8rem] pl-[4.5rem] min-h-[23.3rem] before:content-[''] before:absolute before:-top-[2rem] before:inset-x-0 before:h-[44.5rem] before:bg-[url(/maple/midnight.png)] before:bg-center before:bg-cover before:bg-no-repeat before:pointer-events-none tab:block tab:bg-[#081421] tab:overflow-hidden tab:rounded-t-[50%_1.7rem] tab:py-[4.4rem] tab:px-[5vw] tab:before:top-auto tab:before:bottom-0 tab:before:h-[72%] tab:before:w-full tab:before:bg-[center_25%] tab:before:opacity-50"
    >
      <div className="relative pt-[0.6rem] tab:p-0 tab:pr-[22rem] mob:pr-0">
        <p className="text-[#c5e95a] text-[1.06rem] font-extrabold leading-[1.4rem] uppercase tracking-[0.05em] tab:text-[1.2rem] tab:leading-[1.5] tab:tracking-[0.08em]">
          {servicesContent.label}
        </p>
        <h2 className="mt-[0.5rem] mb-[1rem] text-[2.3rem] leading-[2.5rem] tracking-[0.009rem] tab:text-[clamp(2.55rem,4vw,3.4rem)] tab:mt-[0.7rem] tab:mb-[1.4rem] tab:leading-[1.16] tab:tracking-[-0.025em]">
          Comprehensive<br className="tab:hidden mob:inline" /> Real Estate <span className="text-lime">Solutions</span>
        </h2>
        <p className="text-[1.05rem] leading-[1.48rem] tracking-[-0.006rem] font-semibold tab:text-[1.4rem] tab:leading-[1.65] tab:tracking-normal tab:m-0">
          From commercial spaces to industrial facilities<br className="tab:hidden" /> and premium lands, we offer tailored solutions<br className="tab:hidden" /> for your diverse real estate needs.
        </p>
        <DetailLink
          className="pill glass-border liquid-glass mt-[1.16rem] w-[12.1rem] h-[2.9rem] font-extrabold text-[0.95rem] tracking-[-0.025rem] tab:mt-[2rem] tab:text-[1.3rem] tab:h-[4.4rem] tab:w-fit tab:px-[2rem] tab:gap-[0.8rem] tab:absolute tab:right-0 tab:bottom-[0.4rem] mob:relative"
          to={servicesContent.cta.to}
        >
          {servicesContent.cta.label} <ArrowRight />
        </DetailLink>
      </div>

      <div className="relative flex gap-[2.1rem] tab:grid tab:grid-cols-3 tab:mt-[2.8rem] tab:gap-[1.3rem] mob:grid-cols-1 mob:gap-[1.8rem]">
        {services.map(({ name, image, summary }) => (
          <DetailLink
            key={name}
            to={'/services/' + image}
            className="group relative isolate overflow-hidden w-[20.1rem] h-[17rem] pt-[10.3rem] pl-[1.6rem] flex flex-col gap-[0.6rem] text-left rounded-[1.2rem] bg-[#101620] shadow-[0_0.3rem_0.7rem_#08102042] transition-[translate,box-shadow] duration-300 active:scale-[0.98] hover:-translate-y-[0.4rem] hover:shadow-[0_0.7rem_1.5rem_#0005] before:content-[''] before:absolute before:inset-0 before:rounded-[inherit] before:shadow-[inset_0_0_0_0.08rem_#ffffff5c] before:pointer-events-none after:content-[''] after:absolute after:inset-auto after:bottom-0 after:left-0 after:-z-[1] after:w-[55%] after:h-[47%] after:rounded-[inherit] after:bg-[linear-gradient(#0a0e118c,#070a0c2e)] after:pointer-events-none tab:w-full tab:h-auto tab:aspect-[1.03] tab:pt-0 tab:px-[1.3rem] tab:pb-[1.6rem] tab:justify-end tab:after:w-full tab:after:h-[60%] tab:after:bg-[linear-gradient(transparent,#050b10eb_52%)] mob:aspect-[1.55] mob:px-[2rem] mob:pb-[2rem]"
          >
            <img
              className="absolute -z-[2] inset-0 w-full h-full object-cover transition-transform duration-[550ms] ease-[cubic-bezier(.2,.75,.2,1)] group-hover:scale-[1.06] tab:object-top"
              src={'/maple/' + image + '.png'}
              alt=""
            />
            <strong className="text-[1.35rem] leading-[1.9rem] tab:text-[1.65rem] mob:text-[2rem] mob:leading-[1.3]">{name}</strong>
            <span className="whitespace-pre-line text-[0.97rem] leading-[1.3rem] font-semibold tab:text-[1.12rem] tab:leading-[1.5] tab:whitespace-normal tab:w-[calc(100%-3rem)] tab:min-h-[3em] mob:text-[1.32rem] mob:w-[75%] mob:min-h-0">
              {summary}
            </span>
            <span className="absolute right-[1.3rem] bottom-[1.2rem] rounded-full w-[3.4rem] aspect-square grid place-items-center bg-[#ffffff1a] shadow-[inset_0_0_0_0.07rem_#ffffff45] transition-[background,color] duration-300 group-hover:bg-lime group-hover:text-ink tab:right-[1rem] tab:bottom-[1.8rem] tab:w-[3rem] mob:w-[4rem] mob:bottom-[2rem] mob:right-[1.8rem]">
              <ArrowRight className="w-[1.6rem] h-[1.6rem] transition-transform duration-300 group-hover:translate-x-[0.18rem] mob:w-[2rem] mob:h-[2rem]" />
            </span>
          </DetailLink>
        ))}
      </div>
    </section>
  )
}
