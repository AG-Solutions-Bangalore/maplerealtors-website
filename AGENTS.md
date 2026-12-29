# Maple Realtors — Agent Guidelines

## Single Source of Truth for Company Data (ALWAYS FOLLOW)

- Always use [`src/constant/company.ts`](src/constant/company.ts) as the **single source of truth** for all company information across this repository:
  - Name, founder, founding year (`since`)
  - Mobile phone (`phone`), office landline (`officePhone`), WhatsApp link (`whatsApp`)
  - Email (`email`)
  - Short location (`location`), full postal address (`address`), Google Maps query (`mapQuery`)
  - Website URL, meta description, keywords
  - Social media profile URLs (`company.social`)
- **Never** hardcode phone numbers, emails, addresses, social URLs, founder name, or company name in components, pages, or data modules — always import `company` (and `whatsApp`) from `src/constant/company.ts`.
- When updating company information, edit `src/constant/company.ts` only so every consumer stays in sync.

## Styling & Structure Conventions

- This project uses **Tailwind CSS v4** (`src/index.css` is the only CSS file in `src/`). Avoid creating new vanilla CSS files.
- Use custom responsive variants defined in `src/index.css`: `tab:` (`<=999px`), `mob:` (`<=720px`), `panel-sm:` (`<=540px`), `xs:` (`<=380px`).
- Never apply `static` (`mob:static`) to elements carrying `.glass-border` or `.liquid-glass`; use `relative` so their `::before`/`::after` pseudo-elements stay clipped to the button.
- Organize feature modules cleanly under `src/modules/<feature>/` (`pages/`, `components/`, `data/`, `functions/`, `index.ts`).
