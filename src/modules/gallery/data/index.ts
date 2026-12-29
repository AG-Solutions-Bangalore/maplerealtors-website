import { company } from '../../../constant/company'
import type { StickyGalleryItem } from '../../../components/ui/StickyScroll'

export const galleryContent = {
  title: `${company.name} Gallery`,
  subtitle: 'Commercial spaces, industrial facilities and prime lands — scroll to explore.',
  footerText: company.name,
}

export const leftGalleryColumn: readonly StickyGalleryItem[] = [
  { src: '/maple/business-centre.webp', alt: 'Business centre', to: '/projects/business-centre' },
  { src: '/maple/interiors.webp', alt: 'Commercial interiors', to: '/projects/interiors' },
  { src: '/maple/factory.webp', alt: 'Factory facade', to: '/projects/factory' },
  { src: '/maple/warehouse.webp', alt: 'Industrial warehouse', to: '/projects/warehouse' },
]

export const centerGalleryColumn: readonly StickyGalleryItem[] = [
  { src: '/maple/villa-hero.webp', alt: 'Architectural dusk showcase', imgClassName: 'object-[50%_42%]' },
  { src: '/maple/commercial.webp', alt: 'Commercial spaces', to: '/services/commercial' },
  { src: '/maple/industrial.webp', alt: 'Industrial facilities', to: '/services/industrial' },
  { src: '/maple/lands.webp', alt: 'Prime land parcels', to: '/services/lands' },
]

export const rightGalleryColumn: readonly StickyGalleryItem[] = [
  { src: '/maple/atrium.webp', alt: 'Glass atrium', to: '/projects/atrium' },
  { src: '/maple/corner-development.webp', alt: 'Corner development', to: '/projects/corner-development' },
  { src: '/maple/office-complex.webp', alt: 'Office complex', to: '/projects/office-complex' },
  { src: '/maple/skyline.webp', alt: 'Urban commercial skyline' },
]
