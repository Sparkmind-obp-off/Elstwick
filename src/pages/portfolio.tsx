import { VENTURE_STATUSES, publishedVentures } from '../content/site'
import { t, type Lang } from '../i18n'
import { CtaBand, Layout, PageHero, R, href, pad2 } from '../lib/layout'

export const PortfolioPage = ({ lang }: { lang: Lang }) => {
  const d = t(lang)
  const p = d.portfolio
  const ventures = publishedVentures()
  return (
    <Layout meta={{ lang, path: '/portfolio', ...d.meta.pages.portfolio }}>
      <PageHero kicker={p.kicker} title={p.title} lede={p.lede} index="03" />

      <section class="section section-paper" id="portfolio-status" aria-labelledby="status-title">
        <div class="container">
          <header class="section-header">
            <p class="kicker">{p.status.kicker}</p>
            <h2 class="section-title" id="status-title">
              {p.status.title}
            </h2>
          </header>

          {ventures.length === 0 ? (
            <div class="empty-state" role="note">
              <span class="status-dot status-dot-pending" aria-hidden="true"></span>
              <div>
                <h3 class="empty-state-title">{p.emptyTitle}</h3>
                <p>{p.emptyBody}</p>
              </div>
            </div>
          ) : (
            VENTURE_STATUSES.map((status) => {
              const group = ventures.filter((v) => v.status === status)
              if (!group.length) return null
              return (
                <div class="venture-group">
                  <h3 class="venture-group-title">{d.ventureStatus[status].label}</h3>
                  <ul class="venture-grid">
                    {group.map((v) => (
                      <li class="venture-card">
                        <span class={`badge badge-${v.status}`}>{d.ventureStatus[v.status].label}</span>
                        <h4 class="venture-name">{v.name}</h4>
                        <p class="venture-sector">{v.category[lang]}</p>
                        <p>{v.description[lang]}</p>
                        {v.url ? (
                          <a class="text-link" href={v.url} rel="noopener" target="_blank">
                            {p.visit} {v.name} <span class="visually-hidden">{p.newTab}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })
          )}
        </div>
      </section>

      <section class="section section-light" id="status-definitions" aria-labelledby="definitions-title">
        <div class="container">
          <header class="section-header">
            <p class="kicker">{p.definitions.kicker}</p>
            <h2 class="section-title" id="definitions-title">
              <R r={p.definitions.title} />
            </h2>
          </header>
          <dl class="status-grid">
            {VENTURE_STATUSES.map((s) => (
              <div class="status-card">
                <dt>
                  <span class={`badge badge-${s}`}>{d.ventureStatus[s].label}</span>
                </dt>
                <dd>{d.ventureStatus[s].description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section class="section section-dark" id="evaluation" aria-labelledby="evaluation-title">
        <div class="container">
          <header class="section-header section-header-split">
            <div>
              <p class="kicker kicker-light">{p.evaluation.kicker}</p>
              <h2 class="section-title" id="evaluation-title">
                <R r={p.evaluation.title} />
              </h2>
            </div>
            <p class="section-intro">{p.evaluation.intro}</p>
          </header>
          <ol class="criteria-grid">
            {d.criteria.map((c, i) => (
              <li class="criteria-card">
                <span class="pillar-index">{pad2(i + 1)}</span>
                <h3 class="pillar-title">{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title={p.cta.title}
        body={p.cta.body}
        primary={{ href: `${href(lang, '/contact')}?type=venture`, label: p.cta.primary }}
        secondary={{ href: href(lang, '/approach'), label: p.cta.secondary }}
      />
    </Layout>
  )
}
