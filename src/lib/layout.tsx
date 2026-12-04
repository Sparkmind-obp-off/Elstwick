import type { Child } from 'hono/jsx'
import { raw } from 'hono/html'
import { NAV, SITE } from '../content/site'

export type PageMeta = {
  /** Path of the page, e.g. "/about". Used for canonical URL and active nav state. */
  path: string
  title?: string
  description?: string
  /** Set for error pages and utility pages that should not be indexed. */
  noindex?: boolean
  /** Extra <head> content (e.g. Turnstile loader on the contact page). */
  head?: Child
  /** Optional JSON-LD object (only factual data). */
  jsonLd?: Record<string, unknown>
}

const Wordmark = ({ id }: { id?: string }) => (
  <a class="wordmark" href="/" id={id} aria-label="ELSTWICK GROUP — home">
    <span class="wordmark-mark" aria-hidden="true">
      E
    </span>
    <span class="wordmark-text" aria-hidden="true">
      ELSTWICK<small>GROUP</small>
    </span>
  </a>
)

export const Layout = ({ meta, children }: { meta: PageMeta; children: Child }) => {
  const title = meta.title ? `${meta.title} | ${SITE.name}` : SITE.defaultTitle
  const description = meta.description ?? SITE.defaultDescription
  const canonical = `${SITE.canonicalOrigin}${meta.path === '/' ? '/' : meta.path}`
  const ogImage = `${SITE.canonicalOrigin}/static/og-image.png`
  const isActive = (href: string) => meta.path === href || meta.path.startsWith(`${href}/`)

  return (
    <>
      {raw('<!doctype html>')}
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{title}</title>
          <meta name="description" content={description} />
          {meta.noindex ? <meta name="robots" content="noindex, follow" /> : <link rel="canonical" href={canonical} />}
          <meta name="theme-color" content="#0f1712" />
          <meta name="color-scheme" content="light dark" />

          <meta property="og:type" content="website" />
          <meta property="og:site_name" content={SITE.name} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:url" content={canonical} />
          <meta property="og:image" content={ogImage} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content="ELSTWICK GROUP — Building businesses. Creating lasting value." />
          <meta property="og:locale" content={SITE.locale} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={ogImage} />

          <link rel="icon" href="/static/favicon.svg" type="image/svg+xml" />
          <link rel="icon" href="/static/favicon-32.png" sizes="32x32" type="image/png" />
          <link rel="apple-touch-icon" href="/static/apple-touch-icon.png" />
          <link rel="preload" href="/static/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
          <link rel="preload" href="/static/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
          <link rel="stylesheet" href="/static/styles.css?v=3" />
          {meta.jsonLd ? (
            <script type="application/ld+json">{raw(JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c'))}</script>
          ) : null}
          {meta.head}
          <script src="/static/app.js?v=3" defer></script>
        </head>
        <body>
          <a class="skip-link" href="#main">
            Skip to main content
          </a>
          <header class="site-header" id="site-header">
            <div class="site-header-inner container">
              <Wordmark id="header-home-link" />
              <button
                class="nav-toggle"
                id="nav-toggle"
                type="button"
                aria-expanded="false"
                aria-controls="primary-nav"
              >
                <span class="nav-toggle-bars" aria-hidden="true"></span>
                <span class="nav-toggle-label">Menu</span>
              </button>
              <nav class="primary-nav" id="primary-nav" aria-label="Primary">
                <ul class="primary-nav-list">
                  {NAV.map((item) => (
                    <li>
                      <a href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li class="primary-nav-cta">
                    <a
                      class="button button-primary button-small"
                      href="/contact"
                      aria-current={isActive('/contact') ? 'page' : undefined}
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </header>

          <main id="main" tabindex={-1}>
            {children}
          </main>

          <footer class="site-footer" id="site-footer">
            <div class="container site-footer-grid">
              <div class="site-footer-brand">
                <Wordmark />
                <p class="site-footer-tagline">{SITE.tagline}</p>
              </div>
              <nav class="site-footer-nav" aria-label="Footer">
                <h2 class="site-footer-heading">Group</h2>
                <ul>
                  <li><a href="/about">About</a></li>
                  <li><a href="/approach">Our Approach</a></li>
                  <li><a href="/portfolio">Portfolio</a></li>
                </ul>
              </nav>
              <nav class="site-footer-nav" aria-label="Contact and legal">
                <h2 class="site-footer-heading">Connect</h2>
                <ul>
                  <li><a href="/contact">Contact</a></li>
                  <li><a href="/contact?type=partnership">Partnerships</a></li>
                  <li><a href="/contact?type=venture">Venture proposals</a></li>
                  <li><a href="/privacy">Privacy notice</a></li>
                </ul>
              </nav>
            </div>
            <div class="container site-footer-base">
              <p>
                © <span data-year>2026</span> {SITE.name}. All rights reserved.
              </p>
              <p class="site-footer-disclaimer">
                ELSTWICK GROUP is a business brand based in {SITE.market}. It does not offer investment products or solicit
                public investment.
              </p>
            </div>
          </footer>
        </body>
      </html>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Shared building blocks                                              */
/* ------------------------------------------------------------------ */

export const PageHero = ({
  kicker,
  title,
  lede,
  children
}: {
  kicker: string
  title: Child
  lede: string
  children?: Child
}) => (
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container page-hero-inner">
      <p class="kicker">{kicker}</p>
      <h1 class="page-hero-title" id="page-title">
        {title}
      </h1>
      <p class="lede">{lede}</p>
      {children}
    </div>
  </section>
)

export const CtaBand = ({
  title,
  body,
  primary,
  secondary
}: {
  title: Child
  body: string
  primary: { href: string; label: string }
  secondary?: { href: string; label: string }
}) => (
  <section class="cta-band" aria-labelledby="cta-band-title">
    <div class="container cta-band-inner">
      <div>
        <h2 class="cta-band-title" id="cta-band-title">
          {title}
        </h2>
        <p>{body}</p>
      </div>
      <div class="button-row">
        <a class="button button-primary" href={primary.href}>
          {primary.label}
          <span class="button-arrow" aria-hidden="true">→</span>
        </a>
        {secondary ? (
          <a class="button button-ghost" href={secondary.href}>
            {secondary.label}
          </a>
        ) : null}
      </div>
    </div>
  </section>
)
