import { BadgeCheck, ChartNoAxesCombined, FileCheck2, Handshake, ShieldCheck, Sparkles } from 'lucide-react'
import { FaCity, FaTrophy, FaUsers } from 'react-icons/fa6'
import { company } from '../../../constant/company'
import { aboutImages, original } from '../../../constant/images'
import { projects, services } from './catalog'
import { reasons, strengths } from './content'

export { projects, services }
export { clients } from './content'

export const featuredProjects = [17, 16, 15, 19, 22, 23, 27].map(i => projects[i])

export const benefits = [
  [Handshake, 'Market analysis', 'Research and insights'],
  [ShieldCheck, 'Business ethics', 'Trust and transparency'],
  [ChartNoAxesCombined, 'Lease management', 'Property evaluation'],
] as const

export const values = [
  [BadgeCheck, reasons[0].title, 'High standards'],
  [FileCheck2, reasons[1].title, 'Honest advice'],
  [Sparkles, reasons[2].title, 'Client focused'],
] as const

export const metrics = [
  { icon: FaCity, value: 130, suffix: '+', label: 'Upgrade To Bigger Places' },
  { icon: FaTrophy, value: 100, suffix: '+', label: 'Perfect & Good Dealing' },
  { icon: FaUsers, value: 200, suffix: '+', label: 'Satisfied Customers' },
] as const

export const team = strengths

export const heroContent = {
  slides: [
    {
      image: original + 'hero.webp',
      width: 1080,
      height: 788,
      alt: projects[4].name,
      titleTop: 'Comfortable',
      titleAccent: 'Beautiful Workspaces',
      subtitle: `Commercial, industrial, residential and land\nReal estate advisory services since ${company.since}.`,
      brighten: false,
    },
    {
      image: original + 'banner-2.jpg',
      width: 1920,
      height: 1280,
      alt: 'Luxury residential apartment living room',
      titleTop: 'Luxury',
      titleAccent: 'Apartments',
      subtitle: `Apartments for rent and co-living spaces\ncurated across ${company.city}.`,
      brighten: true,
    },
    {
      image: original + 'banner-3.jpg',
      width: 1920,
      height: 1280,
      alt: 'Logistics warehouse with loading bays',
      titleTop: 'Flexible',
      titleAccent: 'Warehouse Space',
      subtitle: `Warehouses for rent and built-to-suit\nindustrial facilities in ${company.city}.`,
      brighten: true,
    },

  ],
  badge: { label: 'Satisfied Customers', value: metrics[2].value, suffix: '+' },
  eyebrow: company.location,
  cta: { label: 'Explore Projects', href: '#projects' },
  gallery: { label: 'Gallery', to: '/gallery/' },
  scrollLabel: 'Scroll Down',
}

export const aboutContent = {
  label: `About ${company.name}`,
  title: 'Real Estate Advisory Services',
  image: { src: projects[8].thumb, alt: projects[8].name },
  imageLabel: 'View project photo',
  experience: { value: company.since, detail: 'In real estate since' },
  cta: { label: 'Read More', to: '/about/' },
}

export const servicesContent = {
  label: 'Our Services',
  cta: { label: 'Explore Services', to: '/services/' },
}

export const projectsContent = {
  label: 'Recent Work',
  cta: { label: 'View All Projects', to: '/gallery/' },
}

export const whyUsContent = {
  label: 'Why Choose Us',
  title: 'Our Values',
  images: [
    { src: aboutImages + '1.jpeg', width: 1599, height: 733, alt: `${company.name} office workstations with balcony view`, position: 'object-center' },
    { src: aboutImages + '2.jpeg', width: 1599, height: 733, alt: `${company.name} meeting room with yellow accent wall`, position: 'object-center' },
    { src: aboutImages + '3.jpeg', width: 1599, height: 733, alt: `${company.name} office reception and logo wall`, position: 'object-left' },
    { src: aboutImages + '4.jpeg', width: 1599, height: 733, alt: `${company.name} conference table with greenery wall`, position: 'object-center' },
    { src: aboutImages + '5.jpeg', width: 1599, height: 733, alt: `${company.name} office interior and entrance view`, position: 'object-right' },
    { src: aboutImages + '6.jpeg', width: 1599, height: 733, alt: `${company.name} client discussion table`, position: 'object-center' },
    { src: aboutImages + '7.jpeg', width: 1599, height: 733, alt: `${company.name} advisory team workspace`, position: 'object-center' },
  ],
}

export const clientsContent = {
  titlePrefix: 'Our',
  titleAccent: 'Clients',
}



export const panelContent = {
  share: {
    description: `Share the ${company.name} homepage.`,
    copiedMessage: 'Link copied',
    fallbackMessage: 'Select and copy the link above.',
  },
  defaultCta: { label: 'Get in Touch', to: '/#contact' },
}
