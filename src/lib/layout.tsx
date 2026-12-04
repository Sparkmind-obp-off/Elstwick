import type { Child } from 'hono/jsx'
import { raw } from 'hono/html'
import { SITE } from '../content/site'
import { HTML_LANG, LANGS, OG_LOCALE, localePath, t, type Lang, type Rich } from '../i18n'

export const ASSET_VERSION = '7'

export type PageMeta = {
  lang: Lang
  /** Logical (language-neutral) path, e.g. "/about". */
  path: string
  title?: string
  description?: string
  noindex?: boolean
  head?: Child
  jsonLd?: Record<string, unknown>
}

/** Renders `a <em>em</em> b`. */
export const R = ({ r }: { r: Rich }) => (
  <>
    {r.a}
    <em>{r.em}</em>
    {r.b}
  </>
)

/** Language-aware href helper. */
export const href = (lang: Lang, path: string) => localePath(lang, path)

const Wordmark = ({ lang, id }: { lang: Lang; id?: string }) => (
  <a class="wordmark" href={href(lang, '/')} id={id}>
    <span class="wordmark-mark" aria-hidden="true">
      E
    </span>
    <span class="wordmark-text">
      ELSTWICK<small> GROUP</small>
    </span>
    <span class="visually-hidden">{t(lang).common.homeLabel.replace('ELSTWICK GROUP', '')}</span>
  </a>
)

