import { MISSION, PHILOSOPHY, PRINCIPLES, VISION } from '../content/site'
import { CtaBand, Layout, PageHero } from '../lib/layout'

export const AboutPage = () => (
  <Layout
    meta={{
      path: '/about',
      title: 'About',
      description:
        'Who ELSTWICK GROUP is, why the group exists, and the vision, mission and operating principles that guide how it builds businesses.'
    }}
  >
    <PageHero
      kicker="About ELSTWICK GROUP"
      title={
        <>
          A parent company for <em>businesses built to last.</em>
        </>
      }
      lede="ELSTWICK GROUP exists to build, own, develop and grow a portfolio of businesses — with strategic thinking, disciplined execution and a long-term view of value."
    />

    <section class="section section-paper" id="who-we-are" aria-labelledby="who-title">
      <div class="container split">
        <p class="kicker">Who we are</p>
        <div class="split-body">
          <h2 class="section-title" id="who-title">
            A business group in its <em>foundation stage.</em>
          </h2>
          <div class="prose-columns">
            <p>
              ELSTWICK GROUP is a parent-company brand based in Indonesia. Its role is to provide strategic direction,
              shared standards and disciplined capital allocation, while each venture stays close to its customers and
              accountable for its own results.
            </p>
            <p>
              We are early in our journey, and we say so plainly. The group is establishing its operating model and
              evaluating its first opportunities. We would rather build a small number of sound businesses well than
              announce many that do not yet exist.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-light" id="why-we-exist" aria-labelledby="why-title">
      <div class="container split">
        <p class="kicker">Why the group exists</p>
        <div class="split-body">
          <h2 class="section-title" id="why-title">
            Because good ideas need <em>good ownership.</em>
          </h2>
          <div class="prose-columns">
            <p>
              Many promising businesses fail not for lack of ideas, but for lack of focus, operating discipline and patient
              ownership. Others grow too quickly on assumptions rather than evidence.
            </p>
            <p>
              ELSTWICK GROUP is designed to close that gap: a structure that lets each venture move quickly with customers,
              while the group provides the standards, review and long-term perspective that help it last.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-dark" id="vision-mission" aria-labelledby="vision-title">
      <div class="container vision-layout">
        <div class="vision-block">
          <p class="kicker kicker-light">Vision</p>
          <h2 class="vision-statement" id="vision-title">
            {VISION}
          </h2>
        </div>
        <div class="mission-block">
          <h3 class="kicker kicker-light">Mission</h3>
          <ol class="mission-list">
            {MISSION.map((m, i) => (
              <li>
                <span class="mission-index">0{i + 1}</span>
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
          <p class="kicker">Business philosophy</p>
          <h2 class="section-title" id="philosophy-title">
            How we think about <em>building.</em>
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

    <section class="section section-light" id="principles" aria-labelledby="principles-title">
      <div class="container principles-layout">
        <header>
          <p class="kicker">Operating principles</p>
          <h2 class="section-title" id="principles-title">
            The standards we <em>hold ourselves to.</em>
          </h2>
        </header>
        <ol class="principle-list">
          {PRINCIPLES.map((p, i) => (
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

    <section class="section section-paper" id="direction" aria-labelledby="direction-title">
      <div class="container split">
        <p class="kicker">Long-term direction</p>
        <div class="split-body">
          <h2 class="section-title" id="direction-title">
            Patient growth, <em>in deliberate steps.</em>
          </h2>
          <ol class="direction-steps">
            <li>
              <h3>Foundation</h3>
              <p>Establish the operating model, standards and the first validated opportunity.</p>
            </li>
            <li>
              <h3>First ventures</h3>
              <p>Prove that a venture can win paying customers and deliver repeatably with sound economics.</p>
            </li>
            <li>
              <h3>Portfolio</h3>
              <p>Add further ventures only when evidence, capacity and strategic fit support it.</p>
            </li>
          </ol>
          <p class="fine-print">
            ELSTWICK GROUP is a business brand. References to a “group” or “parent company” describe our organisational
            intent and do not represent a registered holding company, licensed financial institution or investment
            offering.
          </p>
        </div>
      </div>
    </section>

    <CtaBand
      title={
        <>
          See how we <em>build.</em>
        </>
      }
      body="Our approach follows eight clear stages, from opportunity discovery to sustainable growth."
      primary={{ href: '/approach', label: 'Explore our approach' }}
      secondary={{ href: '/contact', label: 'Contact ELSTWICK' }}
    />
  </Layout>
)
