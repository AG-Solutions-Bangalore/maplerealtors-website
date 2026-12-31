import { BadgeCheck, ChartNoAxesCombined, FileCheck2, Handshake, ShieldCheck, Sparkles } from 'lucide-react'
import { FaCity, FaTrophy, FaUsers } from 'react-icons/fa6'
import { company } from '../../../constant/company'
import { original } from '../../../constant/images'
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
  image: {
    src: '/maple/why-us-values.webp',
    width: 1248,
    height: 832,
    alt: `Real estate advisors reviewing commercial floor plans and a building model in a ${company.city} office`,
  },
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
