// Single source of truth for Maple Realtors company details
// Extracted from http://maplerealtors.com/
export const company = {
  name: 'Maple Realtors',
  founder: 'Rajesh Agarwal',
  since: 2010,
  phone: '+91 87929 79430',
  officePhone: '080 43028478',
  email: 'info@maplerealtors.in',
  city: 'Bengaluru',
  region: 'Karnataka',
  postalCode: '560024',
  country: 'IN',
  location: 'Bengaluru, Karnataka',
  address: '#2, First Floor, Opp. CBI Office, 10th Cross, CBI Road, Ganganagar, RT Nagar, Bangalore - 560024',
  mapQuery: '1-5, 10th Cross Rd, Lakshmayya Layout, Vishveshvaraiah Nagar, Ganganagar, Bengaluru, Karnataka 560032',
  website: 'http://maplerealtors.com/',
  description:
    'Team Maple Realtors takes pride in introducing as local affiliation of independently owned real estate services firms with strong pillars of Marketing team who provide the highest quality and most knowledgeable real estate thinking/advise and services seamlessly co-ordinate and delivered through its performance.',
  keywords: [
    'Retail Space',
    'Showroom Space',
    'Office Space',
    'Co-Working',
    'Built to Suit',
    'Small Industries',
    'Warehouse on Rent',
    'Built to Suit Warehouse',
    'Apartment on Rent',
    'Co-Living',
    'Lands for Sale',
    'Residential Land',
    'Commercial Land',
    'Logistics Land',
    'Land Lease',
    'Joint Venture Lands',
  ],
  social: {
    facebook: 'https://www.facebook.com/Maple-Realtors-104409818620141',
    twitter: 'https://twitter.com/RealtorsMaple',
    linkedin: 'https://www.linkedin.com/in/maple-realtors-28870b21a/',
    instagram: 'https://www.instagram.com/maplerealtors/',
  },
} as const

export const whatsApp = 'https://wa.me/' + company.phone.replace(/\D/g, '')
