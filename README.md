# AFUENI — afueni.com

Corporate website for **AFUENI — Comércio Geral e Prestação de Serviços (SU), LDA**, an Angolan
business enablement and workforce development company.

Built with **Next.js (App Router) + Tailwind CSS v4 + Motion**, bilingual (English `/en` and
Portuguese `/pt`), deployed on **Vercel**.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15, App Router, TypeScript |
| Styling | Tailwind CSS v4 (design tokens in `app/globals.css`) |
| Animation | `motion` (subtle scroll reveals, reduced-motion aware) |
| Email | Resend via `app/api/contact/route.ts` (all 4 forms) |
| i18n | Locale segment routing (`app/[locale]/…`), dictionaries in `lib/i18n` |
| Content | Insights articles in `content/insights.ts` (bilingual) |

There is **no database** — every interaction (business enquiry, recruitment request, training
enquiry, talent registration with CV attachment) is delivered by email.

**Full documentation lives in [`docs/`](docs/Documentation-Map.md)** — start with the
Documentation-Map, which indexes the design system, copy standards, architecture, operations
(deployment / env / domain runbook) and content-management guides.

## Local development

```bash
npm install
npm run dev
```

Without `RESEND_API_KEY`, form submissions are logged to the console in development instead of
being sent.

## Environment variables (Vercel → Project → Settings → Environment Variables)

See `.env.example`:

- `RESEND_API_KEY` — **required in production**. Create a free account at resend.com.
- `CONTACT_TO_EMAIL` — inbox that receives submissions (defaults to `info@afueni.com`).
- `EMAIL_FROM` — sender identity. Leave unset until `afueni.com` is verified in Resend, then set
  to e.g. `AFUENI Website <noreply@afueni.com>`.

## Deployment (Vercel)

- Framework preset: **Next.js** (auto-detected) · Root directory: `./` (default)
- Add the env vars above, then Deploy.

## Launch checklist (pending client input)

- [ ] Real WhatsApp number → `lib/site.ts` (`WHATSAPP_NUMBER`)
- [ ] Confirm destination inbox → `CONTACT_TO_EMAIL`
- [ ] Leadership bios & photos → About page
- [ ] Client photography / hero video to replace Unsplash placeholders
- [ ] Point `afueni.com` DNS at Vercel (Project → Domains)
- [ ] Verify `afueni.com` in Resend, set `EMAIL_FROM`
