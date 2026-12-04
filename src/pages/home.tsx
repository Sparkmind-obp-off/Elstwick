import { SITE, publishedVentures } from '../content/site'
import { t, type Lang } from '../i18n'
import { CtaBand, Layout, R, href, pad2 } from '../lib/layout'

export const HomePage = ({ lang }: { lang: Lang }) => {
  const d = t(lang)
  const h = d.home
  const ventures = publishedVentures()
  return (
    <Layout
      meta={{
        lang,
        path: '/',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': `${SITE.canonicalOrigin}/#organization`,
              name: SITE.name,
              url: SITE.canonicalOrigin,
              logo: `${SITE.canonicalOrigin}/static/apple-touch-icon.png`,
              description: d.meta.defaultDescription
            },
            {
              '@type': 'WebSite',
              '@id': `${SITE.canonicalOrigin}/#website`,
              url: SITE.canonicalOrigin,
              name: SITE.name,
              inLanguage: ['id', 'en'],
              publisher: { '@id': `${SITE.canonicalOrigin}/#organization` }
            }
          ]
        }
      }}
    >
      {/* Hero */}
      <section class="hero" id="hero-section" aria-labelledby="hero-title">
        <div class="container hero-inner">
          <div class="hero-copy">
            <p class="kicker kicker-light hero-kicker">{h.heroKicker}</p>
            <h1 class="hero-title" id="hero-title">
              <span class="hero-title-line">{h.heroTitleA}</span>
              <em class="hero-title-line">{h.heroTitleB}</em>
            </h1>
            <p class="hero-lede">{h.heroLede}</p>
            <div class="button-row">
              <a class="button button-primary" href={href(lang, '/approach')} id="hero-primary-cta">
                {h.ctaPrimary}
                <span class="button-arrow" aria-hidden="true">→</span>
              </a>
              <a class="button button-ghost-light" href={href(lang, '/contact')} id="hero-secondary-cta">
                {h.ctaSecondary}
              </a>
            </div>
          </div>
          <figure class="hero-figure" aria-hidden="true">
            <svg class="hero-diagram" viewBox="0 0 420 420" focusable="false">
              <circle cx="210" cy="210" r="196" class="ring ring-outer" />
              <circle cx="210" cy="210" r="138" class="ring ring-mid" />
              <circle cx="210" cy="210" r="78" class="ring ring-inner" />
              <line x1="210" y1="14" x2="210" y2="406" class="axis" />
              <line x1="14" y1="210" x2="406" y2="210" class="axis" />
              <g class="orbit">
                <circle cx="210" cy="72" r="6" class="node" />
                <circle cx="348" cy="210" r="6" class="node" />
                <circle cx="210" cy="348" r="6" class="node" />
                <circle cx="72" cy="210" r="6" class="node" />
              </g>
              <circle cx="210" cy="210" r="36" class="core" />
              <text x="210" y="222" text-anchor="middle" class="core-letter">
                E
              </text>
            </svg>
            <ul class="hero-figure-labels">
              <li class="label-top">{h.diagram[0]}</li>
              <li class="label-right">{h.diagram[1]}</li>
              <li class="label-bottom">{h.diagram[2]}</li>
              <li class="label-left">{h.diagram[3]}</li>
            </ul>
          </figure>
        </div>
        <div class="container hero-foot">
          {h.heroFoot.map((s, i) => (
            <span>
              <span class="hero-foot-index">{pad2(i + 1)}</span> {s}
            </span>
          ))}
        </div>
      </section>

      {/* Introduction */}
      <section class="section section-paper" id="introduction" aria-labelledby="intro-title">
        <div class="container split">
          <p class="kicker">{h.intro.kicker}</p>
          <div class="split-body">
            <h2 class="section-title section-title-wide" id="intro-title">
              <R r={h.intro.title} />
            </h2>
            <div class="prose-columns">
              <p>{h.intro.p1}</p>
              <p>{h.intro.p2}</p>
            </div>
            <a class="text-link" href={href(lang, '/about')}>
              {h.intro.link} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section class="section section-dark" id="vision-mission" aria-labelledby="vm-title">
        <div class="container vision-layout">
          <div class="vision-block">
            <p class="kicker kicker-light">{h.visionMission.kicker}</p>
            <h2 class="visually-hidden" id="vm-title">
              {h.visionMission.kicker}
            </h2>
            <p class="vision-label">{h.visionMission.visionLabel}</p>
            <p class="vision-statement">{d.vision}</p>
            <a class="text-link text-link-light" href={href(lang, '/about')}>
              {h.visionMission.link} <span aria-hidden="true">→</span>
            </a>
          </div>
          <div class="mission-block">
            <h3 class="vision-label">{h.visionMission.missionLabel}</h3>
            <ol class="mission-list">
              {d.mission.map((m, i) => (
                <li>
                  <span class="mission-index">{pad2(i + 1)}</span>
                  <span>{m}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section class="section section-light" id="philosophy" aria-labelledby="philosophy-title">
        <div class="container">
          <header class="section-header">
            <p class="kicker">{h.philosophy.kicker}</p>
            <h2 class="section-title" id="philosophy-title">
              <R r={h.philosophy.title} />
            </h2>
          </header>
          <ol class="pillar-grid">
            {d.philosophy.map((p, i) => (
              <li class="pillar">
                <span class="pillar-index">{pad2(i + 1)}</span>
                <h3 class="pillar-title">{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Lifecycle preview */}
      <section class="section section-dark" id="approach-preview" aria-labelledby="approach-preview-title">
        <div class="container">
          <header class="section-header section-header-split">
            <div>
              <p class="kicker kicker-light">{h.approach.kicker}</p>
              <h2 class="section-title" id="approach-preview-title">
                <R r={h.approach.title} />
              </h2>
            </div>
            <p class="section-intro">{h.approach.intro}</p>
          </header>
          <ol class="stage-strip">
            {d.lifecycle.map((s, i) => (
              <li class="stage-chip">
                <a class="stage-chip-link" href={`${href(lang, '/approach')}#stage-${pad2(i + 1)}`}>
                  <span class="stage-chip-number">{pad2(i + 1)}</span>
                  <span class="stage-chip-title">{s.title}</span>
                </a>
              </li>
            ))}
          </ol>
          <a class="button button-primary" href={href(lang, '/approach')}>
            {h.approach.cta} <span class="button-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* Portfolio */}
      <section class="section section-paper" id="portfolio-overview" aria-labelledby="portfolio-overview-title">
        <div class="container split">
          <p class="kicker">{h.portfolio.kicker}</p>
          <div class="split-body">
            <h2 class="section-title" id="portfolio-overview-title">
              <R r={h.portfolio.title} />
            </h2>
            {ventures.length === 0 ? (
              <div class="status-panel" role="note">
                <p class="status-panel-label">
                  <span class="status-dot status-dot-pending" aria-hidden="true"></span>
                  {h.portfolio.statusLabel}
                </p>
                <p>{h.portfolio.body}</p>
              </div>
            ) : (
              <ul class="venture-mini-list">
                {ventures.slice(0, 3).map((v) => (
                  <li>
                    <strong>{v.name}</strong> — {d.ventureStatus[v.status].label}
                  </li>
                ))}
              </ul>
            )}
            <a class="text-link" href={href(lang, '/portfolio')}>
              {h.portfolio.link} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section class="section section-light" id="principles" aria-labelledby="principles-title">
        <div class="container principles-layout">
          <header>
            <p class="kicker">{h.principles.kicker}</p>
            <h2 class="section-title" id="principles-title">
              <R r={h.principles.title} />
            </h2>
            <a class="text-link" href={`${href(lang, '/about')}#principles`}>
              {h.principles.link} <span aria-hidden="true">→</span>
            </a>
          </header>
          <ol class="principle-list">
            {d.principles.slice(0, 4).map((p, i) => (
              <li class="principle">
                <span class="principle-index">{pad2(i + 1)}</span>
                <div>
                  <h3 class="principle-title">{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Partnership */}
      <section class="section section-paper" id="partnership" aria-labelledby="partnership-title">
        <div class="container">
          <header class="section-header">
            <p class="kicker">{h.partnership.kicker}</p>
            <h2 class="section-title" id="partnership-title">
              <R r={h.partnership.title} />
            </h2>
            <p class="section-intro section-intro-dark">{h.partnership.intro}</p>
          </header>
          <ul class="audience-grid">
            {d.audiences.map((a, i) => (
              <li class="audience-card">
                <span class="pillar-index">{pad2(i + 1)}</span>
                <h3 class="audience-title">{a.title}</h3>
                <p>{a.body}</p>
                <a class="text-link" href={`${href(lang, '/contact')}?type=${a.type}`}>
                  {a.cta} <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={h.cta.title}
        body={h.cta.body}
        primary={{ href: href(lang, '/contact'), label: h.cta.primary }}
        secondary={{ href: href(lang, '/about'), label: h.cta.secondary }}
      />
    </Layout>
  )
}
