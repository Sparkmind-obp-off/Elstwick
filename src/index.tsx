import { Hono, type Context } from 'hono'
import { SITE } from './content/site'
import {
  type Bindings,
  type FieldErrors,
  hashIp,
  bumpRateLimit,
  isRateLimited,
  LIMITS,
  storeInquiry,
  validateInquiry,
  verifyTurnstile
} from './lib/inquiry'
import { AboutPage } from './pages/about'
import { ApproachPage } from './pages/approach'
import { ContactPage, type ContactState } from './pages/contact'
import { HomePage } from './pages/home'
import { ErrorPage, NotFoundPage, PrivacyPage } from './pages/misc'
import { PortfolioPage } from './pages/portfolio'

type Env = { Bindings: Bindings }
const app = new Hono<Env>()

/* ------------------------------------------------------------------ */
/* Security headers                                                    */
/* ------------------------------------------------------------------ */

const CSP = [
  "default-src 'self'",
  "script-src 'self' https://challenges.cloudflare.com",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  'frame-src https://challenges.cloudflare.com',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests'
].join('; ')

app.use('*', async (c, next) => {
  await next()
  const h = c.res.headers
  h.set('Content-Security-Policy', CSP)
  h.set('X-Content-Type-Options', 'nosniff')
  h.set('X-Frame-Options', 'DENY')
  h.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()')
  h.set('Cross-Origin-Opener-Policy', 'same-origin')
  h.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
  if (!h.has('Cache-Control') && (h.get('Content-Type') ?? '').includes('text/html')) {
    h.set('Cache-Control', 'public, max-age=0, must-revalidate')
  }
})

/* ------------------------------------------------------------------ */
/* Pages                                                               */
/* ------------------------------------------------------------------ */

app.get('/', (c) => c.html(<HomePage />))
app.get('/about', (c) => c.html(<AboutPage />))
app.get('/approach', (c) => c.html(<ApproachPage />))
app.get('/portfolio', (c) => c.html(<PortfolioPage />))
app.get('/privacy', (c) => c.html(<PrivacyPage />))

// Trailing-slash and legacy anchor-era redirects
for (const p of ['about', 'approach', 'portfolio', 'contact', 'privacy']) {
  app.get(`/${p}/`, (c) => c.redirect(`/${p}`, 301))
}
app.get('/index.html', (c) => c.redirect('/', 301))

const turnstileEnabled = (env: Bindings) => !!(env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY)

const baseState = (c: Context<Env>): ContactState => ({
  connected: !!c.env.INQUIRIES,
  turnstileSiteKey: turnstileEnabled(c.env) ? c.env.TURNSTILE_SITE_KEY : undefined,
  renderedAt: Date.now()
})

app.get('/contact', (c) => {
  const type = c.req.query('type') ?? ''
  return c.html(<ContactPage {...baseState(c)} preselect={type} />)
})

/* ------------------------------------------------------------------ */
/* Inquiry processing (shared by HTML form POST and JSON API)          */
/* ------------------------------------------------------------------ */

type ProcessResult =
  | { ok: true; reference: string }
  | { ok: false; status: number; code: string; message: string; errors?: FieldErrors }

async function processInquiry(c: Context<Env>, raw: Record<string, unknown>): Promise<ProcessResult> {
  const kv = c.env.INQUIRIES
  if (!kv) {
    return { ok: false, status: 503, code: 'not_connected', message: 'The inquiry form is not connected yet.' }
  }

  // Spam: honeypot + time trap. Respond as a generic failure to avoid tipping off bots.
  const honeypot = typeof raw.website === 'string' ? raw.website.trim() : ''
  const renderedAt = Number(raw.rendered_at)
  const elapsed = (Date.now() - renderedAt) / 1000
  if (honeypot || !Number.isFinite(renderedAt) || elapsed < LIMITS.minFillSeconds || elapsed > 60 * 60 * 24) {
    return {
      ok: false,
      status: 400,
      code: 'spam_check',
      message: 'We could not verify this submission. Please reload the page and try again.'
    }
  }

  const { data, errors } = validateInquiry(raw)
  if (!data) {
    return { ok: false, status: 422, code: 'validation', message: 'Please correct the highlighted fields.', errors }
  }

  const ip = c.req.header('CF-Connecting-IP') ?? '0.0.0.0'

  if (turnstileEnabled(c.env)) {
    const token = typeof raw['cf-turnstile-response'] === 'string' ? (raw['cf-turnstile-response'] as string) : ''
    const human = await verifyTurnstile(c.env.TURNSTILE_SECRET_KEY!, token, ip)
    if (!human) {
      return {
        ok: false,
        status: 400,
        code: 'turnstile',
        message: 'The anti-spam check did not complete. Please complete the verification and try again.'
      }
    }
  }

  try {
    const ipHash = await hashIp(ip, c.env.IP_HASH_SALT)
    if (await isRateLimited(kv, ipHash)) {
      return {
        ok: false,
        status: 429,
        code: 'rate_limited',
        message: 'Too many inquiries have been sent from your connection recently. Please try again later.'
      }
    }
    const reference = await storeInquiry(kv, data, ipHash)
    c.executionCtx.waitUntil(bumpRateLimit(kv, ipHash).catch(() => undefined))
    return { ok: true, reference }
  } catch (err) {
    console.error('inquiry_store_failed', err instanceof Error ? err.message : String(err))
    return {
      ok: false,
      status: 500,
      code: 'server_error',
      message: 'Something went wrong on our side and your inquiry was not saved. Please try again later.'
    }
  }
}

