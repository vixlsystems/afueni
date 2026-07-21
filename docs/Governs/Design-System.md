# Design-System.md

---

## About This Document

**Group:** Governs
**What it is:** The visual rules of the AFUENI website. Every new screen, section or component must comply.
**What it is NOT:** A record of which components currently exist (see Records/Architecture.md for the inventory).
**Created by:** Vixl Systems, July 2026, during the modern redesign of the original Figma concept.
**Updated when:** A deliberate design-direction change is approved. Never edited to excuse a one-off deviation.
**Depends on:** The client blueprint's design direction (minimal, executive, luxury, elegant, timeless).
**Feeds into:** All UI work. Tokens are implemented in `app/globals.css` (`@theme`).

---

## Content

### Design Stance

Editorial-executive with modern Framer-business-template energy: generous whitespace, oversized serif display type, hairline dividers, soft large-radius surfaces, pill buttons, glassy fixed navigation. Premium and calm — never flashy.

### Colour Tokens (authoritative values in `app/globals.css`)

| Token | Value | Use |
| --- | --- | --- |
| `forest` | `#0e2e20` | Primary brand green — dark section grounds, primary buttons |
| `forest-2` | `#164231` | Hover/lifted forest surfaces |
| `forest-3` | `#0a2318` | Deepest green — hero/nav/footer grounds, gradients |
| `ivory` | `#f3eee3` | Warm ivory accents |
| `cream` | `#faf8f2` | Warm section ground; light text on dark grounds |
| `paper` | `#fcfbf8` | Default page background |
| `ink` | `#1a1c1a` | Body/headline text on light |
| `mist` | `#6d7069` | Muted/secondary text on light |
| `gold` | `#c2a14d` | Metallic gold — **highlights and CTAs only**, per client mandate |
| `gold-2` | `#a8863a` | Gold that passes contrast for small text on light grounds |
| `line` | `rgba(14,46,32,.12)` | Hairline borders on light |
| `line-dark` | `rgba(243,238,227,.14)` | Hairline borders on dark |

**Rules:** Gold never becomes a background for large areas. Section grounds alternate `paper` → `cream` → `forest`/`forest-3` for rhythm. Small gold text on light must use `gold-2`.

### Typography

- **Display/headings:** Fraunces (variable; rendered with `opsz 144`, `SOFT 0`, `WONK 0`, tracking −0.01em) — the modern stand-in for the blueprint's Canela direction.
- **Body/UI:** Inter.
- Display scale: hero ~`clamp` up to 4.9rem; section titles 4xl–5xl; body 0.85–1rem with relaxed leading (1.7–1.9).
- Eyebrows: 0.7rem, bold, uppercase, letter-spacing 0.18em, gold, preceded by a 28px hairline.

### Radius & Elevation

Pill (`rounded-full`) for buttons and tags; `rounded-2xl`/`rounded-3xl` for cards, images, panels. Shadows only as soft, low-opacity forest tints on hover lift — never hard drop shadows.

### Motion Rules (the client explicitly bans pronounced animation)

- One entrance idiom: fade + rise (16–28px), 0.6–0.9s, ease `cubic-bezier(0.22,1,0.36,1)`, fires **once** (`Reveal`/`Entrance` in `components/motion/Reveal.tsx`).
- Stagger siblings by 0.05–0.12s.
- Hover: image scale ≤1.05 over ~700ms; card lift ≤6px; arrow nudge ≤6px; underline slide for text links.
- Nav condenses to a blurred `forest-3/85` bar after 24px of scroll.
- **Forbidden:** bounce, spin, parallax, scroll-jacking, autoplaying carousels, anything that loops visibly (except the faint hero scroll-cue pulse).
- Everything must respect `prefers-reduced-motion` (globally enforced in `globals.css`).

### Imagery

Authentic business/African-context photography only — no cheesy stock. Dark-ground images get forest tint overlays (`.img-tint`, or explicit gradient overlays) for cohesion and text contrast.

**Client-supplied photography** lives in `public/images/` and is referenced by path (`/images/…`). It currently covers the homepage hero (Luanda bay at dusk), both Who-We-Serve panels, all four Insights articles, the About, Careers, Academy, Industries and Insights banners, and the About mid-page photo. One Unsplash **placeholder** remains: the Solutions banner. Once it is replaced, drop the `remotePatterns` entry from `next.config.ts` (see Records/Operations.md launch checklist).

When replacing a client image with a *different* photograph, give the file a new name rather than overwriting in place — Vercel's image optimizer caches by source URL, so a same-named replacement can serve the stale version to returning visitors.

Article images do double duty: a 16:10 card thumbnail and a full-bleed article hero, both read from the single `image` field in `content/insights.ts`.

Interior banners (`PageHero`, `0.16` opacity) and article heroes (`0.18`) are both dark enough that even a pure-white source holds the gold eyebrow at 4.59–4.82:1 and the headline above 10:1. So only the homepage hero — which runs its image far brighter, at 0.28–0.45 — needs per-image contrast tuning.

**Location rule (mandatory).** AFUENI is an Angolan company selling Angolan market knowledge — imagery must never show an identifiable non-Angolan landmark or skyline. Every candidate image must be **viewed before use**, not selected from its caption: Unsplash alt text is unreliable and has twice supplied Toronto skylines (the CN Tower and the TD Centre towers) for slots labelled "Luanda". Acceptable options are, in order of preference: (1) verified Angolan imagery, (2) location-neutral framing — interiors, close crops, people, industrial detail. Generic foreign downtowns are not acceptable filler. People shown should reflect the Angolan/African professional context the client asked for.

**Contrast rule for text over photography.** Swapping a hero image changes text legibility, and the small gold eyebrow — not the headline — is always the binding constraint, because at ~11px bold it needs the full 4.5:1 rather than the 3:1 large-text allowance. Re-verify after any photo change rather than assuming the overlay still covers it.

The current hero is treated per-breakpoint, because a single global dimming would have flattened the client's photograph:

| | Image opacity | Vertical mid-stop | Left scrim | Gold eyebrow |
| --- | --- | --- | --- | --- |
| `lg+` | 0.45 | 55% | 85% → 0 at 62% width | 5.64:1 |
| below `lg` | 0.28 | 80% | none | 4.65:1 |

The left scrim exists so the bay stays visible on the right at desktop widths. It is dropped below `lg` because the copy spans the viewport there; instead the image is dimmed, since the tall crop lands on the brightest lit buildings and the stacked copy sits around 30% from the top, where the vertical gradient is weakest. Headline and sub-copy sit above 8:1 at both breakpoints.

### Accessibility Baseline

Semantic landmarks per page; single `h1`; labelled form fields; visible focus states (forest ring); WCAG-AA contrast (this is why `gold-2` exists); alt text on all meaningful images.
