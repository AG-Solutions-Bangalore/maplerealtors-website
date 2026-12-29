import { useEffect } from 'react'
import { StickyScroll } from '../../../components/ui/StickyScroll'
import { centerGalleryColumn, galleryContent, leftGalleryColumn, rightGalleryColumn } from '../data'

export type GalleryProps = {
  id?: string
  embedded?: boolean
}

export function Gallery({ id, embedded = false }: GalleryProps) {
  useEffect(() => {
    if (!embedded) window.scrollTo(0, 0)
  }, [embedded])

  return (
    <StickyScroll
      id={id}
      
      headingAs={embedded ? 'h2' : 'h1'}
      embedded={embedded}
      title={galleryContent.title}
      subtitle={galleryContent.subtitle}
      leftColumn={leftGalleryColumn}
      centerColumn={centerGalleryColumn}
      rightColumn={rightGalleryColumn}
      footerText={galleryContent.footerText}
    />
  )
}
