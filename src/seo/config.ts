import { original, projects, services } from '../modules/home/data/catalog.ts'
import { company } from '../constant/company.ts'
import {
  PRERENDER_ROUTES,
  SEO_ROUTES,
  normalizeRoutePath,
  toCanonicalUrl as buildCanonicalUrl,
} from './routes.ts'

export type SeoSchemaType =
  | 'WebPage'
  | 'AboutPage'
  | 'ContactPage'
  | 'CollectionPage'

export interface RouteSeoConfig {
  title: string
  description: string
  schemaType: SeoSchemaType
  keywords?: string
  ogImage?: string
  ogImageAlt?: string
  ogImageWidth?: number
  ogImageHeight?: number
  ogImageType?: string
  noIndex?: boolean
}

export interface ResolvedSeo extends RouteSeoConfig {
  pathname: string
  canonical: string
  formattedTitle: string
  siteName: string
  author: string
  publisher: string
  locale: string
  ogImage: string
  ogImageAlt: string
  ogImageWidth: number
  ogImageHeight: number
  ogImageType: string
  twitterCard: 'summary_large_image'
  keywords: string
}

export const SITE_URL = company.website.replace(/\/+$/, '')

export const COMPANY_LOCALITY = company.city
export const COMPANY_REGION = company.region
export const COMPANY_POSTAL_CODE = company.postalCode
export const COMPANY_COUNTRY = company.country
export const COMPANY_STREET = company.address.slice(0, company.address.lastIndexOf(','))

export { services as SERVICE_SUMMARIES, projects as PROJECT_SUMMARIES }

export const DEFAULT_SEO = {
  siteName: company.name,
  titleTemplate: `%s | ${company.name}`,
  defaultTitle: `${company.name} | Real Estate Services in ${company.city}`,
  description: `Explore commercial, residential, industrial and land services in ${company.city} with ${company.name}. Real estate advisory since ${company.since}.`,
  author: company.name,
  publisher: company.name,
  locale: 'en_IN',
  themeColor: '#09111d',
  ogImagePath: projects[4].image,
  ogImageAlt: projects[4].name,
  ogImageWidth: projects[4].width,
  ogImageHeight: projects[4].height,
  ogImageType: 'image/jpeg',
  keywords: [...company.keywords, company.name, `${company.city} real estate`].join(', '),
} as const

export const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  [SEO_ROUTES.home]: {
    title: DEFAULT_SEO.defaultTitle,
    description: DEFAULT_SEO.description,
    schemaType: 'WebPage',
  },
  [SEO_ROUTES.about]: {
    title: 'About Us',
    description: `Learn about ${company.name}, founder ${company.founder}, our values and experience in real estate advisory since ${company.since}.`,
    schemaType: 'AboutPage',
    ogImage: original + 'about.jpg',
    ogImageAlt: `${company.founder}, founder of ${company.name}`,
    ogImageWidth: 614, ogImageHeight: 480,
  },
  [SEO_ROUTES.gallery]: {
    title: 'Project Gallery',
    description: `Browse the full ${company.name} photo gallery of offices, retail spaces, showrooms and warehouses.`,
    schemaType: 'CollectionPage',
  },
  [SEO_ROUTES.services]: {
    title: 'Real Estate Services',
    description: `Find offices, showrooms, warehouses, apartments, co-living spaces and land with ${company.name} in ${company.location}.`,
    schemaType: 'CollectionPage',
  },
  ...Object.fromEntries(services.map(({ slug, title, description }) => [
    '/services/' + slug, { title, description, schemaType: 'WebPage' },
  ])),
  [SEO_ROUTES.projects]: {
    title: 'Recent Projects',
    description: `Explore recent work from ${company.name} including office buildings, retail storefronts and warehouse spaces.`,
    schemaType: 'CollectionPage',
  },
  ...Object.fromEntries(projects.map(project => [
    '/projects/' + project.slug, {
      title: project.name,
      description: `${project.name}. View the full photograph and browse other recent work from ${company.name}.`,
      schemaType: 'WebPage',
      ogImage: project.image, ogImageAlt: project.name,
      ogImageWidth: project.width, ogImageHeight: project.height,
    },
  ])),
  [SEO_ROUTES.team]: {
    title: 'Our Strengths, Follow & Role',
    description: `Read about the business ethics, research, market analysis and lease management services of the ${company.name} team.`,
    schemaType: 'AboutPage',
  },
  [SEO_ROUTES.contact]: {
    title: 'Contact Us',
    description: `Contact ${company.name} in ${company.city} for property enquiries. Call ${company.phone} or ${company.officePhone}, or email ${company.email}.`,
    schemaType: 'ContactPage',
  },
}

const NOT_FOUND_SEO: RouteSeoConfig = {
  title: 'Page Not Found',
  description: `The requested page could not be found on ${company.name}.`,
  schemaType: 'WebPage',
  noIndex: true,
}

export { PRERENDER_ROUTES, SEO_ROUTES, normalizeRoutePath }

export function toCanonicalUrl(pathname: string): string {
  return buildCanonicalUrl(SITE_URL, pathname)
}

export function resolveSeo(
  pathname: string,
  overrides?: Partial<RouteSeoConfig> | null,
): ResolvedSeo {
  const normalized = normalizeRoutePath(pathname)
  const isUtilityShare = normalized.startsWith('/share')
  const base = isUtilityShare
    ? {
        title: `Share ${company.name}`,
        description: `Share ${company.name} with your network.`,
        schemaType: 'WebPage' as const,
        noIndex: true,
      }
    : (ROUTE_SEO[normalized] ?? NOT_FOUND_SEO)

  const merged: RouteSeoConfig = overrides ? { ...base, ...overrides } : base
  const isHome = normalized === SEO_ROUTES.home && !overrides?.title
  const imagePath = merged.ogImage ?? DEFAULT_SEO.ogImagePath
  const ogImage = /^https?:\/\//i.test(imagePath)
    ? imagePath
    : `${SITE_URL}${imagePath}`

  return {
    ...merged,
    pathname: normalized,
    canonical: toCanonicalUrl(normalized),
    formattedTitle: isHome
      ? merged.title
      : DEFAULT_SEO.titleTemplate.replace('%s', merged.title),
    siteName: DEFAULT_SEO.siteName,
    author: DEFAULT_SEO.author,
    publisher: DEFAULT_SEO.publisher,
    locale: DEFAULT_SEO.locale,
    ogImage,
    ogImageAlt: merged.ogImageAlt ?? DEFAULT_SEO.ogImageAlt,
    ogImageWidth: merged.ogImageWidth ?? DEFAULT_SEO.ogImageWidth,
    ogImageHeight: merged.ogImageHeight ?? DEFAULT_SEO.ogImageHeight,
    ogImageType: merged.ogImageType ?? DEFAULT_SEO.ogImageType,
    twitterCard: 'summary_large_image',
    keywords: merged.keywords ?? DEFAULT_SEO.keywords,
  }
}
