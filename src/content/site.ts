/**
 * ELSTWICK GROUP — single source of truth for site copy and structured content.
 *
 * Editorial rule: everything here must be truthful. Do not add subsidiaries,
 * customers, partners, statistics, testimonials, addresses, registration
 * numbers or legal status unless they have been formally verified.
 */

export const SITE = {
  name: 'ELSTWICK GROUP',
  shortName: 'ELSTWICK',
  domain: 'elstwick.biz.id',
  canonicalOrigin: 'https://elstwick.biz.id',
  tagline: 'Building businesses with purpose. Growing value through execution.',
  defaultTitle: 'ELSTWICK GROUP | Building Businesses, Creating Lasting Value',
  defaultDescription:
    'ELSTWICK GROUP develops and grows businesses through strategic thinking, disciplined execution, and a long-term approach to value creation.',
  locale: 'en_US',
  market: 'Indonesia'
} as const

export type NavItem = { href: string; label: string }

export const NAV: NavItem[] = [
  { href: '/about', label: 'About' },
  { href: '/approach', label: 'Our Approach' },
  { href: '/portfolio', label: 'Portfolio' }
]

export const VISION =
  'To build a resilient portfolio of valuable businesses that create sustainable commercial and economic opportunities.'

export const MISSION: string[] = [
  'Identify meaningful market opportunities.',
  'Build businesses around validated customer needs.',
  'Develop products and services with real commercial value.',
  'Establish disciplined operational systems.',
  'Grow sustainable ventures through execution and continuous improvement.',
  'Build a responsible and adaptable business portfolio.'
]

export type Pillar = { title: string; body: string }

/** Business-building philosophy (Home + About). */
export const PHILOSOPHY: Pillar[] = [
  {
    title: 'Start with a real need',
    body: 'Every venture begins with a specific customer and a problem worth solving — not with a product idea looking for a market.'
  },
  {
    title: 'Earn the right to scale',
    body: 'Resources follow evidence. A business grows only after customers have shown, through real commitment, that it creates value.'
  },
  {
    title: 'Own for the long term',
    body: 'We think as owners, not traders: durable economics, trusted relationships and responsible growth over short-term optics.'
  }
]

/** Operating principles (Home + About). */
export const PRINCIPLES: Pillar[] = [
  {
    title: 'Customer evidence first',
    body: 'We listen, test and learn before committing significant time or capital.'
  },
  {
    title: 'Revenue before complexity',
    body: 'Simple, sellable offers come first. Systems, tools and infrastructure are added when they remove a measurable bottleneck.'
  },
  {
    title: 'Focused execution',
    body: 'Small teams, clear ownership, measurable outcomes and a steady rhythm of review and improvement.'
  },
  {
    title: 'Capital discipline',
    body: 'We prefer low fixed costs and allocate further resources only where unit economics support it.'
  },
  {
    title: 'Honest communication',
    body: 'We separate facts from plans. We do not claim customers, partners or results we have not earned.'
  },
  {
    title: 'Responsible ownership',
    body: 'We aim to build businesses that treat customers, partners and communities fairly — and remain compliant as they grow.'
  }
]

export type Stage = {
  number: string
  title: string
  summary: string
  question: string
  gate: string
}

/** The eight-stage business development lifecycle (Approach page). */
export const LIFECYCLE: Stage[] = [
  {
    number: '01',
    title: 'Opportunity discovery',
    summary: 'Identify a specific customer group and a problem that is frequent, costly or urgent enough to matter.',
    question: 'Who has this problem, and how are they solving it today?',
    gate: 'A clearly defined customer, problem and set of existing alternatives.'
  },
  {
    number: '02',
    title: 'Market & customer validation',
    summary: 'Talk directly with potential customers and observe behaviour to confirm the problem is real and reachable.',
    question: 'Is there evidence of demand beyond our own assumptions?',
    gate: 'Repeated, independent signals that the problem is worth solving.'
  },
  {
    number: '03',
    title: 'Business model development',
    summary: 'Define how value is created, delivered and captured — including pricing logic, costs and channels.',
    question: 'Can this create value for customers and still be economically sound?',
    gate: 'A plausible model with a price hypothesis and estimated contribution margin.'
  },
  {
    number: '04',
    title: 'Product & offer development',
    summary: 'Shape the smallest offer that can be sold and delivered well, often with manual delivery at first.',
    question: 'What is the simplest version a customer would genuinely pay for?',
    gate: 'A concrete, deliverable offer with a clear promise and scope.'
  },
  {
    number: '05',
    title: 'Market entry',
    summary: 'Reach first customers through focused, measurable channels — organic and direct before paid acquisition.',
    question: 'Can we reach the right buyers at a reasonable effort and cost?',
    gate: 'A working acquisition channel and first qualified conversations.'
  },
  {
    number: '06',
    title: 'Revenue validation',
    summary: 'Collect real payments, deliver what was promised and record costs, time and feedback honestly.',
    question: 'Do customers pay, receive value and come back or refer others?',
    gate: 'Revenue collected and fulfilled, with documented customer feedback.'
  },
  {
    number: '07',
    title: 'Operational improvement',
    summary: 'Turn what works into repeatable processes, and automate only the steps that have become stable.',
    question: 'Can delivery repeat reliably without heroic effort?',
    gate: 'Documented processes and positive contribution margin across repeat deliveries.'
  },
  {
    number: '08',
    title: 'Sustainable growth',
    summary: 'Invest further where economics, demand and capacity support it — and stop or reshape what does not.',
    question: 'Should we scale, continue, reshape or stop?',
    gate: 'A deliberate allocation decision based on evidence, not momentum.'
  }
]

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */

