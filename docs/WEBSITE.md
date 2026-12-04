# ELSTWICK GROUP — Website: Product, Architecture & Operations

## 1. Repository audit (before this release)

| Item | Finding | Action |
|---|---|---|
| `index.html` + `styles.css` | Single static landing page, anchor-only navigation, no mobile nav (links hidden < 760px), Georgia serif accents, Google Fonts | Replaced with a multi-page Hono app; visual direction (forest / ivory / lime, Manrope + DM Sans) retained and refined |
| Contact | `mailto:hello@elstwick.biz.id` — unverified placeholder | Removed. Replaced with a real inquiry form backed by Cloudflare KV |
| Portfolio | Capability cards labelled as portfolio; honest disclaimer | Replaced with a status-driven portfolio register (empty until verified) |
| SEO | Description only | Titles, descriptions, canonicals, OG/Twitter, sitemap, robots, JSON-LD Organization |
| Accessibility | No skip link, no focus styles, low-contrast 8–9px text | Skip link, visible focus, ≥13px text, AA-oriented colours, reduced-motion support |
| Docs (`STRATEGY`, `OPERATING-MODEL`, `ROADMAP`) | Valid and useful | Preserved unchanged |

## 2. Sitemap / information architecture

```
/                 Home — hero, intro, philosophy, approach preview, portfolio status, principles, partnership, CTA
/about            Who we are, why we exist, vision & mission, philosophy, principles, long-term direction
/approach         8-stage lifecycle (question + exit gate per stage), decision rules, what we measure
/portfolio        Venture register (status-labelled), status definitions, evaluation criteria
/contact          4-step inquiry form (?type=general|partnership|venture|business-development|other)
/privacy          Privacy notice (collection, purpose, storage, retention, tracking)
/sitemap.xml      Canonical URLs
/robots.txt       Allow on elstwick.biz.id only; Disallow on *.pages.dev previews
/api/inquiries    POST JSON — inquiry submission (used by progressive enhancement)
/api/health       GET — storage/turnstile configuration status (no secrets)
```

Customer journeys: first-time visitor (Home → Approach → Portfolio → Contact), partner (Home → About/Approach → partnership card → `/contact?type=partnership`), founder (Approach/Portfolio CTA → `/contact?type=venture`). The inquiry type is pre-selected from the CTA.

## 3. Architecture

```
Visitor ──► Cloudflare Pages (static /static/* assets)
        └─► Pages Function (_worker.js, Hono, server-rendered JSX)
                 └─ POST /contact  (no-JS form)      ┐
                 └─ POST /api/inquiries (JS fetch)   ┴─► same-origin check → honeypot + time-trap
                                                         → validation → [Turnstile, if configured]
                                                         → KV rate limit (5/h per hashed IP)
                                                         → KV store (TTL 180 days) → reference ELS-XXXX-XXXX
```

- **Stack:** Hono 4 + Vite + `@hono/vite-cloudflare-pages`. HTML is server-rendered; `public/static/app.js` only enhances (mobile menu, inline validation, fetch submit). The whole site, including the form, works without JavaScript.
- **Content:** all copy and structured data in `src/content/site.ts`.
- **Storage decision:** D1 was preferred but the Cloudflare account has reached its free-plan D1 database limit. Cloudflare KV (free tier) is used instead; its native expiration enforces the retention policy with no cron. Rate limiting is best-effort (KV is eventually consistent). Note: Genspark *hosted* deploy does not support KV — this project uses BYOK Pages deploy, where KV is supported.
- **Not included (by design):** Clerk/auth, D1, email delivery, analytics, CI/CD. Add only when there is a verified need.
- **Security:** strict CSP (no inline script/style), HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, COOP. All output escaped by Hono JSX. IPs stored only as salted SHA-256 hashes.

### Adding a portfolio venture
Edit `VENTURES` in `src/content/site.ts`, set `approvedForPublication: true`, build and deploy. The Home overview and Portfolio page update automatically.

## 4. Configuration

| Name | Type | Required | Purpose |
|---|---|---|---|
| `INQUIRIES` | KV binding (`wrangler.jsonc`) | Yes for a working form | Inquiry + rate-limit storage. Without it the form honestly shows "not yet connected". |
| `IP_HASH_SALT` | Secret | Recommended | Salt for IP hashing. Falls back to a built-in default. |
| `TURNSTILE_SITE_KEY` | Secret/var | Optional | Enables Cloudflare Turnstile widget (free). |
| `TURNSTILE_SECRET_KEY` | Secret | Optional | Server verification. Turnstile activates only when both keys are set. |

```bash
openssl rand -hex 32 | npx wrangler pages secret put IP_HASH_SALT --project-name elstwick
```

For local development put secrets in `.dev.vars` (gitignored).

## 5. Build, run, deploy

```bash
npm install
npm run build                    # → dist/_worker.js + dist/static
npx wrangler pages dev dist --ip 0.0.0.0 --port 3000   # local, uses local KV
npm run deploy                   # wrangler pages deploy dist --project-name elstwick --branch main
```

Reading inquiries:
```bash
npm run inquiries:list                                         # list keys (chronological)
npx wrangler kv key get "<key>" --namespace-id dd11af120f7c451488e9069878cd338b --remote
```

### Custom domain (requires owner approval — not done)
`elstwick.biz.id` must be an active zone in the same Cloudflare account, then:
```bash
npx wrangler pages domain add elstwick.biz.id --project-name elstwick
```
or Dashboard → Pages → elstwick → Custom domains. Cloudflare creates the CNAME. Only after that will `robots.txt` allow indexing.

### Rollback
Dashboard → Workers & Pages → elstwick → Deployments → choose a previous deployment → *Rollback to this deployment*. Or `git revert` + `npm run deploy`.

### Production verification checklist
- [ ] All 6 pages return 200, unknown path returns 404 page
- [ ] `/api/health` → `inquiryStorage: "connected"`
- [ ] Submit a test inquiry → reference shown → key visible via `inquiries:list` → delete test key
- [ ] Mobile menu opens/closes (Esc, outside click)
- [ ] `robots.txt` = Disallow on pages.dev, Allow on custom domain
- [ ] Security headers present (`curl -I`)

## 6. Open blockers / owner decisions

1. **Custom domain / DNS** for `elstwick.biz.id` — needs explicit approval.
2. **Inquiry notification** — submissions are stored, not emailed. Choose a verified free email provider (e.g. Resend free tier) and a verified inbox before adding notifications.
3. **Verified contact email** — `hello@elstwick.biz.id` is not published until ownership/mail routing is verified.
4. **Turnstile** — optional; create a free widget and set the two keys.
5. **Privacy contact channel** and legal review of the privacy notice.
6. **First portfolio venture** — none published until verified and approved.
