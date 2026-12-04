# ELSTWICK GROUP

**Parent company platform and business portfolio.**
Corporate website for `elstwick.biz.id`: Hono on Cloudflare Pages, server-rendered and progressively enhanced.

ELSTWICK is the parent-company identity for building, owning, operating and growing a portfolio of independent businesses. The group is designed to be practical and revenue-oriented: validate demand, launch focused ventures, establish repeatable operations and allocate capital only when evidence supports it.

## URLs

- **Production (Cloudflare Pages, BYOK):** https://elstwick.pages.dev (Indonesian) · https://elstwick.pages.dev/en (English)
- **Custom domain:** `elstwick.biz.id` (zone is active in Cloudflare; not connected to the site yet, owner approval required)
- **Repository:** https://github.com/Sparkmind-obp-off/Elstwick
- **Rollback baseline:** tag `v1.0-baseline` (commit `c00718f`)

## Website status

| Area | Status |
|---|---|
| 7 pages × 2 languages (ID primary, EN secondary), language selector with persistence | Implemented and tested |
| Premium design system, responsive 320 px → wide, no-JS fallback, reduced motion | Implemented and tested |
| Inquiry form: validation (ID/EN), honeypot, time trap, same-origin, rate limit, duplicate protection | Implemented and tested |
| KV storage with 180-day automatic expiry | Implemented and verified |
| Cloudflare Turnstile | **Active** in production |
| Email notification (Resend) | Code ready, **not enabled** (needs verified domain and inbox) |
| SEO: canonical, hreflang, per-language OG, sitemap with alternates, robots | Implemented (indexing only on `elstwick.biz.id`) |
| Lighthouse (mobile, measured) | Perf 98–100 · A11y 100 · Best Practices 100 |
| Portfolio ventures | **None published.** The register stays empty until ventures are verified |

### Entry points
ID: `/` `/about` `/approach` `/portfolio` `/contact` `/privacy` · EN: `/en` `/en/about` … · `/lang/{id|en}` · `/sitemap.xml` · `/robots.txt` · `POST /api/inquiries` · `GET /api/health`

## Quick start

```bash
npm install
npm run build
npx wrangler pages dev dist --ip 0.0.0.0 --port 3000
npm run deploy            # Cloudflare Pages (project: elstwick)
npm run inquiries:list    # read submitted inquiries (remote KV, needs CLOUDFLARE_API_TOKEN)
```

## Documentation
- [docs/WEBSITE.md](docs/WEBSITE.md): architecture, pages, journeys, QA results
- [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md): tokens, typography, components, breakpoints
- [docs/I18N.md](docs/I18N.md): languages, dictionaries, switching, hreflang
- [docs/SECURITY.md](docs/SECURITY.md): controls, secrets, data access, retention, incident response
- [docs/OPERATIONS.md](docs/OPERATIONS.md): inquiries, email, Turnstile, deploy, rollback, custom domain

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
- `docs/WEBSITE.md`, `DESIGN-SYSTEM.md`, `I18N.md`, `SECURITY.md`, `OPERATIONS.md`: website documentation.

## Important notice

This repository is a business and product planning foundation, not proof that ELSTWICK is an incorporated company, licensed holding company or legally cleared trademark. Obtain current professional advice and verify requirements with the relevant Indonesian authorities before incorporation, regulated activity or trademark filing.

_Last updated: 2026-12-04_
