import { t, type Lang } from '../i18n'
import { CtaBand, Layout, PageHero, R, href, pad2 } from '../lib/layout'

export const ApproachPage = ({ lang }: { lang: Lang }) => {
  const d = t(lang)
  const a = d.approach
  return (
    <Layout meta={{ lang, path: '/approach', ...d.meta.pages.approach }}>
      <PageHero kicker={a.kicker} title={a.title} lede={a.lede} index="02">
        <ol class="phase-bar" aria-label={a.phasesLabel}>
          {d.phases.map((p) => (
            <li>
              <span class="phase-bar-label">{p.label}</span>
              <span class="phase-bar-range">
                {p.from === p.to
                  ? `${d.common.stage} ${pad2(p.from + 1)}`
                  : `${d.common.stages} ${pad2(p.from + 1)}–${pad2(p.to + 1)}`}
              </span>
            </li>
          ))}
        </ol>
      </PageHero>

      <section class="section section-paper" id="lifecycle" aria-labelledby="lifecycle-title">
        <div class="container lifecycle-layout">
          <header class="section-header lifecycle-header">
            <p class="kicker">{a.lifecycle.kicker}</p>
            <h2 class="section-title" id="lifecycle-title">
              <R r={a.lifecycle.title} />
            </h2>
            <nav class="lifecycle-rail" aria-label={a.railLabel}>
              <ol>
                {d.lifecycle.map((s, i) => (
                  <li>
                    <a href={`#stage-${pad2(i + 1)}`} data-stage-link={pad2(i + 1)}>
                      <span class="lifecycle-rail-num">{pad2(i + 1)}</span>
                      <span class="lifecycle-rail-title">{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </header>
          <ol class="lifecycle">
            {d.lifecycle.map((s, i) => (
              <li class="lifecycle-stage" id={`stage-${pad2(i + 1)}`} data-stage={pad2(i + 1)}>
                <div class="lifecycle-marker" aria-hidden="true">
                  <span>{pad2(i + 1)}</span>
                </div>
                <article class="lifecycle-card">
                  <h3 class="lifecycle-title">
                    <span class="visually-hidden">
                      {d.common.stage} {pad2(i + 1)}:{' '}
                    </span>
                    {s.title}
                  </h3>
                  <p class="lifecycle-summary">{s.summary}</p>
                  <dl class="lifecycle-meta">
                    <div>
                      <dt>{a.keyQuestion}</dt>
                      <dd>{s.question}</dd>
                    </div>
                    <div>
                      <dt>{a.exitGate}</dt>
                      <dd>{s.gate}</dd>
                    </div>
                  </dl>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section class="section section-dark" id="decision-rules" aria-labelledby="decision-title">
        <div class="container principles-layout">
          <header>
            <p class="kicker kicker-light">{a.decision.kicker}</p>
            <h2 class="section-title" id="decision-title">
              <R r={a.decision.title} />
            </h2>
            <p class="section-intro">{a.decision.intro}</p>
          </header>
          <dl class="decision-grid">
            {a.decision.items.map((it) => (
              <div>
                <dt>{it.term}</dt>
                <dd>{it.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section class="section section-light" id="what-we-measure" aria-labelledby="measure-title">
        <div class="container split">
          <p class="kicker">{a.measure.kicker}</p>
          <div class="split-body">
            <h2 class="section-title" id="measure-title">
              <R r={a.measure.title} />
            </h2>
            <ul class="measure-list">
              {a.measure.items.map((m) => (
                <li>{m}</li>
              ))}
            </ul>
            <p class="fine-print">{a.measure.note}</p>
          </div>
        </div>
      </section>

      <CtaBand
        title={a.cta.title}
        body={a.cta.body}
        primary={{ href: `${href(lang, '/contact')}?type=venture`, label: a.cta.primary }}
        secondary={{ href: href(lang, '/portfolio'), label: a.cta.secondary }}
      />
    </Layout>
  )
}
