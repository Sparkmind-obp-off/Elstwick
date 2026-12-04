import { Hono, type Context } from 'hono'
import { getCookie, setCookie } from 'hono/cookie'
import { SITE } from './content/site'
import { DEFAULT_LANG, LANG_COOKIE, LANGS, isLang, localePath, parsePath, t, type Lang } from './i18n'
import {
  type Bindings,
  type FieldErrors,
  type StoredInquiry,
  bumpRateLimit,
  findDuplicate,
  fingerprint,
  hashIp,
  isRateLimited,
  LIMITS,
  makeReference,
  notificationEnabled,
  rememberSubmission,
  sendNotification,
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
  "connect-src 'self' https://challenges.cloudflare.com",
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
  h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()')
  h.set('Cross-Origin-Opener-Policy', 'same-origin')
  h.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
  const host = new URL(c.req.url).hostname
  if (host !== SITE.domain && host !== `www.${SITE.domain}`) {
    // Preview / pages.dev hosts must never be indexed.
    h.set('X-Robots-Tag', 'noindex, nofollow')
  }
  const ct = h.get('Content-Type') ?? ''
  if (!h.has('Cache-Control') && ct.includes('text/html')) h.set('Cache-Control', 'no-cache')
  if (c.req.path.startsWith('/api/')) h.set('Cache-Control', 'no-store')
})

/* ------------------------------------------------------------------ */
/* Language                                                            */
/* ------------------------------------------------------------------ */

const PAGES = ['/', '/about', '/approach', '/portfolio', '/contact', '/privacy'] as const

/** Language of a request: explicit URL prefix wins; otherwise the default (Indonesian). */
const langOf = (c: Context<Env>): Lang => parsePath(c.req.path).lang

/**
 * Explicit language switch. Sets a functional first-party cookie and
 * redirects to the requested page in that language. Only same-site paths are accepted.
 */
app.get('/lang/:lang', (c) => {
  const l = c.req.param('lang')
  if (!isLang(l)) return c.redirect('/', 302)
  let next = c.req.query('next') ?? localePath(l, '/')
  if (!next.startsWith('/') || next.startsWith('//') || next.includes('\\')) next = localePath(l, '/')
  setCookie(c, LANG_COOKIE, l, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'Lax', secure: true, httpOnly: true })
  return c.redirect(next, 302)
})

/**
 * Persist a remembered English preference: a visitor who chose EN and lands on an
 * unprefixed (Indonesian) URL from an internal/direct navigation is sent to /en.
 * Search-engine crawlers send no cookie, so both language versions stay indexable.
 */
app.use('*', async (c, next) => {
  if (c.req.method === 'GET' && !c.req.path.startsWith('/en') && (PAGES as readonly string[]).includes(c.req.path)) {
    const pref = getCookie(c, LANG_COOKIE)
    if (pref === 'en') {
      const url = new URL(c.req.url)
      return c.redirect(localePath('en', c.req.path) + url.search, 302)
    }
  }
  await next()
})

/* ------------------------------------------------------------------ */
/* Pages (both languages)                                              */
/* ------------------------------------------------------------------ */

const turnstileEnabled = (env: Bindings) => !!(env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY)

const baseState = (c: Context<Env>, lang: Lang): ContactState => ({
  lang,
  connected: !!c.env.INQUIRIES,
  turnstileSiteKey: turnstileEnabled(c.env) ? c.env.TURNSTILE_SITE_KEY : undefined,
  renderedAt: Date.now()
})

