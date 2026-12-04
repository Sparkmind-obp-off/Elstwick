import { INQUIRY_CATEGORY_VALUES, type InquiryCategory } from '../content/site'
import { t, type Lang } from '../i18n'
import { LIMITS, type FieldErrors } from '../lib/inquiry'
import { Layout, PageHero, href, pad2 } from '../lib/layout'

export type ContactState = {
  lang: Lang
  connected: boolean
  turnstileSiteKey?: string
  preselect?: string
  values?: Partial<Record<'category' | 'name' | 'email' | 'organization' | 'message', string>> & { consent?: boolean }
  errors?: FieldErrors
  formError?: string
  successReference?: string
  duplicate?: boolean
  renderedAt: number
}

const FieldError = ({ id, message }: { id: string; message?: string }) => (
  <p class="field-error" id={id} hidden={!message}>
    {message ?? ''}
  </p>
)

export const SuccessPanel = ({ lang, reference, duplicate }: { lang: Lang; reference: string; duplicate?: boolean }) => {
  const c = t(lang).contact
  return (
    <div class="form-status form-status-success" role="status" tabindex={-1} id="form-status">
      <span class="form-status-icon" aria-hidden="true">✓</span>
      <h2 class="form-status-title">{c.successTitle}</h2>
      <p>
        {c.successPre}
        <strong class="reference">{reference}</strong>
        {c.successPost}
      </p>
      {duplicate ? <p class="fine-print">{c.duplicate}</p> : null}
      <a class="button button-ghost" href={href(lang, '/')}>
        {c.returnHome}
      </a>
    </div>
  )
}

