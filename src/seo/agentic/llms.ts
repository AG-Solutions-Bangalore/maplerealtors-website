import { ROUTE_SEO } from '../config.ts'
import { company } from '../../constant/company.ts'
import { PRERENDER_ROUTES, SEO_ROUTES, toCanonicalUrl } from '../routes.ts'

export interface LlmsPageEntry {
  path: string
  title: string
  description: string
}

function getSiteUrl(): string {
  return company.website.replace(/\/+$/, '')
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

/**
 * Generates `/robots.txt` pointing crawlers to the domain-root sitemap.
 */
export function generateRobotsTxt(): string {
  const siteUrl = getSiteUrl()
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /share/',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n')
}

/**
 * Generates `/sitemap.xml` from `PRERENDER_ROUTES` with trailing-slash canonical URLs.
 */
export function generateSitemapXml(): string {
  const siteUrl = getSiteUrl()
  const urls = PRERENDER_ROUTES.map((routePath) => {
    const loc = escapeXml(toCanonicalUrl(siteUrl, routePath))
    const priority =
      routePath === SEO_ROUTES.home
        ? '1.0'
        : routePath === SEO_ROUTES.gallery ||
            routePath === SEO_ROUTES.services ||
            routePath === SEO_ROUTES.projects ||
            routePath === SEO_ROUTES.contact
          ? '0.9'
          : routePath.startsWith('/services/')
            ? '0.8'
            : '0.7'
    const changefreq =
      routePath === SEO_ROUTES.home || routePath === SEO_ROUTES.gallery ? 'weekly' : 'monthly'
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n')
  }).join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n')
}

/**
 * Generates the domain-root `/llms.txt` document directly from `company`
 * and `PRERENDER_ROUTES`.
 */
export function generateLlmsTxt(
  customPages?: Record<string, { title: string; description: string }>,
): string {
  const siteUrl = getSiteUrl()
  const pageMap = customPages ?? ROUTE_SEO

  const pageLines = PRERENDER_ROUTES.map((routePath) => {
    const fallbackTitle = routePath === '/' ? 'Home' : routePath.split('/').filter(Boolean).pop() ?? routePath
    const entry = pageMap[routePath] ?? {
      title: fallbackTitle,
      description: `${company.name} real estate advisory in ${company.location}.`,
    }
    const url = toCanonicalUrl(siteUrl, routePath)
    return `- [${entry.title}](${url}): ${entry.description}`
  }).join('\n')

  const keywordLines = company.keywords.map((kw) => `- ${kw}`).join('\n')

  return [
    `# ${company.name}`,
    '',
    `> Commercial, residential, industrial, and land real estate consultancy in ${company.location}, serving clients since ${company.since}.`,
    '',
    '## Company Overview',
    '',
    `- Name: ${company.name}`,
    `- Founder: ${company.founder}`,
    `- Established: ${company.since}`,
    `- Location: ${company.location}`,
    `- Website: ${siteUrl}/`,
    `- Sitemap: ${siteUrl}/sitemap.xml`,
    '',
    '## Public Pages',
    '',
    pageLines,
    '',
    '## Services & Specialties',
    '',
    keywordLines,
    '',
    '## Contact & Office',
    '',
    `- Mobile: ${company.phone}`,
    `- Office: ${company.officePhone}`,
    `- Email: ${company.email}`,
    `- Address: ${company.address}`,
    '',
  ].join('\n')
}

/**
 * Generates an Agentic Resource Discovery (ARD 1.0 / ai-catalog.json) manifest
 * from `company` (`src/constant/company.ts`).
 */
export function generateAiCatalogJson(): string {
  const siteUrl = getSiteUrl()
  const hostname = siteUrl.replace(/^https?:\/\//i, '')

  const catalog = {
    specVersion: '1.0',
    host: {
      displayName: company.name,
      identifier: hostname,
      documentationUrl: `${siteUrl}/llms.txt`,
    },
    entries: [
      {
        identifier: `urn:ard:${hostname}:docs:llms`,
        displayName: `${company.name} Machine-Readable Overview`,
        type: 'text/markdown',
        url: `${siteUrl}/llms.txt`,
        description: company.description,
        representativeQueries: [
          `What does ${company.name} offer in ${company.location}?`,
          `How can I contact ${company.name} for commercial or industrial property?`,
          `Who founded ${company.name}?`,
        ],
      },
      {
        identifier: `urn:ard:${hostname}:web:gallery`,
        displayName: `${company.name} Project Gallery`,
        type: 'text/html',
        url: toCanonicalUrl(siteUrl, SEO_ROUTES.gallery),
        description: `Portfolio of offices, showrooms, retail spaces and warehouses in ${company.location}.`,
        representativeQueries: [
          `Show commercial and warehouse projects by ${company.name}`,
          `What industrial properties does ${company.name} advise on?`,
        ],
      },
    ],
  }

  return `${JSON.stringify(catalog, null, 2)}\n`
}
