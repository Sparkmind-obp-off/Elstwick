import { INQUIRY_CATEGORIES, RETENTION_DAYS, type InquiryCategory } from '../content/site'

export type Bindings = {
  /** Cloudflare KV namespace for inquiry storage. Optional: the form reports "not connected" without it. */
  INQUIRIES?: KVNamespace
  /** Cloudflare Turnstile (optional). Both must be set to enable the widget + server check. */
  TURNSTILE_SITE_KEY?: string
  TURNSTILE_SECRET_KEY?: string
  /** Secret salt for hashing client IPs used in rate limiting. */
  IP_HASH_SALT?: string
}

export const LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  organization: { max: 150 },
  message: { min: 20, max: 4000 },
  /** Minimum seconds between form render and submission (bot time-trap). */
  minFillSeconds: 3,
  /** Max submissions per IP hash in the rolling window. */
  rateLimitCount: 5,
  rateLimitWindowMinutes: 60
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

const CATEGORY_VALUES = new Set<string>(INQUIRY_CATEGORIES.map((c) => c.value))
// Pragmatic email check: one @, no spaces, a dot in the domain, sane TLD.
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,63}$/

/** Normalise whitespace and strip control characters (keeps newlines in message). */
const clean = (value: unknown, keepNewlines = false): string => {
  if (typeof value !== 'string') return ''
  let v = value.normalize('NFC').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
  v = keepNewlines ? v.replace(/\r\n?/g, '\n').replace(/\n{4,}/g, '\n\n\n') : v.replace(/\s+/g, ' ')
  return v.trim()
}

export function validateInquiry(raw: Record<string, unknown>): { data?: InquiryInput; errors: FieldErrors } {
  const errors: FieldErrors = {}
  const category = clean(raw.category)
  const name = clean(raw.name)
  const email = clean(raw.email).toLowerCase()
  const organization = clean(raw.organization)
  const message = clean(raw.message, true)
  const consent = raw.consent === true || raw.consent === 'true' || raw.consent === 'on' || raw.consent === 'yes'

  if (!CATEGORY_VALUES.has(category)) errors.category = 'Please choose an inquiry type.'

  if (!name) errors.name = 'Please enter your name.'
  else if (name.length < LIMITS.name.min) errors.name = 'Your name looks too short.'
  else if (name.length > LIMITS.name.max) errors.name = `Please keep your name under ${LIMITS.name.max} characters.`

  if (!email) errors.email = 'Please enter your email address.'
  else if (email.length > LIMITS.email.max || !EMAIL_RE.test(email))
    errors.email = 'Please enter a valid email address, for example name@company.com.'

  if (organization.length > LIMITS.organization.max)
    errors.organization = `Please keep the organisation name under ${LIMITS.organization.max} characters.`

  if (!message) errors.message = 'Please describe your inquiry.'
  else if (message.length < LIMITS.message.min)
    errors.message = `Please add a little more detail (at least ${LIMITS.message.min} characters).`
  else if (message.length > LIMITS.message.max)
    errors.message = `Please keep your message under ${LIMITS.message.max} characters.`
  else if ((message.match(/https?:\/\//gi) ?? []).length > 3)
    errors.message = 'Please include no more than three links in your message.'

  if (!consent) errors.consent = 'Please confirm that we may use these details to respond to your inquiry.'

  if (Object.keys(errors).length) return { errors }
  return {
    data: { category: category as InquiryCategory, name, email, organization, message, consent },
    errors
  }
}

async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export const hashIp = (ip: string, salt = 'elstwick-default-salt') => sha256Hex(`${salt}:${ip}`)

/** Human-friendly reference, e.g. ELS-7K2Q-M9XD. */
export function makeReference(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = crypto.getRandomValues(new Uint8Array(8))
  const chars = [...bytes].map((b) => alphabet[b % alphabet.length]).join('')
  return `ELS-${chars.slice(0, 4)}-${chars.slice(4)}`
}

export async function verifyTurnstile(secret: string, token: string, ip?: string): Promise<boolean> {
  if (!token) return false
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
const INQUIRY_PREFIX = 'inquiry:'

/** Rolling-window rate limit stored in KV (best-effort; KV is eventually consistent). */
export async function isRateLimited(kv: KVNamespace, ipHash: string): Promise<boolean> {
  const n = Number((await kv.get(RL_PREFIX + ipHash)) ?? 0)
  return n >= LIMITS.rateLimitCount
}

export async function bumpRateLimit(kv: KVNamespace, ipHash: string): Promise<void> {
  const key = RL_PREFIX + ipHash
  const n = Number((await kv.get(key)) ?? 0)
  await kv.put(key, String(n + 1), { expirationTtl: LIMITS.rateLimitWindowMinutes * 60 })
}

export type StoredInquiry = InquiryInput & {
  reference: string
  createdAt: string
  consentAt: string
  ipHash: string
  status: 'new'
}

/**
 * Stores an inquiry in KV. Key: inquiry:<ISO timestamp>:<reference> so that
 * `wrangler kv key list --prefix inquiry:` returns entries in chronological order.
 * Retention is enforced by KV expiration (RETENTION_DAYS).
 */
export async function storeInquiry(kv: KVNamespace, data: InquiryInput, ipHash: string): Promise<string> {
  const reference = makeReference()
  const now = new Date().toISOString()
  const record: StoredInquiry = { ...data, reference, createdAt: now, consentAt: now, ipHash, status: 'new' }
  await kv.put(`${INQUIRY_PREFIX}${now}:${reference}`, JSON.stringify(record), {
    expirationTtl: RETENTION_DAYS * 24 * 60 * 60,
    metadata: { category: data.category, createdAt: now }
  })
  return reference
}
