import type {
  BreadcrumbList,
  OfferCatalog,
  PostalAddress,
  RealEstateAgent,
  Service,
  WebPage,
  WebSite,
  WithContext,
} from 'schema-dts'
import { company } from '@/constant/company'
import { original } from '@/constant/images'
import {
  COMPANY_COUNTRY,
  COMPANY_LOCALITY,
  COMPANY_POSTAL_CODE,
  COMPANY_REGION,
  COMPANY_STREET,
  DEFAULT_SEO,
  ROUTE_SEO,
  SEO_ROUTES,
  SERVICE_SUMMARIES,
  SITE_URL,
  toCanonicalUrl,
  type ResolvedSeo,
} from './config'

export type JsonLdSchema = WithContext<
  RealEstateAgent | WebSite | WebPage | BreadcrumbList | Service
>

const ORGANIZATION_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

const officeTelephone =
  COMPANY_COUNTRY === 'IN' && company.officePhone.startsWith('0')
    ? `+91 ${company.officePhone.slice(1)}`
    : company.officePhone

const sameAsUrls = Object.values(company.social).filter((href) =>
  /^https?:\/\//i.test(href),
)

const postalAddress: PostalAddress = {
  '@type': 'PostalAddress',
  streetAddress: COMPANY_STREET,
  addressLocality: COMPANY_LOCALITY,
  addressRegion: COMPANY_REGION,
  postalCode: COMPANY_POSTAL_CODE,
  addressCountry: COMPANY_COUNTRY,
}

const offerCatalog: OfferCatalog = {
  '@type': 'OfferCatalog',
  name: `${company.name} Real Estate Services`,
  itemListElement: SERVICE_SUMMARIES.map((service) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: service.title,
      description: service.description,
      url: toCanonicalUrl(`/services/${service.slug}`),
    },
  })),
}

export function createOrganizationSchema(): WithContext<RealEstateAgent> {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': ORGANIZATION_ID,
    name: company.name,
    description: DEFAULT_SEO.description,
    foundingDate: String(company.since),
    founder: {
      '@type': 'Person',
      name: company.founder,
    },
    url: `${SITE_URL}/`,
    logo: original + 'logo.png',
    image: DEFAULT_SEO.ogImagePath,
    email: company.email,
    telephone: company.phone,
    address: postalAddress,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: company.phone,
        contactType: 'sales',
        areaServed: COMPANY_COUNTRY,
      },
      {
        '@type': 'ContactPoint',
        telephone: officeTelephone,
        contactType: 'customer support',
        areaServed: COMPANY_COUNTRY,
      },
    ],
    areaServed: {
      '@type': 'City',
      name: COMPANY_LOCALITY,
    },
    ...(sameAsUrls.length > 0 ? { sameAs: sameAsUrls } : {}),
    hasOfferCatalog: offerCatalog,
  }
}

export function createWebsiteSchema(): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: company.name,
    description: DEFAULT_SEO.description,
    inLanguage: 'en-IN',
    publisher: {
      '@id': ORGANIZATION_ID,
    },
  }
}

export function createBreadcrumbSchema(
  seo: ResolvedSeo,
): WithContext<BreadcrumbList> {
  const items: Array<{
    '@type': 'ListItem'
    position: number
    name: string
    item: string
  }> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
  ]

  if (
    seo.pathname.startsWith(`${SEO_ROUTES.services}/`) &&
    seo.pathname !== SEO_ROUTES.services
  ) {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: ROUTE_SEO[SEO_ROUTES.services]?.title ?? 'Services',
      item: toCanonicalUrl(SEO_ROUTES.services),
    })
  } else if (
    seo.pathname.startsWith(`${SEO_ROUTES.projects}/`) &&
    seo.pathname !== SEO_ROUTES.projects
  ) {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: ROUTE_SEO[SEO_ROUTES.projects]?.title ?? 'Projects',
      item: toCanonicalUrl(SEO_ROUTES.projects),
    })
  }

  if (seo.pathname !== SEO_ROUTES.home) {
    items.push({
      '@type': 'ListItem',
      position: items.length + 1,
      name: seo.title,
      item: seo.canonical,
    })
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  }
}

export function createWebPageSchema(seo: ResolvedSeo): WithContext<WebPage> {
  return {
    '@context': 'https://schema.org',
    '@type': seo.schemaType,
    '@id': `${seo.canonical}#webpage`,
    url: seo.canonical,
    name: seo.formattedTitle,
    description: seo.description,
    inLanguage: 'en-IN',
    isPartOf: {
      '@id': WEBSITE_ID,
    },
    about: {
      '@id': ORGANIZATION_ID,
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: seo.ogImage,
      // schema-dts types ImageObject width/height as Distance | QuantitativeValue,
      // though JSON-LD consumers accept plain integer pixel dimensions.
      width: seo.ogImageWidth as unknown as string,
      height: seo.ogImageHeight as unknown as string,
    },
  }
}

function createServiceSchema(seo: ResolvedSeo): WithContext<Service> | null {
  const matched = SERVICE_SUMMARIES.find(
    (service) => seo.pathname === `/services/${service.slug}`,
  )
  if (!matched) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${seo.canonical}#service`,
    name: matched.title,
    serviceType: matched.name,
    description: matched.description,
    url: seo.canonical,
    provider: { '@id': ORGANIZATION_ID },
    areaServed: { '@type': 'City', name: COMPANY_LOCALITY },
  }
}

export function buildPageSchemas(seo: ResolvedSeo): JsonLdSchema[] {
  if (seo.noIndex) {
    return [createWebPageSchema(seo)]
  }

  const serviceSchema = createServiceSchema(seo)
  return [
    createOrganizationSchema(),
    createWebsiteSchema(),
    createWebPageSchema(seo),
    ...(seo.pathname !== SEO_ROUTES.home ? [createBreadcrumbSchema(seo)] : []),
    ...(serviceSchema ? [serviceSchema] : []),
  ]
}
