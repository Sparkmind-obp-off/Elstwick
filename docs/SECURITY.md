# ELSTWICK GROUP — Security & Privacy

## Controls in place
| Area | Control |
|---|---|
| Transport | HTTPS (Cloudflare), HSTS `max-age=31536000; includeSubDomains` |
| CSP | `default-src 'self'`; scripts limited to self + `challenges.cloudflare.com`; no inline script/style; `frame-ancestors 'none'`; `form-action 'self'`; `object-src 'none'` |
| Other headers | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin` |
| Indexing | `X-Robots-Tag: noindex` and `robots.txt Disallow` on every non-canonical host |
| XSS | All output escaped by Hono JSX; JSON-LD escapes `<`; notification email HTML-escapes content; client renders success via `textContent` |
| Input | Server-side validation (length, email format, category whitelist, ≤ 3 links, control-character stripping, NFC normalisation) |
| Abuse | Same-origin check (403), honeypot, minimum fill time 3 s, Turnstile server verification, rate limit 5/h per salted IP hash, duplicate suppression 1 h |
| Redirects | `/lang/*?next=` accepts only same-site paths |
| Cookies | One functional cookie `elstwick_lang` (HttpOnly, Secure, SameSite=Lax). No tracking |
| Dependencies | `npm audit` = 0 vulnerabilities (2026-12-04) |

## Secrets
Secrets are stored as **encrypted Cloudflare Pages secrets** and never committed. Locally they live in `.dev.vars`, which is gitignored and uses Cloudflare's public Turnstile test keys.

| Secret | Status |
|---|---|
| `IP_HASH_SALT` | Set |
| `TURNSTILE_SITE_KEY` | Set (public by nature; rendered in the page) |
| `TURNSTILE_SECRET_KEY` | Set (server-only) |
| `RESEND_API_KEY`, `NOTIFY_TO`, `NOTIFY_FROM` | Not set (notification disabled) |

## Inquiry data access
- There is **no public endpoint that returns inquiry data.** `/api/health` exposes only booleans: storage connected, Turnstile enabled, email enabled.
- KV keys are reachable only through the Cloudflare API with an authenticated account token. `npm run inquiries:list` is a local CLI wrapper around `wrangler kv`, so it fails without `CLOUDFLARE_API_TOKEN` and exposes nothing publicly.
- Stored fields: category, name, email, organisation, message, language, timestamps, salted IP hash, notification status. Raw IP addresses are not stored.

## Retention
- `inquiry:*` keys are written with `expirationTtl = 180 days`. Cloudflare deletes them automatically (verified: KV `expiration` equals submission time + 180 days).
- `ratelimit:*` and `dedupe:*` keys expire after 1 hour.

## Incident response basics
1. **Suspected token leak:** revoke the Cloudflare API token in the dashboard. Rotate the Turnstile secret (Turnstile → widget → Rotate secret) and run `wrangler pages secret put TURNSTILE_SECRET_KEY`. Rotate `IP_HASH_SALT`.
2. **Spam wave:** confirm Turnstile is active (`/api/health`). Consider lowering `LIMITS.rateLimitCount` in `src/lib/inquiry.ts` and redeploying.
3. **Defacement or bad release:** roll back to the previous deployment (see OPERATIONS.md).
4. **Data request from an individual:** locate the record by reference via `wrangler kv key list --prefix inquiry:`, then export or delete it with `wrangler kv key get/delete`.

## Items for qualified counsel (not legal advice)
- Review the privacy notice against Indonesia's Personal Data Protection Law (UU PDP No. 27/2022) and its implementing regulations: lawful basis, data subject rights process, controller identity and contact details.
- A dedicated privacy contact channel must be published once a verified mailbox exists.
- Cross-border processing disclosure, since Cloudflare infrastructure is global.
