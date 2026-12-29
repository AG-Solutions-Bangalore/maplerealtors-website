import type { ElementType } from 'react'

type Feature = readonly [icon: ElementType, title: string, detail: string]

export function FeatureList({ items, className }: { items: readonly Feature[]; className: string }) {
  return (
    <ul className={className}>
      {items.map(([Icon, title, detail]) => (
        <li key={title}>
          <Icon aria-hidden="true" />
          <div><strong>{title}</strong><span>{detail}</span></div>
        </li>
      ))}
    </ul>
  )
}
