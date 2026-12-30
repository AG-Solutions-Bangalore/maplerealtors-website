import { Link } from 'react-router'
import { imageBase } from '../../../constant/images'
import { ArrowRight, Maximize2, ShieldCheck } from 'lucide-react'
import { company } from '../../../constant/company'
import { CountUp } from '../../../components/ui/CountUp'
import { DetailLink } from '../../../components/ui/DetailLink'
import { FeatureList } from '../../../components/ui/FeatureList'
import { aboutContent, benefits } from '../data'

export function About() {
  return (
    <section
      id="about"
      style={{ backgroundImage: `url(${imageBase}sky-wash.svg)` }}
      data-reveal
      className="relative grid grid-cols-[42.8rem_33.8rem_1fr] min-h-[21.6rem] bg-[1.3rem_-0.4rem] bg-[length:17rem_15rem] bg-no-repeat pb-[1.5rem] compact:py-[4.4rem] compact:px-[5vw] compact:gap-[2.8rem] compact:grid-cols-[0.96fr_1.04fr] compact:items-center mob:grid-cols-[minmax(0,1fr)] mob:pt-[3.2rem]"
    >
      <div className="relative w-[35.4rem] h-[19rem] mt-[0.6rem] ml-[4.6rem] compact:w-full compact:h-auto compact:aspect-[1.3] mob:aspect-[1.5] compact:m-0 mob:max-w-[46rem] mob:mx-auto">
        <img className="absolute inset-0 w-full h-full object-cover rounded-[1.2rem] shadow-lg" src={aboutContent.image.src} width={560} height={384} loading="lazy" decoding="async" alt={aboutContent.image.alt} />
        <DetailLink
          className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[17.8%] aspect-square bg-[linear-gradient(90deg,#465c74,#54677d_60%,#778fa7)] shadow-[inset_0_0_0_0.085rem_#ffffff75] rounded-full grid place-items-center mob:top-[40%]"
          aria-label={aboutContent.imageLabel}
          to="/projects/office-complex/"
        >
          <span className="text-[#394b57] bg-[#f8f9fa] w-[51%] aspect-square grid place-items-center rounded-full shadow-[inset_0_0_0_0.12rem_#fffffff2] transition-[transform,background] duration-[250ms] group-hover:scale-[1.12]">
            <Maximize2 className="w-[1.4rem] h-[1.4rem] compact:w-[1.8rem] compact:h-[1.8rem]" />
          </span>
        </DetailLink>
        <div className="flex items-center absolute right-[5.37%] bottom-[2.1%] w-fit min-h-[4.9rem] px-[1.2rem] py-[0.6rem] bg-[#fdfdfb] rounded-[1.2rem] shadow-[0_0.4rem_1rem_#08102036] gap-[0.7rem] text-[0.95rem] font-extrabold leading-[1.2rem] xs:px-[0.9rem] xs:py-[0.45rem] xs:min-h-[4rem] xs:right-[3%]">
          <ShieldCheck className="w-[2.8rem] h-[3.1rem] text-[#577a12] stroke-[2.3]" aria-hidden="true" />
          <p>
            <span className="text-[max(11px,0.87rem)] font-medium">{aboutContent.experience.detail}</span><br />
            <strong className="text-[max(16px,1.4rem)] leading-[1.25]">
              <CountUp value={aboutContent.experience.value} separator="" duration={1.2} />
            </strong>
          </p>
        </div>
      </div>

      <div className="pt-[1.6rem] compact:p-0 mob:row-start-1">
        <p className="text-[#4d6d0d] text-[0.95rem] font-extrabold leading-[1.4rem] uppercase tracking-[0.085rem] compact:text-[1.2rem] compact:leading-[1.5] compact:tracking-[0.08em]">
          {aboutContent.label}
        </p>
        <h2 className="mt-[0.3rem] mb-[0.8rem] text-[2.14rem] leading-[2.8rem] tracking-[0.008rem] compact:text-[clamp(2.55rem,4vw,3.4rem)] compact:mt-[0.7rem] compact:mb-[1.4rem] compact:leading-[1.16] compact:tracking-[-0.025em]">
          {aboutContent.title}
        </h2>
        <p className="text-[1.01rem] leading-[1.57rem] tracking-[0.0015rem] compact:text-[1.4rem] compact:leading-[1.65] compact:tracking-normal compact:m-0">
          {company.description}
        </p>
        <Link
          className="pill glass-border liquid-glass mt-[1.62rem] w-fit compact:mt-[2rem] compact:text-[1.3rem] compact:h-[4.4rem] compact:w-fit compact:px-[2rem] compact:gap-[0.8rem]"
          to={aboutContent.cta.to}
        >
          {aboutContent.cta.label} <ArrowRight />
        </Link>
      </div>

      <FeatureList
        items={benefits}
        className="mt-[3.5rem] pl-[1.9rem] h-[14.1rem] border-l border-l-[#d7dbe0] compact:grid compact:grid-cols-3 compact:col-span-full compact:gap-[1rem] compact:m-0 compact:p-0 compact:border-0 compact:w-full compact:h-auto mob:grid-cols-1 mob:gap-[1.4rem]"
        itemClassName="flex items-center gap-[1.2rem] h-[4rem] mb-[1rem] compact:w-auto compact:h-auto compact:min-w-0 compact:m-0 compact:p-[0.6rem] compact:gap-[1rem] mob:gap-[1.6rem]"
        iconClassName="shrink-0 text-[#577a12] stroke-[2.3] w-[3.3rem] h-[2.6rem] compact:w-[3.5rem] compact:h-[3.5rem]"
        titleClassName="block text-[1.01rem] leading-[1.4rem] mb-[0.2rem] compact:text-[1.25rem] compact:leading-[1.45] mob:text-[1.5rem]"
        detailClassName="block text-[max(12px,0.84rem)] text-[#24292e] leading-[1.1rem] compact:text-[1.1rem] compact:leading-[1.5] compact:whitespace-normal compact:max-w-none mob:text-[1.3rem]"
      />
    </section>
  )
}
