# ELSTWICK GROUP — Website

Corporate website for `elstwick.biz.id`. Bilingual (Bahasa Indonesia primary, English secondary), server-rendered with Hono on Cloudflare Pages, progressively enhanced.

Related documents: [DESIGN-SYSTEM](DESIGN-SYSTEM.md) · [I18N](I18N.md) · [SECURITY](SECURITY.md) · [OPERATIONS](OPERATIONS.md)

## 1. Status

| Area | Status |
|---|---|
| 7 pages × 2 languages (Home, About, Approach, Portfolio, Contact, Privacy, 404) | Implemented, tested |
| Language selector ID \| EN, persistence, hreflang, per-language metadata and OG image | Implemented, tested |
| Inquiry form (validation, honeypot, time trap, same-origin, rate limit, duplicate protection) | Implemented, tested |
| KV storage with 180-day TTL | Implemented, verified (KV `expiration` = submission + 180 days) |
| Cloudflare Turnstile | **Active in production** (widget "ELSTWICK inquiry form", managed mode) |
| Email notification (Resend) | **Code ready, not enabled.** Needs a verified sender domain and inbox (see OPERATIONS) |
| Custom domain `elstwick.biz.id` | **Not connected.** The zone is active in the Cloudflare account; owner approval required |
| Portfolio ventures | None published (register empty until verified) |

## 2. Information architecture

| Indonesian (default) | English | Purpose |
|---|---|---|
| `/` | `/en` | Hero, introduction, vision & mission, philosophy, lifecycle preview, portfolio status, principles, partnership, CTA |
| `/about` | `/en/about` | Identity, purpose, vision, mission, philosophy, principles, long-term direction |
| `/approach` | `/en/approach` | 8-stage lifecycle with sticky stage rail, decision rules, metrics |
| `/portfolio` | `/en/portfolio` | Venture register (Active / In development / Concept / Archived), criteria |
| `/contact` | `/en/contact` | 4-step inquiry form, `?type=general\|partnership\|venture\|business-development\|other` |
| `/privacy` | `/en/privacy` | Privacy notice (reflects actual configuration) |
| any unknown path | `/en/<unknown>` | Localized 404 with useful links (HTTP 404) |

Utility routes: `/lang/:lang?next=` (language switch), `/sitemap.xml`, `/robots.txt`, `POST /api/inquiries`, `GET /api/health` (configuration flags only).

### Customer journeys
- **First-time visitor:** Home → Approach (stage chips deep-link to `#stage-NN`) → Portfolio → Contact.
- **Partner:** Home partnership card → `/contact?type=partnership` (pre-selected) → reference number.
- **Founder:** Approach/Portfolio CTA → `/contact?type=venture` → reference number.

## 3. Architecture

```
Visitor ─► Cloudflare Pages
            ├─ /static/*  → static assets (CSS, JS, fonts, images)
            └─ _worker.js → Hono (server-rendered JSX, both languages)
                 POST /contact | /en/contact   (no-JS form)
                 POST /api/inquiries           (JS fetch)
                    → same-origin → honeypot + time trap → localized validation
                    → Turnstile siteverify → duplicate check (KV, 1 h)
                    → rate limit (KV, 5/h per salted IP hash)
                    → KV store (TTL 180 d) → reference ELS-XXXX-XXXX
                    → [optional] Resend notification, real outcome recorded on the record
```

| Layer | Choice | Notes |
|---|---|---|
| Framework | Hono 4 + Vite + `@hono/vite-cloudflare-pages` | Unchanged from v1 |
| Rendering | Server-side JSX; `public/static/app.js` enhances only | Fully usable without JS (form submits; Turnstile requires JS) |
| Storage | Cloudflare KV `INQUIRIES` | D1 free-plan quota exhausted; KV TTL enforces retention natively |
| Anti-spam | Turnstile (explicit render, compact below 300 px) | Secret only server-side |
| Email | Resend (optional) | Disabled until verified |
| Auth / DB / analytics | None | Not required for this site |

