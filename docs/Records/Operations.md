# Operations.md

---

## About This Document

**Group:** Records
**What it is:** Everything operational: hosting, environment variables, email service, the domain runbook (Squarespace → Vercel) and the launch checklist.
**What it is NOT:** Application architecture (see Architecture.md).
**Created by:** Vixl Systems, July 2026.
**Updated when:** Hosting, env vars, email or domain state changes.
**Depends on:** Architecture.md.
**Feeds into:** Deployments and the launch.

---

## Content

### Hosting

- **Vercel**, project imported from `github.com/vixlsystems/afueni`, framework preset **Next.js**, root directory `./`. Every push to `main` auto-deploys production; other branches get preview URLs.
- No other infrastructure exists. The only external service is Resend.

### Environment Variables

Set in **Vercel → Project → Settings → Environment Variables** (this is the only place production reads them — the app needs no committed `.env` files):

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Production: **yes** | Without it, form POSTs return 500 in production (dev logs to console instead) |
| `CONTACT_TO_EMAIL` | Recommended | Destination inbox for all form submissions; defaults to `info@afueni.com` from `lib/site.ts` |
| `EMAIL_FROM` | After domain verification | e.g. `AFUENI Website <noreply@afueni.com>`; until then the Resend onboarding sender is used automatically |

**Local development:** optional. `npm run dev` works with zero env vars (submissions log to the terminal). To send real emails locally, create `.env.local` (gitignored) with `RESEND_API_KEY` — or run `vercel env pull .env.local`. There is no `.env.production` file and there should never be one; production values live only in the Vercel dashboard.

### Email (Resend)

- Currently on the **developer's own Resend account** (decision pending: keep, or move to a client-owned account — moving is just swapping `RESEND_API_KEY` in Vercel).
- Free tier: 3,000 emails/month — ample for lead-gen volume.
- After the domain is live: verify `afueni.com` in Resend (Domains → Add Domain → add the DKIM/SPF DNS records it lists) and set `EMAIL_FROM`. If the Resend account changes hands, domain verification must be redone in the new account.

### Domain Runbook — afueni.com (registered at Squarespace, client-owned)

Connecting the domain **requires changing DNS at Squarespace once** — there is no way around touching the Squarespace account. Two routes:

**Route A — recommended: move DNS management to Vercel (one Squarespace login, ever).**
1. In Vercel → Project → Domains → add `afueni.com`; choose the **nameservers** option and note the two `*.vercel-dns.com` nameservers it shows.
2. Someone with Squarespace access (the client themselves, following a short instruction we send, or us with a temporary login) opens Squarespace → Domains → afueni.com → DNS / Nameservers → **Use custom nameservers** → enters Vercel's pair.
3. After propagation (minutes–hours), the site is live on afueni.com and **all future DNS changes (including Resend's verification records) are made in Vercel — Squarespace is never needed again**. The domain itself stays registered/paid at Squarespace.

**Route B — keep Squarespace DNS.** Add the individual records Vercel's Domains tab prescribes (an A record for the apex + a CNAME for `www`), and later add Resend's TXT/DKIM records there too. Works, but every future DNS change needs a Squarespace login again.

Notes: use the exact record values Vercel displays (don't copy from tutorials — Vercel's IPs have changed over the years). Nothing about this requires transferring the domain away from Squarespace, and registration/renewal billing stays with the client.

### Launch Checklist

- [x] Production build passing; all routes SSG in both locales
- [x] Vercel project deployed from `main`
- [x] `RESEND_API_KEY` + keys set in Vercel (developer's Resend account, 2026-07-20)
- [x] Brand-positioning copy pass applied (see Records/Copywriting.md)
- [ ] Client's WhatsApp number → `lib/site.ts`
- [ ] Confirm destination inbox → `CONTACT_TO_EMAIL`
- [ ] Leadership bios + photos → About page
- [~] Client photography: homepage hero, both Who-We-Serve panels, all 4 Insights articles, the About/Careers/Academy/Industries/Insights banners, and the About mid-page photo supplied (`public/images/`). Still placeholder: Solutions banner only — after which `remotePatterns` can be dropped from `next.config.ts`
- [ ] Point afueni.com at Vercel (runbook above) — **last step**, pending client/Squarespace access
- [ ] Verify afueni.com in Resend; set `EMAIL_FROM`
- [ ] Post-launch smoke test: submit each of the 4 forms on production, confirm delivery
