import { AUDIENCES, LIFECYCLE, PHILOSOPHY, PRINCIPLES, SITE, VENTURE_STATUS, publishedVentures } from '../content/site'
import { CtaBand, Layout } from '../lib/layout'

export const HomePage = () => {
  const ventures = publishedVentures()
  return (
    <Layout
      meta={{
        path: '/',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: SITE.name,
          url: SITE.canonicalOrigin,
          logo: `${SITE.canonicalOrigin}/static/apple-touch-icon.png`,
          description: SITE.defaultDescription
        }
      }}
    >
      {/* Hero */}
      <section class="hero" id="hero-section" aria-labelledby="hero-title">
        <div class="container hero-inner">
          <div class="hero-copy">
            <p class="kicker kicker-light">Parent company · Venture building · {SITE.market}</p>
            <h1 class="hero-title" id="hero-title">
              Building businesses.
              <br />
              <em>Creating lasting value.</em>
            </h1>
            <p class="hero-lede">
              ELSTWICK GROUP develops and grows businesses through strategic thinking, disciplined execution, and a
              long-term approach to value creation.
            </p>
            <div class="button-row">
              <a class="button button-primary" href="/approach" id="hero-primary-cta">
                Explore our approach
                <span class="button-arrow" aria-hidden="true">→</span>
              </a>
              <a class="button button-ghost-light" href="/contact" id="hero-secondary-cta">
                Contact ELSTWICK
              </a>
            </div>
          </div>
          <figure class="hero-figure" aria-hidden="true">
            <svg class="hero-diagram" viewBox="0 0 420 420" role="presentation" focusable="false">
              <circle cx="210" cy="210" r="196" class="ring ring-outer" />
              <circle cx="210" cy="210" r="138" class="ring ring-mid" />
              <circle cx="210" cy="210" r="78" class="ring ring-inner" />
              <line x1="210" y1="14" x2="210" y2="406" class="axis" />
              <line x1="14" y1="210" x2="406" y2="210" class="axis" />
              <circle cx="210" cy="72" r="7" class="node" />
              <circle cx="348" cy="210" r="7" class="node" />
              <circle cx="210" cy="348" r="7" class="node" />
              <circle cx="72" cy="210" r="7" class="node" />
              <circle cx="210" cy="210" r="34" class="core" />
              <text x="210" y="222" text-anchor="middle" class="core-letter">E</text>
            </svg>
            <ul class="hero-figure-labels">
              <li class="label-top">Strategy</li>
              <li class="label-right">Ventures</li>
              <li class="label-bottom">Operations</li>
              <li class="label-left">Growth</li>
            </ul>
          </figure>
        </div>
        <div class="container hero-foot">
          <span>A parent company for a long-term portfolio</span>
          <span>Evidence before scale</span>
        </div>
      </section>

      {/* Introduction */}
      <section class="section section-paper" id="introduction" aria-labelledby="intro-title">
        <div class="container split">
          <p class="kicker">Who we are</p>
          <div class="split-body">
            <h2 class="section-title" id="intro-title">
              A parent company built to <em>own, build and grow</em> businesses.
            </h2>
            <div class="prose-columns">
              <p>
                ELSTWICK GROUP is the parent-company platform for a portfolio of focused businesses. We identify meaningful
                market opportunities, build ventures around validated customer needs and develop them with disciplined
                operating systems.
              </p>
              <p>
                Our work is commercial by design: each business must create real value for its customers and earn its
                place through evidence. We are at an early, deliberate stage — building the foundations properly before
                expanding the portfolio.
              </p>
            </div>
            <a class="text-link" href="/about">
              More about ELSTWICK GROUP <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section class="section section-light" id="philosophy" aria-labelledby="philosophy-title">
        <div class="container">
          <header class="section-header">
            <p class="kicker">Business-building philosophy</p>
            <h2 class="section-title" id="philosophy-title">
              Good businesses start with <em>real needs.</em>
            </h2>
          </header>
          <ol class="pillar-grid">
            {PHILOSOPHY.map((p, i) => (
              <li class="pillar">
                <span class="pillar-index">0{i + 1}</span>
                <h3 class="pillar-title">{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Approach preview */}
      <section class="section section-dark" id="approach-preview" aria-labelledby="approach-preview-title">
        <div class="container">
          <header class="section-header section-header-split">
            <div>
              <p class="kicker kicker-light">Our approach</p>
              <h2 class="section-title" id="approach-preview-title">
                Eight stages. <em>One discipline.</em>
              </h2>
            </div>
            <p class="section-intro">
              From the first customer conversation to sustainable growth, every venture moves through clear stages — and
              advances only when the evidence supports it.
            </p>
          </header>
          <ol class="stage-strip">
            {LIFECYCLE.map((s) => (
              <li class="stage-chip">
                <span class="stage-chip-number">{s.number}</span>
                <span class="stage-chip-title">{s.title}</span>
              </li>
            ))}
          </ol>
          <a class="button button-primary" href="/approach">
            See the full lifecycle <span class="button-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* Portfolio overview */}
      <section class="section section-paper" id="portfolio-overview" aria-labelledby="portfolio-overview-title">
        <div class="container split">
          <p class="kicker">Portfolio</p>
          <div class="split-body">
            <h2 class="section-title" id="portfolio-overview-title">
              One group. <em>Distinct ventures.</em>
            </h2>
            {ventures.length === 0 ? (
              <div class="status-panel" role="note">
                <p class="status-panel-label">
                  <span class="status-dot status-dot-pending" aria-hidden="true"></span>
                  Portfolio status: under development
                </p>
                <p>
                  The ELSTWICK portfolio is being built. No venture is presented as an operating company until it has been
                  verified and approved for publication. When ventures become operational, they will appear here with
                  their status clearly labelled.
                </p>
              </div>
            ) : (
              <ul class="venture-mini-list">
                {ventures.slice(0, 3).map((v) => (
                  <li>
                    <strong>{v.name}</strong> — {VENTURE_STATUS[v.status].label}
                  </li>
                ))}
              </ul>
            )}
            <a class="text-link" href="/portfolio">
              How the portfolio is built <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section class="section section-light" id="principles" aria-labelledby="principles-title">
        <div class="container principles-layout">
          <header>
            <p class="kicker">Operating principles</p>
            <h2 class="section-title" id="principles-title">
              Clarity over noise. <em>Progress over theatre.</em>
            </h2>
          </header>
          <ol class="principle-list">
            {PRINCIPLES.slice(0, 4).map((p, i) => (
              <li class="principle">
                <span class="principle-index">0{i + 1}</span>
                <div>
                  <h3 class="principle-title">{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Partnership invitation */}
      <section class="section section-paper" id="partnership" aria-labelledby="partnership-title">
        <div class="container">
          <header class="section-header">
            <p class="kicker">Work with us</p>
            <h2 class="section-title" id="partnership-title">
              Conversations worth <em>having.</em>
            </h2>
            <p class="section-intro section-intro-dark">
              We welcome serious conversations with people and organisations who share a long-term, evidence-led view of
              building businesses.
            </p>
          </header>
          <ul class="audience-grid">
            {AUDIENCES.map((a) => (
              <li class="audience-card">
                <h3 class="audience-title">{a.title}</h3>
                <p>{a.body}</p>
                <a class="text-link" href={`/contact?type=${a.type}`}>
                  {a.cta} <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Let’s build <em>what matters.</em>
          </>
        }
        body="For business inquiries, partnerships and venture proposals, use our inquiry form. Every submission is reviewed by the ELSTWICK team."
        primary={{ href: '/contact', label: 'Contact ELSTWICK' }}
        secondary={{ href: '/about', label: 'About the group' }}
      />
    </Layout>
  )
}
