import { INQUIRY_CATEGORY_VALUES, RETENTION_DAYS, type InquiryCategory } from '../content/site'
import { t, type Lang } from '../i18n'

export type Bindings = {
  /** Cloudflare KV namespace for inquiry storage. Without it the form reports "not connected". */
  INQUIRIES?: KVNamespace
  /** Cloudflare Turnstile. Both must be set to enable the widget and server verification. */
  TURNSTILE_SITE_KEY?: string
  TURNSTILE_SECRET_KEY?: string
  /** Secret salt for hashing client IPs. */
  IP_HASH_SALT?: string
  /** Optional email notification via Resend. All three must be set to enable. */
  RESEND_API_KEY?: string
  NOTIFY_TO?: string
  NOTIFY_FROM?: string
}

export const LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  organization: { max: 150 },
  message: { min: 20, max: 4000 },
  minFillSeconds: 3,
  rateLimitCount: 5,
  rateLimitWindowMinutes: 60,
  duplicateWindowMinutes: 60
} as const

export type InquiryInput = {
  category: InquiryCategory
  name: string
  email: string
  organization: string
  message: string
  consent: boolean
}

export type FieldErrors = Partial<Record<keyof InquiryInput, string>>

const CATEGORY_SET = new Set<string>(INQUIRY_CATEGORY_VALUES)
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,63}$/

const clean = (value: unknown, keepNewlines = false): string => {
  if (typeof value !== 'string') return ''
  let v = value.normalize('NFC').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
  v = keepNewlines ? v.replace(/\r\n?/g, '\n').replace(/\n{4,}/g, '\n\n\n') : v.replace(/\s+/g, ' ')
  return v.trim()
}

export function validateInquiry(raw: Record<string, unknown>, lang: Lang): { data?: InquiryInput; errors: FieldErrors } {
  const m = t(lang).contact.validation
  const errors: FieldErrors = {}
  const category = clean(raw.category)
  const name = clean(raw.name)
  const email = clean(raw.email).toLowerCase()
  const organization = clean(raw.organization)
  const message = clean(raw.message, true)
  const consent = raw.consent === true || raw.consent === 'true' || raw.consent === 'on' || raw.consent === 'yes'

  if (!CATEGORY_SET.has(category)) errors.category = m.category

  if (!name) errors.name = m.nameMissing
  else if (name.length < LIMITS.name.min) errors.name = m.nameShort
  else if (name.length > LIMITS.name.max) errors.name = m.nameLong(LIMITS.name.max)

  if (!email) errors.email = m.emailMissing
  else if (email.length > LIMITS.email.max || !EMAIL_RE.test(email)) errors.email = m.emailInvalid

  if (organization.length > LIMITS.organization.max) errors.organization = m.orgLong(LIMITS.organization.max)

  if (!message) errors.message = m.messageMissing
  else if (message.length < LIMITS.message.min) errors.message = m.messageShort(LIMITS.message.min)
  else if (message.length > LIMITS.message.max) errors.message = m.messageLong(LIMITS.message.max)
  else if ((message.match(/https?:\/\//gi) ?? []).length > 3) errors.message = m.messageLinks

  if (!consent) errors.consent = m.consent

  if (Object.keys(errors).length) return { errors }
  return { data: { category: category as InquiryCategory, name, email, organization, message, consent }, errors }
}

export async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export const hashIp = (ip: string, salt = 'elstwick-default-salt') => sha256Hex(`${salt}:${ip}`)

export function makeReference(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = crypto.getRandomValues(new Uint8Array(8))
  const chars = [...bytes].map((b) => alphabet[b % alphabet.length]).join('')
  return `ELS-${chars.slice(0, 4)}-${chars.slice(4)}`
}

/** Server-side Turnstile verification. Expired, reused or invalid tokens return false. */
export async function verifyTurnstile(secret: string, token: string, ip?: string): Promise<boolean> {
  if (!token || token.length > 2048) return false
  const body = new FormData()
  body.append('secret', secret)
  body.append('response', token)
  if (ip) body.append('remoteip', ip)
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body })
    const json = (await res.json()) as { success?: boolean }
    return json.success === true
  } catch {
    return false
  }
}

