import { useEffect } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Building2, CheckCircle2, MapPin, ShieldCheck, Target } from 'lucide-react'
import { CountUp } from '../../../components/ui/CountUp'
import { FeatureList } from '../../../components/ui/FeatureList'
import { company } from '../../../constant/company'
import { imageBase, original } from '../../../constant/images'
import { Clients } from '../../home/components/Clients'
import { aboutContent, benefits, metrics, values, whyUsContent } from '../../home/data'
import {
  aboutDetails,
  aboutExperience,
  aboutPoints,
  mission,
  presence,
  principles,
  reasons,
  strengths,
  valuesIntro,
  valuesSummary,
} from '../../home/data/content'

const storyCards = [
  { id: 'experience', title: 'Our many years of experience', text: aboutExperience, Icon: Building2 },
  { id: 'mission', title: 'Motive & Mission', text: mission, Icon: Target },
  { id: 'presence', title: 'Our Presence', text: presence, Icon: MapPin },
] as const

export function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <section className="relative overflow-hidden bg-[#09111d] px-[4.4rem] pb-[3.4rem] pt-[8.2rem] text-white compact:px-[5vw] tab:pb-[3rem] tab:pt-[9.4rem] mob:pb-[2.6rem] mob:pt-[8.8rem]">
        <img
          src={original + 'parallax-1.jpg'}
          width={1920}
          height={950}
          loading="eager"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09111d]/82 via-[#09111d]/70 to-[#09111d]/94"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:3.2rem_3.2rem] [mask-image:radial-gradient(ellipse_75%_80%_at_30%_25%,#000_25%,transparent_100%)]"
        />

        <div className="relative grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-center gap-[3.2rem] compact:gap-[2.4rem] tab:grid-cols-1 tab:gap-[2.2rem]">
          <div>
            <p className="text-[max(12px,0.95rem)] font-extrabold uppercase leading-[1.4rem] tracking-[0.09em] text-lime compact:text-[1.2rem]">
              {aboutContent.label}
            </p>
            <h1 className="mt-[0.45rem] text-[clamp(2.35rem,3.8vw,3.6rem)] leading-[1.12] tracking-[-0.025em] text-white mob:text-[clamp(2.25rem,7vw,3rem)]">
              {aboutContent.title}
            </h1>
            <p className="mt-[1.1rem] max-w-[48rem] text-[max(14px,1.02rem)] font-medium leading-[1.65] text-[#dbe3ec] compact:text-[1.35rem]">
              {company.description}
            </p>

            <div className="mt-[1.7rem] flex flex-wrap items-center gap-[0.9rem]">
              <a
                href="#contact"
                className="pill glass-border liquid-glass compact:h-[4.4rem] compact:px-[2rem] compact:text-[1.3rem]"
              >
                Get in Touch <ArrowRight />
              </a>
              <Link
                to="/gallery/"
                className="inline-flex h-[2.8rem] min-h-[40px] items-center justify-center gap-[0.5rem] rounded-[3rem] border border-white/25 bg-white/8 px-[1.5rem] text-[max(13px,0.9rem)] font-semibold leading-[1.4rem] tracking-[-0.017em] text-white backdrop-blur-sm transition-[background-color,border-color,translate] duration-200 hover:-translate-y-[2px] hover:border-white/45 hover:bg-white/15 compact:h-[4.4rem] compact:px-[2rem] compact:text-[1.3rem]"
              >
                View Gallery <ArrowRight className="h-[1.15rem] w-[1.15rem] opacity-80" />
              </Link>
            </div>

            <dl className="mt-[2rem] flex flex-wrap items-center gap-x-[2.4rem] gap-y-[0.8rem] border-t border-white/15 pt-[1.2rem] text-[max(13px,0.9rem)] tab:text-[1.2rem]">
              <div>
                <dt className="font-medium text-[#9fb0c2]">Established</dt>
                <dd className="mt-[0.1rem] font-extrabold text-white">{company.since}</dd>
              </div>
              <div>
                <dt className="font-medium text-[#9fb0c2]">Headquarters</dt>
                <dd className="mt-[0.1rem] font-extrabold text-white">{company.location}</dd>
              </div>
              <div>
                <dt className="font-medium text-[#9fb0c2]">Leadership</dt>
                <dd className="mt-[0.1rem] font-extrabold text-white">{company.founder}</dd>
              </div>
            </dl>
          </div>

          <figure className="relative mx-auto w-full max-w-[38rem] overflow-hidden rounded-[1.5rem] bg-[#101a26] shadow-[0_1.4rem_3.2rem_#0008] ring-1 ring-inset ring-white/15 tab:max-w-[34rem]">
            <img
              src="/maple/about-hero.webp"
              width={1152}
              height={864}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              alt={`Contemporary commercial office building representing ${company.name} in ${company.city}`}
              className="aspect-[4/3] w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#070e18]/90 via-[#070e18]/40 to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[1rem] p-[1.25rem] xs:flex-wrap xs:p-[1rem]">
              <p className="text-[max(13px,0.95rem)] font-medium leading-[1.35] text-white/90">
                {company.name}<br />
                <strong className="text-[max(15px,1.15rem)] text-white">{company.location}</strong>
              </p>
              <div className="flex shrink-0 items-center gap-[0.55rem] rounded-[1rem] bg-[#fdfdfb] px-[0.95rem] py-[0.45rem] font-extrabold leading-[1.2] text-ink shadow-[0_0.4rem_1rem_#08102050]">
                <ShieldCheck className="h-[2.2rem] w-[2rem] stroke-[2.3] text-[#577a12]" aria-hidden="true" />
                <p>
                  <span className="block text-[max(10px,0.74rem)] font-medium text-[#24292e]">
                    {aboutContent.experience.detail}
                  </span>
                  <strong className="text-[max(15px,1.25rem)] leading-[1.15] text-ink">
                    <CountUp value={aboutContent.experience.value} separator="" duration={1.2} />
                  </strong>
                </p>
              </div>
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        id="overview"
        data-reveal
        style={{ backgroundImage: `url(${imageBase}sky-wash.svg)` }}
        className="bg-paper bg-[1.3rem_-0.4rem] bg-[length:17rem_15rem] bg-no-repeat px-[4.4rem] py-[3.2rem] compact:px-[5vw] tab:py-[2.8rem] mob:py-[2.4rem]"
      >
        <div className="grid grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] items-start gap-[2.8rem] compact:gap-[2.2rem] tab:grid-cols-1 tab:gap-[2rem]">
          <div>
            <p className="text-[max(12px,0.95rem)] font-extrabold uppercase leading-[1.4rem] tracking-[0.085rem] text-[#4d6d0d] compact:text-[1.2rem]">
              Who We Are
            </p>
            <h2 className="mt-[0.35rem] text-[clamp(1.85rem,2.6vw,2.5rem)] leading-[1.18] tracking-[-0.02em] text-ink">
              Trusted Advisory Across {company.city} &amp; Beyond
            </h2>
            <p className="mt-[0.95rem] text-[max(14px,1.01rem)] leading-[1.68] text-[#24292e] compact:text-[1.35rem]">
              {aboutDetails}
            </p>

            <ul className="mt-[1.3rem] space-y-[0.7rem]">
              {aboutPoints.map((point) => (
                <li key={point} className="flex items-start gap-[0.75rem]">
                  <CheckCircle2 className="mt-[0.2rem] h-[1.3rem] w-[1.3rem] shrink-0 text-[#577a12] compact:h-[1.65rem] compact:w-[1.65rem]" aria-hidden="true" />
                  <span className="text-[max(14px,0.97rem)] font-semibold leading-[1.5] text-ink compact:text-[1.3rem]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-[1rem] tab:grid-cols-3 mob:grid-cols-1">
            {metrics.map(({ icon: Icon, value, suffix, label }) => (
              <div
                key={label}
                className="flex items-center gap-[1.15rem] rounded-[1.2rem] bg-white p-[1.4rem] shadow-[inset_0_0_0_0.08rem_#d8dee6b3,0_0.4rem_0.9rem_#0810200b] tab:p-[1.25rem]"
              >
                <span className="grid h-[3.2rem] w-[3.2rem] shrink-0 place-items-center rounded-[0.9rem] bg-[#eef5dd] text-[#577a12]">
                  <Icon className="h-[1.5rem] w-[1.5rem]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-[clamp(22px,2rem,32px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink tabular-nums">
                    <CountUp value={value} suffix={suffix} duration={1.2} />
                  </p>
                  <p className="mt-[0.2rem] text-[max(12px,0.88rem)] font-medium leading-[1.35] text-[#3b4450] compact:text-[1.15rem]">
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <FeatureList
          items={benefits}
          className="mt-[2rem] grid grid-cols-3 gap-[1.2rem] mob:grid-cols-1"
          itemClassName="flex items-center gap-[1.1rem] rounded-[1.2rem] bg-white p-[1.35rem] shadow-[inset_0_0_0_0.08rem_#d8dee6b3]"
          iconClassName="h-[2.3rem] w-[2.3rem] shrink-0 stroke-[2.2] text-[#577a12] compact:h-[2.7rem] compact:w-[2.7rem]"
          titleClassName="block text-[max(14px,1rem)] leading-[1.35] text-ink compact:text-[1.28rem]"
          detailClassName="block mt-[0.12rem] text-[max(12px,0.86rem)] leading-[1.4] text-[#3b4450] compact:text-[1.18rem]"
        />
      </section>

      <section
        id="values"
        data-reveal
        className="border-y border-[#e2e7ee] bg-white px-[4.4rem] py-[3.2rem] compact:px-[5vw] tab:py-[2.8rem] mob:py-[2.4rem]"
      >
        <div className="grid grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] items-start gap-[3.6rem] compact:gap-[2.8rem] tab:grid-cols-1 tab:gap-[2.4rem]">
          <div>
            <p className="text-[max(12px,0.95rem)] font-extrabold uppercase leading-[1.4rem] tracking-[0.085rem] text-[#4d6d0d] compact:text-[1.2rem]">
              {whyUsContent.label}
            </p>
            <h2 className="mt-[0.4rem] text-[clamp(1.9rem,2.7vw,2.6rem)] leading-[1.18] tracking-[-0.02em] text-ink">
              {whyUsContent.title}
            </h2>
            <p className="mt-[1.15rem] text-[max(14px,1.02rem)] leading-[1.7] text-[#24292e] compact:text-[1.35rem]">
              {valuesIntro}
            </p>
            <p className="mt-[1.5rem] rounded-r-[1rem] bg-paper px-[1.4rem] py-[1.15rem] text-[max(14px,0.96rem)] font-semibold leading-[1.6] text-ink compact:text-[1.3rem]">
              {valuesSummary}
            </p>
          </div>

          <ol className="divide-y divide-[#e2e7ee] border-y border-[#e2e7ee]">
            {principles.map((principle, index) => (
              <li
                key={principle}
                className="flex items-start gap-[1.3rem] py-[1.25rem]"
              >
                <span className="mt-[0.1rem] shrink-0 font-heading text-[max(14px,1.15rem)] font-extrabold leading-none text-[#4d6d0d] tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-[max(14px,1rem)] font-semibold leading-[1.55] text-ink compact:text-[1.35rem]">
                  {principle}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-[2.6rem]">
          <p className="text-[max(12px,0.92rem)] font-extrabold uppercase leading-[1.4rem] tracking-[0.085rem] text-[#4d6d0d] compact:text-[1.2rem]">
            Why Clients Trust {company.name}
          </p>
          <div className="mt-[1.2rem] grid grid-cols-3 gap-[1.4rem] tab:grid-cols-1">
            {reasons.map(({ title, text }, index) => {
              const Icon = values[index]?.[0]
              return (
                <article
                  key={title}
                  className="rounded-[1.3rem] bg-paper p-[1.8rem] shadow-[inset_0_0_0_0.08rem_#d8dee6b3]"
                >
                  {Icon && (
                    <span className="glass-border liquid-glass mb-[1.1rem] grid h-[2.6rem] w-[2.6rem] place-items-center rounded-full bg-[#a5cd35] p-[0.55rem] text-ink compact:h-[3.4rem] compact:w-[3.4rem] compact:p-[0.7rem]">
                      <Icon className="h-full w-full" aria-hidden="true" />
                    </span>
                  )}
                  <h3 className="text-[max(16px,1.18rem)] leading-[1.3] text-ink">
                    {title}
                  </h3>
                  <p className="mt-[0.65rem] text-[max(14px,0.95rem)] leading-[1.65] text-[#24292e] compact:text-[1.3rem]">
                    {text}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section
        id="story"
        data-reveal
        className="bg-paper px-[4.4rem] py-[3.2rem] compact:px-[5vw] tab:py-[2.8rem] mob:py-[2.4rem]"
      >
        <div className="grid grid-cols-[1fr_1fr_0.78fr] gap-[1.6rem] compact:grid-cols-2 tab:grid-cols-1">
          {storyCards.map(({ id, title, text, Icon }) => (
            <article
              key={id}
              id={id}
              className={`relative overflow-hidden rounded-[1.3rem] p-[2rem] shadow-[inset_0_0_0_0.08rem_#d8dee6b3,0_0.5rem_1rem_#0810200d] compact:last:col-span-full ${id === 'mission' ? 'bg-[#081421] text-white' : 'bg-white text-ink'}`}
            >
              {id === 'mission' && (
                <>
                  <img
                    src={original + 'parallax-1.jpg'}
                    width={1920}
                    height={950}
                    loading="lazy"
                    decoding="async"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#081421]/68 via-[#081421]/58 to-[#081421]/82"
                  />
                </>
              )}
              <Icon
                className={`relative mb-[1rem] h-[2.5rem] w-[2.5rem] ${id === 'mission' ? 'text-lime' : 'text-[#577a12]'}`}
                aria-hidden="true"
              />
              <h2 className="relative mb-[0.9rem] text-[max(18px,1.45rem)] leading-[1.3] compact:text-[1.9rem]">
                {title}
              </h2>
              <p className={`relative text-[max(14px,0.98rem)] leading-[1.68] compact:text-[1.35rem] ${id === 'mission' ? 'text-[#e6edf5]' : 'text-[#24292e]'}`}>
                {text}
              </p>
              {id === 'presence' && (
                <div className="relative mt-[1.6rem] flex flex-wrap items-center gap-[1rem]">
                  <a
                    href="#contact"
                    className="pill glass-border liquid-glass compact:h-[4.4rem] compact:text-[1.3rem]"
                  >
                    Contact Us <ArrowRight />
                  </a>
                  <Link
                    to="/services/"
                    className="inline-flex items-center gap-[0.35rem] text-[max(13px,0.92rem)] font-bold text-[#4d6d0d] transition-colors hover:text-ink compact:text-[1.25rem]"
                  >
                    Explore Services <ArrowRight className="h-[1rem] w-[1rem]" />
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>

        <div id="strengths" className="mt-[2.8rem]">
          <p className="text-[max(12px,0.95rem)] font-extrabold uppercase leading-[1.4rem] tracking-[0.085rem] text-[#4d6d0d] compact:text-[1.2rem]">
            How We Work
          </p>
          <h2 className="mt-[0.35rem] text-[clamp(1.8rem,2.5vw,2.4rem)] leading-[1.2] tracking-[-0.02em] text-ink">
            Our Strengths &amp; Commitment
          </h2>

          <div className="mt-[1.6rem] grid grid-cols-3 gap-[1.6rem] compact:grid-cols-1">
            {strengths.map(({ title, text, score, label }) => (
              <article
                key={title}
                className="flex flex-col rounded-[1.3rem] bg-white p-[2rem] shadow-[inset_0_0_0_0.08rem_#d8dee6b3,0_0.5rem_1rem_#0810200d]"
              >
                <div className="flex items-baseline justify-between gap-[1rem]">
                  <h3 className="text-[max(17px,1.25rem)] leading-[1.3] text-ink">
                    {title}
                  </h3>
                  <span className="shrink-0 font-heading text-[max(14px,1.08rem)] font-extrabold text-[#4d6d0d] tabular-nums">
                    {score}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={label}
                  aria-valuenow={score}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-[0.85rem] h-[0.55rem] w-full overflow-hidden rounded-full bg-[#e6ebf1]"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#7da422] to-[#a9d23e]"
                    style={{ width: `${score}%` }}
                  />
                </div>
                <p className="mt-[1.25rem] text-[max(14px,0.96rem)] leading-[1.68] text-[#24292e] compact:text-[1.35rem]">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Clients />
    </>
  )
}
