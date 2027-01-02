import { useEffect, useState } from 'react'
import { imageBase } from '../../../constant/images'
import { company } from '../../../constant/company'
import { FeatureList } from '../../../components/ui/FeatureList'
import { values, whyUsContent } from '../data'
import { Reasons } from './Reasons'

const SLIDE_INTERVAL_MS = 3800

export function WhyUs() {
  const slides = whyUsContent.images
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPaused(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (paused || slides.length < 2) return
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % slides.length)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearTimeout(timer)
  }, [active, paused, slides.length])

  return (
    <section
      id="why-us"
      style={{ backgroundImage: `url(${imageBase}glow.svg)` }}
      data-reveal
      className="relative grid grid-cols-[27rem_minmax(0,1fr)_26.9rem] gap-x-[2.2rem] px-[4.4rem] items-center pt-[2.2rem] pb-[4.4rem] bg-[-11rem_center] bg-[length:45rem_19.6rem] bg-no-repeat compact:px-[5vw] compact:gap-[2.8rem] compact:grid-cols-2 mob:grid-cols-[minmax(0,1fr)]"
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={`${company.name} office photos`}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(window.matchMedia('(prefers-reduced-motion: reduce)').matches)}
        className="relative w-full aspect-[1.7] overflow-hidden rounded-[1.2rem] bg-[#0e1720] shadow-[0_0.5rem_1.4rem_#0810201a] compact:aspect-[1.8] mob:row-start-1 mob:max-w-[42rem] mob:mx-auto"
      >
        {slides.map((slide, index) => {
          const isActive = index === active
          return (
            <img
              key={slide.src}
              src={slide.src}
              width={slide.width}
              height={slide.height}
              alt={slide.alt}
              aria-hidden={!isActive}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[800ms] ease-[var(--ease-out)] ${slide.position} ${isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0'}`}
            />
          )
        })}
        <nav
          aria-label="Choose an office photo"
          className="absolute inset-x-0 bottom-[0.65rem] z-[2] mx-auto flex w-fit items-center gap-[0.1rem] rounded-full bg-[#070e18]/55 px-[0.45rem] py-[0.2rem] backdrop-blur-sm"
        >
          {slides.map((slide, index) => {
            const isActive = index === active
            return (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show photo ${index + 1} of ${slides.length}`}
                aria-pressed={isActive}
                onClick={() => setActive(index)}
                className="grid min-h-[20px] min-w-[16px] place-items-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`block h-[6px] rounded-full transition-all duration-300 ${isActive ? 'w-[18px] bg-lime' : 'w-[6px] bg-white/60 hover:bg-white'}`}
                />
              </button>
            )
          })}
        </nav>
      </div>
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
