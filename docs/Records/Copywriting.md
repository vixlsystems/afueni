# Copywriting.md

---

## About This Document

**Group:** Records
**What it is:** The state of the website's copy: where it lives, what version is in production, and the history of review rounds. Once the humanization round completes, this document records the final approved copy set.
**What it is NOT:** The voice rules (see Governs/Copy-Voice-Standard.md).
**Created by:** Claude, July 2026.
**Updated when:** Any copy round is applied to the dictionaries.
**Depends on:** Governs/Copy-Voice-Standard.md.
**Feeds into:** lib/i18n/en.ts, lib/i18n/pt.ts, content/insights.ts (the executable source of truth).

---

## Content

### Where Copy Lives (source of truth)

| File | Contains |
| --- | --- |
| `lib/i18n/en.ts` | Every English string: nav, CTAs, footer, forms, all 8 pages, meta titles/descriptions |
| `lib/i18n/pt.ts` | The complete Portuguese counterpart (type-checked against the English shape) |
| `content/insights.ts` | 4 bilingual Insights articles (title, excerpt, intro, sections, closing) |

Copy is **never** hard-coded in components. Total inventory: **539 strings/passages per review export** (both languages).

### Version History

| Version | Date | Status | Notes |
| --- | --- | --- | --- |
| v1 | 2026-07-20 | **In production** | Written by Claude from the client blueprint (§10–§17, §20). UK English; Angolan-Portuguese conventions. No invented facts. |
| v2 (humanization) | — | **Pending** | Owner is running v1 through an external humanization pass. Export produced via `scripts/export-copy.ts` → `_copy-review.md` (gitignored, temporary). On return, apply to dictionaries, delete the temp file, and record v2 here. |

### The Review-Round Workflow

1. `node scripts/export-copy.ts` → writes `_copy-review.md` (flat `key → EN/PT` pairs with rewriter instructions at the top).
2. The rewriter edits text only, preserving keys and the EN/PT line structure.
3. The returned file is applied mechanically back onto the dictionaries (keys map 1:1).
4. `npx next build` must pass (TypeScript verifies no key went missing).
5. Delete `_copy-review.md`, bump the version table above, commit.

### Known Copy Placeholders (awaiting client input)

- About → Leadership: intentionally generic ("Leadership profiles will be published here") until bios arrive.
- Contact/Footer: `info@afueni.com` and the WhatsApp number are placeholders in `lib/site.ts`.
