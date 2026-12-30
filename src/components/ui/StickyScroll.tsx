import { forwardRef } from 'react'
import { Link } from 'react-router'

export type StickyGalleryItem = {
  src: string
  alt: string
  to?: string
  width?: number
  height?: number
  imgClassName?: string
}

export type StickyScrollProps = {
  id?: string
  eyebrow?: string
  headingAs?: 'h1' | 'h2'
  embedded?: boolean
  title: string
  subtitle?: string
  leftColumn: readonly StickyGalleryItem[]
  centerColumn: readonly StickyGalleryItem[]
  rightColumn: readonly StickyGalleryItem[]
  footerText: string
  className?: string
}

function GalleryCard({
  item,
  className,
  showLabel = false,
  priority = false,
}: {
  item: StickyGalleryItem
  className: string
  showLabel?: boolean
  priority?: boolean
}) {
  const image = (
    <img
      src={item.src}
      alt={item.alt}
      width={item.width}
      height={item.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={`h-full w-full scale-[1.04] object-cover transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.08] ${item.imgClassName ?? ''}`}
    />
  )

  const overlay = showLabel && (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-[#070e18c9] via-[#070e1840] to-transparent p-[0.9rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
    >
      <span className="line-clamp-3 break-words rounded-[0.75rem] bg-[#09121dcc] px-[0.9rem] py-[0.3rem] text-[max(12px,0.8rem)] font-semibold leading-snug text-white ring-1 ring-white/20 backdrop-blur-sm tab:text-[1.2rem]">
        {item.alt}
      </span>
    </span>
  )

  return (
    <figure
      className={`group relative w-full overflow-hidden rounded-[1.3rem] bg-[#0b1522] shadow-[0_0.5rem_1.5rem_#0006] ring-1 ring-inset ring-white/15 transition-[transform,box-shadow] duration-200 ease-[var(--ease-out)] hover:-translate-y-[0.15rem] hover:ring-[#a9d23e]/60 active:scale-[0.98] mob:rounded-[1rem] ${className}`}
    >
      {item.to ? (
        <Link to={item.to} aria-label={item.alt} className="block h-full w-full">
          {image}
          {overlay}
        </Link>
      ) : (
        <>
          {image}
          {overlay}
        </>
      )}
    </figure>
  )
}

function isPortrait(item: StickyGalleryItem) {
  return Boolean(item.width && item.height && item.height > item.width)
}

function rowMobileAspect(items: readonly StickyGalleryItem[], index: number) {
  const start = index - (index % 2)
  const pair = items.slice(start, start + 2)
  return pair.some(isPortrait) ? 'mob:aspect-[1.15]' : 'mob:aspect-[1.45]'
}

export const StickyScroll = forwardRef<HTMLDivElement, StickyScrollProps>(
  (
    {
      id,
      eyebrow,
      headingAs = 'h1',
      embedded = false,
      title,
      subtitle,
      leftColumn,
      centerColumn,
      rightColumn,
      footerText,
      className = '',
    },
    ref,
  ) => {
    const Heading = headingAs
    const [featured, ...secondary] = centerColumn
    const secondaryGridCols =
      secondary.length === 1
        ? 'grid-cols-1'
        : secondary.length === 2
          ? 'grid-cols-2'
          : 'grid-cols-3'

    return (
      <section
        id={id}
        ref={ref}
        className={`relative bg-[linear-gradient(180deg,#09121d_0%,#0b1420_55%,#0e1720_100%)] px-[4.4rem] pb-[2.6rem] text-white tab:px-[5vw] mob:pb-[2rem] ${embedded ? 'pt-[2.2rem] mob:pt-[1.6rem]' : 'pt-[7.6rem] tab:pt-[9.6rem] mob:pt-[9.2rem]'} ${className}`}
      >
        <div className="relative overflow-clip rounded-[2.2rem] tab:rounded-[1.8rem] mob:rounded-[1.4rem]">
          <div className="relative mx-auto max-w-[46rem] overflow-hidden rounded-[1.6rem] px-[1.5rem] pb-[2.2rem] pt-[1rem] text-center mob:pb-[1.6rem] mob:pt-[0.6rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:3.2rem_3.2rem] [mask-image:radial-gradient(ellipse_75%_80%_at_50%_30%,#000_35%,transparent_100%)]"
            />
            {eyebrow && (
              <p className="relative text-[0.95rem] font-extrabold uppercase leading-[1.4rem] tracking-[0.06em] text-[#c7e75a] tab:text-[1.2rem] tab:tracking-[0.08em]">
                {eyebrow}
              </p>
            )}
            <Heading
              className={`relative mt-[0.35rem] font-extrabold tracking-[-0.02em] text-white ${embedded ? 'text-[2.1rem] leading-[1.2] tab:text-[clamp(2.2rem,3.6vw,3rem)] mob:text-[2rem]' : 'text-[3.1rem] leading-[1.15] tab:text-[2.6rem] mob:text-[2.15rem]'}`}
            >
              {title}
            </Heading>
            {subtitle && (
              <p className="relative mt-[0.6rem] text-[0.96rem] font-medium leading-[1.5] text-[#c7d1dc] tab:text-[1.25rem] mob:text-[1.15rem]">
                {subtitle}
              </p>
            )}
          </div>

          <div className="grid grid-cols-[18.5rem_minmax(0,1fr)_18.5rem] items-start gap-[1.2rem] tab:grid-cols-[1fr_1.9fr_1fr] tab:gap-[1rem] mob:grid-cols-1 mob:gap-[0.9rem]">
            <div className="grid gap-[1rem] tab:gap-[0.9rem] mob:order-2 mob:grid-cols-2 mob:gap-[0.75rem]">
              {leftColumn.map((item, i) => (
                <GalleryCard
                  key={item.src + item.alt}
                  item={item}
                  className={`h-[10.8rem] tab:h-[10.2rem] mob:h-auto ${rowMobileAspect(leftColumn, i)}`}
                  showLabel
                />
              ))}
            </div>

            {featured && (
              <div className="sticky top-[2rem] grid gap-[1rem] tab:top-[1.6rem] tab:gap-[0.9rem] mob:static mob:order-1 mob:gap-[0.75rem]">
                <GalleryCard
                  item={featured}
                  className={`h-[21rem] tab:h-[19rem] mob:h-auto ${isPortrait(featured) ? 'mob:aspect-[1.15]' : 'mob:aspect-[1.6]'}`}
                  showLabel
                  priority={!embedded}
                />
                {secondary.length > 0 && (
                  <div className={`grid gap-[1rem] tab:gap-[0.8rem] mob:gap-[0.65rem] ${secondaryGridCols}`}>
                    {secondary.map((item) => (
                      <GalleryCard
                        key={item.src + item.alt}
                        item={item}
                        className={`h-[10.8rem] tab:h-[10rem] mob:h-auto ${secondary.some(isPortrait) ? 'mob:aspect-[1.15]' : 'mob:aspect-[1.5]'}`}
                        showLabel
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="grid gap-[1rem] tab:gap-[0.9rem] mob:order-3 mob:grid-cols-2 mob:gap-[0.75rem]">
              {rightColumn.map((item, i) => (
                <GalleryCard
                  key={item.src + item.alt}
                  item={item}
                  className={`h-[10.8rem] tab:h-[10.2rem] mob:h-auto ${rowMobileAspect(rightColumn, i)}`}
                  showLabel
                />
              ))}
            </div>
          </div>

          <p
            aria-hidden="true"
            className="select-none bg-gradient-to-b from-white/25 to-white/5 bg-clip-text pt-[2rem] text-center text-[clamp(1.6rem,3.8vw,3.4rem)] font-extrabold uppercase leading-none tracking-[0.18em] text-transparent mob:pt-[1.6rem] mob:tracking-[0.12em]"
          >
            {footerText}
          </p>
        </div>
      </section>
    )
  },
)

StickyScroll.displayName = 'StickyScroll'
