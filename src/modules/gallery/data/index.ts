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
]

export const centerGalleryColumn: readonly StickyGalleryItem[] = [
  { src: '/maple/villa-hero.jpg', alt: 'Architectural dusk showcase', imgClassName: 'object-[50%_42%]' },
  { src: '/maple/commercial.png', alt: 'Commercial spaces', to: '/services/commercial', imgClassName: 'object-top' },
  { src: '/maple/industrial.png', alt: 'Industrial facilities', to: '/services/industrial', imgClassName: 'object-top' },
  { src: '/maple/lands.png', alt: 'Prime land parcels', to: '/services/lands', imgClassName: 'object-top' },
]

export const rightGalleryColumn: readonly StickyGalleryItem[] = [
  { src: '/maple/atrium.png', alt: 'Glass atrium', to: '/projects/atrium' },
  { src: '/maple/corner-development.png', alt: 'Corner development', to: '/projects/corner-development' },
  { src: '/maple/office-complex.png', alt: 'Office complex', to: '/projects/office-complex' },
  { src: '/maple/skyline.png', alt: 'Urban commercial skyline', imgClassName: 'object-right' },
]
