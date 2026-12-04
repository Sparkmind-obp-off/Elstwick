import { RETENTION_DAYS } from '../content/site'
import { Layout, PageHero } from '../lib/layout'

export const PrivacyPage = () => (
  <Layout
    meta={{
      path: '/privacy',
      title: 'Privacy Notice',
      description: 'How ELSTWICK GROUP handles information submitted through this website.'
    }}
  >
    <PageHero
      kicker="Privacy notice"
      title={
        <>
          How we handle <em>your information.</em>
        </>
      }
      lede="We collect as little personal information as possible and use it only to respond to your inquiry."
    />
    <section class="section section-paper" aria-label="Privacy notice details">
      <div class="container prose">
        <h2>What we collect</h2>
        <p>
          When you submit the inquiry form, we collect your name, email address, optional organisation name, the inquiry
          type, your message and the time you gave consent. To limit abuse, we also store a one-way hashed value derived
          from your IP address; we do not store the IP address itself. Rate-limit counters expire after one hour.
        </p>
        <h2>Why we collect it</h2>
        <p>
          We use this information only to review your inquiry and, where relevant, to reply to you. We do not sell it, use
          it for advertising or add you to a mailing list.
        </p>
        <h2>Where it is stored</h2>
        <p>
          Inquiries are stored in a key-value data store operated on Cloudflare infrastructure. Cloudflare also delivers this website
          and may process technical request data (such as IP addresses) to operate and secure its network.
        </p>
        <h2>How long we keep it</h2>
        <p>
          Inquiry records expire and are deleted automatically after {RETENTION_DAYS} days, unless an ongoing business conversation
          requires us to keep relevant correspondence for longer.
        </p>
        <h2>Cookies and tracking</h2>
        <p>
          This website does not use analytics, advertising trackers or marketing cookies. If anti-spam verification is
          enabled on the contact form, Cloudflare Turnstile may process limited technical data to distinguish people from
          automated traffic.
        </p>
        <h2>Your choices</h2>
        <p>
          You may ask us to access, correct or delete the information you submitted. A verified contact channel for such
          requests will be published on this page once it has been established; until then, you may submit the request
          through the inquiry form, quoting your reference number.
        </p>
        <p class="fine-print">Last updated: December 2026.</p>
      </div>
    </section>
  </Layout>
)

export const NotFoundPage = () => (
  <Layout meta={{ path: '/404', title: 'Page not found', noindex: true }}>
    <section class="page-hero page-hero-tall" aria-labelledby="page-title">
      <div class="container page-hero-inner">
        <p class="kicker">Error 404</p>
        <h1 class="page-hero-title" id="page-title">
          This page <em>doesn’t exist.</em>
        </h1>
        <p class="lede">The address may be mistyped, or the page may have moved.</p>
        <div class="button-row">
          <a class="button button-primary" href="/">
            Go to the homepage <span class="button-arrow" aria-hidden="true">→</span>
          </a>
          <a class="button button-ghost" href="/contact">
            Contact ELSTWICK
          </a>
        </div>
      </div>
    </section>
  </Layout>
)

export const ErrorPage = () => (
  <Layout meta={{ path: '/500', title: 'Something went wrong', noindex: true }}>
    <section class="page-hero page-hero-tall" aria-labelledby="page-title">
      <div class="container page-hero-inner">
        <p class="kicker">Error</p>
        <h1 class="page-hero-title" id="page-title">
          Something <em>went wrong.</em>
        </h1>
        <p class="lede">Please try again in a moment.</p>
        <a class="button button-primary" href="/">
          Go to the homepage
        </a>
      </div>
    </section>
  </Layout>
)
