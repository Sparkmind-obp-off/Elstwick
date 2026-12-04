import { INQUIRY_CATEGORIES, RETENTION_DAYS, type InquiryCategory } from '../content/site'
import type { FieldErrors } from '../lib/inquiry'
import { LIMITS } from '../lib/inquiry'
import { Layout, PageHero } from '../lib/layout'

export type ContactState = {
  /** Whether a storage backend is configured. If false, the form is shown as not connected. */
  connected: boolean
  turnstileSiteKey?: string
  /** Pre-selected inquiry type (from ?type=). */
  preselect?: string
  values?: Partial<Record<'category' | 'name' | 'email' | 'organization' | 'message', string>> & { consent?: boolean }
  errors?: FieldErrors
  /** Form-level error (rate limit, spam check, server error). */
  formError?: string
  /** Reference number when the submission succeeded. */
  successReference?: string
  renderedAt: number
}

const FieldError = ({ id, message }: { id: string; message?: string }) => (
  <p class="field-error" id={id} data-error-for={id.replace('-error', '')} hidden={!message}>
    {message ?? ''}
  </p>
)

export const ContactPage = (state: ContactState) => {
  const v = state.values ?? {}
  const e = state.errors ?? {}
  const selected = (v.category ?? state.preselect ?? '') as InquiryCategory | ''
  const errorCount = Object.keys(e).length

  return (
    <Layout
      meta={{
        path: '/contact',
        title: 'Contact',
        description:
          'Contact ELSTWICK GROUP about business partnerships, venture proposals, business development or general inquiries.',
        head: state.turnstileSiteKey ? (
          <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
        ) : undefined
      }}
    >
      <PageHero
        kicker="Contact"
        title={
          <>
            Start a <em>serious conversation.</em>
          </>
        }
        lede="Tell us about your partnership idea, venture or business inquiry. Every submission is read and reviewed by the ELSTWICK team."
      />

      <section class="section section-paper" id="inquiry" aria-labelledby="inquiry-title">
        <div class="container contact-layout">
          <aside class="contact-aside" aria-labelledby="contact-aside-title">
            <h2 class="contact-aside-title" id="contact-aside-title">
              Before you write
            </h2>
            <ol class="contact-steps">
              <li>
                <strong>Choose the inquiry type</strong> that best matches your reason for contacting us.
              </li>
              <li>
                <strong>Share how to reach you.</strong> We only ask for what we need to reply.
              </li>
              <li>
                <strong>Explain your inquiry.</strong> For venture proposals, include the customer, the problem and any
                evidence of demand.
              </li>
              <li>
                <strong>Review and submit.</strong> You will see a confirmation with a reference number.
              </li>
            </ol>
            <p class="fine-print">
              We review every inquiry, but we cannot guarantee a reply to every message or a specific response time.
              Please do not send confidential, financial or sensitive personal information through this form.
            </p>
            <p class="fine-print">
              Read our <a href="/privacy">privacy notice</a> to see how inquiry data is handled.
            </p>
          </aside>

          <div class="contact-main">
            {state.successReference ? (
              <div class="form-status form-status-success" role="status" tabindex={-1} id="form-status">
                <h2 class="form-status-title">Thank you — your inquiry has been received.</h2>
                <p>
                  Your reference number is <strong class="reference">{state.successReference}</strong>. Please keep it for
                  your records. Our team reviews every inquiry; if your inquiry is relevant, we will reply using the email
                  address you provided.
                </p>
                <a class="button button-ghost" href="/">
                  Return to the homepage
                </a>
              </div>
            ) : !state.connected ? (
              <div class="form-status form-status-warning" role="note" id="form-status">
                <h2 class="form-status-title">The inquiry form is not yet connected.</h2>
                <p>
                  Our inquiry system is being configured and cannot accept submissions at the moment. We have not
                  published an alternative contact channel yet. Please check back soon.
                </p>
              </div>
            ) : (
              <form
                class="inquiry-form"
                id="inquiry-form"
                method="post"
                action="/contact"
                novalidate
                data-enhance="true"
                aria-describedby="form-required-note"
              >
                <div
                  class="form-status form-status-error"
                  id="form-status"
                  role="alert"
                  tabindex={-1}
                  hidden={!state.formError && errorCount === 0}
                >
                  <h2 class="form-status-title" id="form-status-title">
                    {state.formError
                      ? 'Your inquiry could not be sent.'
                      : `Please correct ${errorCount} ${errorCount === 1 ? 'field' : 'fields'} below.`}
                  </h2>
                  <p id="form-status-body">{state.formError ?? 'Each issue is described next to the relevant field.'}</p>
                </div>

                <p class="form-required-note" id="form-required-note">
                  Fields marked <span aria-hidden="true">*</span>
                  <span class="visually-hidden">with an asterisk</span> are required.
                </p>

                {/* Step 1 */}
                <fieldset class="form-step" aria-describedby={e.category ? 'category-error' : undefined}>
                  <legend class="form-step-legend">
                    <span class="form-step-number" aria-hidden="true">01</span>
                    Inquiry type <span aria-hidden="true">*</span>
                  </legend>
                  <div class="choice-grid" role="radiogroup" aria-required="true">
                    {INQUIRY_CATEGORIES.map((c) => (
                      <label class="choice">
                        <input
                          type="radio"
                          name="category"
                          value={c.value}
                          checked={selected === c.value}
                          required
                          aria-invalid={e.category ? 'true' : undefined}
                        />
                        <span class="choice-body">
                          <span class="choice-label">{c.label}</span>
                          <span class="choice-hint">{c.hint}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                  <FieldError id="category-error" message={e.category} />
                </fieldset>

                {/* Step 2 */}
                <fieldset class="form-step">
                  <legend class="form-step-legend">
                    <span class="form-step-number" aria-hidden="true">02</span>
                    Your details
                  </legend>
                  <div class="field-grid">
                    <div class="field">
                      <label for="name">
                        Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autocomplete="name"
                        required
                        minlength={LIMITS.name.min}
                        maxlength={LIMITS.name.max}
                        value={v.name ?? ''}
                        aria-invalid={e.name ? 'true' : undefined}
                        aria-describedby="name-error"
                      />
                      <FieldError id="name-error" message={e.name} />
                    </div>
                    <div class="field">
                      <label for="email">
                        Email <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autocomplete="email"
                        inputmode="email"
                        required
                        maxlength={LIMITS.email.max}
                        value={v.email ?? ''}
                        aria-invalid={e.email ? 'true' : undefined}
                        aria-describedby="email-error"
                      />
                      <FieldError id="email-error" message={e.email} />
                    </div>
                    <div class="field field-full">
                      <label for="organization">
                        Organisation <span class="field-optional">(optional)</span>
                      </label>
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        autocomplete="organization"
                        maxlength={LIMITS.organization.max}
                        value={v.organization ?? ''}
                        aria-invalid={e.organization ? 'true' : undefined}
                        aria-describedby="organization-error"
                      />
                      <FieldError id="organization-error" message={e.organization} />
                    </div>
                  </div>
                </fieldset>

                {/* Step 3 */}
                <fieldset class="form-step">
                  <legend class="form-step-legend">
                    <span class="form-step-number" aria-hidden="true">03</span>
                    Your inquiry
                  </legend>
                  <div class="field">
                    <label for="message">
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <p class="field-hint" id="message-hint">
                      Between {LIMITS.message.min} and {LIMITS.message.max} characters. Please avoid sharing confidential or
                      sensitive information.
                    </p>
                    <textarea
                      id="message"
                      name="message"
                      rows={7}
                      required
                      minlength={LIMITS.message.min}
                      maxlength={LIMITS.message.max}
                      aria-invalid={e.message ? 'true' : undefined}
                      aria-describedby="message-hint message-count message-error"
                    >
                      {v.message ?? ''}
                    </textarea>
                    <p class="field-count" id="message-count" aria-live="polite" data-max={LIMITS.message.max}>
                      {(v.message ?? '').length} / {LIMITS.message.max}
                    </p>
                    <FieldError id="message-error" message={e.message} />
                  </div>
                </fieldset>

                {/* Step 4 */}
                <fieldset class="form-step">
                  <legend class="form-step-legend">
                    <span class="form-step-number" aria-hidden="true">04</span>
                    Review &amp; submit
                  </legend>
                  <div class="field field-check">
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      value="yes"
                      required
                      checked={!!v.consent}
                      aria-invalid={e.consent ? 'true' : undefined}
                      aria-describedby="consent-error"
                    />
                    <label for="consent">
                      I agree that ELSTWICK GROUP may store and use the information in this form to review and respond to
                      my inquiry. Inquiry data is kept for up to {RETENTION_DAYS} days, as described in the{' '}
                      <a href="/privacy">privacy notice</a>. <span aria-hidden="true">*</span>
                    </label>
                  </div>
                  <FieldError id="consent-error" message={e.consent} />

                  {/* Spam protection: honeypot (hidden from people and assistive tech) + time trap */}
                  <div class="hp-field" aria-hidden="true">
                    <label for="website">Leave this field empty</label>
                    <input id="website" name="website" type="text" tabindex={-1} autocomplete="off" value="" />
                  </div>
                  <input type="hidden" name="rendered_at" value={String(state.renderedAt)} />

                  {state.turnstileSiteKey ? (
                    <div class="cf-turnstile" data-sitekey={state.turnstileSiteKey} data-theme="light"></div>
                  ) : null}

                  <div class="form-actions">
                    <button class="button button-primary" type="submit" id="inquiry-submit">
                      <span class="button-label">Submit inquiry</span>
                      <span class="button-arrow" aria-hidden="true">→</span>
                    </button>
                    <p class="fine-print">You will see a confirmation on this page once your inquiry is received.</p>
                  </div>
                </fieldset>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  )
}
