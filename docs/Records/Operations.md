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

- **Vercel**, project imported from `github.com/afueni/afueni`, framework preset **Next.js**, root directory `./`. Every push to `main` auto-deploys production; other branches get preview URLs.
- No other infrastructure exists. The only external service is Resend.

> **Handover in progress (July 2026).** The project is moving from agency-owned to client-owned infrastructure: GitHub `afueni/afueni`, a new client-owned Vercel project, and a client-owned Resend account. See the *Handover Runbook* below for the migration state and steps.

### Environment Variables

Set in **Vercel → Project → Settings → Environment Variables** (this is the only place production reads them — the app needs no committed `.env` files):

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Production: **yes** | Without it, form POSTs return 500 in production (dev logs to console instead) |
| `CONTACT_TO_EMAIL` | Recommended | Destination inbox for all form submissions; defaults to `info@afueni.com` from `lib/site.ts` |
| `EMAIL_FROM` | After domain verification | e.g. `AFUENI Website <noreply@afueni.com>`; until then the Resend onboarding sender is used automatically |

**Local development:** optional. `npm run dev` works with zero env vars (submissions log to the terminal). To send real emails locally, create `.env.local` (gitignored) with `RESEND_API_KEY` — or run `vercel env pull .env.local`. There is no `.env.production` file and there should never be one; production values live only in the Vercel dashboard.

### Email (Resend)

- Target state: a **client-owned Resend account** (under the client's email; the client creates the API key). The old agency Resend account is decommissioned after cutover.
- Free tier: 3,000 emails/month — ample for lead-gen volume.
- Form submissions are delivered to **`info@afueni.com`** (`CONTACT_TO_EMAIL`). That mailbox must exist and be monitored — it receives every enquiry.
- After the domain is live: verify `afueni.com` in the client's Resend (Domains → Add Domain → add the DKIM/SPF DNS records it lists) and set `EMAIL_FROM` to `AFUENI Website <noreply@afueni.com>`. Until then, leave `EMAIL_FROM` unset so the Resend onboarding sender is used and forms still work.
- Resend verifies per-account: because the account is changing hands, `afueni.com` must be verified fresh in the client account — a prior verification on the agency account does not carry over.

### Domain Runbook — afueni.com (registered at Squarespace, client-owned)

Connecting the domain **requires changing DNS at Squarespace once** — there is no way around touching the Squarespace account. Two routes:

**Route A — recommended: move DNS management to Vercel (one Squarespace login, ever).**
1. In Vercel → Project → Domains → add `afueni.com`; choose the **nameservers** option and note the two `*.vercel-dns.com` nameservers it shows.
2. Someone with Squarespace access (the client themselves, following a short instruction we send, or us with a temporary login) opens Squarespace → Domains → afueni.com → DNS / Nameservers → **Use custom nameservers** → enters Vercel's pair.
3. After propagation (minutes–hours), the site is live on afueni.com and **all future DNS changes (including Resend's verification records) are made in Vercel — Squarespace is never needed again**. The domain itself stays registered/paid at Squarespace.

**Route B — keep Squarespace DNS.** Add the individual records Vercel's Domains tab prescribes (an A record for the apex + a CNAME for `www`), and later add Resend's TXT/DKIM records there too. Works, but every future DNS change needs a Squarespace login again.

Notes: use the exact record values Vercel displays (don't copy from tutorials — Vercel's IPs have changed over the years). Nothing about this requires transferring the domain away from Squarespace, and registration/renewal billing stays with the client.

### Handover Runbook — agency → client (in progress, July 2026)

Moving the whole stack to client-owned infrastructure. Decisions taken: **fresh push** to a new repo (agency `vixlsystems/afueni` kept as backup, deleted after handover); **immediate cutover** rather than parallel soak (minimum safe order still applies — a project must exist and be Resend-keyed before DNS points at it).

1. **GitHub** — client creates empty `afueni/afueni`, adds `vixlsystems` (Write). Agency pushes the clean, `vixlsystems`-authored history (no AI attribution) and updates repo-URL references in docs. Agency access is removed after handover completes.
2. **Vercel (client account)** — Add New → Project → import `afueni/afueni`, preset Next.js, root `./`. Set env: `RESEND_API_KEY`, `CONTACT_TO_EMAIL=info@afueni.com`. Deploy; test all routes + all 4 forms on the `*.vercel.app` URL.
3. **Resend (client account)** — client creates account + API key (paste into Vercel). Add domain `afueni.com`; hold the DKIM/SPF records for step 4.
4. **Domain (Squarespace → client Vercel)** — add `afueni.com` in client Vercel; apply its nameservers (or A/CNAME) at Squarespace; add Resend's DKIM/SPF records; verify in Resend; set `EMAIL_FROM=AFUENI Website <noreply@afueni.com>`.
5. **Decommission agency stack** — remove `afueni.com` from the agency Vercel project, delete/pause it, revoke the agency Resend key, delete the backup GitHub repo.

### Launch Checklist

- [x] Production build passing; all routes SSG in both locales
- [x] Vercel project deployed from `main`
- [x] Brand-positioning copy pass applied (see Records/Copywriting.md)
- [x] Destination inbox confirmed: `info@afueni.com` (`CONTACT_TO_EMAIL`)
- [ ] **Handover** — client GitHub / Vercel / Resend stood up per the Handover Runbook above
- [ ] Client's WhatsApp number → `lib/site.ts`
- [ ] Leadership bios + photos → About page
- [~] Client photography: homepage hero, both Who-We-Serve panels, all 4 Insights articles, the About/Careers/Academy/Industries/Insights banners, and the About mid-page photo supplied (`public/images/`). Still placeholder: Solutions banner only — after which `remotePatterns` can be dropped from `next.config.ts`
- [ ] Point afueni.com at Vercel (runbook above) — **last step**, pending client/Squarespace access
- [ ] Verify afueni.com in Resend; set `EMAIL_FROM`
- [ ] Post-launch smoke test: submit each of the 4 forms on production, confirm delivery