const LangSwitch = ({ lang, path, id }: { lang: Lang; path: string; id?: string }) => {
  const d = t(lang)
  return (
    <nav class="lang-switch" aria-label={d.common.langSwitch} id={id}>
      <ul>
        {LANGS.map((l) => (
          <li>
            {l === lang ? (
              <span class="lang-switch-current" aria-current="true" lang={HTML_LANG[l]}>
                <span aria-hidden="true">{l.toUpperCase()}</span>
                <span class="visually-hidden">{t(l).langName}</span>
              </span>
            ) : (
              <a
                href={`/lang/${l}?next=${encodeURIComponent(localePath(l, path))}`}
                lang={HTML_LANG[l]}
                hreflang={HTML_LANG[l]}
                rel="nofollow"
                title={d.common.switchTo}
              >
                <span aria-hidden="true">{l.toUpperCase()}</span>
                <span class="visually-hidden">{d.common.switchTo}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

export const Layout = ({ meta, children }: { meta: PageMeta; children: Child }) => {
  const { lang, path } = meta
  const d = t(lang)
  const title = meta.title ? `${meta.title} | ${SITE.name}` : d.meta.defaultTitle
  const description = meta.description ?? d.meta.defaultDescription
  const url = (l: Lang) => `${SITE.canonicalOrigin}${localePath(l, path)}`
  const canonical = url(lang)
  const ogImage = `${SITE.canonicalOrigin}/static/og-image-${lang}.png`
  const isActive = (p: string) => path === p || path.startsWith(`${p}/`)
  const nav = [
    { p: '/about', label: d.nav.about },
    { p: '/approach', label: d.nav.approach },
    { p: '/portfolio', label: d.nav.portfolio }
  ]

  return (
    <>
      {raw('<!doctype html>')}
      <html lang={HTML_LANG[lang]}>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{title}</title>
          <meta name="description" content={description} />
          {meta.noindex ? (
            <meta name="robots" content="noindex, follow" />
          ) : (
            <>
              <link rel="canonical" href={canonical} />
              {LANGS.map((l) => (
                <link rel="alternate" hreflang={HTML_LANG[l]} href={url(l)} />
              ))}
              <link rel="alternate" hreflang="x-default" href={url('id')} />
            </>
          )}
          <meta name="theme-color" content="#0f1712" />

          <meta property="og:type" content="website" />
          <meta property="og:site_name" content={SITE.name} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:url" content={canonical} />
          <meta property="og:image" content={ogImage} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content={d.meta.ogAlt} />
          <meta property="og:locale" content={OG_LOCALE[lang]} />
          <meta property="og:locale:alternate" content={OG_LOCALE[lang === 'id' ? 'en' : 'id']} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={ogImage} />

          <link rel="icon" href="/static/favicon.svg" type="image/svg+xml" />
          <link rel="icon" href="/static/favicon-32.png" sizes="32x32" type="image/png" />
          <link rel="apple-touch-icon" href="/static/apple-touch-icon.png" />
          <link rel="preload" href="/static/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
          <link rel="preload" href="/static/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
          <link rel="stylesheet" href={`/static/styles.css?v=${ASSET_VERSION}`} />
          {meta.jsonLd ? (
            <script type="application/ld+json">{raw(JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c'))}</script>
          ) : null}
          {meta.head}
          <script src={`/static/app.js?v=${ASSET_VERSION}`} defer></script>
        </head>
        <body data-lang={lang}>
          <a class="skip-link" href="#main">
            {d.common.skip}
          </a>
          <header class="site-header" id="site-header">
            <div class="site-header-inner container">
              <Wordmark lang={lang} id="header-home-link" />
              <div class="site-header-tools">
                <LangSwitch lang={lang} path={path} id="lang-switch-header" />
                <button
                  class="nav-toggle"
                  id="nav-toggle"
                  type="button"
                  aria-expanded="false"
                  aria-controls="primary-nav"
                  data-label-open={d.common.menu}
                  data-label-close={d.common.close}
                >
                  <span class="nav-toggle-bars" aria-hidden="true"></span>
                  <span class="nav-toggle-label">{d.common.menu}</span>
                </button>
              </div>
              <nav class="primary-nav" id="primary-nav" aria-label={d.common.primaryNav}>
                <ul class="primary-nav-list">
                  {nav.map((item) => (
                    <li>
                      <a href={href(lang, item.p)} aria-current={isActive(item.p) ? 'page' : undefined}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li class="primary-nav-cta">
                    <a
                      class="button button-primary button-small"
                      href={href(lang, '/contact')}
                      aria-current={isActive('/contact') ? 'page' : undefined}
                    >
                      {d.nav.contact}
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
                <Wordmark lang={lang} />
                <p class="site-footer-tagline">{d.footer.tagline}</p>
                <LangSwitch lang={lang} path={path} />
              </div>
              <nav class="site-footer-nav" aria-label={d.footer.footerNav}>
                <h2 class="site-footer-heading">{d.footer.groupHeading}</h2>
                <ul>
                  <li><a href={href(lang, '/about')}>{d.nav.about}</a></li>
                  <li><a href={href(lang, '/approach')}>{d.nav.approach}</a></li>
                  <li><a href={href(lang, '/portfolio')}>{d.nav.portfolio}</a></li>
                </ul>
              </nav>
              <nav class="site-footer-nav" aria-label={d.footer.legalNav}>
                <h2 class="site-footer-heading">{d.footer.connectHeading}</h2>
                <ul>
                  <li><a href={href(lang, '/contact')}>{d.footer.contact}</a></li>
                  <li><a href={`${href(lang, '/contact')}?type=partnership`}>{d.footer.partnerships}</a></li>
                  <li><a href={`${href(lang, '/contact')}?type=venture`}>{d.footer.ventures}</a></li>
                  <li><a href={href(lang, '/privacy')}>{d.footer.privacy}</a></li>
                </ul>
              </nav>
            </div>
            <div class="container site-footer-base">
              <p>
                © <span data-year>2026</span> {SITE.name}. {d.footer.rights}
              </p>
              <p class="site-footer-disclaimer">{d.footer.disclaimer}</p>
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
  index,
  children
}: {
  kicker: string
  title: Rich
  lede: string
  index?: string
  children?: Child
}) => (
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container page-hero-inner">
      <div class="page-hero-head">
        <p class="kicker">{kicker}</p>
        {index ? (
          <span class="page-hero-index" aria-hidden="true">
            {index}
          </span>
        ) : null}
      </div>
      <h1 class="page-hero-title" id="page-title">
        <R r={title} />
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
  title: Rich
  body: string
  primary: { href: string; label: string }
  secondary?: { href: string; label: string }
}) => (
  <section class="cta-band" aria-labelledby="cta-band-title">
    <div class="container cta-band-inner">
      <div>
        <h2 class="cta-band-title" id="cta-band-title">
          <R r={title} />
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

export const pad2 = (n: number) => String(n).padStart(2, '0')
