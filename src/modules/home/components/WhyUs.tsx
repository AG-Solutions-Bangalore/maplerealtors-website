import { FeatureList } from '../../../components/ui/FeatureList'
import { values, whyUsContent } from '../data'
import { Testimonials } from './Testimonials'

const valueCardWidths = ['w-[9.6rem]', 'w-[12.3rem]', 'w-[11.3rem]']

export function WhyUs() {
  return (
    <section
      id="why-us"
      data-reveal
      className="relative grid grid-cols-[33.9rem_37.1rem_auto] min-h-[17.6rem] bg-[url(/maple/glow.svg)] bg-[-11rem_0.6rem] bg-[length:45rem_19.6rem] bg-no-repeat tab:py-[4.4rem] tab:px-[5vw] tab:gap-[2.8rem] tab:grid-cols-2 tab:items-center tab:pt-[1rem] mob:grid-cols-[minmax(0,1fr)] mob:pb-[2.4rem]"
    >
      <img
        className="w-[32.4rem] mt-[1.4rem] tab:w-full tab:m-0 mob:row-start-1 mob:max-w-[42rem] mob:mx-auto"
        src={whyUsContent.image.src}
        alt={whyUsContent.image.alt}
      />
      <div className="pt-[2.4rem] tab:p-0 tab:col-span-2 mob:col-auto">
        <p className="text-[#90bb1c] text-[0.96rem] font-extrabold leading-[1.4rem] uppercase tracking-[0.05em] tab:text-[1.2rem] tab:leading-[1.5] tab:tracking-[0.08em]">
          {whyUsContent.label}
        </p>
        <h2 className="mt-[0.2rem] mb-[0.6rem] text-[1.83rem] leading-[2.5rem] tracking-[0.028rem] tab:text-[clamp(2.55rem,4vw,3.4rem)] tab:mt-[0.7rem] tab:mb-[1.4rem] tab:leading-[1.16] tab:tracking-[-0.025em]">
          {whyUsContent.title}
        </h2>
        <p className="text-[0.97rem] leading-[1.45rem] tab:text-[1.4rem] tab:leading-[1.65] tab:tracking-normal tab:m-0">
          We stand out for our commitment to quality, transparency<br className="tab:hidden" /> and client satisfaction.
        </p>
        <FeatureList
          items={values}
          className="flex mt-[1.6rem] [filter:drop-shadow(0_0.3rem_0.3rem_#08102011)] tab:grid tab:grid-cols-3 tab:col-span-full tab:gap-[1rem] tab:mt-[2rem] tab:p-0 tab:border-0 tab:w-full gap-3! tab:h-auto mob:grid-cols-1 mob:gap-[1.4rem]"
          itemClassName={(index) => `flex items-center bg-[#f9fafd] h-[4rem] gap-[0.6rem] px-[0.9rem] rounded-[1rem] shadow-[inset_0_0_0_0.06rem_#d8dee6b3] ${valueCardWidths[index]} tab:w-auto tab:h-auto tab:min-w-0 tab:m-0 tab:p-[1rem] tab:gap-[1rem] mob:gap-[1.6rem] mob:p-[1.4rem] mob:bg-white`}
          iconWrapperClassName="shrink-0 grid place-items-center w-[2.3rem] h-[2.3rem] rounded-full bg-[#a5cd35] text-white p-[0.4rem] tab:w-[3.5rem] tab:h-[3.5rem] tab:p-[0.65rem] glass-border liquid-glass"
          iconClassName="w-full h-full"
          titleClassName="block text-[0.9rem] leading-[1.2rem] tab:text-[1.25rem] tab:leading-[1.45] mob:text-[1.5rem]"
          detailClassName="block mt-[0.1rem] text-[0.77rem] leading-[1.1rem] whitespace-nowrap tab:text-[1.1rem] tab:leading-[1.5] tab:whitespace-normal tab:max-w-none mob:text-[1.3rem]"
        />
      </div>
      <Testimonials />
    </section>
  )
}
