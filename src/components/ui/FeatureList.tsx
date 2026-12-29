import type { ElementType, ReactNode } from 'react'

type Feature = readonly [icon: ElementType, title: ReactNode, detail: ReactNode]

type FeatureListProps = {
  items: readonly Feature[]
  className: string
  itemClassName?: string | ((index: number) => string)
  iconClassName?: string
  iconWrapperClassName?: string
  titleClassName?: string
  detailClassName?: string
}

export function FeatureList({
  items,
  className,
  itemClassName,
  iconClassName,
  iconWrapperClassName,
  titleClassName,
  detailClassName,
}: FeatureListProps) {
  return (
    <ul className={className}>
      {items.map(([Icon, title, detail], index) => {
        const liClass = typeof itemClassName === 'function' ? itemClassName(index) : itemClassName
        const icon = <Icon className={iconClassName} aria-hidden="true" />
        return (
          <li key={typeof title === 'string' ? title : index} className={liClass}>
            {iconWrapperClassName ? <span className={iconWrapperClassName}>{icon}</span> : icon}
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
