import { t, type Lang } from '../i18n'
import { Layout, PageHero, R, href } from '../lib/layout'

export const PrivacyPage = ({ lang, notify }: { lang: Lang; notify: boolean }) => {
  const d = t(lang)
  const p = d.privacy
  return (
    <Layout meta={{ lang, path: '/privacy', ...d.meta.pages.privacy }}>
      <PageHero kicker={p.kicker} title={p.title} lede={p.lede} />
      <section class="section section-paper" aria-label={p.kicker}>
        <div class="container prose">
          {p.sections.map((s, i) => {
            // Email section reflects actual configuration, never a claim.
            const paras = i === 3 && notify ? [p.notifyOn] : s.p
            return (
              <>
                <h2>{s.h}</h2>
                {paras.map((x) => (
                  <p>{x}</p>
                ))}
              </>
            )
          })}
          <p class="fine-print">{p.updated}</p>
        </div>
      </section>
    </Layout>
  )
}

export const NotFoundPage = ({ lang }: { lang: Lang }) => {
  const d = t(lang)
  const n = d.notFound
  const links = [
    { p: '/about', l: d.nav.about },
    { p: '/approach', l: d.nav.approach },
    { p: '/portfolio', l: d.nav.portfolio },
    { p: '/contact', l: d.nav.contact }
  ]
  return (
    <Layout meta={{ lang, path: '/404', ...d.meta.pages.notFound, noindex: true }}>
      <section class="page-hero page-hero-tall" aria-labelledby="page-title">
        <div class="container page-hero-inner not-found">
          <div>
            <p class="kicker">{n.kicker}</p>
            <h1 class="page-hero-title" id="page-title">
              <R r={n.title} />
            </h1>
            <p class="lede">{n.lede}</p>
            <div class="button-row">
              <a class="button button-primary" href={href(lang, '/')}>
                {n.home} <span class="button-arrow" aria-hidden="true">→</span>
              </a>
              <a class="button button-ghost" href={href(lang, '/contact')}>
                {n.contact}
              </a>
            </div>
          </div>
          <nav class="not-found-links" aria-labelledby="nf-links-title">
            <h2 class="site-footer-heading" id="nf-links-title">
              {n.usefulTitle}
            </h2>
            <ul>
              {links.map((x) => (
                <li>
                  <a href={href(lang, x.p)}>
                    {x.l} <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </Layout>
  )
}

export const ErrorPage = ({ lang }: { lang: Lang }) => {
  const d = t(lang)
  const er = d.error
  return (
    <Layout meta={{ lang, path: '/500', ...d.meta.pages.error, noindex: true }}>
      <section class="page-hero page-hero-tall" aria-labelledby="page-title">
        <div class="container page-hero-inner">
          <p class="kicker">{er.kicker}</p>
          <h1 class="page-hero-title" id="page-title">
            <R r={er.title} />
          </h1>
          <p class="lede">{er.lede}</p>
          <div class="button-row">
            <a class="button button-primary" href={href(lang, '/')}>
              {er.home}
            </a>
          </div>
        </div>
      </section>
    </Layout>
  )
}
