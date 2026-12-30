# Agentic Browsing & SEO Module (`src/seo/agentic/`)

Maple Realtors' Agentic Browsing, WebMCP, and machine-readable discoverability module:

- [Chrome Lighthouse Agentic Browsing Scoring](https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring)
- [Chrome WebMCP Documentation](https://developer.chrome.com/docs/ai/webmcp/)

All company details, services, projects, and public routes derive from `src/constant/company.ts` and `src/seo/config.ts`.

## Discoverability Artifacts

Emitted to `dist/` at build time and served in `vite dev` / `vite preview` by `maple-seo-discoverability` in `vite.config.ts`:
- `/robots.txt` (with `Sitemap:` directive)
- `/sitemap.xml` (all 26 `PRERENDER_ROUTES` with trailing-slash canonical URLs)
- `/llms.txt` (structured Markdown company & page directory)
- `/.well-known/ai-catalog.json` (ARD 1.0 catalog)

## WebMCP Integration

- Mounted once in `src/App.tsx` via `<Seo />` (`useAgenticWebMcp`).
- Imperative tools: `get_company_profile`, `list_services`, `list_projects`, `get_contact_details`, `list_public_pages`, `navigate_to_page`.
- Declarative form attributes (`CONTACT_FORM_WEBMCP`) applied on `src/components/ui/ContactForm.tsx` without `toolautosubmit`.

## Verification

Run `pnpm run build` to typecheck, bundle, emit discoverability files, and prerender all 26 routes into static HTML, then `pnpm run lint` and `pnpm run preview`.
