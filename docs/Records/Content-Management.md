# Content-Management.md

---

## About This Document

**Group:** Records
**What it is:** The how-to for changing site content: articles, programmes, services, industries, copy and contact details.
**What it is NOT:** Voice rules (Governs/Copy-Voice-Standard.md) or architecture rationale (Architecture.md).
**Created by:** Vixl Systems, July 2026.
**Updated when:** A content workflow changes.
**Depends on:** Architecture.md.
**Feeds into:** Day-to-day content edits.

---

## Content

### Golden Rules

1. Every user-visible string exists **twice** — once in `lib/i18n/en.ts`, once in `lib/i18n/pt.ts` — or, for articles, in both `content` blocks. TypeScript fails the build if the shapes drift, which is the safety net: **if the build passes, no translation is missing.**
2. Never hard-code text in a component.
3. After any content change: `npx next build` locally (or trust the Vercel build), then push to `main` to deploy.

### Add an Insights Article

In `content/insights.ts`, append to `articles`:

- `slug` (kebab-case, shared by both languages — it's the URL), `date` (ISO), `minutes`, `image` (+ `imageAlt`),
- `content.en` and `content.pt`: `title`, `excerpt`, `category`, `intro`, `sections[]` (`heading` + `body`), `closing`.

That's all — listing pages, article page, homepage strip (3 most recent), sitemap and SSG params all derive from the array. Order in the file = display order (newest first; `articles[0]` is the featured card).

### Add/Edit an Academy Programme

Edit `academy.programmes` in **both** dictionaries (same order in each): `id` (kebab-case anchor), `title`, `overview`, `outcomes[]`, `duration`, `audience`. The Contact page's Training-tab dropdown (`contact.forms.training.fields.programmeOptions`) lists programme names — update it in both languages too.

### Add/Edit a Solutions Service or Industry

Same pattern: `solutions.services` / `industries.items` in both dictionaries, keeping array order aligned. `id` becomes the on-page anchor (`/solutions#recruitment`, `/industries#mining`). Industries also need an icon: the `icons` array in `app/[locale]/industries/page.tsx` maps by index.

### Change Contact Details

`lib/site.ts` — `CONTACT_EMAIL`, `WHATSAPP_NUMBER` (digits only, country code included), `SITE_URL`. The destination inbox for form deliveries is the `CONTACT_TO_EMAIL` env var (Operations.md), which overrides the default.

### Bulk Copy Rounds

Use the export/apply workflow in Records/Copywriting.md (`scripts/export-copy.ts` → `_copy-review.md` → apply → delete).

### Swap Placeholder Imagery

Client-supplied photography goes in `public/images/` and is referenced as `/images/name.jpg`; remaining placeholders are Unsplash URLs in the page components and `content/insights.ts`. Downscale very large source files before committing (~2400px wide is ample — the panels never render wider than that at 2x). Once no Unsplash URLs remain, drop the `remotePatterns` entry from `next.config.ts`. After replacing any image that sits behind text, re-check contrast per Governs/Design-System.md.
