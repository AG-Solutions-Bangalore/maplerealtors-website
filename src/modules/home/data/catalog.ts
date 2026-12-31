import { company } from '../../../constant/company.ts'
import { imageBase, original } from '../../../constant/images.ts'

// In the order of #work. These are visual descriptions, not property names.
// The source uses the same office photograph in positions 6 and 13.
const photos = [
  ['business-centre', 'Glass-fronted business centre', 1080, 734, 560, 380],
  ['office-facade', 'Stone facade with vertical glass panels', 720, 890, 560, 692],
  ['retail-centre', 'Roadside shopping centre', 1599, 1200, 560, 420],
  ['corner-development', 'Corner building with a circular entrance', 1024, 768, 560, 420],
  ['atrium', 'Illuminated glass atrium at dusk', 1280, 934, 560, 408],
  ['interiors', 'Open-plan office interior', 1152, 864, 560, 420],
  ['warehouse', 'Warehouse with loading bays', 1280, 960, 560, 420],
  ['office-building', 'Office building behind street trees', 1200, 1264, 560, 590],
  ['office-complex', 'Glass office complex with landscaped grounds', 1280, 878, 560, 384],
  ['showroom', 'Croma showroom entrance', 1080, 809, 560, 420],
  ['high-rise', 'High-rise building with a glass frontage', 864, 795, 560, 516],
  ['storefronts', 'Street-level retail storefronts', 1024, 768, 560, 420],
  ['workspaces', 'Office workstations and glass partitions', 1152, 864, 560, 420],
  ['office-tower', 'Office tower with a projecting roof', 898, 1163, 560, 726],
  ['hotel', 'Ginger hotel exterior', 740, 1096, 560, 830],
] as const

const recentPhotos = [
  ['babyhug-talview-building', 'Babyhug, Talview and Brigosha building', 1280, 960],
  ['asha-restaurant', 'Asha Restaurant and Sweets storefront', 1280, 720],
  ['starbucks-storefront', 'Starbucks cafe storefront', 1024, 768],
  ['bodycraft-clinic', 'Bodycraft clinic and storefront', 1152, 528],
  ['nava-jyothi-style-up', 'Nava Jyothi building with Style Up store', 1600, 1200],
  ['ownd-storefront', 'OWND retail storefront', 733, 1600],
  ['tasva-showroom', 'Tasva ethnic wear showroom', 960, 1280],
  ['levis-puma-building', "Levi's, Puma and Thalappakatti retail building", 1600, 1200],
  ['archish-ivf', 'Archish IVF building exterior', 1599, 1200],
  ['firstcry-showroom', 'FirstCry multi-storey showroom', 1200, 1600],
  ['firstcry-building', 'FirstCry roadside commercial building', 1200, 1600],
  ['third-wave-coffee-building', 'Third Wave Coffee glass-facade building', 1200, 1600],
  ['firstcry-storefront', 'FirstCry illuminated retail storefront', 1080, 831],
  ['third-wave-coffee-cafe', 'Third Wave Coffee ground-floor cafe', 1600, 718],
  ['ginger-hotel-facade', 'Ginger hotel commercial building', 1080, 1523],
  ['mcdonalds-building', "McDonald's multi-storey building", 1200, 1599],
  ['levis-storefront', "Levi's retail storefront", 543, 756],
] as const

export const projects = [
  ...photos.map(([slug, name, width, height, thumbWidth, thumbHeight], index) => {
    const id = index === 12 ? 6 : index + 1
    return { slug, name, width, height, thumbWidth, thumbHeight, image: original + 'project-' + id + '.jpg', thumb: original + 'thumb-' + id + '.webp' }
  }),
  ...recentPhotos.map(([slug, name, width, height], index) => {
    const url = original + (index + 1) + '.jpeg'
    return { slug, name, width, height, thumbWidth: width, thumbHeight: height, image: url, thumb: url }
  }),
]

export const services = ([
  { name: 'Commercial', image: projects[0].thumb, imageWidth: projects[0].thumbWidth, imageHeight: projects[0].thumbHeight, banner: original + 'banner-1.jpg', caption: 'Comfortable Beautiful Workspaces', summary: 'Retail Space\nOffice Space', items: ['Retail Space', 'Showroom Space', 'Office Space', 'Co-Working', 'Built to Suit', 'Small Industries'] },
  { name: 'Industrial', image: original + 'banner-3.webp', imageWidth: 720, imageHeight: 480, banner: original + 'banner-3.webp', caption: 'More Bigger & Better Logistics Spaces', summary: 'Warehouse\non Rent', items: ['Warehouse on Rent', 'Built to Suit warehouse'] },
  { name: 'Residential', image: original + 'banner-2.webp', imageWidth: 720, imageHeight: 480, banner: original + 'banner-2.webp', caption: 'Luxury Residence Upgrade', summary: 'Apartment on Rent\nCo-Living', items: ['Apartment on Rent', 'Co-Living'] },
  { name: 'Lands', image: imageBase + 'lands.webp', imageWidth: 800, imageHeight: 600, banner: imageBase + 'lands.webp', caption: '', summary: 'Lands for Sale\nLand lease', items: ['Lands for Sale', 'Residential land', 'Commercial land', 'Logistics land', 'Land lease', 'Joint Venture lands'] },
] as const).map(service => ({
  ...service,
  slug: service.name.toLowerCase(),
  title: service.name === 'Lands' ? 'Land Services' : service.name + ' Real Estate',
  description: `${service.name} in ${company.city} with ${company.name}. ${service.items.join(', ')}.`,
}))
