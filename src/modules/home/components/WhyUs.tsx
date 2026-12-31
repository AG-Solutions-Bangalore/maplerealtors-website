import { imageBase } from '../../../constant/images'
import { FeatureList } from '../../../components/ui/FeatureList'
import { values, whyUsContent } from '../data'
import { Reasons } from './Reasons'

export function WhyUs() {
  return (
    <section
      id="why-us"
      style={{ backgroundImage: `url(${imageBase}glow.svg)` }}
      data-reveal
      className="relative grid grid-cols-[27rem_minmax(0,1fr)_26.9rem] gap-x-[2.2rem] px-[4.4rem] items-center pt-[2.2rem] pb-[4.4rem] bg-[-11rem_center] bg-[length:45rem_19.6rem] bg-no-repeat compact:px-[5vw] compact:gap-[2.8rem] compact:grid-cols-2 mob:grid-cols-[minmax(0,1fr)]"
    >
      <img
        className="w-full aspect-[1.45] object-cover object-center rounded-[1.2rem] compact:aspect-[1.65] mob:row-start-1 mob:max-w-[42rem] mob:mx-auto"
        src={whyUsContent.image.src}
        width={whyUsContent.image.width}
        height={whyUsContent.image.height}
        alt={whyUsContent.image.alt} loading="lazy" decoding="async"
      />
      <div className="min-w-0 compact:col-span-2 compact:row-start-1 mob:row-auto mob:col-auto">
        <p className="text-[#4d6d0d] text-[0.96rem] font-extrabold leading-[1.4rem] uppercase tracking-[0.05em] compact:text-[1.2rem] compact:leading-[1.5] compact:tracking-[0.08em]">
          {whyUsContent.label}
        </p>
        <h2 className="mt-[0.2rem] mb-[0.6rem] text-[1.83rem] leading-[2.5rem] tracking-[0.028rem] compact:text-[clamp(2.55rem,4vw,3.4rem)] compact:mt-[0.7rem] compact:mb-[1.4rem] compact:leading-[1.16] compact:tracking-[-0.025em]">
          {whyUsContent.title}
        </h2>
        <p className="text-[0.97rem] leading-[1.45rem] compact:text-[1.4rem] compact:leading-[1.65] compact:tracking-normal compact:m-0">
          We ensure that our clients are able to utilize our area of expertise to make informed real estate decisions.
        </p>
        <FeatureList
          items={values}
          className="grid grid-cols-3 gap-[0.7rem] mt-[1.6rem] [filter:drop-shadow(0_0.3rem_0.3rem_#08102011)] compact:col-span-full compact:gap-[1rem] compact:mt-[2rem] compact:p-0 compact:border-0 compact:w-full compact:h-auto mob:grid-cols-1 mob:gap-[1.4rem]"
          itemClassName="flex items-center min-w-0 bg-[#f9fafd] min-h-[4.3rem] gap-[0.55rem] px-[0.75rem] rounded-[1rem] shadow-[inset_0_0_0_0.06rem_#d8dee6b3] compact:w-auto compact:h-auto compact:m-0 compact:p-[1rem] compact:gap-[1rem] mob:gap-[1.6rem] mob:p-[1.4rem] mob:bg-white"
          iconWrapperClassName="shrink-0 grid place-items-center w-[2.3rem] h-[2.3rem] rounded-full bg-[#a5cd35] text-ink p-[0.4rem] compact:w-[3.5rem] compact:h-[3.5rem] compact:p-[0.65rem] glass-border liquid-glass"
          iconClassName="w-full h-full"
          titleClassName="block text-[max(12px,0.9rem)] leading-[1.2] compact:text-[1.25rem] compact:leading-[1.45] mob:text-[1.5rem]"
          detailClassName="block mt-[0.1rem] text-[max(11px,0.82rem)] leading-[1.2] compact:text-[1.1rem] compact:leading-[1.5] compact:whitespace-normal compact:max-w-none mob:text-[1.3rem]"
        />
      </div>
      <Reasons />
    </section>
  )
}
