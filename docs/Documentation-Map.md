# Documentation-Map.md

---

## About This Document

**Group:** Records
**What it is:** The complete map of every document in this project. The first document any session (human or AI) reads to orient itself.
**What it is NOT:** The content of any document. This is the index, not the library.
**Created by:** Claude, July 2026.
**Updated when:** A document is added, removed, or changes purpose.
**Depends on:** Nothing. This is the orientation layer.
**Feeds into:** Every working session on this project.

---

## Content

### How This Documentation System Works

Every document belongs to one of two groups:

**Governs** — The rules. Standards this project's code and content must comply with. If code or copy contradicts a Governs document, the code/copy is wrong. Governs documents change only by deliberate decision, never reactively.

**Records** — The living state. What the project actually is right now. Updated whenever reality changes. If a Records document contradicts the code, the code wins and the document is corrected.

### The Documents

| Document | Group | What it answers |
| --- | --- | --- |
| [Documentation-Map.md](Documentation-Map.md) | Records | What documents exist and where to start |
| [Governs/Design-System.md](Governs/Design-System.md) | Governs | Colours, typography, spacing, motion and component rules every screen must follow |
| [Governs/Copy-Voice-Standard.md](Governs/Copy-Voice-Standard.md) | Governs | The voice, tone and language rules all copy (EN and PT) must follow |
| [Records/Project-Overview.md](Records/Project-Overview.md) | Records | What AFUENI is, who the site serves, what it must achieve |
| [Records/Architecture.md](Records/Architecture.md) | Records | Stack, file structure, i18n routing, forms/email flow |
| [Records/Copywriting.md](Records/Copywriting.md) | Records | Where copy lives, its current version/status, and the review workflow |
| [Records/Operations.md](Records/Operations.md) | Records | Deployment, environment variables, email service, domain runbook, launch checklist |
| [Records/Content-Management.md](Records/Content-Management.md) | Records | How to add/edit articles, programmes, services and translations |

### Reading Order for a New Session

1. This map.
2. `Records/Project-Overview.md` — understand the client and goals.
3. Whichever document covers the work at hand (design → Design-System; copy → Copy-Voice-Standard + Copywriting; deploys/domain → Operations; new content → Content-Management).

### Source-of-Truth Rule

Documents describe and govern; **code and dictionary files remain the executable source of truth**: copy lives in `lib/i18n/en.ts`, `lib/i18n/pt.ts` and `content/insights.ts`; design tokens live in `app/globals.css`. The docs must be corrected whenever those files change meaningfully.