const sameOrigin = (c: Context<Env>): boolean => {
  const origin = c.req.header('Origin')
  if (!origin) return true // Non-browser or privacy-stripped requests; other checks still apply.
  try {
    return new URL(origin).host === new URL(c.req.url).host
  } catch {
    return false
  }
}

// No-JS fallback: classic form POST, server-rendered result.
app.post('/contact', async (c) => {
  if (!sameOrigin(c)) return c.text('Forbidden', 403)
  const body = (await c.req.parseBody()) as Record<string, unknown>
  const result = await processInquiry(c, body)
  const state = baseState(c)
  if (result.ok) {
    return c.html(<ContactPage {...state} successReference={result.reference} />)
  }
  c.status(result.status as 400)
  return c.html(
    <ContactPage
      {...state}
      values={{
        category: String(body.category ?? ''),
        name: String(body.name ?? ''),
        email: String(body.email ?? ''),
        organization: String(body.organization ?? ''),
        message: String(body.message ?? ''),
        consent: body.consent === 'yes' || body.consent === 'on'
      }}
      errors={result.errors}
      formError={result.code === 'validation' ? undefined : result.message}
    />
  )
})

// Progressive enhancement: JSON API used by /static/app.js.
app.post('/api/inquiries', async (c) => {
  if (!sameOrigin(c)) return c.json({ ok: false, code: 'forbidden', message: 'Forbidden' }, 403)
  let raw: Record<string, unknown>
  try {
    raw = await c.req.json()
  } catch {
    return c.json({ ok: false, code: 'bad_request', message: 'Invalid request body.' }, 400)
  }
  const result = await processInquiry(c, raw)
  if (result.ok) return c.json({ ok: true, reference: result.reference }, 201)
  return c.json(
    { ok: false, code: result.code, message: result.message, errors: result.errors ?? {} },
    result.status as 400
  )
})

app.get('/api/health', (c) =>
  c.json({ ok: true, inquiryStorage: c.env.INQUIRIES ? 'connected' : 'not_connected', turnstile: turnstileEnabled(c.env) })
)

/* ------------------------------------------------------------------ */
/* SEO                                                                 */
/* ------------------------------------------------------------------ */

const SITEMAP_PATHS = [
  { path: '/', priority: '1.0' },
  { path: '/about', priority: '0.8' },
  { path: '/approach', priority: '0.8' },
  { path: '/portfolio', priority: '0.7' },
  { path: '/contact', priority: '0.7' },
  { path: '/privacy', priority: '0.3' }
]

app.get('/sitemap.xml', (c) => {
  const urls = SITEMAP_PATHS.map(
    (u) => `  <url><loc>${SITE.canonicalOrigin}${u.path}</loc><priority>${u.priority}</priority></url>`
  ).join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  return c.body(xml, 200, { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' })
})

app.get('/robots.txt', (c) => {
  const host = new URL(c.req.url).hostname
  // Only the canonical production domain should be indexed; preview hosts (e.g. *.pages.dev) are disallowed.
  const isCanonical = host === SITE.domain || host === `www.${SITE.domain}`
  const body = isCanonical
    ? `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE.canonicalOrigin}/sitemap.xml\n`
    : `User-agent: *\nDisallow: /\n`
  return c.text(body, 200, { 'Cache-Control': 'public, max-age=3600' })
})

/* ------------------------------------------------------------------ */
/* Errors                                                              */
/* ------------------------------------------------------------------ */

const notFound = (c: Context<Env>) => {
  if (c.req.path.startsWith('/api/')) return c.json({ ok: false, code: 'not_found' }, 404)
  return c.html(<NotFoundPage />, 404)
}
// Explicit catch-all: the @hono/vite-cloudflare-pages wrapper cannot forward
// app.notFound handlers on current Hono versions, so we never rely on it.
app.all('*', notFound)
app.notFound(notFound)

app.onError((err, c) => {
  console.error('unhandled_error', err.message)
  if (c.req.path.startsWith('/api/')) return c.json({ ok: false, code: 'server_error' }, 500)
  return c.html(<ErrorPage />, 500)
})

export default app
