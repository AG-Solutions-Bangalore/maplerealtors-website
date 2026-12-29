import { ArrowRight } from 'lucide-react'
import { CountUp } from '../../../components/ui/CountUp'
import { DetailLink } from '../../../components/ui/DetailLink'
import { FeatureList } from '../../../components/ui/FeatureList'
import { metrics, projects, projectsContent } from '../data'

const metricItems = metrics.map(({ icon, value, suffix, label }) => [
  icon,
  <CountUp key={label} value={value} suffix={suffix} duration={1.3} />,
  label,
] as const)

const galleryImageWidths = [
  'w-[14.1rem]',
  'w-[14.3rem]',
  'w-[20.9rem]',
  'w-[11.9rem]',
  'w-[10.8rem]',
  'w-[11rem]',
  'w-[15rem]',
]

export function Projects() {
  return (
    <section
      id="projects"
      data-reveal
      className="relative grid grid-cols-[24.4rem_52.8rem_auto] pl-[4.5rem] min-h-[19.4rem] tab:py-[4.4rem] tab:px-[5vw] tab:gap-[2.8rem] tab:grid-cols-[100%]"
    >
      <div className="pt-[2.1rem] tab:p-0 tab:relative tab:pr-[22rem] mob:pr-0">
        <p className="text-[#90bb1c] text-[1rem] font-extrabold leading-[1.4rem] uppercase tracking-[0.05em] tab:text-[1.2rem] tab:leading-[1.5] tab:tracking-[0.08em]">
          {projectsContent.label}
        </p>
        <h2 className="mt-[0.5rem] mb-[0.8rem] text-[2.07rem] leading-[2.3rem] tab:text-[clamp(2.55rem,4vw,3.4rem)] tab:mt-[0.7rem] tab:mb-[1.4rem] tab:leading-[1.16] tab:tracking-[-0.025em]">
          Our Prestigious<br className="tab:hidden mob:inline" /> Projects
        </h2>
        <p className="text-[1.02rem] leading-[1.5rem] tab:text-[1.4rem] tab:leading-[1.65] tab:tracking-normal tab:m-0">
          A glimpse of our successful projects that<br className="tab:hidden" /> reflect our commitment to excellence.
        </p>
        <DetailLink
          className="pill glass-border liquid-glass mt-[1.7rem] w-[11.2rem] tab:mt-[2rem] tab:text-[1.3rem] tab:h-[4.4rem] tab:w-fit tab:px-[2rem] tab:gap-[0.8rem] tab:absolute tab:right-0 tab:bottom-[0.4rem] mob:relative"
          to={projectsContent.cta.to}
        >
          {projectsContent.cta.label} <ArrowRight />
        </DetailLink>
      </div>

      <div className="w-[50.9rem] mt-[2.3rem] flex flex-wrap content-start gap-y-[0.8rem] gap-x-[0.7rem] tab:grid tab:grid-cols-12 tab:gap-[0.7rem] tab:w-full tab:m-0 mob:grid-cols-2">
        {projects.map(({ name, image }, i) => {
          const isSecondRow = i >= 3
          const mobSpan = i === 2 ? 'mob:col-span-2 mob:aspect-[2.65]' : 'mob:col-span-1 mob:aspect-[1.5]'
          return (
            <DetailLink
              key={image}
              to={'/projects/' + image}
              aria-label={'View ' + name}
              className={`group rounded-[0.6rem] overflow-hidden shadow-[0_0.3rem_0.6rem_#08102017] ${isSecondRow ? 'h-[7.5rem] tab:col-span-3 tab:aspect-[1.45]' : 'h-[7.9rem] tab:col-span-4 tab:aspect-[1.75]'} tab:h-auto ${mobSpan}`}
            >
              <img
                src={'/maple/' + image + '.png'}
                alt={name}
                className={`h-full transition-transform duration-[550ms] ease-[cubic-bezier(.2,.75,.2,1)] group-hover:scale-[1.06] ${galleryImageWidths[i]} tab:w-full tab:h-full tab:object-cover`}
              />
            </DetailLink>
          )
        })}
      </div>

      <FeatureList
        items={metricItems}
        className="w-[16.9rem] h-[18.1rem] mt-[1.05rem] pt-[1.9rem] pl-[1.9rem] text-white bg-[linear-gradient(90deg,#10151b,#11161c)] shadow-[inset_0_0_0_0.08rem_#ffffff36,0_0.4rem_1rem_#08102038] rounded-[1.5rem] tab:grid tab:grid-cols-3 tab:col-span-full tab:gap-[1rem] tab:m-0 tab:border-0 tab:w-full tab:h-auto tab:py-[1.8rem] tab:px-[1rem] mob:gap-[0.25rem] mob:py-[2.4rem] mob:px-[0.6rem]"
        itemClassName="flex h-[4.75rem] gap-[1.6rem] pl-[0.5rem] items-start tab:w-auto tab:h-auto tab:min-w-0 tab:m-0 tab:p-[0.6rem] tab:gap-[1rem] tab:items-center tab:justify-center mob:px-[0.2rem] mob:flex-col mob:text-center mob:justify-start"
        iconClassName="shrink-0 w-[3.2rem] h-[2.8rem] mt-[0.7rem] text-[#a1ca32] tab:w-[3.2rem] tab:h-[2.8rem] mob:m-0"
        titleClassName="block text-[1.55rem] leading-[1.9rem] mt-[0.3rem] tab:text-[2.1rem] tab:leading-[1.25] mob:mt-0 mob:mb-[0.5rem] mob:text-[2rem]"
        detailClassName="block max-w-[8rem] text-[0.82rem] font-semibold leading-[1.1rem] tracking-[-0.01rem] tab:text-[1.1rem] tab:leading-[1.5] tab:whitespace-normal tab:max-w-none mob:text-[1.05rem]"
      />
    </section>
  )
}
