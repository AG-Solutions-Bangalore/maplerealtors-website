import { company } from '@/constant/company'
import {
  COMPANY_LOCALITY,
  COMPANY_REGION,
  DEFAULT_SEO,
  PRERENDER_ROUTES,
  ROUTE_SEO,
  SERVICE_SUMMARIES,
  SITE_URL,
  toCanonicalUrl,
} from '../config'
import { generateLlmsTxt } from './llms'

export interface LlmsSyntaxValidation {
  valid: boolean
  hasH1Heading: boolean
  hasSummaryBlockquote: boolean
  hasMarkdownLinks: boolean
  length: number
  issues: string[]
}

export interface DiscoverabilitySummary {
  siteUrl: string
  llmsTxtUrl: string
  publicPages: Array<{
    path: string
    canonical: string
    title: string
    description: string
  }>
  services: string[]
  organization: {
    name: string
    founder: string
    locality: string
    region: string
  }
}

export function getSiteLlmsTxt(): string {
  const customPages = Object.fromEntries(
    PRERENDER_ROUTES.map((routePath) => {
      const meta = ROUTE_SEO[routePath]
      return [
        routePath,
        {
          title: meta?.title ?? company.name,
          description: meta?.description ?? DEFAULT_SEO.description,
        },
      ]
    }),
  )
  return generateLlmsTxt(customPages)
}

export function validateLlmsTxtSyntax(content: string): LlmsSyntaxValidation {
  const trimmed = content.trim()
  const hasH1Heading = /^#\s+\S+/m.test(trimmed)
  const hasSummaryBlockquote = /^>\s+\S+/m.test(trimmed)
  const hasMarkdownLinks = /\[[^\]]+\]\(https?:\/\/[^)]+\)/.test(trimmed)
  const issues: string[] = []

  if (!hasH1Heading) {
    issues.push('Missing top-level H1 heading (# Title).')
  }
  if (!hasSummaryBlockquote) {
    issues.push('Missing summary blockquote (> description).')
  }
  if (!hasMarkdownLinks) {
    issues.push('Missing Markdown links ([Label](https://...)) for key pages.')
  }
  if (trimmed.length < 120) {
    issues.push('llms.txt content is too short (< 120 characters).')
  }

  return {
    valid: issues.length === 0,
    hasH1Heading,
    hasSummaryBlockquote,
    hasMarkdownLinks,
    length: trimmed.length,
    issues,
  }
}

export async function fetchLlmsTxtStatus(): Promise<{
  available: boolean
  status: number | null
  content: string | null
}> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return { available: false, status: null, content: null }
  }

  try {
    const response = await fetch('/llms.txt', {
      headers: { Accept: 'text/plain, text/markdown' },
    })
    if (!response.ok) {
      return { available: false, status: response.status, content: null }
    }
    const content = await response.text()
    return {
      available: content.trim().length > 0,
      status: response.status,
      content,
    }
  } catch {
    return { available: false, status: null, content: null }
  }
}

export function getDiscoverabilitySummary(): DiscoverabilitySummary {
  return {
    siteUrl: `${SITE_URL}/`,
    llmsTxtUrl: `${SITE_URL}/llms.txt`,
    publicPages: PRERENDER_ROUTES.map((routePath) => {
      const meta = ROUTE_SEO[routePath]
      return {
        path: routePath,
        canonical: toCanonicalUrl(routePath),
        title: meta?.title ?? company.name,
        description: meta?.description ?? DEFAULT_SEO.description,
      }
    }),
    services: SERVICE_SUMMARIES.map((service) => service.title),
    organization: {
      name: company.name,
      founder: company.founder,
      locality: COMPANY_LOCALITY,
      region: COMPANY_REGION,
    },
  }
}
