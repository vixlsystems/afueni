# Copywriting.md

---

## About This Document

**Group:** Records
**What it is:** The state of the website's copy: where it lives, what version is in production, and the history of review rounds. Once the humanization round completes, this document records the final approved copy set.
**What it is NOT:** The voice rules (see Governs/Copy-Voice-Standard.md).
**Created by:** Vixl Systems, July 2026.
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
| v1 | 2026-07-20 | Superseded | Written from the client blueprint (§10–§17, §20). UK English; Angolan-Portuguese conventions. No invented facts. |
| v1.1 | 2026-07-20 | **In production** | Brand-positioning pass: footer blurb and About hero now carry the client's own §1 Brand Statement and Positioning Statement (their explicit language, lightly polished) rather than paraphrases. `about.why.p2` reworded to avoid echoing the restored hero copy. Portuguese mirrored. |

A full external "humanization" rewrite was considered and **abandoned** — copy is refined instead through targeted, owner-specified changes applied directly to the dictionaries. The bulk export tooling below remains available if a full round is ever wanted again.

### The Review-Round Workflow

1. `node scripts/export-copy.ts` → writes `_copy-review.md` (flat `key → EN/PT` pairs with rewriter instructions at the top).
2. The rewriter edits text only, preserving keys and the EN/PT line structure.
3. The returned file is applied mechanically back onto the dictionaries (keys map 1:1).
4. `npx next build` must pass (TypeScript verifies no key went missing).
5. Delete `_copy-review.md`, bump the version table above, commit.

### Known Copy Placeholders (awaiting client input)

- About → Leadership: intentionally generic ("Leadership profiles will be published here") until bios arrive.
- Contact/Footer: `info@afueni.com` and the WhatsApp number are placeholders in `lib/site.ts`.
