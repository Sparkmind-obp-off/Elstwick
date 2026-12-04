import { t, type Lang } from '../i18n'
import { CtaBand, Layout, PageHero, R, href, pad2 } from '../lib/layout'

export const AboutPage = ({ lang }: { lang: Lang }) => {
  const d = t(lang)
  const a = d.about
  return (
    <Layout meta={{ lang, path: '/about', ...d.meta.pages.about }}>
      <PageHero kicker={a.kicker} title={a.title} lede={a.lede} index="01" />

      <section class="section section-paper" id="who-we-are" aria-labelledby="who-title">
        <div class="container split">
          <p class="kicker">{a.who.kicker}</p>
          <div class="split-body">
            <h2 class="section-title" id="who-title">
              <R r={a.who.title} />
            </h2>
            <div class="prose-columns">
              <p>{a.who.p1}</p>
              <p>{a.who.p2}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-light" id="why-we-exist" aria-labelledby="why-title">
        <div class="container split">
          <p class="kicker">{a.why.kicker}</p>
          <div class="split-body">
            <h2 class="section-title" id="why-title">
              <R r={a.why.title} />
            </h2>
            <div class="prose-columns">
              <p>{a.why.p1}</p>
              <p>{a.why.p2}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-dark" id="vision-mission" aria-labelledby="vision-title">
        <div class="container vision-layout">
          <div class="vision-block">
            <h2 class="vision-label" id="vision-title">
              {a.visionLabel}
            </h2>
            <p class="vision-statement">{d.vision}</p>
          </div>
          <div class="mission-block">
            <h2 class="vision-label">{a.missionLabel}</h2>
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

      <section class="section section-paper" id="philosophy" aria-labelledby="philosophy-title">
        <div class="container">
          <header class="section-header">
            <p class="kicker">{a.philosophy.kicker}</p>
            <h2 class="section-title" id="philosophy-title">
              <R r={a.philosophy.title} />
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

      <section class="section section-light" id="principles" aria-labelledby="principles-title">
        <div class="container principles-layout">
          <header>
            <p class="kicker">{a.principles.kicker}</p>
            <h2 class="section-title" id="principles-title">
              <R r={a.principles.title} />
            </h2>
          </header>
          <ol class="principle-list">
            {d.principles.map((p, i) => (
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

      <section class="section section-paper" id="direction" aria-labelledby="direction-title">
        <div class="container split">
          <p class="kicker">{a.direction.kicker}</p>
          <div class="split-body">
            <h2 class="section-title" id="direction-title">
              <R r={a.direction.title} />
            </h2>
            <ol class="direction-steps">
              {a.direction.steps.map((s) => (
                <li>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
            <p class="fine-print">{a.direction.legal}</p>
          </div>
        </div>
      </section>

      <CtaBand
        title={a.cta.title}
        body={a.cta.body}
        primary={{ href: href(lang, '/approach'), label: a.cta.primary }}
        secondary={{ href: href(lang, '/contact'), label: a.cta.secondary }}
      />
    </Layout>
  )
}
