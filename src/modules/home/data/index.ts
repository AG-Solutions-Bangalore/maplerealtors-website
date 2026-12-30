import { BadgeCheck, ChartNoAxesCombined, FileCheck2, Handshake, ShieldCheck, Sparkles } from 'lucide-react'
import { FaCity, FaTrophy, FaUsers } from 'react-icons/fa6'
import { company } from '../../../constant/company'
import { original, projects, services } from './catalog'
import { reasons, strengths } from './content'

export { projects, services }
export { clients } from './content'

export const featuredProjects = [8, 5, 6, 0, 9, 3, 13].map(i => projects[i])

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
  image: original + 'hero.webp',
  alt: projects[4].name,
  slides: [
    {
      image: original + 'hero.webp',
      width: 1080,
      height: 788,
      alt: projects[4].name,
      titleTop: 'Comfortable',
      titleAccent: 'Beautiful Workspaces',
      subtitle: `Commercial, Industrial, Residential and Lands\nReal estate advisory services since ${company.since}.`,
      brighten: false,
    },
    {
      image: original + 'banner-2.jpg',
      width: 1920,
      height: 1280,
      alt: 'Luxury residential apartment living room',
      titleTop: 'Luxury',
      titleAccent: 'Residence Upgrade',
      subtitle: `Apartments on rent and co-living spaces\ncurated across ${company.city}.`,
      brighten: true,
    },
    {
      image: original + 'banner-3.jpg',
      width: 1920,
      height: 1280,
      alt: 'Logistics warehouse with loading bays',
      titleTop: 'More Bigger &',
      titleAccent: 'Better Logistics Spaces',
      subtitle: `Warehouses on rent and built-to-suit\nindustrial facilities in ${company.city}.`,
      brighten: true,
    },
    {
      image: original + 'banner-1.jpg',
      width: 1920,
      height: 1280,
      alt: 'Modern open-plan commercial office interior',
      titleTop: 'Modern',
      titleAccent: 'Commercial Interiors',
      subtitle: `Retail, showroom, office and co-working\nadvisory services since ${company.since}.`,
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
  cta: { label: 'About Us', to: '/about/' },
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
  image: { src: original + 'about.jpg', alt: company.founder },
}

export const clientsContent = {
  titlePrefix: 'Our',
  titleAccent: 'Clients',
}

export const teamContent = {
  label: 'Our Team',
  title: 'Our Strengths, Follow & Role',
  cta: { label: 'Our Team', to: '/team/' },
  contactBanner: {
    cta: { label: 'Contact Us', to: '#contact' },
  },
}

export const panelContent = {
  contact: {
    title: 'Let’s Get In Touch',
    description: company.address,
    ctaLabel: 'Chat on WhatsApp',
  },
  share: {
    description: `Share the ${company.name} homepage.`,
    copiedMessage: 'Link copied',
    fallbackMessage: 'Select and copy the link above.',
  },
  defaultCta: { label: 'Get in Touch', to: '/#contact' },
}
