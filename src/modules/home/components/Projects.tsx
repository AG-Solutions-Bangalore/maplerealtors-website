import { ArrowRight } from 'lucide-react'
import { CountUp } from '../../../components/ui/CountUp'
import { DetailLink } from '../../../components/ui/DetailLink'
import { FeatureList } from '../../../components/ui/FeatureList'
import { metrics, featuredProjects, projectsContent } from '../data'

const metricItems = metrics.map(({ icon, value, suffix, label }) => [
  icon,
  <CountUp key={label} value={value} suffix={suffix} duration={1.3} />,
  label,
] as const)

export function Projects() {
  return (
    <section
      id="projects"
      data-reveal
      className="relative grid grid-cols-[24.4rem_52.8rem_auto] pl-[4.5rem] items-center pt-[4.4rem] pb-[2.2rem] compact:px-[5vw] compact:gap-[2.8rem] compact:grid-cols-[100%]"
    >
      <div className="compact:relative compact:pr-[22rem] mob:pr-0">
        <p className="text-[#4d6d0d] text-[1rem] font-extrabold leading-[1.4rem] uppercase tracking-[0.05em] compact:text-[1.2rem] compact:leading-[1.5] compact:tracking-[0.08em]">
          {projectsContent.label}
        </p>
        <h2 className="mt-[0.5rem] mb-[0.8rem] text-[2.07rem] leading-[2.3rem] compact:text-[clamp(2.55rem,4vw,3.4rem)] compact:mt-[0.7rem] compact:mb-[1.4rem] compact:leading-[1.16] compact:tracking-[-0.025em]">
          Recent<br className="compact:hidden" /> Projects
        </h2>
        <p className="text-[1.02rem] leading-[1.5rem] compact:text-[1.4rem] compact:leading-[1.65] compact:tracking-normal compact:m-0">
          See Our Amazing Work
        </p>
        <DetailLink
          className="pill glass-border liquid-glass mt-[1.7rem] w-fit compact:mt-[2rem] compact:text-[1.3rem] compact:h-[4.4rem] compact:w-fit compact:px-[2rem] compact:gap-[0.8rem] compact:absolute compact:right-0 compact:bottom-[0.4rem] mob:relative mob:right-auto mob:bottom-auto"
          to={projectsContent.cta.to}
        >
          {projectsContent.cta.label} <ArrowRight />
        </DetailLink>
      </div>

      <div className="grid grid-cols-12 gap-[0.7rem] w-[50.9rem] compact:w-full mob:grid-cols-2">
        {featuredProjects.map(({ name, slug, thumb, width, height }, i) => {
          const isSecondRow = i >= 3
          const mobSpan = i === 2 ? 'mob:col-span-2 mob:aspect-[1.9]' : 'mob:col-span-1 mob:aspect-[1.5]'
          return (
            <DetailLink
              key={slug}
              to={'/projects/' + slug + '/'}
              aria-label={'View ' + name}
              className={`group rounded-[0.6rem] overflow-hidden shadow-[0_0.3rem_0.6rem_#08102017] ${isSecondRow ? 'col-span-3 h-[7.5rem] compact:aspect-[1.45]' : 'col-span-4 h-[7.9rem] compact:aspect-[1.75]'} compact:h-auto ${mobSpan}`}
            >
              <img
                src={thumb}
                width={width}
                height={height}
                loading="lazy"
                decoding="async"
                alt={name}
                className="w-full h-full object-cover transition-transform duration-[550ms] ease-[cubic-bezier(.2,.75,.2,1)] group-hover:scale-[1.06]"
              />
            </DetailLink>
          )
        })}
      </div>

      <FeatureList
        items={metricItems}
        className="w-[16.9rem] h-[18.1rem] pt-[1.9rem] pl-[1.9rem] text-white bg-[linear-gradient(90deg,#10151b,#11161c)] shadow-[inset_0_0_0_0.08rem_#ffffff36,0_0.4rem_1rem_#08102038] rounded-[1.5rem] compact:grid compact:grid-cols-3 compact:col-span-full compact:gap-[1rem] compact:w-full compact:h-auto compact:py-[1.8rem] compact:px-[1rem] mob:gap-[0.25rem] mob:py-[2.4rem] mob:px-[0.6rem]"
        itemClassName="flex h-[4.75rem] gap-[1.6rem] pl-[0.5rem] items-start compact:w-auto compact:h-auto compact:min-w-0 compact:m-0 compact:p-[0.6rem] compact:gap-[1rem] compact:items-center compact:justify-center mob:px-[0.2rem] mob:flex-col mob:text-center mob:justify-start"
        iconClassName="shrink-0 w-[3.2rem] h-[2.8rem] mt-[0.7rem] text-[#a1ca32] compact:w-[3.2rem] compact:h-[2.8rem] mob:m-0"
        titleClassName="block text-[1.55rem] leading-[1.9rem] mt-[0.3rem] compact:text-[2.1rem] compact:leading-[1.25] mob:mt-0 mob:mb-[0.5rem] mob:text-[2rem]"
        detailClassName="block max-w-[8rem] text-[max(12px,0.85rem)] font-semibold leading-[1.25] tracking-[-0.01rem] compact:text-[1.1rem] compact:leading-[1.5] compact:whitespace-normal compact:max-w-none mob:text-[1.2rem]"
      />
    </section>
  )
}