const RL_PREFIX = 'ratelimit:'
const DUP_PREFIX = 'dedupe:'
const INQUIRY_PREFIX = 'inquiry:'

export async function isRateLimited(kv: KVNamespace, ipHash: string): Promise<boolean> {
  const n = Number((await kv.get(RL_PREFIX + ipHash)) ?? 0)
  return n >= LIMITS.rateLimitCount
}

export async function bumpRateLimit(kv: KVNamespace, ipHash: string): Promise<void> {
  const key = RL_PREFIX + ipHash
  const n = Number((await kv.get(key)) ?? 0)
  await kv.put(key, String(n + 1), { expirationTtl: LIMITS.rateLimitWindowMinutes * 60 })
}

/** Fingerprint for duplicate detection: same email + category + message within the window. */
export const fingerprint = (d: InquiryInput) =>
  sha256Hex(`${d.email}|${d.category}|${d.message.replace(/\s+/g, ' ').toLowerCase()}`)

export async function findDuplicate(kv: KVNamespace, fp: string): Promise<string | null> {
  return kv.get(DUP_PREFIX + fp)
}

export async function rememberSubmission(kv: KVNamespace, fp: string, reference: string): Promise<void> {
  await kv.put(DUP_PREFIX + fp, reference, { expirationTtl: LIMITS.duplicateWindowMinutes * 60 })
}

export type NotificationStatus = 'disabled' | 'sent' | 'failed'

export type StoredInquiry = InquiryInput & {
  reference: string
  lang: Lang
  createdAt: string
  consentAt: string
  ipHash: string
  status: 'new'
  notification: NotificationStatus
}

export const inquiryKey = (createdAt: string, reference: string) => `${INQUIRY_PREFIX}${createdAt}:${reference}`

/**
 * Stores an inquiry in KV. Retention is enforced by KV expiration (RETENTION_DAYS),
 * so records are physically deleted by Cloudflare — no cron required.
 */
export async function storeInquiry(kv: KVNamespace, record: StoredInquiry): Promise<void> {
  await kv.put(inquiryKey(record.createdAt, record.reference), JSON.stringify(record), {
    expirationTtl: RETENTION_DAYS * 24 * 60 * 60,
    metadata: { category: record.category, lang: record.lang, createdAt: record.createdAt, notification: record.notification }
  })
}

export const notificationEnabled = (env: Bindings) => !!(env.RESEND_API_KEY && env.NOTIFY_TO && env.NOTIFY_FROM)

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/**
 * Sends an operator notification through Resend. Returns the real delivery
 * outcome reported by the API; never assumes success.
 */
export async function sendNotification(env: Bindings, r: StoredInquiry): Promise<NotificationStatus> {
  if (!notificationEnabled(env)) return 'disabled'
  const label = t('en').categories[r.category].label
  const text = [
    `Reference: ${r.reference}`,
    `Category: ${label}`,
    `Name: ${r.name}`,
    `Email: ${r.email}`,
    `Organisation: ${r.organization || '—'}`,
    `Language: ${r.lang}`,
    `Received: ${r.createdAt}`,
    '',
    r.message
  ].join('\n')
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.NOTIFY_FROM,
        to: env.NOTIFY_TO!.split(',').map((s) => s.trim()).filter(Boolean),
        reply_to: r.email,
        subject: `[ELSTWICK] ${label} — ${r.reference}`,
        text,
        html: `<pre style="font:14px/1.5 ui-monospace,monospace;white-space:pre-wrap">${escapeHtml(text)}</pre>`
      })
    })
    return res.ok ? 'sent' : 'failed'
  } catch {
    return 'failed'
  }
}