for (const lang of LANGS) {
  const p = (path: string) => localePath(lang, path)
  app.get(p('/'), (c) => c.html(<HomePage lang={lang} />))
  app.get(p('/about'), (c) => c.html(<AboutPage lang={lang} />))
  app.get(p('/approach'), (c) => c.html(<ApproachPage lang={lang} />))
  app.get(p('/portfolio'), (c) => c.html(<PortfolioPage lang={lang} />))
  app.get(p('/privacy'), (c) => c.html(<PrivacyPage lang={lang} notify={notificationEnabled(c.env)} />))
  app.get(p('/contact'), (c) => c.html(<ContactPage {...baseState(c, lang)} preselect={c.req.query('type') ?? ''} />))
  app.post(p('/contact'), (c) => handleFormPost(c, lang))
  for (const sub of ['about', 'approach', 'portfolio', 'contact', 'privacy']) {
    app.get(`${p('/' + sub)}/`, (c) => c.redirect(p('/' + sub), 301))
  }
}
app.get('/en/', (c) => c.redirect('/en', 301))
app.get('/index.html', (c) => c.redirect('/', 301))
app.get('/id', (c) => c.redirect('/', 301))
app.get('/id/*', (c) => c.redirect(c.req.path.slice(3) || '/', 301))

/* ------------------------------------------------------------------ */
/* Inquiry processing                                                  */
/* ------------------------------------------------------------------ */

type ProcessResult =
  | { ok: true; reference: string; duplicate: boolean }
  | { ok: false; status: number; code: string; message: string; errors?: FieldErrors }

async function processInquiry(c: Context<Env>, raw: Record<string, unknown>, lang: Lang): Promise<ProcessResult> {
  const s = t(lang).contact.server
  const kv = c.env.INQUIRIES
  if (!kv) return { ok: false, status: 503, code: 'not_connected', message: s.notConnected }

  // Spam: honeypot + time trap (generic message, no hints for bots).
  const honeypot = typeof raw.website === 'string' ? raw.website.trim() : ''
  const renderedAt = Number(raw.rendered_at)
  const elapsed = (Date.now() - renderedAt) / 1000
  if (honeypot || !Number.isFinite(renderedAt) || elapsed < LIMITS.minFillSeconds || elapsed > 60 * 60 * 24) {
    return { ok: false, status: 400, code: 'spam_check', message: s.spam }
  }

  const { data, errors } = validateInquiry(raw, lang)
  if (!data) return { ok: false, status: 422, code: 'validation', message: s.spam, errors }

  const ip = c.req.header('CF-Connecting-IP') ?? '0.0.0.0'

  if (turnstileEnabled(c.env)) {
    const token = typeof raw['cf-turnstile-response'] === 'string' ? (raw['cf-turnstile-response'] as string) : ''
    if (!(await verifyTurnstile(c.env.TURNSTILE_SECRET_KEY!, token, ip))) {
      return { ok: false, status: 400, code: 'turnstile', message: s.turnstile }
    }
  }

  try {
    const fp = await fingerprint(data)
    const existing = await findDuplicate(kv, fp)
    if (existing) return { ok: true, reference: existing, duplicate: true }

    const ipHash = await hashIp(ip, c.env.IP_HASH_SALT)
    if (await isRateLimited(kv, ipHash)) {
      return { ok: false, status: 429, code: 'rate_limited', message: s.rateLimited }
    }

    const now = new Date().toISOString()
    const record: StoredInquiry = {
      ...data,
      reference: makeReference(),
      lang,
      createdAt: now,
      consentAt: now,
      ipHash,
      status: 'new',
      notification: notificationEnabled(c.env) ? 'failed' : 'disabled'
    }
    // Persist first: the inquiry must never depend on email delivery.
    await storeInquiry(kv, record)
    await rememberSubmission(kv, fp, record.reference)
    c.executionCtx.waitUntil(bumpRateLimit(kv, ipHash).catch(() => undefined))

    if (notificationEnabled(c.env)) {
      c.executionCtx.waitUntil(
        (async () => {
          const outcome = await sendNotification(c.env, record)
          // Record the real delivery outcome on the stored inquiry.
          await storeInquiry(kv, { ...record, notification: outcome })
          if (outcome !== 'sent') console.error('inquiry_notification_failed', record.reference)
        })().catch(() => undefined)
      )
    }
    return { ok: true, reference: record.reference, duplicate: false }
  } catch (err) {
    console.error('inquiry_store_failed', err instanceof Error ? err.message : String(err))
    return { ok: false, status: 500, code: 'server_error', message: s.serverError }
  }
}

