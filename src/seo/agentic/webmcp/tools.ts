import { company } from '@/constant/company'
import {
  DEFAULT_SEO,
  PRERENDER_ROUTES,
  PROJECT_SUMMARIES,
  ROUTE_SEO,
  SERVICE_SUMMARIES,
  toCanonicalUrl,
} from '../../config'
import type {
  DeclarativeFormAttributes,
  DeclarativeParamAttributes,
  WebMcpToolDefinition,
} from '../types'

/**
 * Declarative WebMCP HTML attributes for the property enquiry form.
 * Intentionally omits `toolautosubmit` so human review/confirmation stays intact.
 */
export const CONTACT_FORM_WEBMCP: {
  form: DeclarativeFormAttributes
  fields: Record<
    'userName' | 'userEmail' | 'userPhone' | 'service_type' | 'services' | 'userMessage',
    DeclarativeParamAttributes
  >
} = {
  form: {
    toolname: 'submit_property_enquiry',
    tooldescription: `Submit a commercial, residential, industrial, or land property enquiry to ${company.name}.`,
  },
  fields: {
    userName: {
      toolparamdescription: 'The enquirer’s full name.',
    },
    userEmail: {
      toolparamdescription: 'The enquirer’s reply email address.',
    },
    userPhone: {
      toolparamdescription: '10-digit Indian mobile number for callback.',
    },
    service_type: {
      toolparamdescription: 'Property category ID: 1=Commercial, 2=Residential, 3=Industrial, 4=Lands.',
    },
    services: {
      toolparamdescription: 'Specific property requirement matching the selected service type.',
    },
    userMessage: {
      toolparamdescription: 'Preferred location, plot/floor area, budget, or timeline.',
    },
  },
}

export interface SiteToolFactoryOptions {
  onNavigate?: (path: string) => void
}

/**
 * Builds read-only & navigation WebMCP tools backed strictly by `company`
 * and `src/seo/config.ts`.
 */
export function createSiteWebMcpTools(
  options: SiteToolFactoryOptions = {},
): WebMcpToolDefinition<Record<string, unknown>>[] {
  const tools: WebMcpToolDefinition<Record<string, unknown>>[] = [
    {
      name: 'get_company_profile',
      title: 'Get Company Profile',
      description: `Retrieve factual identification, founding year, and overview for ${company.name}.`,
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
      },
      execute: () => ({
        name: company.name,
        founder: company.founder,
        since: company.since,
        location: company.location,
        description: DEFAULT_SEO.description,
        website: company.website,
        address: company.address,
      }),
    },
    {
      name: 'list_services',
      title: 'List Real Estate Services',
      description: `List real estate services offered by ${company.name} (Commercial, Industrial, Residential, Lands).`,
      inputSchema: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Optional keyword to filter services.',
            maxLength: 80,
          },
        },
        additionalProperties: false,
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
      },
      execute: (input) => {
        const query =
          typeof input.query === 'string' ? input.query.trim().toLowerCase() : ''
        const matched = query
          ? SERVICE_SUMMARIES.filter(
              (s) =>
                s.name.toLowerCase().includes(query) ||
                s.title.toLowerCase().includes(query) ||
                s.description.toLowerCase().includes(query),
            )
          : SERVICE_SUMMARIES

        return {
          count: matched.length,
          services: matched.map((service) => ({
            slug: service.slug,
            title: service.title,
            description: service.description,
            url: toCanonicalUrl(`/services/${service.slug}`),
          })),
        }
      },
    },
    {
      name: 'list_projects',
      title: 'List Real Estate Projects',
      description: `List featured commercial and industrial projects showcased by ${company.name}.`,
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
      },
      execute: () => ({
        count: PROJECT_SUMMARIES.length,
        projects: PROJECT_SUMMARIES.map((project) => ({
          slug: project.slug,
          name: project.name,
          url: toCanonicalUrl(`/projects/${project.slug}`),
        })),
      }),
    },
    {
      name: 'get_contact_details',
      title: 'Get Office Contact Details',
      description: `Retrieve office address, phone numbers, and email for ${company.name}.`,
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
      },
      execute: () => ({
        email: company.email,
        phone: company.phone,
        officePhone: company.officePhone,
        address: company.address,
        website: company.website,
      }),
    },
    {
      name: 'list_public_pages',
      title: 'List Public Pages',
      description:
        'List all public indexable pages on the website along with their canonical URLs and descriptions.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
      },
      execute: () => ({
        pages: PRERENDER_ROUTES.map((routePath) => {
          const meta = ROUTE_SEO[routePath]
          return {
            path: routePath,
            canonical: toCanonicalUrl(routePath),
            title: meta?.title ?? company.name,
            description: meta?.description ?? DEFAULT_SEO.description,
          }
        }),
      }),
    },
  ]

  if (options.onNavigate) {
    const navigateFn = options.onNavigate
    tools.push({
      name: 'navigate_to_page',
      title: 'Navigate to Public Page',
      description:
        'Navigate the browser to an approved public page route on the website.',
      inputSchema: {
        type: 'object',
        properties: {
          path: {
            type: 'string',
            description: 'Target public route path.',
            enum: [...PRERENDER_ROUTES],
          },
        },
        required: ['path'],
        additionalProperties: false,
      },
      annotations: {
        idempotentHint: true,
      },
      validate: (input) => {
        const target = input.path
        if (
          typeof target !== 'string' ||
          !(PRERENDER_ROUTES as readonly string[]).includes(target)
        ) {
          return `Navigation is restricted to public routes: ${PRERENDER_ROUTES.join(', ')}.`
        }
        return null
      },
      execute: (input) => {
        const target = String(input.path)
        navigateFn(target)
        return {
          navigatedTo: target,
          canonical: toCanonicalUrl(target),
        }
      },
    })
  }

  return tools
}
