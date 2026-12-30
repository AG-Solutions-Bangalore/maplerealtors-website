import { useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Images, Mouse, Pause, Play, UsersRound } from 'lucide-react'
import { CountUp } from '../../../components/ui/CountUp'
import { DetailLink } from '../../../components/ui/DetailLink'
import { ParallaxLayers, type ParallaxLayerConfig } from '../../../components/ui/ParallaxLayers'
import { company } from '../../../constant/company'
import { heroContent } from '../data'

const SLIDE_INTERVAL_MS = 5500

const heroParallaxLayers: readonly ParallaxLayerConfig[] = [
  { layer: '1', yPercent: 18, scale: 1.18 },
  { layer: '2', yPercent: 28 },
  { layer: '3', yPercent: 38, opacity: 0.15 },
  { layer: '4', yPercent: -26 },
  { layer: '5', yPercent: 30, opacity: 0 },
]

export function Hero() {
  const { slides } = heroContent
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (paused || hovered || focused || reducedMotion || slides.length < 2) return
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [paused, hovered, focused, reducedMotion, slides.length])

  function goToSlide(index: number) {
    const next = (index + slides.length) % slides.length
    setActive(next)
    const target = slides[next]
    setAnnouncement(`Slide ${next + 1} of ${slides.length}: ${target.titleTop} ${target.titleAccent}`)
  }

  const currentSlide = slides[active]

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label={company.name}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="relative text-white overflow-hidden bg-[#09111d]"
    >
      <ParallaxLayers
        layers={heroParallaxLayers}
        mediaQuery="(min-width: 721px) and (prefers-reduced-motion: no-preference)"
        className="relative isolate min-h-[57.6rem] pt-[4.9rem] tab:min-h-[48rem] tab:pt-[7.6rem] mob:flex mob:flex-col mob:min-h-[100svh] mob:pt-[8.6rem] mob:bg-[linear-gradient(105deg,#070e1b_0%,#0f1c32_52%,#1c2740_100%)]"
      >
        <div className="hero-art absolute inset-0 w-full pointer-events-none [container-type:inline-size] tab:-z-[2] mob:relative mob:order-last mob:grow mob:min-h-[clamp(320px,80vw,540px)] mob:mt-[-1.2rem] mob:z-0">
          <div
            data-parallax-layer="1"
            className="absolute inset-0 w-[76%] h-full origin-bottom ml-[24%] overflow-hidden will-change-transform [mask-image:linear-gradient(to_right,transparent,black_45%)] mob:ml-0 mob:w-full mob:[mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.45)_14%,black_28%,black_72%,rgba(0,0,0,0.45)_100%)]"
          >
            {slides.map((slide, index) => {
              const isActive = index === active
              return (
                <div
                  key={slide.image}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${slides.length}`}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-[900ms] ease-[var(--ease-out)] ${isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0'}`}
                >
                  <img
                    className={`w-full h-full object-cover object-center ${slide.brighten ? 'brightness-[2.1] contrast-[1.06]' : ''} ${isActive && !reducedMotion ? 'animate-[hero-kenburns_7s_ease-out_forwards]' : ''}`}
                    src={slide.image}
                    width={slide.width}
                    height={slide.height}
                    alt={slide.alt}
                    loading="eager"
                    fetchPriority={index === 0 ? 'high' : undefined}
                    decoding="async"
                  />
                </div>
              )
            })}
          </div>
          <div
            data-parallax-layer="2"
            aria-hidden="true"
            className="absolute inset-0 z-[2] will-change-transform bg-[linear-gradient(90deg,#060b14d9_0%,#060b1480_36%,transparent_68%),linear-gradient(180deg,#060b1475_0%,transparent_26%,transparent_72%,#060b1466_100%)] tab:bg-[linear-gradient(90deg,#07111df2,#07111dc7_42%,transparent_78%)] tab:[mask-image:linear-gradient(black_78%,transparent_90%)] mob:hidden"
          />
          <div
            aria-hidden="true"
            className="hidden mob:block mob:absolute mob:inset-x-0 mob:bottom-0 mob:h-[12rem] mob:bg-gradient-to-t mob:from-[#070e1b]/90 mob:via-[#070e1b]/45 mob:to-transparent mob:pointer-events-none mob:z-[2]"
          />
          <div
            data-parallax-layer="4"
            className="absolute z-[3] top-[38.45%] right-[3.7%] -translate-y-1/2 will-change-transform mob:hidden"
          >
            <div className="trust-badge flex items-center gap-[0.85em] py-[0.85em] px-[1.1em] text-[clamp(12px,0.92cqw,18px)] rounded-[1.15em] border border-white/25 bg-[#08172b]/70 backdrop-blur-xl shadow-[inset_0_1px_0_#ffffff1a,0_0.6em_1.8em_#030b2033]">
              <span className="grid place-items-center size-[3em] rounded-full border border-lime/25 bg-lime/10 text-lime">
                <UsersRound className="size-[1.65em]" aria-hidden="true" />
              </span>
              <p className="flex flex-col gap-[0.2em]">
                <strong className="flex text-[2em] tracking-[-0.045em] leading-none">
                  <CountUp value={heroContent.badge.value} suffix={heroContent.badge.suffix} duration={1.3} />
                </strong>
                <span className="text-[max(11px,0.88em)] leading-tight font-semibold text-white/90">{heroContent.badge.label}</span>
              </p>
            </div>
          </div>
        </div>

        <div
          data-parallax-layer="3"
          className="intro relative z-[3] mt-[11rem] ml-[4.9rem] w-fit max-w-[44rem] will-change-transform tab:mt-[3.8rem] tab:ml-[5vw] tab:w-[56%] mob:static mob:will-change-auto mob:mt-[clamp(1rem,3svh,3rem)] mob:mx-[5vw] mob:w-auto mob:max-w-none"
        >
          <p className="flex gap-[0.6rem] items-center w-fit pt-[0.5rem] pr-[1.1rem] pb-[0.5rem] pl-[1rem] leading-[1.4rem] tracking-[-0.005em] font-semibold rounded-[2rem] bg-[#ffffff16] shadow-[inset_0_0_0_0.07rem_#ffffff40] before:content-[''] before:w-[0.65rem] before:h-[0.65rem] before:rounded-full before:bg-lime tab:text-[1.15rem] tab:py-[0.7rem] tab:px-[1.3rem]">
            {heroContent.eyebrow}
          </p>
          <h1
            key={active}
            className="mt-[0.75rem] min-h-[8.2rem] text-[3.95rem] leading-[4.1rem] tracking-[0.018rem] text-[#fafafc] [text-shadow:0_0.2rem_0.4rem_#0004] first-line:tracking-[0.033rem] transition-opacity duration-500 tab:min-h-[2.24em] tab:text-[4.6vw] tab:leading-[1.12] tab:tracking-normal tab:my-[1.5rem] mob:min-h-[2.24em] mob:text-[clamp(2.6rem,7.8vw,4.2rem)] mob:leading-[1.12] mob:mt-[1.4rem] mob:mb-[1rem]"
          >
            {currentSlide.titleTop}<br />
            <span className="text-[#add940]">{currentSlide.titleAccent}</span>
          </h1>
          <p className="mt-[0.95rem] ml-[0.1rem] min-h-[3.8rem] whitespace-pre-line text-[1.43rem] leading-[1.9rem] tracking-[0.012rem] tab:text-[1.5rem] tab:leading-[1.55] tab:m-0 tab:max-w-[34rem] mob:min-h-0 mob:whitespace-normal mob:text-[clamp(1.35rem,3.6vw,1.75rem)] mob:max-w-[36em] mob:text-balance">
            {currentSlide.subtitle}
          </p>
          <div className="flex items-center gap-[1.5rem] mt-[1.5rem] tab:mt-[2rem] tab:gap-[1.6rem] mob:absolute mob:inset-x-[5vw] mob:bottom-[max(2.4rem,env(safe-area-inset-bottom))] mob:z-[4] mob:mt-0 mob:justify-center mob:gap-[1.6rem] mob:[@media(max-height:600px)]:relative mob:[@media(max-height:600px)]:inset-x-auto mob:[@media(max-height:600px)]:bottom-auto mob:[@media(max-height:600px)]:mt-[2rem] mob:[@media(max-height:600px)]:pb-[2rem] xs:gap-[1rem]">
            <a
              href={heroContent.cta.href}
              className="pill glass-border liquid-glass w-auto px-[1.8rem] h-[max(44px,3.05rem)] font-extrabold text-[max(13px,0.95rem)] tracking-[-0.02em] tab:text-[1.3rem] tab:h-[4.4rem] tab:w-fit tab:px-[2rem] tab:gap-[0.8rem] mob:px-[1.5rem] xs:gap-[0.4rem] xs:px-[1.1rem] xs:text-[1.22rem]"
            >
              {heroContent.cta.label} <ArrowRight />
            </a>
            <DetailLink
              className="group flex items-center gap-[0.75rem] font-extrabold hover:text-lime text-[max(13px,1rem)] tab:text-[1.35rem] mob:gap-[0.65rem] mob:[text-shadow:0_1px_8px_rgba(0,0,0,0.85)] xs:text-[1.2rem]"
              to={heroContent.gallery.to}
            >
              <span className="w-[max(40px,3.2rem)] aspect-square grid place-items-center rounded-full bg-[#090c0c80] shadow-[inset_0_0_0_0.12rem_#fffffff2] transition-[transform,background] duration-[250ms] group-hover:scale-[1.12] tab:w-[4.4rem] mob:w-[4.4rem]">
                <Images className="w-[1.5rem] h-[1.5rem] tab:w-[1.8rem] tab:h-[1.8rem]" />
              </span>
              {heroContent.gallery.label}
            </DetailLink>
          </div>

          <div
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
            }}
            className="mt-[2rem] flex w-fit items-center gap-[0.4rem] rounded-full border border-white/20 bg-[#081322]/70 px-[0.55rem] py-[0.3rem] backdrop-blur-md mob:mt-[1.2rem] mob:mb-[0.4rem]"
          >
            <button
              type="button"
              onClick={() => goToSlide(active - 1)}
              aria-label="Previous slide"
              className="grid min-h-[28px] min-w-[28px] place-items-center rounded-full text-white/90 transition-colors hover:bg-white/15 hover:text-lime"
            >
              <ChevronLeft className="h-[1.15rem] w-[1.15rem] tab:h-[1.5rem] tab:w-[1.5rem]" aria-hidden="true" />
            </button>
            <nav aria-label="Choose a slide" className="flex items-center gap-[0.15rem]">
              {slides.map((slide, index) => {
                const isActive = index === active
                return (
                  <button
                    key={slide.image}
                    type="button"
                    aria-label={`Go to slide ${index + 1}: ${slide.titleTop} ${slide.titleAccent}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => goToSlide(index)}
                    className="grid min-h-[24px] min-w-[24px] place-items-center rounded-full px-[4px]"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-[7px] rounded-full transition-all duration-300 ${isActive ? 'w-[22px] bg-lime' : 'w-[7px] bg-white/55 hover:bg-white/85'}`}
                    />
                  </button>
                )
              })}
            </nav>
            <button
              type="button"
              onClick={() => goToSlide(active + 1)}
              aria-label="Next slide"
              className="grid min-h-[28px] min-w-[28px] place-items-center rounded-full text-white/90 transition-colors hover:bg-white/15 hover:text-lime"
            >
              <ChevronRight className="h-[1.15rem] w-[1.15rem] tab:h-[1.5rem] tab:w-[1.5rem]" aria-hidden="true" />
            </button>
            <span aria-hidden="true" className="mx-[0.15rem] h-[14px] w-px bg-white/20" />
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              aria-pressed={paused}
              className="grid min-h-[28px] min-w-[28px] place-items-center rounded-full text-white/90 transition-colors hover:bg-white/15 hover:text-lime"
            >
              {paused ? (
                <Play className="h-[0.95rem] w-[0.95rem] tab:h-[1.3rem] tab:w-[1.3rem]" aria-hidden="true" />
              ) : (
                <Pause className="h-[0.95rem] w-[0.95rem] tab:h-[1.3rem] tab:w-[1.3rem]" aria-hidden="true" />
              )}
            </button>
          </div>
          <p className="sr-only" role="status" aria-live="polite">
            {announcement}
          </p>
        </div>

        <a
          data-parallax-layer="5"
          className="absolute z-[2] left-1/2 -translate-x-1/2 bottom-[calc(6.2rem+10%)] flex items-center gap-[0.75rem] font-semibold text-[max(12px,0.83rem)] tracking-[0.018rem] will-change-transform hover:text-lime tab:hidden"
          href="#about"
        >
          <Mouse className="w-[1.6rem] h-[2rem] stroke-[1.25] animate-[scroll-hint_2.5s_ease-in-out_3]" aria-hidden="true" />
          {heroContent.scrollLabel}
        </a>

        <svg
          aria-hidden="true"
          viewBox="0 0 2048 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px z-[3] block h-[5rem] w-full text-paper mob:hidden"
        >
          <path
            d="M0 100 C256 84 512 34 768 34 C1024 34 1279 89 1535 89 C1791 89 1919 45 2048 6 L2048 101 L0 101 Z"
            fill="currentColor"
          />
        </svg>
      </ParallaxLayers>
    </section>
  )
}
