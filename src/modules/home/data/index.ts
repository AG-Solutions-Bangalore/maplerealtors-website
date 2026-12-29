import { BadgeCheck, ChartNoAxesCombined, FileCheck2, Handshake, ShieldCheck, Sparkles } from 'lucide-react'
import { FaCity, FaTrophy, FaUsers } from 'react-icons/fa6'
import { company } from '../../../constant/company'

export const projects = [
  { image: 'business-centre', name: 'Business centre' },
  { image: 'interiors', name: 'Interiors' },
  { image: 'factory', name: 'Factory facade' },
  { image: 'warehouse', name: 'Warehouse' },
  { image: 'atrium', name: 'Glass atrium' },
  { image: 'corner-development', name: 'Corner development' },
  { image: 'office-complex', name: 'Office complex' },
]

export const services = [
  {
    name: 'Commercial', image: 'commercial',
    summary: 'Modern spaces for\nyour business growth.',
    detail: 'Tell us your team size, preferred neighbourhood and budget. We’ll help you compare offices and retail spaces by layout, access and room to grow.',
  },
  {
    name: 'Industrial', image: 'industrial',
    summary: 'Smart industrial spaces\nfor a productive tomorrow.',
    detail: 'Looking for a warehouse or production facility? We’ll narrow the search by floor area, power needs, truck access and proximity to your suppliers.',
  },
  {
    name: 'Lands', image: 'lands',
    summary: 'Prime lands for a\nbrighter future.',
    detail: 'Share your preferred location, plot size and intended use. We’ll help you compare available parcels, road access and the surrounding development.',
  },
]

export const team = [
  { image: 'jayasurya', name: company.founder, role: 'Founder & CEO', focus: 'Investment strategy and property selection' },
  { image: 'priya', name: 'Priya Nair', role: 'Head – Operations', focus: 'Site visits and transaction coordination' },
  { image: 'arjun', name: 'Arjun Mehta', role: 'Head – Sales', focus: 'Property enquiries and project shortlists' },
]

export const benefits = [
  [Handshake, 'Expert Guidance', 'Professional advice at every step'],
  [ShieldCheck, 'Trusted Partner', 'Building long-term relationships'],
  [ChartNoAxesCombined, 'Value Focused', 'Maximizing your investment'],
] as const

export const values = [
  [BadgeCheck, 'Credibility', 'Built on trust'],
  [FileCheck2, 'Transparent', 'Clear & honest deals'],
  [Sparkles, 'Customized', 'Solutions for you'],
] as const

export const metrics = [
  { icon: FaCity, value: 130, suffix: '+', label: 'Projects Completed' },
  { icon: FaUsers, value: 500, suffix: '+', label: 'Happy Clients' },
  { icon: FaTrophy, value: 200, suffix: '+', label: 'Years of Combined Experience' },
] as const

export const reviews = [
  { name: 'Rohit Sharma', role: 'Business Owner', quote: 'Maple Realtors helped us find the perfect commercial space. Their professionalism and support were outstanding!' },
  // Replace the two clearly labelled examples with approved client testimonials.
  { name: 'Sample review', role: 'Industrial property', quote: 'The team checked access for our delivery trucks before we visited. That saved us a second round of site visits.' },
  { name: 'Sample review', role: 'Land investment', quote: 'We compared three plots on the same day. Seeing the access roads and nearby development made the choice much easier.' },
]

export const heroContent = {
  image: '/maple/villa-hero.webp',
  badge: { label: 'Trusted by', value: 500, suffix: '+', unit: 'Clients' },
  eyebrow: 'Real Estate Redefined',
  cta: { label: 'Explore Projects', href: '#projects' },
  watch: { label: 'Watch Video', to: '/video' },
  scrollLabel: 'Scroll Down',
}

export const aboutContent = {
  label: `About ${company.name}`,
  title: 'Your Vision, Our Expertise',
  image: { src: '/maple/offices.webp', alt: 'Glass office towers' },
  filmAriaLabel: 'Play property showcase',
  experience: { value: 15, suffix: '+', unit: 'Years', detail: 'of Experience' },
  cta: { label: 'Know More', to: '/about' },
}

export const servicesContent = {
  label: 'Our Services',
  cta: { label: 'Explore Services', to: '/services' },
}

export const projectsContent = {
  label: 'Our Projects',
  cta: { label: 'View All Projects', to: '/gallery' },
}

export const whyUsContent = {
  label: 'Why Choose Us',
  title: 'Your Trusted Real Estate Partner',
  image: { src: '/maple/model.webp', alt: 'Architectural model of a commercial building' },
}

export const clients = [
  { src: '/maple/clients/client1.webp', alt: 'Redifice Developers' },
  { src: '/maple/clients/client2.webp', alt: 'Amway' },
  { src: '/maple/clients/client3.webp', alt: 'Starbucks' },
  { src: '/maple/clients/client4.webp', alt: 'Croma', bgClassName: 'bg-[#0E5F56]', paddingClassName: 'p-[0.55rem]' },
  { src: '/maple/clients/client5.webp', alt: 'Hotel Ginger — A Tata Enterprise', bgClassName: 'bg-[#EF3830]', paddingClassName: 'p-[0.55rem]' },
  { src: '/maple/clients/client6.webp', alt: 'Barista Coffee' },
  { src: '/maple/clients/client7.webp', alt: 'IndiQube' },
  { src: '/maple/clients/client8.webp', alt: 'HM Group' },
  { src: '/maple/clients/client9.webp', alt: 'Salarpuria Sattva' },
  { src: '/maple/clients/client10.webp', alt: 'Embassy' },
  { src: '/maple/clients/client11.webp', alt: 'Anritsu' },
] as const

export const clientsContent = {
  label: 'Trusted Partners',
  titlePrefix: 'Our',
  titleAccent: 'Clients',
  subtitle: 'Leading brands, developers and enterprises we’ve partnered with across Bengaluru.',
}

export const teamContent = {
  label: 'Our Team',
  title: 'Meet Our Experts',
  cta: { label: 'Our Team', to: '/team' },
  contactBanner: {
    cta: { label: 'Contact Us', to: '/contact' },
  },
}

export const panelContent = {
  about: {
    title: 'Your Vision, Our Expertise',
    paragraphs: [
      `Since ${company.since}, ${company.name} has helped clients find commercial spaces, industrial properties and land in Bengaluru.`,
      'Tell us what you need, your preferred location and your timeline. We’ll help you shortlist properties and arrange a site visit with our team.',
    ],
  },

  video: {
    title: 'Property showcase',
    src: '/maple/showcase.mp4',
    ariaLabel: `Silent slideshow of six ${company.name} projects`,
  },
  contact: {
    title: 'Let’s Find Your Perfect Space',
    description: 'Call, email or send us your preferred location, property type and budget.',
    ctaLabel: 'Chat on WhatsApp',
  },
  share: {
    description: `Share the ${company.name} homepage or download the property showcase for your post.`,
    downloadHref: '/maple/showcase.mp4',
    downloadName: 'Maple-Realtors.mp4',
    downloadLabel: 'Download video',
    copiedMessage: 'Link copied',
    fallbackMessage: 'Select and copy the link above.',
  },
  defaultCta: { label: 'Get in Touch', to: '/contact' },
}
