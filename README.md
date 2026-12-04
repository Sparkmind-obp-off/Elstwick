# ELSTWICK GROUP

**Parent company platform and business portfolio.**
Corporate website for `elstwick.biz.id`: Hono on Cloudflare Pages, server-rendered and progressively enhanced.

ELSTWICK is the parent-company identity for building, owning, operating and growing a portfolio of independent businesses. The group is designed to be practical and revenue-oriented: validate demand, launch focused ventures, establish repeatable operations and allocate capital only when evidence supports it.

## URLs

- **Production (Cloudflare Pages, BYOK):** https://elstwick.pages.dev
- **Custom domain:** `elstwick.biz.id` (not yet connected; DNS changes need owner approval)
- **Repository:** https://github.com/Sparkmind-obp-off/Elstwick

## Website status

| Area | Status |
|---|---|
| Pages: Home, About, Our Approach, Portfolio, Contact, Privacy, 404 | Implemented and tested |
| Responsive (320 px → wide desktop), mobile navigation, no-JS fallback | Implemented and tested |
| Accessibility: skip link, focus states, labels, ARIA errors, reduced motion | Implemented and checked (no formal audit) |
| SEO: titles, descriptions, canonicals, OG/Twitter, sitemap, robots, JSON-LD | Implemented |
| Inquiry form: validation, honeypot, time trap, same-origin check, KV rate limit, KV storage (180-day TTL) | Implemented and tested |
| Cloudflare Turnstile | Code ready, **not enabled** (no keys yet) |
| Email notification of inquiries | **Not implemented** (no verified provider or inbox) |
| Portfolio ventures | **None published.** The register is empty until ventures are verified |

### Entry points
`/` · `/about` · `/approach` · `/portfolio` · `/contact?type=general|partnership|venture|business-development|other` · `/privacy` · `/sitemap.xml` · `/robots.txt` · `POST /contact` (form) · `POST /api/inquiries` (JSON) · `GET /api/health`

## Quick start

```bash
npm install
npm run build
npx wrangler pages dev dist --ip 0.0.0.0 --port 3000
npm run deploy            # Cloudflare Pages (project: elstwick)
npm run inquiries:list    # read submitted inquiries (remote KV)
```

Full architecture, configuration, deployment, rollback and the verification checklist: **[docs/WEBSITE.md](docs/WEBSITE.md)**.

## Project structure

```
src/index.tsx          Routes, security headers, inquiry handling, sitemap/robots
src/content/site.ts    All copy + portfolio register (single source of truth)
src/lib/layout.tsx     Layout, header/nav, footer, shared blocks
src/lib/inquiry.ts     Validation, spam checks, KV storage and rate limiting
src/pages/*.tsx        Page templates
public/static/         styles.css, app.js, self-hosted fonts, icons, OG image
docs/                  Strategy, operating model, roadmap, website docs
```

## Data
- **Inquiry** (KV key `inquiry:<ISO time>:<ref>`): category, name, email, organisation?, message, consentAt, createdAt, ipHash, status. Expires after 180 days.
- **Rate limit** (KV key `ratelimit:<ipHash>`): counter, expires after 1 hour.

## Current group status

- Brand: **ELSTWICK**, user-locked. Group styling: **ELSTWICK GROUP**.
- Domain: `elstwick.biz.id`. The owner reports it as purchased; DNS is not yet connected to the site.
- Stage: foundation and operating model.
- Legal entity, permits, tax setup, banking, subsidiaries: **not yet established or verified**.

## Operating principles

1. Revenue and customer evidence before complexity.
2. Rp0-first: free-tier and open-source options first.
3. No paid services, actors, credits, subscriptions or purchases without explicit approval.
4. No production DNS change, public launch, legal filing or production data mutation without owner approval.
5. Separate verified facts, owner-reported facts, assumptions and open decisions.
6. Each venture must have a clear customer, offer, delivery model, unit economics and validation plan.
7. Keep parent governance lean; let operating ventures own their day-to-day execution.

## Repository map

- `docs/STRATEGY.md`: parent-company strategy and portfolio model.
- `docs/OPERATING-MODEL.md`: governance, venture lifecycle and decision rights.
- `docs/ROADMAP.md`: staged execution plan and release gates.
- `docs/WEBSITE.md`: website audit, IA, architecture, configuration, deployment, QA, blockers.

## Important notice

This repository is a business and product planning foundation, not proof that ELSTWICK is an incorporated company, licensed holding company or legally cleared trademark. Obtain current professional advice and verify requirements with the relevant Indonesian authorities before incorporation, regulated activity or trademark filing.

_Last updated: 2026-12-04_
