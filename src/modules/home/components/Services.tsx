import { ArrowRight, LandPlot } from 'lucide-react'
import { DetailLink } from '../../../components/ui/DetailLink'
import { services, servicesContent } from '../data'

export function Services() {
  return (
    <section
      id="services"
      data-reveal
      className="relative text-white grid grid-cols-[28.8rem_1fr] items-center pt-[6.5rem] pb-[4.4rem] pl-[4.5rem] before:content-[''] before:absolute before:-top-[3rem] before:inset-x-0 before:bottom-0 before:bg-[url(/maple/midnight.webp)] before:bg-top before:bg-[length:100%_175%] before:bg-no-repeat before:pointer-events-none compact:block compact:bg-[#081421] compact:overflow-hidden compact:rounded-t-[50%_1.7rem] compact:py-[4.4rem] compact:px-[5vw] compact:before:top-auto compact:before:bottom-0 compact:before:h-[72%] compact:before:w-full compact:before:bg-cover compact:before:bg-[center_25%] compact:before:opacity-50"
    >
      <div className="relative compact:pr-[22rem] mob:pr-0">
        <p className="text-[#c5e95a] text-[1.06rem] font-extrabold leading-[1.4rem] uppercase tracking-[0.05em] compact:text-[1.2rem] compact:leading-[1.5] compact:tracking-[0.08em]">
          {servicesContent.label}
        </p>
        <h2 className="mt-[0.5rem] mb-[1rem] text-[2.3rem] leading-[2.5rem] tracking-[0.009rem] compact:text-[clamp(2.55rem,4vw,3.4rem)] compact:mt-[0.7rem] compact:mb-[1.4rem] compact:leading-[1.16] compact:tracking-[-0.025em]">
          Real Estate<br className="compact:hidden" /> Advisory <span className="text-lime">Services</span>
        </h2>
        <p className="pr-[1.5rem] compact:pr-0 text-[1.05rem] leading-[1.48rem] tracking-[-0.006rem] font-semibold compact:text-[1.4rem] compact:leading-[1.65] compact:tracking-normal compact:m-0">
          Our Services include end to end deliverables to our clients by searching, suggesting suitable property.
        </p>
        <DetailLink
          className="pill glass-border liquid-glass mt-[1.16rem] w-fit h-[2.9rem] font-extrabold text-[max(13px,0.95rem)] tracking-[-0.025rem] compact:mt-[2rem] compact:text-[1.3rem] compact:h-[4.4rem] compact:w-fit compact:px-[2rem] compact:gap-[0.8rem] compact:absolute compact:right-0 compact:bottom-[0.4rem] mob:relative mob:right-auto mob:bottom-auto"
          to={servicesContent.cta.to}
        >
          {servicesContent.cta.label} <ArrowRight />
        </DetailLink>
      </div>

      <div className="relative flex min-h-[19.5rem] gap-[1.25rem] compact:grid compact:grid-cols-2 compact:mt-[2.8rem] compact:gap-[1.3rem] panel-sm:grid-cols-1 panel-sm:gap-[1.8rem]">
        {services.map(({ name, slug, image, summary }) => (
          <DetailLink
            key={name}
            to={'/services/' + slug + '/'}
            className="group relative isolate overflow-hidden w-[15.2rem] min-h-[17rem] justify-end pb-[1.35rem] pl-[1.1rem] flex flex-col gap-[0.6rem] text-left rounded-[1.2rem] bg-[#101620] shadow-[0_0.3rem_0.7rem_#08102042] transition-[translate,box-shadow] duration-300 active:scale-[0.98] hover:-translate-y-[0.4rem] hover:shadow-[0_0.7rem_1.5rem_#0005] before:content-[''] before:absolute before:inset-0 before:rounded-[inherit] before:shadow-[inset_0_0_0_0.08rem_#ffffff5c] before:pointer-events-none after:content-[''] after:absolute after:inset-auto after:bottom-0 after:left-0 after:-z-[1] after:w-full after:h-[58%] after:rounded-[inherit] after:bg-[linear-gradient(transparent,#050b10d9_60%,#050b10f0)] after:pointer-events-none compact:w-full compact:h-auto compact:aspect-[1.55] compact:pt-0 compact:px-[1.3rem] compact:pb-[1.6rem] compact:justify-end panel-sm:aspect-[1.65] panel-sm:px-[2rem] panel-sm:pb-[2rem]"
          >
            {image ? <img
              className="absolute -z-[2] inset-0 w-full h-full object-cover transition-transform duration-[550ms] ease-[cubic-bezier(.2,.75,.2,1)] group-hover:scale-[1.06] compact:object-top"
              src={image}
              width={image.includes('banner-') ? 720 : 560}
              height={image.includes('banner-') ? 480 : 380}
              loading="lazy"
              decoding="async"
              style={image.includes('banner-') ? { filter: 'brightness(2.3)' } : undefined}
              alt=""
            /> : (
              <div className="absolute inset-0 -z-[2] bg-linear-to-br from-[#426234] to-[#0c1d22]">
                <LandPlot aria-hidden="true" className="absolute left-[9%] top-[12%] size-[36%] text-lime transition-transform group-hover:scale-105" strokeWidth={1.4} />
              </div>
            )}
            <strong className="text-[1.35rem] leading-[1.9rem] compact:text-[1.8rem] panel-sm:text-[2rem] mob:leading-[1.3]">{name}</strong>
            <span className="whitespace-pre-line w-[calc(100%-4.4rem)] text-[0.97rem] leading-[1.3rem] font-semibold compact:text-[1.35rem] compact:leading-[1.45]">
              {summary}
            </span>
            <span className="absolute right-[0.75rem] bottom-[1.2rem] rounded-full w-[3.4rem] aspect-square grid place-items-center bg-[#ffffff1a] shadow-[inset_0_0_0_0.07rem_#ffffff45] transition-[background,color] duration-300 group-hover:bg-lime group-hover:text-ink compact:right-[1rem] compact:bottom-[1.8rem] compact:w-[4rem] panel-sm:bottom-[2rem] panel-sm:right-[1.8rem]">
              <ArrowRight className="w-[1.6rem] h-[1.6rem] transition-transform duration-300 group-hover:translate-x-[0.18rem] mob:w-[2rem] mob:h-[2rem]" />
            </span>
          </DetailLink>
        ))}
      </div>
    </section>
  )
}
