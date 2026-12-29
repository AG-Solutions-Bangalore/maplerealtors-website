import { ArrowRight, Mouse, Play, UsersRound } from 'lucide-react'
import { CountUp } from '../../../components/ui/CountUp'
import { DetailLink } from '../../../components/ui/DetailLink'
import { ParallaxLayers, type ParallaxLayerConfig } from '../../../components/ui/ParallaxLayers'
import { company } from '../../../constant/company'
import { heroContent } from '../data'

const heroParallaxLayers: readonly ParallaxLayerConfig[] = [
  { layer: '1', yPercent: 18, scale: 1.18 },
  { layer: '2', yPercent: 28 },
  { layer: '3', yPercent: 38, opacity: 0.15 },
  { layer: '4', yPercent: -26 },
  { layer: '5', yPercent: 30, opacity: 0 },
]

export function Hero() {
  return (
    <section id="home" aria-label={company.name} className="relative text-white overflow-hidden bg-[#09111d]">
      <ParallaxLayers
        layers={heroParallaxLayers}
        mediaQuery="(min-width: 721px) and (prefers-reduced-motion: no-preference)"
        className="relative isolate min-h-[57.6rem] pt-[4.9rem] tab:min-h-[48rem] tab:pt-[7.6rem] mob:min-h-[100dvh] mob:pt-[8.6rem] mob:pb-[70vw] mob:bg-[linear-gradient(105deg,#070e1b_0%,#0f1c32_52%,#1c2740_100%)]"
      >
        <div className="hero-art absolute inset-0 w-full pointer-events-none [container-type:inline-size] tab:-z-[2] mob:top-auto mob:bottom-0 mob:inset-x-auto mob:right-0 mob:w-[161%] mob:h-auto">
          <img
            data-parallax-layer="1"
            className="w-full h-full object-cover object-center origin-bottom will-change-transform mob:h-auto mob:object-contain mob:[mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.45)_14%,black_34%)]"
            src={heroContent.image}
            alt=""
            fetchPriority="high"
          />
          <div
            data-parallax-layer="2"
            aria-hidden="true"
            className="absolute inset-0 will-change-transform bg-[linear-gradient(90deg,#060b14b8_0%,#060b1466_36%,transparent_66%),linear-gradient(180deg,#060b1466_0%,transparent_26%,transparent_72%,#060b1455_100%)] tab:bg-[linear-gradient(90deg,#07111df2,#07111dc7_40%,transparent_77%)] tab:[mask-image:linear-gradient(black_78%,transparent_90%)] mob:hidden"
          />
          <div
            data-parallax-layer="4"
            className="absolute top-[38.45%] left-[89.6%] -translate-x-1/2 -translate-y-1/2 will-change-transform mob:hidden"
          >
            <div className="trust-badge flex items-center w-[13.7em] h-[6.2em] gap-[1.1em] pl-[1.5em] text-[max(8.6px,0.9765625cqw)] rounded-[1.2em] bg-[linear-gradient(90deg,#848ba3,#646776_40%,#383930)] shadow-[inset_0_0_0_0.09em_#ffffff59,0_0.3em_1em_#08102026] font-bold leading-[1.3em]">
              <span className="grid place-items-center w-[3.2em] h-[3.1em] rounded-full bg-[#f0f3f0d6] text-[#93bd28]">
                <UsersRound className="w-[2em] h-[2em]" aria-hidden="true" />
              </span>
              <p className="text-[0.9em]">
                {heroContent.badge.label}<br />
                <strong className="text-[1.78em] tracking-[-0.065em] leading-[1.31]">
                  <CountUp value={heroContent.badge.value} suffix={heroContent.badge.suffix} duration={1.3} />
                </strong>{' '}
                <small className="text-[0.81em] tracking-[-0.02em]">{heroContent.badge.unit}</small>
              </p>
            </div>
          </div>
        </div>

        <div
          data-parallax-layer="3"
          className="intro relative z-[2] mt-[11.5rem] ml-[4.9rem] w-fit will-change-transform tab:mt-[3.8rem] tab:ml-[5vw] tab:w-[53%] mob:static mob:will-change-auto mob:mt-[2.4rem] mob:mx-[5vw] mob:w-auto"
        >
          <p className="flex gap-[0.6rem] items-center w-fit pt-[0.5rem] pr-[1.1rem] pb-[0.5rem] pl-[1rem] leading-[1.4rem] tracking-[-0.005em] font-semibold rounded-[2rem] bg-[#ffffff16] shadow-[inset_0_0_0_0.07rem_#ffffff40] before:content-[''] before:w-[0.65rem] before:h-[0.65rem] before:rounded-full before:bg-lime tab:text-[1.15rem] tab:py-[0.7rem] tab:px-[1.3rem]">
            {heroContent.eyebrow}
          </p>
          <h1 data-split className="mt-[0.75rem] text-[3.95rem] leading-[4.1rem] tracking-[0.018rem] text-[#fafafc] [text-shadow:0_0.2rem_0.4rem_#0004] first-line:tracking-[0.033rem] tab:text-[4.6vw] tab:leading-[1.12] tab:tracking-normal tab:my-[1.5rem] mob:text-[9vw] mob:leading-[1.12] mob:mt-[1.6rem] mob:mb-[1.2rem]">
            Building Better<br />Tomorrow <span className="text-[#add940]">Together</span>
          </h1>
          <p className="mt-[0.95rem] ml-[0.1rem] text-[1.43rem] leading-[1.9rem] tracking-[0.012rem] tab:text-[1.5rem] tab:leading-[1.55] tab:m-0 tab:max-w-[34rem] mob:text-[clamp(1.4rem,3.7vw,1.8rem)] mob:max-w-[36em]">
            Your Trusted Real Estate Partner for Commercial,<br className="tab:hidden" /> Industrial and Land Investments.
          </p>
          <div className="flex items-center gap-[1.5rem] mt-[1.5rem] tab:mt-[2rem] tab:gap-[1.6rem] mob:absolute mob:inset-x-[5vw] mob:bottom-[2.4rem] mob:z-[4] mob:mt-0 mob:justify-center mob:gap-[1.6rem] xs:gap-[1rem]">
            <a
              href={heroContent.cta.href}
              className="pill glass-border liquid-glass w-[12.1rem] h-[3.05rem] font-extrabold text-[0.95rem] tracking-[-0.02em] tab:text-[1.3rem] tab:h-[4.4rem] tab:w-fit tab:px-[2rem] tab:gap-[0.8rem] mob:px-[1.5rem] xs:gap-[0.4rem] xs:px-[1.1rem] xs:text-[1.22rem]"
            >
              {heroContent.cta.label} <ArrowRight />
            </a>
            <DetailLink
              className="group flex items-center gap-[0.75rem] font-extrabold hover:text-lime tab:text-[1.28rem] mob:gap-[0.65rem] mob:[text-shadow:0_1px_8px_rgba(0,0,0,0.85)] xs:text-[1.2rem]"
              to={heroContent.watch.to}
            >
              <span className="w-[3.2rem] aspect-square grid place-items-center rounded-full bg-[#090c0c80] shadow-[inset_0_0_0_0.12rem_#fffffff2] transition-[transform,background] duration-[250ms] group-hover:scale-[1.12] tab:w-[4.4rem] mob:w-[3.8rem]">
                <Play className="w-[1.4rem] h-[1.4rem] ml-[0.2rem] fill-current tab:w-[1.8rem] tab:h-[1.8rem]" />
              </span>
              {heroContent.watch.label}
            </DetailLink>
          </div>
        </div>

        <a
          data-parallax-layer="5"
          className="absolute z-[2] left-1/2 -translate-x-1/2 bottom-[calc(6.2rem+10%)] flex items-center gap-[0.75rem] font-semibold text-[0.83rem] tracking-[0.018rem] will-change-transform hover:text-lime tab:hidden"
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