### Source layout
```
src/index.tsx          Routing (ID + /en), language switch, inquiry pipeline, SEO routes, headers
src/i18n/en.ts         English dictionary (defines the Dict type)
src/i18n/id.ts         Indonesian dictionary (must satisfy Dict → missing keys fail the build)
src/i18n/index.ts      Language helpers (localePath, parsePath, constants)
src/content/site.ts    Language-neutral config, retention, categories, portfolio register
src/lib/layout.tsx     Layout, header, language switch, footer, shared blocks
src/lib/inquiry.ts     Validation, Turnstile, KV storage, dedupe, rate limit, notification
src/pages/*.tsx        Page templates (all take `lang`)
public/static/         styles.css, app.js, fonts, favicon, og-image-{id,en}.png
```

### Adding a portfolio venture
Add an entry to `VENTURES` in `src/content/site.ts` with `name`, `status`, `category {id,en}`, `description {id,en}`, an optional `url`, and `approvedForPublication: true`. Build and deploy. Home, Portfolio and badges update automatically.

## 4. Build & deploy
```bash
npm install
npm run build
npx wrangler pages dev dist --ip 0.0.0.0 --port 3000   # local (uses .dev.vars + local KV)
npm run deploy                                          # Cloudflare Pages project "elstwick", branch main
```
Configuration, rollback and verification steps are covered in [OPERATIONS.md](OPERATIONS.md).

## 5. QA results (2026-12-04, measured)

**Lighthouse 12, mobile emulation, local production build:**

| Page | Perf | A11y | Best practices | SEO* | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 66 | 1.4 s | 0 | 0 ms |
| `/en` | 100 | 100 | 100 | 66 | 1.4 s | 0 | 80 ms |
| `/about` | 100 | 100 | 100 | 66 | 1.4 s | 0 | 0 ms |
| `/approach` | 100 | 100 | 100 | 66 | 1.4 s | 0 | 0 ms |
| `/portfolio` | 100 | 100 | 100 | 66 | 1.4 s | 0 | 40 ms |
| `/contact` | 98 | 100 | 100 | 66 | 2.4 s | 0 | 10 ms |
| `/en/contact` | 98 | 100 | 100 | 66 | 2.4 s | 0 | 50 ms |
| `/privacy` | 100 | 100 | 100 | 66 | 1.4 s | 0 | 0 ms |

\* The single failing SEO audit is `is-crawlable`, caused by the intentional `noindex` on non-canonical hosts (localhost, `*.pages.dev`). All other SEO audits pass: title, description, canonical, hreflang, robots.txt, status code, link text and crawlable anchors. On `elstwick.biz.id` indexing is allowed automatically.

**Functional tests (Playwright + curl):**
- All 14 page URLs return 200; unknown paths return a localized 404; trailing-slash URLs and `/id/*` redirect with 301.
- No horizontal overflow at 320, 375, 768, 1024, 1440 or 1920 px in either language.
- No console errors.
- Language switch via the UI works (ID → EN → ID). The choice persists across navigation and refresh. The open redirect in `/lang?next=//evil.com` is blocked.
- Mobile menu opens and closes (Esc, outside click), labels are localized, and the no-JS menu is visible.
- Skip link is the first Tab stop and moves focus to `<main>`. Reduced motion disables all animation.
- Form tests:
  - Localized client and server validation messages.
  - Missing Turnstile token → 400 (localized message).
  - Valid submission → 201 with a reference number.
  - Re-submitting the same message → same reference, `duplicate: true`, nothing stored twice.
  - 6th submission in an hour → 429.
  - Honeypot or too-fast submission → 400.
  - Cross-origin POST → 403.

**Limitations:** no formal WCAG audit with assistive-technology users. Lighthouse automated accessibility checks only.