export const ContactPage = (state: ContactState) => {
  const { lang } = state
  const d = t(lang)
  const c = d.contact
  const v = state.values ?? {}
  const e = state.errors ?? {}
  const selected = (v.category ?? state.preselect ?? '') as InquiryCategory | ''
  const errorCount = Object.keys(e).length

  return (
    <Layout
      meta={{
        lang,
        path: '/contact',
        ...d.meta.pages.contact,
        head: state.turnstileSiteKey ? (
          <script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=elstwickTurnstileReady" async defer></script>
        ) : undefined
      }}
    >
      <PageHero kicker={c.kicker} title={c.title} lede={c.lede} index="04" />

      <section class="section section-paper" id="inquiry" aria-label={c.kicker}>
        <div class="container contact-layout">
          <aside class="contact-aside" aria-labelledby="contact-aside-title">
            <h2 class="contact-aside-title" id="contact-aside-title">
              {c.asideTitle}
            </h2>
            <ol class="contact-steps">
              {c.steps.map((s) => (
                <li>
                  <strong>{s.strong}</strong>
                  {s.text}
                </li>
              ))}
            </ol>
            <p class="fine-print">{c.asideNote}</p>
            <p class="fine-print">
              {c.privacyPre}
              <a href={href(lang, '/privacy')}>{c.privacyLink}</a>
              {c.privacyPost}
            </p>
          </aside>

          <div class="contact-main" id="contact-main">
            {state.successReference ? (
              <SuccessPanel lang={lang} reference={state.successReference} duplicate={state.duplicate} />
            ) : !state.connected ? (
              <div class="form-status form-status-warning" role="note" id="form-status">
                <h2 class="form-status-title">{c.notConnectedTitle}</h2>
                <p>{c.notConnectedBody}</p>
              </div>
            ) : (
              <form
                class="inquiry-form"
                id="inquiry-form"
                method="post"
                action={href(lang, '/contact')}
                novalidate
                data-enhance="true"
                data-lang={lang}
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
                    {state.formError ? c.couldNotSend : c.correctFields(errorCount)}
                  </h2>
                  <p id="form-status-body">{state.formError ?? c.fieldsHint}</p>
                </div>

                <p class="form-required-note" id="form-required-note">
                  {c.required}
                </p>

                <fieldset class="form-step" aria-describedby={e.category ? 'category-error' : undefined}>
                  <legend class="form-step-legend">
                    <span class="form-step-number" aria-hidden="true">{pad2(1)}</span>
                    {c.stepTitles[0]} <span aria-hidden="true">*</span>
                  </legend>
                  <div class="choice-grid" role="radiogroup" aria-required="true">
                    {INQUIRY_CATEGORY_VALUES.map((value) => (
                      <label class="choice">
                        <input
                          type="radio"
                          name="category"
                          value={value}
                          checked={selected === value}
                          required
                          aria-invalid={e.category ? 'true' : undefined}
                        />
                        <span class="choice-body">
                          <span class="choice-label">{d.categories[value].label}</span>
                          <span class="choice-hint">{d.categories[value].hint}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                  <FieldError id="category-error" message={e.category} />
                </fieldset>

                <fieldset class="form-step">
                  <legend class="form-step-legend">
                    <span class="form-step-number" aria-hidden="true">{pad2(2)}</span>
                    {c.stepTitles[1]}
                  </legend>
                  <div class="field-grid">
                    <div class="field">
                      <label for="name">
                        {c.labels.name} <span aria-hidden="true">*</span>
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
                        {c.labels.email} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autocomplete="email"
                        inputmode="email"
                        spellcheck={false}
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
                        {c.labels.organization} <span class="field-optional">{c.labels.optional}</span>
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

                <fieldset class="form-step">
                  <legend class="form-step-legend">
                    <span class="form-step-number" aria-hidden="true">{pad2(3)}</span>
                    {c.stepTitles[2]}
                  </legend>
                  <div class="field">
                    <label for="message">
                      {c.labels.message} <span aria-hidden="true">*</span>
                    </label>
                    <p class="field-hint" id="message-hint">
                      {c.messageHint(LIMITS.message.min, LIMITS.message.max)}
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
                    <p class="field-count" id="message-count" data-max={LIMITS.message.max}>
                      {(v.message ?? '').length} / {LIMITS.message.max}
                    </p>
                    <FieldError id="message-error" message={e.message} />
                  </div>
                </fieldset>

                <fieldset class="form-step">
                  <legend class="form-step-legend">
                    <span class="form-step-number" aria-hidden="true">{pad2(4)}</span>
                    {c.stepTitles[3]}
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
                      {c.consentPre}
                      <a href={href(lang, '/privacy')}>{c.consentLink}</a>
                      {c.consentPost} <span aria-hidden="true">*</span>
                    </label>
                  </div>
                  <FieldError id="consent-error" message={e.consent} />

                  <div class="hp-field" aria-hidden="true">
                    <label for="website">Website</label>
                    <input id="website" name="website" type="text" tabindex={-1} autocomplete="off" value="" />
                  </div>
                  <input type="hidden" name="rendered_at" value={String(state.renderedAt)} />
                  <input type="hidden" name="lang" value={lang} />

                  {state.turnstileSiteKey ? (
                    <div class="turnstile-wrap">
                      <div
                        class="cf-turnstile"
                        data-sitekey={state.turnstileSiteKey}
                        data-theme="light"
                        data-language={lang}
                        data-refresh-expired="auto"
                      ></div>
                      <noscript>
                        <p class="fine-print">{c.noscript}</p>
                      </noscript>
                      <p class="fine-print">{c.turnstileNote}</p>
                    </div>
                  ) : null}

                  <div class="form-actions">
                    <button class="button button-primary" type="submit" id="inquiry-submit">
                      <span class="button-spinner" aria-hidden="true"></span>
                      <span class="button-label">{c.submit}</span>
                      <span class="button-arrow" aria-hidden="true">→</span>
                    </button>
                    <p class="fine-print">{c.afterSubmit}</p>
                  </div>
                </fieldset>
              </form>
            )}
          </div>
        </div>
      </section>
      <div
        hidden
        id="i18n-contact"
        data-json={JSON.stringify({
          v: c.validation.category,
          nameMissing: c.validation.nameMissing,
          nameShort: c.validation.nameShort,
          emailMissing: c.validation.emailMissing,
          emailInvalid: c.validation.emailInvalid,
          messageMissing: c.validation.messageMissing,
          messageShort: c.validation.messageShort(LIMITS.message.min),
          consent: c.validation.consent,
          category: c.validation.category,
          correctOne: c.correctFields(1),
          correctMany: c.correctFields(2).replace('2', '{n}'),
          fieldsHint: c.fieldsHint,
          couldNotSend: c.couldNotSend,
          network: c.network,
          turnstile: c.server.turnstile,
          submit: c.submit,
          sending: c.sending,
          successTitle: c.successTitle,
          successPre: c.successPre,
          successPost: c.successPost,
          duplicate: c.duplicate,
          returnHome: c.returnHome,
          homeHref: href(lang, '/')
        })}
      ></div>
    </Layout>
  )
}
