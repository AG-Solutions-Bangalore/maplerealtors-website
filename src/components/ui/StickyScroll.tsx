import { forwardRef } from 'react'
import { Link } from 'react-router'

export type StickyGalleryItem = {
  src: string
  alt: string
  to?: string
}

export type StickyScrollProps = {
  title: string
  subtitle?: string
  leftColumn: readonly StickyGalleryItem[]
  centerColumn: readonly StickyGalleryItem[]
  rightColumn: readonly StickyGalleryItem[]
  footerText: string
  className?: string
}

function GalleryCard({ item, className }: { item: StickyGalleryItem; className: string }) {
  const image = (
    <img
      src={item.src}
      alt={item.alt}
      className="h-full w-full align-bottom object-cover rounded-md transition-transform duration-300 group-hover:scale-[1.03]"
    />
  )

  return (
    <figure className={`group w-full overflow-hidden rounded-md ${className}`}>
      {item.to ? (
        <Link to={item.to} aria-label={item.alt} className="block h-full w-full">
          {image}
        </Link>
      ) : (
        image
      )}
    </figure>
  )
}

export const StickyScroll = forwardRef<HTMLDivElement, StickyScrollProps>(
  ({ title, subtitle, leftColumn, centerColumn, rightColumn, footerText, className = '' }, ref) => {
    return (
      <div className={`bg-black ${className}`} ref={ref}>
        <div className="relative">
          <section className="sticky top-0 grid h-screen w-full place-content-center bg-slate-950 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
            />
            <div className="relative z-10 px-[2rem] text-center">
              <h1 className="text-[4.8rem] font-semibold leading-[1.15] tracking-tight tab:text-[4rem] mob:text-[3rem]">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-[1.4rem] text-[1.4rem] font-medium text-slate-300 mob:text-[1.25rem]">
                  {subtitle}
                </p>
              )}
            </div>
          </section>
        </div>

        <section className="relative w-full bg-slate-950 text-white">
          <div className="grid grid-cols-12 gap-[0.5rem] px-[0.5rem]">
            <div className="col-span-4 grid gap-[0.5rem] mob:col-span-6">
              {leftColumn.map((item) => (
                <GalleryCard key={item.src + item.alt} item={item} className="h-[24rem] mob:h-[18rem]" />
              ))}
            </div>

            <div className="sticky top-0 col-span-4 grid h-screen w-full grid-rows-3 gap-[0.5rem] mob:hidden">
              {centerColumn.slice(0, 3).map((item) => (
                <GalleryCard key={item.src + item.alt} item={item} className="h-full" />
              ))}
            </div>

            <div className="col-span-4 grid gap-[0.5rem] mob:col-span-6">
              {rightColumn.map((item) => (
                <GalleryCard key={item.src + item.alt} item={item} className="h-[24rem] mob:h-[18rem]" />
              ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-slate-950 pt-[6rem]">
          <p
            aria-hidden="true"
            className="translate-y-[1.8rem] bg-gradient-to-r from-gray-400 to-gray-800 bg-clip-text text-center text-[10vw] font-semibold uppercase leading-none text-transparent transition-all ease-linear"
          >
            {footerText}
          </p>
          <div className="relative z-10 grid h-[10rem] place-content-center rounded-tl-full rounded-tr-full bg-[#0e1720] mob:h-[7rem]" />
        </section>
      </div>
    )
  },
)

StickyScroll.displayName = 'StickyScroll'
