import { ArrowRight, Play, ShieldCheck } from 'lucide-react'
import { CountUp } from '../../../components/ui/CountUp'
import { DetailLink } from '../../../components/ui/DetailLink'
import { FeatureList } from '../../../components/ui/FeatureList'
import { aboutContent, benefits } from '../data'

export function About() {
  return (
    <section
      id="about"
      data-reveal
      className="relative grid grid-cols-[42.8rem_33.8rem_1fr] min-h-[19.6rem] bg-[url(/maple/sky-wash.svg)] bg-[1.3rem_-0.4rem] bg-[length:17rem_15rem] bg-no-repeat before:content-[''] before:absolute before:right-0 before:top-[2rem] before:w-[6.71rem] before:h-[18.59rem] before:bg-[url(/maple/blueprint.webp)] before:bg-center before:bg-cover before:mix-blend-darken before:opacity-[0.78] tab:py-[4.4rem] tab:px-[5vw] tab:gap-[2.8rem] tab:grid-cols-[0.96fr_1.04fr] tab:items-center tab:before:top-auto tab:before:bottom-0 tab:before:opacity-[0.4] mob:grid-cols-[minmax(0,1fr)] mob:pt-[3.2rem] mob:before:hidden"
    >
      <div className="relative w-[35.4rem] h-[19rem] mt-[0.6rem] ml-[4.6rem] tab:w-full tab:h-auto tab:aspect-[354/190] tab:m-0 mob:max-w-[46rem] mob:mx-auto">
        <img className="absolute -left-[3.11%] -top-[3.16%] w-[106.22%] max-w-none" src={aboutContent.image.src} alt={aboutContent.image.alt} />
        <DetailLink
          className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[17.8%] aspect-square bg-[linear-gradient(90deg,#465c74,#54677d_60%,#778fa7)] shadow-[inset_0_0_0_0.085rem_#ffffff75] rounded-full grid place-items-center"
          aria-label={aboutContent.filmAriaLabel}
          to="/video"
        >
          <span className="text-[#394b57] bg-[#f8f9fa] w-[51%] aspect-square grid place-items-center rounded-full shadow-[inset_0_0_0_0.12rem_#fffffff2] transition-[transform,background] duration-[250ms] group-hover:scale-[1.12]">
            <Play className="w-[1.4rem] h-[1.4rem] ml-[0.2rem] fill-current tab:w-[1.8rem] tab:h-[1.8rem]" />
          </span>
        </DetailLink>
        <div className="flex items-center absolute right-[5.37%] bottom-[2.1%] w-[13.1rem] h-[4.9rem] pl-[1.5rem] bg-[#fdfdfb] rounded-[1.2rem] shadow-[0_0.4rem_1rem_#08102036] gap-[0.7rem] text-[0.95rem] font-extrabold leading-[1.2rem]">
          <ShieldCheck className="w-[2.8rem] h-[3.1rem] text-[#9dc62e] stroke-[2.3]" aria-hidden="true" />
          <p>
            <strong className="text-[1.4rem] leading-[1.8rem]">
              <CountUp value={aboutContent.experience.value} suffix={aboutContent.experience.suffix} duration={1.2} />
            </strong> {aboutContent.experience.unit}<br />
            <span className="text-[0.87rem] font-medium">{aboutContent.experience.detail}</span>
          </p>
        </div>
      </div>

      <div className="pt-[1.6rem] tab:p-0 mob:row-start-1">
        <p className="text-[#90bb1c] text-[0.95rem] font-extrabold leading-[1.4rem] uppercase tracking-[0.085rem] tab:text-[1.2rem] tab:leading-[1.5] tab:tracking-[0.08em]">
          {aboutContent.label}
        </p>
        <h2 className="mt-[0.3rem] mb-[0.8rem] text-[2.14rem] leading-[2.8rem] tracking-[0.008rem] tab:text-[clamp(2.55rem,4vw,3.4rem)] tab:mt-[0.7rem] tab:mb-[1.4rem] tab:leading-[1.16] tab:tracking-[-0.025em]">
          {aboutContent.title}
        </h2>
        <p className="text-[1.01rem] leading-[1.57rem] tracking-[0.0015rem] tab:text-[1.4rem] tab:leading-[1.65] tab:tracking-normal tab:m-0">
          Maple Realtors is a premier real estate consultancy, committed to<br className="tab:hidden" /> delivering innovative and reliable solutions in commercial, industrial<br className="tab:hidden" /> and land investments. With years of experience, we help you find the<br className="tab:hidden" /> right space for a smarter future.
        </p>
        <DetailLink
          className="pill glass-border liquid-glass mt-[1.62rem] w-[9.3rem] tab:mt-[2rem] tab:text-[1.3rem] tab:h-[4.4rem] tab:w-fit tab:px-[2rem] tab:gap-[0.8rem]"
          to={aboutContent.cta.to}
        >
          {aboutContent.cta.label} <ArrowRight />
        </DetailLink>
      </div>

      <FeatureList
        items={benefits}
        className="mt-[3.5rem] pl-[1.9rem] h-[14.1rem] border-l border-l-[#d7dbe0] tab:grid tab:grid-cols-3 tab:col-span-full tab:gap-[1rem] tab:m-0 tab:p-0 tab:border-0 tab:w-full tab:h-auto mob:grid-cols-1 mob:gap-[1.4rem]"
        itemClassName="flex items-center gap-[1.2rem] h-[4rem] mb-[1rem] tab:w-auto tab:h-auto tab:min-w-0 tab:m-0 tab:p-[0.6rem] tab:gap-[1rem] mob:gap-[1.6rem]"
        iconClassName="shrink-0 text-[#96bf24] stroke-[2.3] w-[3.3rem] h-[2.6rem] tab:w-[3.5rem] tab:h-[3.5rem]"
        titleClassName="block text-[1.01rem] leading-[1.4rem] mb-[0.2rem] tab:text-[1.25rem] tab:leading-[1.45] mob:text-[1.5rem]"
        detailClassName="block text-[0.84rem] text-[#24292e] leading-[1.1rem] tab:text-[1.1rem] tab:leading-[1.5] tab:whitespace-normal tab:max-w-none mob:text-[1.3rem]"
      />
    </section>
  )
}
