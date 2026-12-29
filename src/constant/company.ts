// 1 Source of truth for company detail 
// Figma contact details. Confirm these before publishing.
export const company = {
  name: 'Maple Realtors',
  phone: '+91 98765 43210',
  email: 'info@maplerealtors.com',
  location: 'Bengaluru, Karnataka',
}

export const whatsApp = 'https://wa.me/' + company.phone.replace(/\D/g, '')
