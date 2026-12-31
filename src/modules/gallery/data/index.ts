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

export const leftGalleryColumn = [15, 18, 21, 23, 25, 27, 29, 0, 2, 4, 6, 8, 10, 12].map(i => gallery[i])
export const centerGalleryColumn = [17, 16, 19, 22].map(i => gallery[i])
export const rightGalleryColumn = [20, 24, 26, 28, 30, 31, 1, 3, 5, 7, 9, 11, 13, 14].map(i => gallery[i])
