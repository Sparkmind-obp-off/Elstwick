# ELSTWICK GROUP — Design System

Single stylesheet: `public/static/styles.css` (no framework, no inline styles because the CSP forbids them).
Direction: editorial, restrained, corporate. Use no gradients beyond one soft radial in the hero, no glassmorphism except an 8 px blur on the sticky header, no decorative shapes, and no fabricated content.

## Colour tokens

| Token | Hex | Use |
|---|---|---|
| `--forest-950` | `#0b120e` | CTA band |
| `--forest-900` | `#0f1712` | Header, hero, dark sections, primary buttons on light |
| `--forest-800 / 700 / 600 / 500` | `#16211a` `#1e2c22` `#2a3b2e` `#3d5240` | Surfaces, hovers, borders |
| `--ivory-50 / 100 / 200 / 300` | `#fbfaf5` `#f4f2ea` `#ebe8dc` `#dcd8c8` | Light surfaces, rails |
| `--lime-400` | `#c7dc8a` | Accent on dark (emphasis, primary button on dark, current language) |
| `--lime-600` | `#5d7034` | Accent text on light (AA contrast) |
| `--charcoal-900 / 700` | `#1b1f1c` `#3a403b` | Body text |
| `--gray-600` | `#555c56` | Secondary text on light (AA) |
| `--gray-400 / 300` | `#a9b0a7` `#c4cac1` | Secondary text on dark (AA) |
| Status | `--danger-600`, `--warning-700`, `--success-700` + `-100` tints | Form states, badges |

Rule: `<em>` inside headings is the single emphasis device. It renders lime-600 on light backgrounds and lime-400 on dark ones.

## Typography

| Role | Font | Size token |
|---|---|---|
| Display (hero) | Manrope 600, −0.045em | `--fs-display` clamp(2.75rem → 6rem) |
| Page title | Manrope 600, −0.04em | `--fs-3xl` clamp(2.125rem → 4.75rem) |
| Section title | Manrope 600 | `--fs-2xl` clamp(2rem → 3.25rem) |
| Card / sub-heading | Manrope 600 | `--fs-xl`, `--fs-lg` |
| Body | DM Sans 400, line-height 1.65 | `--fs-base` 1.0625rem |
| Kicker / labels | DM Sans 600, uppercase, 0.14em | `--fs-xs` 0.8125rem |

Fonts are self-hosted variable WOFF2 (latin + latin-ext), preloaded, with `font-display: swap` and system fallbacks.

## Spacing & layout
- 4 px base scale: `--s-1` (0.25rem) to `--s-9` (6rem). Section padding: `--section-y` clamp(4.5rem → 8.5rem).
- Container: 76rem (84rem ≥ 1600 px), fluid gutter clamp(1.25rem → 3rem).
- Patterns:
  - `split`: kicker column + body
  - `section-header-split`: title + intro
  - `principles-layout`
  - `lifecycle-layout`: sticky rail + stages
- Radius: 2 px everywhere, so the look stays crisp and corporate rather than rounded.

## Components
- Header: sticky, scroll-aware shadow; wordmark, nav, language switch and menu toggle.
- Language switch `ID | EN`: current language uses a lime fill with `aria-current`. Present in the header and footer.
- Buttons: `button-primary` (lime on dark, forest on light), `button-ghost`, `button-ghost-light`, `button-small`. Busy state uses `.is-busy` with a spinner.
- Content blocks:
  - text-link
  - kicker
  - page hero (with page index)
  - pillar grid
  - principle list
  - mission list
  - stage strip (deep links)
  - lifecycle card (question + exit gate)
  - decision grid
  - audience card
- Status components: status panel, empty state, badges (`active`, `development`, `concept`, `archived`).
- Form:
  - choice cards (radio)
  - field
  - field-check
  - field-error (icon + text, `aria-invalid`)
  - status panels (error, warning, success with reference)
  - Turnstile container
- CTA band, footer, localized 404 with useful links.

## Breakpoints
| Width | Behaviour |
|---|---|
| ≥ 1600 | Wider container |
| ≤ 1024 | Hero stacks; lifecycle rail hidden; 2-column grids |
| ≤ 860 | Mobile navigation (toggle); all split layouts stack |
| ≤ 600 | Single-column grids; full-width buttons |
| ≤ 380 | Compact wordmark and language switch; icon-only menu toggle |

## Interaction & motion
- Hero entrance (staggered rise), slow 90 s orbit in the hero diagram, and scroll reveal for cards. All are disabled under `prefers-reduced-motion: reduce`.
- Visible focus ring on every interactive element: a double ring, with a dark/lime variant on dark sections.
- No layout shift: the no-JS menu uses `@media (scripting: none)`, not a class added after load (measured CLS = 0).
