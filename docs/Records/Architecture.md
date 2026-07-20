# Architecture.md

---

## About This Document

**Group:** Records
**What it is:** How the AFUENI website is actually built: stack, structure, routing, i18n, forms and email flow.
**What it is NOT:** Deployment/hosting procedure (see Operations.md) or design rules (see Governs/Design-System.md).
**Created by:** Vixl Systems, July 2026.
**Updated when:** Structure, dependencies or data flow change.
**Depends on:** Records/Project-Overview.md.
**Feeds into:** All engineering work; Content-Management.md.

---

## Content

### Stack

| Concern | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 15 (App Router, TypeScript) | Vercel-native; serverless API route for email; SSG for speed/SEO |
| Styling | Tailwind CSS v4 | Tokens declared in `app/globals.css` `@theme` |
| Animation | `motion` (Framer Motion successor) | Subtle reveals per Design-System rules |
| Email | Resend SDK in `app/api/contact/route.ts` | All four forms; free tier sufficient |
| Icons | `lucide-react` | Minimal line icons |
| Database | **None — deliberate** | All goals are lead-gen → email; portals are future scope |

### Repository Layout

```
app/
  [locale]/            ← locale segment IS the root layout (html/body live here)
    layout.tsx           Nav + Footer wrapper, fonts (Fraunces + Inter), metadata
    page.tsx             Home (8 sections)
    about|solutions|industries|academy|careers|contact/page.tsx
    insights/page.tsx  + insights/[slug]/page.tsx   (articles, SSG both locales)
    not-found.tsx
  api/contact/route.ts ← the single email endpoint (all 4 form types)
  globals.css            design tokens + base styles
  sitemap.ts, robots.ts, icon.svg
components/
  Nav.tsx  Footer.tsx  PageHero.tsx  CTABanner.tsx
  motion/Reveal.tsx      (Reveal = in-view, Entrance = immediate)
  ui/                    Button, Container, SectionHead/Eyebrow
  forms/                 primitives, EnquiryTabs (contact), TalentForm (careers)
content/insights.ts    ← bilingual articles (data, not CMS)
lib/
  i18n/                  config, en.ts, pt.ts (dictionaries), index.ts
  site.ts                SITE_URL, contact email, WhatsApp number
  utils.ts               cn()
middleware.ts          ← locale redirect (see below)
scripts/export-copy.ts ← copy export for review rounds
```

### i18n Model

- Locales: `en` (default) and `pt`, as URL prefixes (`/en/...`, `/pt/...`). Every page statically generated for both via `generateStaticParams`.
- `middleware.ts` redirects any un-prefixed path to `/en/...`. **English is always the default** — there is intentionally no browser-language detection; Portuguese is reached only via the nav switcher or direct `/pt` links (owner decision, July 2026).
- All strings live in `lib/i18n/en.ts` (defines the `Dictionary` type) and `lib/i18n/pt.ts` (must satisfy it — TypeScript fails the build if a key is missing in either language).
- The nav switcher swaps the locale prefix while preserving the current path.
- SEO: per-page `generateMetadata`, hreflang alternates, `og:locale`, bilingual sitemap.

### Forms & Email Flow

Four form types — `business`, `recruitment`, `training` (Contact page tabs; `?tab=` deep-linkable) and `talent` (Careers page, with CV upload) — all POST `multipart/form-data` to **`/api/contact`**, which:

1. Silently accepts and discards submissions with a filled honeypot field (`website`).
2. Validates form type, required fields, email format; caps text at 5,000 chars.
3. For `talent`: accepts one CV ≤ 4 MB, `.pdf/.doc/.docx` only (Vercel body limit is 4.5 MB).
4. Renders a branded HTML notification and sends via Resend with `replyTo` set to the submitter — AFUENI replies directly from their inbox.
5. Without `RESEND_API_KEY`: logs and returns ok in development; returns 500 in production.

No submission is stored anywhere; email is the system of record (client's choice — see Project-Overview).

### Adding a Database Later (future portals)

The forms already produce structured fields, so the upgrade path is: add a store (e.g. Vercel Postgres/Neon) + insert inside `/api/contact` before the email send. Nothing in the UI layer needs to change.
