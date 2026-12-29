import { company } from '../../../constant/company'

// Original homepage and about_us.php copy, with markup and whitespace normalized.
export const aboutPoints = [
  'Having track record of successful real estate transactions.',
  'Guide our stake holders in taking the right decision.',
  'We serve our clients locally/regionally and internationally.'
]

export const aboutDetails = `Having track record of successful real estate transaction we have been able to guide our stake holders in taking the right decision. We serve our clients locally/regionally and internationally. Our strong service culture quality and timely response gives us an undisputed edge. Having the best marketing team under the umbrella of a single affiliation ${company.name} able to provide clients with superior services through our local depth of knowledge and expertise. We ensure that customized solutions are aligned to the key needs of our clients.`

export const valuesIntro = `Team ${company.name} practice each and every day the mantra of integrity/ teamwork and pursuit of excellence in our long term client relationship. We individually and collectively strive to achieve excellence in everything we do. We do not exist without our Customers`

export const principles = [
  'Clients of Ours, Come first.',
  'Think innovatively but act practically.',
  'Treating each other and our clients with due Respect & Dignity.',
  'Advice Clients to make the most informed business decisions.',
  'Profitability drives our ability to invest/ improve and Succeed.'
]

export const valuesSummary = 'We ensure that our clients are able to utilize our area of expertise to make informed real estate decisions.'

export const experience = `We have experienced the challenges, complex transaction, Right Locations, Complexity Deals structure on time meetings, provide up to date information. Therefore we are now matured enough with our experience, knowledge, energetic, passion towards real estate to conclude any level size of transactions. We are stepping via our past experiences towards the new era in the field of real estate. Team ${company.name} have that passion, uniqueness, and resources to understand the core value of every transactions.`

export const aboutExperience = experience.replace('complex transaction', 'complex, transaction')

export const mission = `We have been in real estate since ${company.since}. Our motive is to provide quality real estate services. We seek to build one of the finest domestic real estate companies and continuously strive to provide world class services in the real estate and property sector. Our goal is to gain a co-understanding of how real estate fits into the business plans of our clients, we then deliver customized solutions by actively advising, implementing and managing on behalf of Landlords, tenants and investor in every stage of the real estate process.`

export const strengths = [
  {
    title: 'Our Strengths',
    text: 'We provide advance and innovative approach towards every transactions. We combine our traditional and professional approach towards real estate. We understand all key elements of real estate needs/requirements of our clients and deliver superior and satisfactory services within the set deadlines. What drives us is our competent enough to meet all our Customer requirements with our personal attention. We establish, Conduct/ Unbiased opinion and the proper research to help our clients to achieve a solid decision.',
    score: 90,
    label: 'Strengths'
  },
  {
    title: 'We Follow',
    text: `Team ${company.name} follows strong business ethics, belief in ourselves and build a strong bond with our Clients and landlords with a mantra of trust and transparency. We advise/provide our clients invaluable insight of the true value of a property as well as the stability of the local real estate market. We advise unbiased expert opinion on whether the investment/ location/transactions is a solid decision.`,
    score: 95,
    label: 'Follow'
  },
  {
    title: 'Our Skills/Role',
    text: 'We have strong analytical abilities so that we can effectively evaluate properties and Investments for our Clients. We assure our Clients a strong access control system wherein their properties/ contact/ details/ transactions data are completely secure. Our Role is not limited as consultants we advise our clients and provide research/ including market analysis/ lease management exploring the viability during actual transaction.',
    score: 90,
    label: 'Skills/Role'
  }
]

export const presence = `Although we are based in ${company.location}. We have made our presence felt in several parts of the South India. We have ability to deliver the highest quality services across ${company.city}.`

export const serviceIntro = 'We are renowned name in real estate advisory services. What drive us towards our clients/ landlords and our associates is our Relation, Satisfaction, Commitment, and Trust. Our Services include end to end deliverables to our clients by searching, suggesting suitable property.'

export const reasons = [
  {
    title: 'Credibility',
    text: 'Credibility we have been consistently providing the highest standard of services to build a reputed name for ourselves.'
  },
  {
    title: 'Transparent',
    text: 'Transparent with information throughout and honest advise, we ensure our clients should be offered the best value and opportunity.'
  },
  {
    title: 'Customized',
    text: 'Customer focused with our business acumen, we share the best ideas to present a wide array of customized investment solutions making real estate transaction simple for you.'
  }
]

export const clients = [
  { src: '/maple/original/client1.png', alt: 'Redifice Developers' },
  { src: '/maple/original/client2.png', alt: 'Amway' },
  { src: '/maple/original/client3.png', alt: 'Starbucks' },
  { src: '/maple/original/client4.png', alt: 'Croma', bgClassName: 'bg-[#0E5F56]', paddingClassName: 'p-[0.55rem]' },
  { src: '/maple/original/client5.png', alt: 'Hotel Ginger — A Tata Enterprise', bgClassName: 'bg-[#EF3830]', paddingClassName: 'p-[0.55rem]' },
  { src: '/maple/original/client6.png', alt: 'Barista Coffee' },
  { src: '/maple/original/client7.png', alt: 'IndiQube' },
  { src: '/maple/original/client8.png', alt: 'HM Group' },
  { src: '/maple/original/client9.png', alt: 'Salarpuria Sattva' },
  { src: '/maple/original/client10.png', alt: 'Embassy' },
  { src: '/maple/original/client11.png', alt: 'Anritsu' },
] as const
