# Copy-Voice-Standard.md

---

## About This Document

**Group:** Governs
**What it is:** The voice, tone and language rules that all AFUENI website copy — English and Portuguese — must follow.
**What it is NOT:** The copy itself (source of truth: `lib/i18n/en.ts`, `lib/i18n/pt.ts`, `content/insights.ts`; status recorded in Records/Copywriting.md).
**Created by:** Vixl Systems, July 2026, from §20 of the client blueprint.
**Updated when:** The client changes brand-voice direction.
**Depends on:** Records/Project-Overview.md (brand personality).
**Feeds into:** Every string added or rewritten anywhere on the site, including form labels and email templates.

---

## Content

### Voice

Every sentence must be **clear, confident, professional, human, outcome-focused** (client blueprint, verbatim). The reader should feel they are dealing with a company operating at international standards — warm, but never casual.

### Hard Rules

1. **No jargon, no corporate buzzwords** ("synergy", "leverage", "world-class solutions provider"…). Plain, strong verbs.
2. **No invented facts.** No statistics, testimonials, client names, leadership names or history that the client has not supplied. Credibility comes from specificity of understanding, not fabricated numbers.
3. **Outcome-first framing.** Lead with what the client/candidate gets; the mechanism comes second. (The Solutions pages' Challenge → Solution → Outcome structure enforces this.)
4. **Both languages are first-class.** Portuguese is written as natural professional Portuguese for Angola (European-Portuguese conventions, e.g. "contacto", "actual", "equipa") — never a literal translation. Rewrite ideas, don't transliterate sentences.
5. **Brand terms are fixed:** AFUENI (always all-caps), AFUENI Academy / Academia AFUENI, the AFUENI Method, FILDA, tagline "Connecting Business, Talent and Opportunity".
6. **Never position AFUENI as selling isolated services** — it is one platform connecting business, talent and opportunity (final brand principle).

### Register Details

- Headlines: short, declarative, often two beats ("Building Angola's workforce. Enabling business growth.").
- Body: 1–3 sentence paragraphs; sentence case; em-dashes acceptable; Oxford-style clarity.
- CTAs: verb-first, 2–4 words ("Book a Consultation", "Join the Talent Network").
- UK English spelling (organisation, programme, optimisation) — matches the client's blueprint.

### Copy-Change Workflow

All copy edits go through the dictionary files, never hard-coded in components. For bulk review rounds, `scripts/export-copy.ts` exports every string (both languages, flat-keyed) to `_copy-review.md`; edited text returned in that format is applied back to the dictionaries, after which Records/Copywriting.md is updated.
