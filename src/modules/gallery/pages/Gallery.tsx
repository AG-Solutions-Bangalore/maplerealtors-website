import { useEffect } from 'react'
import { StickyScroll } from '../../../components/ui/StickyScroll'
import { centerGalleryColumn, galleryContent, leftGalleryColumn, rightGalleryColumn } from '../data'

export function Gallery() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <StickyScroll
      title={galleryContent.title}
      subtitle={galleryContent.subtitle}
      leftColumn={leftGalleryColumn}
      centerColumn={centerGalleryColumn}
      rightColumn={rightGalleryColumn}
      footerText={galleryContent.footerText}
    />
  )
}
