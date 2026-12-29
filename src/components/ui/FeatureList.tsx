import type { ElementType } from 'react'

type Feature = readonly [icon: ElementType, title: string, detail: string]

type FeatureListProps = {
  items: readonly Feature[]
  className: string
  itemClassName?: string | ((index: number) => string)
  iconClassName?: string
  titleClassName?: string
  detailClassName?: string
}

export function FeatureList({
  items,
  className,
  itemClassName,
  iconClassName,
  titleClassName,
  detailClassName,
}: FeatureListProps) {
  return (
    <ul className={className}>
      {items.map(([Icon, title, detail], index) => {
        const liClass = typeof itemClassName === 'function' ? itemClassName(index) : itemClassName
        return (
          <li key={title} className={liClass}>
            <Icon className={iconClassName} aria-hidden="true" />
            <div>
              <strong className={titleClassName}>{title}</strong>
              <span className={detailClassName}>{detail}</span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
