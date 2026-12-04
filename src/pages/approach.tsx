import { LIFECYCLE } from '../content/site'
import { CtaBand, Layout, PageHero } from '../lib/layout'

const PHASES = [
  { label: 'Discover', range: [0, 1] },
  { label: 'Design', range: [2, 3] },
  { label: 'Prove', range: [4, 5] },
  { label: 'Grow', range: [6, 7] }
] as const

export const ApproachPage = () => (
  <Layout
    meta={{
      path: '/approach',
      title: 'Our Approach',
      description:
        'The ELSTWICK GROUP business development lifecycle: eight evidence-led stages from opportunity discovery to sustainable growth.'
    }}
  >
    <PageHero
      kicker="Our approach"
      title={
        <>
          From opportunity to <em>sustainable business.</em>
        </>
      }
      lede="Every ELSTWICK venture follows the same eight-stage lifecycle. Each stage has a clear question and an exit gate — a venture advances only when the evidence is there."
    >
      <ol class="phase-bar" aria-label="Lifecycle phases">
        {PHASES.map((p) => (
          <li>
            <span class="phase-bar-label">{p.label}</span>
            <span class="phase-bar-range">
              Stages {LIFECYCLE[p.range[0]].number}–{LIFECYCLE[p.range[1]].number}
            </span>
          </li>
        ))}
      </ol>
    </PageHero>

    <section class="section section-paper" id="lifecycle" aria-labelledby="lifecycle-title">
      <div class="container">
        <header class="section-header">
          <p class="kicker">The lifecycle</p>
          <h2 class="section-title" id="lifecycle-title">
            Eight stages. <em>Clear gates.</em>
          </h2>
        </header>
        <ol class="lifecycle">
          {LIFECYCLE.map((s) => (
            <li class="lifecycle-stage" id={`stage-${s.number}`}>
              <div class="lifecycle-marker" aria-hidden="true">
                <span>{s.number}</span>
              </div>
              <article class="lifecycle-card">
                <h3 class="lifecycle-title">
                  <span class="visually-hidden">Stage {s.number}: </span>
                  {s.title}
                </h3>
                <p class="lifecycle-summary">{s.summary}</p>
                <dl class="lifecycle-meta">
                  <div>
                    <dt>Key question</dt>
                    <dd>{s.question}</dd>
                  </div>
                  <div>
                    <dt>Exit gate</dt>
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
          <p class="kicker kicker-light">Decision rules</p>
          <h2 class="section-title" id="decision-title">
            Scale, continue, reshape <em>or stop.</em>
          </h2>
          <p class="section-intro">
            At every review, a venture receives one of four decisions. Stopping a venture that is not working is a
            legitimate, responsible outcome — not a failure of the system.
          </p>
        </header>
        <dl class="decision-grid">
          <div>
            <dt>Scale</dt>
            <dd>Demand, economics and delivery capacity all support further investment.</dd>
          </div>
          <div>
            <dt>Continue</dt>
            <dd>Progress is real but incomplete. Keep going with the next smallest experiment.</dd>
          </div>
          <div>
            <dt>Reshape</dt>
            <dd>The customer need is real, but the offer, channel or model must change.</dd>
          </div>
          <div>
            <dt>Stop</dt>
            <dd>Evidence does not support the venture. Release the resources and capture the lessons.</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="section section-light" id="what-we-measure" aria-labelledby="measure-title">
      <div class="container split">
        <p class="kicker">What we measure</p>
        <div class="split-body">
          <h2 class="section-title" id="measure-title">
            Evidence over <em>impressions.</em>
          </h2>
          <ul class="measure-list">
            <li>Qualified leads and paid conversion</li>
            <li>Revenue collected — not just booked</li>
            <li>Gross profit and contribution margin</li>
            <li>Delivery time, rework and refunds</li>
            <li>Repeat purchase and retention</li>
            <li>Cash runway and working capital</li>
          </ul>
          <p class="fine-print">Follower counts and traffic alone are never treated as proof of a viable business.</p>
        </div>
      </div>
    </section>

    <CtaBand
      title={
        <>
          Have an opportunity <em>worth testing?</em>
        </>
      }
      body="If you are working on a venture that fits this approach, we would like to hear about it."
      primary={{ href: '/contact?type=venture', label: 'Submit a venture proposal' }}
      secondary={{ href: '/portfolio', label: 'View portfolio status' }}
    />
  </Layout>
)
