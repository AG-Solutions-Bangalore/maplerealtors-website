import { projects, services } from '../modules/home/data/catalog.ts'

export const SEO_ROUTES = {
  home: '/',
  about: '/about',
  gallery: '/gallery',
  services: '/services',
  projects: '/projects',
  team: '/team',
  contact: '/contact',
} as const

export const PRERENDER_ROUTES = [
  ...Object.values(SEO_ROUTES).filter((route) => route !== SEO_ROUTES.contact),
  ...services.map(({ slug }) => '/services/' + slug),
  ...projects.map(({ slug }) => '/projects/' + slug),
]

export type PrerenderRoute = (typeof PRERENDER_ROUTES)[number]

export function normalizeRoutePath(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0] || '/'
  if (clean === '/') return '/'
  return clean.replace(/\/+$/, '') || '/'
}

/**
 * Produces canonical URLs with a trailing slash (matching static prerendered
 * `dist/<route>/index.html` directories and preventing redirect chains).
 */
export function toCanonicalUrl(siteUrl: string, pathname: string): string {
  const baseUrl = siteUrl.replace(/\/+$/, '')
  const normalized = normalizeRoutePath(pathname)
  return normalized === '/' ? `${baseUrl}/` : `${baseUrl}${normalized}/`
}
