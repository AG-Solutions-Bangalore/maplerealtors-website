import { BadgeCheck, ChartNoAxesCombined, FileCheck2, Handshake, ShieldCheck, Sparkles } from 'lucide-react'
import { FaCity, FaTrophy, FaUsers } from 'react-icons/fa6'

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
  { image: 'jayasurya', name: 'Jayasurya H', role: 'Founder & CEO', focus: 'Investment strategy and property selection' },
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
  [FaCity, '130+', 'Projects Completed'],
  [FaUsers, '500+', 'Happy Clients'],
  [FaTrophy, '200+', 'Years of Combined Experience'],
] as const

export const reviews = [
  { name: 'Rohit Sharma', role: 'Business Owner', quote: 'Maple Realtors helped us find the perfect commercial space. Their professionalism and support were outstanding!' },
  // Replace the two clearly labelled examples with approved client testimonials.
  { name: 'Sample review', role: 'Industrial property', quote: 'The team checked access for our delivery trucks before we visited. That saved us a second round of site visits.' },
  { name: 'Sample review', role: 'Land investment', quote: 'We compared three plots on the same day. Seeing the access roads and nearby development made the choice much easier.' },
]
