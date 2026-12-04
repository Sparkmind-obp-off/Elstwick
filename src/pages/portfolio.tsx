import { EVALUATION_CRITERIA, VENTURE_STATUS, publishedVentures, type VentureStatus } from '../content/site'
import { CtaBand, Layout, PageHero } from '../lib/layout'

const STATUS_ORDER: VentureStatus[] = ['active', 'validation', 'concept', 'future']

export const PortfolioPage = () => {
  const ventures = publishedVentures()
  return (
    <Layout
      meta={{
        path: '/portfolio',
        title: 'Portfolio',
        description:
          'The current status of the ELSTWICK GROUP portfolio, how ventures are classified, and the criteria used to evaluate new opportunities.'
      }}
    >
      <PageHero
        kicker="Portfolio"
        title={
          <>
            A portfolio built on <em>evidence, not announcements.</em>
          </>
        }
        lede="Every venture listed here carries a clear status. We distinguish operating businesses from ventures in validation, early concepts and future opportunities."
      />

      <section class="section section-paper" id="portfolio-status" aria-labelledby="status-title">
        <div class="container">
          <header class="section-header">
            <p class="kicker">Current status</p>
            <h2 class="section-title" id="status-title">
              Ventures
            </h2>
          </header>

          {ventures.length === 0 ? (
            <div class="empty-state" role="note">
              <span class="status-dot status-dot-pending" aria-hidden="true"></span>
              <div>
                <h3 class="empty-state-title">The portfolio is under development.</h3>
                <p>
                  ELSTWICK GROUP has not yet published any operating ventures. Opportunities are being researched and
                  evaluated using the criteria below. Ventures will be listed here — with their status clearly labelled —
                  once they are verified and approved for publication.
                </p>
              </div>
            </div>
          ) : (
            STATUS_ORDER.map((status) => {
              const group = ventures.filter((v) => v.status === status)
              if (!group.length) return null
              return (
                <div class="venture-group">
                  <h3 class="venture-group-title">{VENTURE_STATUS[status].label}</h3>
                  <ul class="venture-grid">
                    {group.map((v) => (
                      <li class="venture-card">
                        <span class={`badge badge-${v.status}`}>{VENTURE_STATUS[v.status].label}</span>
                        <h4 class="venture-name">{v.name}</h4>
                        <p class="venture-sector">{v.sector}</p>
                        <p>{v.summary}</p>
                        {v.url ? (
                          <a class="text-link" href={v.url} rel="noopener" target="_blank">
                            Visit {v.name} <span class="visually-hidden">(opens in a new tab)</span>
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
            <p class="kicker">How we label ventures</p>
            <h2 class="section-title" id="definitions-title">
              Four statuses. <em>No ambiguity.</em>
            </h2>
          </header>
          <dl class="status-grid">
            {STATUS_ORDER.map((s) => (
              <div class="status-card">
                <dt>
                  <span class={`badge badge-${s}`}>{VENTURE_STATUS[s].label}</span>
                </dt>
                <dd>{VENTURE_STATUS[s].description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section class="section section-dark" id="evaluation" aria-labelledby="evaluation-title">
        <div class="container">
          <header class="section-header section-header-split">
            <div>
              <p class="kicker kicker-light">Evaluation criteria</p>
              <h2 class="section-title" id="evaluation-title">
                What earns a place <em>in the portfolio.</em>
              </h2>
            </div>
            <p class="section-intro">
              New opportunities are compared against the same criteria, favouring ventures that can reach paying
              customers quickly with modest upfront capital.
            </p>
          </header>
          <ol class="criteria-grid">
            {EVALUATION_CRITERIA.map((c, i) => (
              <li class="criteria-card">
                <span class="pillar-index">0{i + 1}</span>
                <h3 class="pillar-title">{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Building something <em>that fits?</em>
          </>
        }
        body="Founders and operators with a relevant opportunity can submit a venture proposal for review."
        primary={{ href: '/contact?type=venture', label: 'Submit a venture proposal' }}
        secondary={{ href: '/approach', label: 'Our approach' }}
      />
    </Layout>
  )
}
