import { company } from '../../../constant/company'
import type { StickyGalleryItem } from '../../../components/ui/StickyScroll'

export const galleryContent = {
  title: `${company.name} Gallery`,
  subtitle: 'Commercial spaces, industrial facilities and prime lands — scroll to explore.',
  footerText: company.name,
}

export const leftGalleryColumn: readonly StickyGalleryItem[] = [
  { src: '/maple/business-centre.png', alt: 'Business centre', to: '/projects/business-centre' },
  { src: '/maple/interiors.png', alt: 'Commercial interiors', to: '/projects/interiors' },
  { src: '/maple/factory.png', alt: 'Factory facade', to: '/projects/factory' },
  { src: '/maple/warehouse.png', alt: 'Industrial warehouse', to: '/projects/warehouse' },
  { src: '/maple/atrium.png', alt: 'Glass atrium', to: '/projects/atrium' },
]

export const centerGalleryColumn: readonly StickyGalleryItem[] = [
  { src: '/maple/villa-hero.jpg', alt: 'Architectural dusk showcase' },
  { src: '/maple/commercial.png', alt: 'Commercial spaces', to: '/services/commercial' },
  { src: '/maple/industrial.png', alt: 'Industrial facilities', to: '/services/industrial' },
]

export const rightGalleryColumn: readonly StickyGalleryItem[] = [
  { src: '/maple/corner-development.png', alt: 'Corner development', to: '/projects/corner-development' },
  { src: '/maple/office-complex.png', alt: 'Office complex', to: '/projects/office-complex' },
  { src: '/maple/offices.png', alt: 'Glass office towers' },
  { src: '/maple/lands.png', alt: 'Prime land parcels', to: '/services/lands' },
  { src: '/maple/skyline.png', alt: 'Urban commercial skyline' },
]