const sameOrigin = (c: Context<Env>): boolean => {
  const origin = c.req.header('Origin')
  if (!origin) return true
  try {
    return new URL(origin).host === new URL(c.req.url).host
  } catch {
    return false
  }
}

async function handleFormPost(c: Context<Env>, lang: Lang) {
  if (!sameOrigin(c)) return c.text(t(lang).contact.server.forbidden, 403)
  const body = (await c.req.parseBody()) as Record<string, unknown>
  const result = await processInquiry(c, body, lang)
  const state = baseState(c, lang)
  if (result.ok) {
    return c.html(<ContactPage {...state} successReference={result.reference} duplicate={result.duplicate} />)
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
}

app.post('/api/inquiries', async (c) => {
  let raw: Record<string, unknown>
  try {
    raw = await c.req.json()
  } catch {
    return c.json({ ok: false, code: 'bad_request', message: t(DEFAULT_LANG).contact.server.badRequest }, 400)
  }
  const lang: Lang = isLang(raw.lang) ? raw.lang : DEFAULT_LANG
  if (!sameOrigin(c)) return c.json({ ok: false, code: 'forbidden', message: t(lang).contact.server.forbidden }, 403)
  const result = await processInquiry(c, raw, lang)
  if (result.ok) return c.json({ ok: true, reference: result.reference, duplicate: result.duplicate }, result.duplicate ? 200 : 201)
  return c.json({ ok: false, code: result.code, message: result.message, errors: result.errors ?? {} }, result.status as 400)
})

/** Public configuration status only — never data, never secrets. */
app.get('/api/health', (c) =>
  c.json({
    ok: true,
    inquiryStorage: c.env.INQUIRIES ? 'connected' : 'not_connected',
    turnstile: turnstileEnabled(c.env),
    emailNotification: notificationEnabled(c.env)
  })
)

/* ------------------------------------------------------------------ */
/* SEO                                                                 */
/* ------------------------------------------------------------------ */

const PRIORITY: Record<string, string> = {
  '/': '1.0',
  '/about': '0.8',
  '/approach': '0.8',
  '/portfolio': '0.7',
  '/contact': '0.7',
  '/privacy': '0.3'
}

app.get('/sitemap.xml', (c) => {
  const o = SITE.canonicalOrigin
  const urls = PAGES.flatMap((path) =>
    LANGS.map((lang) => {
      const alts = LANGS.map(
        (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${o}${localePath(l, path)}"/>`
      ).join('\n')
      return `  <url>\n    <loc>${o}${localePath(lang, path)}</loc>\n${alts}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${o}${localePath('id', path)}"/>\n    <priority>${PRIORITY[path]}</priority>\n  </url>`
    })
  ).join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
  return c.body(xml, 200, { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' })
})

app.get('/robots.txt', (c) => {
  const host = new URL(c.req.url).hostname
  const isCanonical = host === SITE.domain || host === `www.${SITE.domain}`
  const body = isCanonical
    ? `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /lang/\n\nSitemap: ${SITE.canonicalOrigin}/sitemap.xml\n`
    : `User-agent: *\nDisallow: /\n`
  return c.text(body, 200, { 'Cache-Control': 'public, max-age=3600' })
})

/* ------------------------------------------------------------------ */
/* Errors                                                              */
/* ------------------------------------------------------------------ */

const notFound = (c: Context<Env>) => {
  if (c.req.path.startsWith('/api/')) return c.json({ ok: false, code: 'not_found' }, 404)
  return c.html(<NotFoundPage lang={langOf(c)} />, 404)
}
// Explicit catch-all: the @hono/vite-cloudflare-pages wrapper does not forward app.notFound.
app.all('*', notFound)
app.notFound(notFound)

app.onError((err, c) => {
  console.error('unhandled_error', err.message)
  if (c.req.path.startsWith('/api/')) return c.json({ ok: false, code: 'server_error' }, 500)
  return c.html(<ErrorPage lang={langOf(c)} />, 500)
})

export default app
