# ELSTWICK GROUP — Operations

All commands run from the repository root with `CLOUDFLARE_API_TOKEN` set. Cloudflare account: `a167a50f1272635d3c1145aab3cd8f98` · Pages project: `elstwick` · KV namespace `INQUIRIES`: `dd11af120f7c451488e9069878cd338b`.

## 1. Reading inquiries
```bash
npm run inquiries:list                       # all inquiry keys, chronological
npx wrangler kv key get "inquiry:<ISO>:<ELS-REF>" \
  --namespace-id dd11af120f7c451488e9069878cd338b --remote   # full JSON record
npx wrangler kv key delete "inquiry:<ISO>:<ELS-REF>" \
  --namespace-id dd11af120f7c451488e9069878cd338b --remote   # delete (e.g. on request)
```
Dashboard alternative: Workers & Pages → KV → `ELSTWICK_INQUIRIES`. Records expire automatically after 180 days. Suggested routine: review new inquiries weekly and reply from a verified mailbox.

## 2. Email notification (currently disabled)
**Why disabled:** no verified sender domain or verified inbox has been confirmed. The site never claims an email was sent; each record stores `notification: disabled | sent | failed`.

**Enable (free tier, Rp0):** Resend Free plan (checked 2026-12) = 3,000 emails/month, 100/day.
1. Create a Resend account and add domain `elstwick.biz.id`. Add the DNS records it shows (SPF/DKIM) in the Cloudflare zone. **This is a DNS change and needs owner approval.**
2. Create an API key with sending-only permission.
3. Set the secrets:
   ```bash
   echo "re_xxx"                          | npx wrangler pages secret put RESEND_API_KEY --project-name elstwick
   echo "owner@verified-inbox.example"    | npx wrangler pages secret put NOTIFY_TO      --project-name elstwick
   echo "ELSTWICK <notify@elstwick.biz.id>" | npx wrangler pages secret put NOTIFY_FROM  --project-name elstwick
   npm run deploy
   ```
4. Verify: `/api/health` shows `"emailNotification": true`. Submit a test inquiry and confirm the email arrives and the record shows `notification: "sent"`. The privacy notice switches automatically to name Resend.

## 3. Turnstile (active)
- Widget "ELSTWICK inquiry form", managed mode, hostnames `elstwick.pages.dev` and `elstwick.biz.id`.
- To add a hostname: Dashboard → Turnstile → widget → Hostname management.
- Server verification rejects missing, invalid, expired or reused tokens with HTTP 400 and a localized message. The widget auto-refreshes expired tokens.
- Local development uses Cloudflare's documented always-pass test keys in `.dev.vars`.

## 4. Deploy
```bash
npm run build && npx wrangler pages deploy dist --project-name elstwick --branch main
```
Post-deploy checklist:
- [ ] `/`, `/en`, all pages → 200; `/en/xyz` → 404 in English
- [ ] `/api/health` → `inquiryStorage: connected`, `turnstile: true`
- [ ] Contact form shows the Turnstile widget; a submission without a token is rejected
- [ ] Language switch ID ↔ EN works and persists
- [ ] `curl -I` shows CSP, HSTS and `X-Robots-Tag: noindex` on `pages.dev`

## 5. Rollback
- **Dashboard:** Workers & Pages → `elstwick` → Deployments → previous deployment → *Rollback to this deployment* (instant).
- **Git:** the baseline before the bilingual upgrade is tagged `v1.0-baseline` (commit `c00718f`, deployment `ab501964`).
  ```bash
  git checkout v1.0-baseline && npm ci && npm run build && npx wrangler pages deploy dist --project-name elstwick --branch main
  ```
  Secrets and KV data are unaffected by rollbacks.

## 6. Connecting `elstwick.biz.id` (requires owner approval — not done)
The zone `elstwick.biz.id` is **active** in this Cloudflare account.
```bash
npx wrangler pages domain add elstwick.biz.id --project-name elstwick   # or Dashboard → Custom domains
```
Cloudflare creates the DNS record. After it is active:
- `robots.txt` allows indexing and `X-Robots-Tag` is removed automatically.
- Submit `https://elstwick.biz.id/sitemap.xml` in Google Search Console.
- Optional: add `www` and redirect it to the apex.

## 7. Recovery
- **Form shows "not connected":** the KV binding is missing. Check `wrangler.jsonc` → `kv_namespaces`, then redeploy.
- **Turnstile always fails:** check that the hostname is in the widget's list and that both secrets are set (`wrangler pages secret list --project-name elstwick`).
- **Free-tier limits:** KV free = 1,000 writes/day. Each inquiry uses about 3–4 writes, so roughly 250 inquiries/day.
