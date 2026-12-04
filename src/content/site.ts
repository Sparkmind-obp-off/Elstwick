/**
 * ELSTWICK GROUP — language-independent configuration and structured data.
 * All human-readable copy lives in src/i18n/{id,en}.ts.
 *
 * Editorial rule: everything published must be truthful. Do not add
 * subsidiaries, customers, partners, statistics, testimonials, addresses,
 * registration numbers or legal status unless formally verified.
 */

export const SITE = {
  name: 'ELSTWICK GROUP',
  shortName: 'ELSTWICK',
  domain: 'elstwick.biz.id',
  canonicalOrigin: 'https://elstwick.biz.id',
  market: 'Indonesia'
} as const

/** Data retention for inquiries, in days. Used by the API, KV TTL and Privacy page. */
export const RETENTION_DAYS = 180

export const INQUIRY_CATEGORY_VALUES = ['general', 'partnership', 'venture', 'business-development', 'other'] as const
export type InquiryCategory = (typeof INQUIRY_CATEGORY_VALUES)[number]

/* ------------------------------------------------------------------ */
/* Portfolio register                                                  */
/* ------------------------------------------------------------------ */

export const VENTURE_STATUSES = ['active', 'development', 'concept', 'archived'] as const
export type VentureStatus = (typeof VENTURE_STATUSES)[number]

export type Localized = { id: string; en: string }

export type Venture = {
  /** Public name or working name (not translated). */
  name: string
  status: VentureStatus
  category: Localized
  description: Localized
  /** Only once the venture has an approved, live destination. */
  url?: string
  /** Must be true before the entry is rendered. Set only after owner approval. */
  approvedForPublication: boolean
}

/**
 * Intentionally empty: no venture has been verified and approved for public
 * disclosure. To add one, append an entry and set approvedForPublication: true.
 * Home, Portfolio and badges update automatically.
 *
 * {
 *   name: 'Working Name',
 *   status: 'development',
 *   category: { id: 'Layanan bisnis', en: 'Business services' },
 *   description: { id: 'Membantu … ', en: 'Helps … ' },
 *   approvedForPublication: true
 * }
 */
export const VENTURES: Venture[] = []

export const publishedVentures = (): Venture[] => VENTURES.filter((v) => v.approvedForPublication)