export type VentureStatus = 'active' | 'validation' | 'concept' | 'future'

export const VENTURE_STATUS: Record<VentureStatus, { label: string; description: string }> = {
  active: {
    label: 'Active venture',
    description: 'Operating, serving paying customers, with an accountable owner.'
  },
  validation: {
    label: 'In validation',
    description: 'Testing customer demand and willingness to pay with a defined offer.'
  },
  concept: {
    label: 'Concept',
    description: 'An opportunity being researched. Not yet offered to customers.'
  },
  future: {
    label: 'Future opportunity',
    description: 'An area of interest the group may explore when evidence supports it.'
  }
}

export type Venture = {
  /** Public name of the venture or working name. */
  name: string
  status: VentureStatus
  /** One-sentence description of the customer and the problem solved. */
  summary: string
  /** Sector or category label, e.g. "Business services". */
  sector: string
  /** Optional external URL, only once the venture has a live site. */
  url?: string
  /**
   * Must be true before the entry is rendered publicly. Set only after the
   * group owner has approved disclosure and the status has been verified.
   */
  approvedForPublication: boolean
}

/**
 * Portfolio register.
 *
 * Intentionally empty: no venture has been verified and approved for public
 * disclosure yet. To add one, append an object and set
 * `approvedForPublication: true`. The Portfolio page, Home overview and
 * sitemap update automatically — no redesign required.
 *
 * Example:
 * {
 *   name: 'Working Name',
 *   status: 'validation',
 *   sector: 'Business services',
 *   summary: 'Helps <customer> solve <problem> through <offer>.',
 *   approvedForPublication: true
 * }
 */
export const VENTURES: Venture[] = []

export const publishedVentures = (): Venture[] => VENTURES.filter((v) => v.approvedForPublication)

/** Criteria used to evaluate opportunities (Portfolio page). */
export const EVALUATION_CRITERIA: Pillar[] = [
  { title: 'Time to first paying customer', body: 'How quickly can a real customer pay for a real outcome?' },
  { title: 'Upfront capital required', body: 'Low-capital, service-led or digital-first models are preferred at the start.' },
  { title: 'Margin & delivery effort', body: 'Healthy gross margin with a delivery model that can become repeatable.' },
  { title: 'Reachable demand', body: 'A customer group we can reach directly, starting in Indonesia.' },
  { title: 'Recurring potential', body: 'Repeat purchases, retention or recurring revenue potential.' },
  { title: 'Risk & compliance', body: 'Manageable operational, legal and regulatory exposure.' }
]

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const INQUIRY_CATEGORIES = [
  { value: 'general', label: 'General inquiry', hint: 'Questions about ELSTWICK GROUP.' },
  { value: 'partnership', label: 'Business partnership', hint: 'Collaboration, distribution or strategic partnership.' },
  { value: 'venture', label: 'Venture proposal', hint: 'A business opportunity or venture you would like us to consider.' },
  { value: 'business-development', label: 'Business development', hint: 'Commercial opportunities and new business discussions.' },
  { value: 'other', label: 'Other', hint: 'Anything that does not fit the categories above.' }
] as const

export type InquiryCategory = (typeof INQUIRY_CATEGORIES)[number]['value']

export const AUDIENCES: { title: string; body: string; cta: string; type: InquiryCategory }[] = [
  {
    title: 'Business partners',
    body: 'Organisations exploring collaboration, distribution or strategic partnership with a long-term orientation.',
    cta: 'Discuss a partnership',
    type: 'partnership'
  },
  {
    title: 'Entrepreneurs & founders',
    body: 'People with an opportunity, product or early venture that may fit a disciplined, evidence-led portfolio.',
    cta: 'Submit a venture proposal',
    type: 'venture'
  },
  {
    title: 'Commercial stakeholders',
    body: 'Customers, suppliers and other stakeholders who want to understand how the group works.',
    cta: 'Start a conversation',
    type: 'business-development'
  }
]

/** Data retention for inquiries, in days. Used by the API and the Privacy page. */
export const RETENTION_DAYS = 180
