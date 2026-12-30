import { company } from '../../../constant/company'
import type { StickyGalleryItem } from '../../../components/ui/StickyScroll'
import { original } from '../../../constant/images'
import { projects } from '../../home/data/catalog'

export const galleryContent = {
  title: `${company.name} Gallery`,
  subtitle: 'Recent Projects · See Our Amazing Work',
  footerText: company.name,
}

const gallery: StickyGalleryItem[] = projects.map(({ name, slug, thumb, thumbWidth, thumbHeight }) => {
  const isAtrium = slug === 'atrium'
  return {
    src: isAtrium ? original + 'hero.webp' : thumb,
    alt: name,
    to: `/projects/${slug}/`,
    width: isAtrium ? 1080 : thumbWidth,
    height: isAtrium ? 788 : thumbHeight,
  }
})

export const leftGalleryColumn = gallery.slice(0, 4).concat(gallery[13], gallery[14])
export const centerGalleryColumn = [gallery[4], gallery[5], gallery[6]]
export const rightGalleryColumn = gallery.slice(7, 13)
