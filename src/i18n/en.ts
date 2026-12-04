/**
 * English dictionary — the reference shape for all languages.
 * `Dict` is derived from this object; every other language must satisfy it,
 * so a missing or extra key fails the TypeScript build.
 */
import { RETENTION_DAYS } from '../content/site'

/** Text with one emphasised fragment: `${a}<em>${em}</em>${b}` */
export type Rich = { a: string; em: string; b: string }

export const en = {
  langName: 'English',
  meta: {
    defaultTitle: 'ELSTWICK GROUP | Building Businesses, Creating Lasting Value',
    defaultDescription:
      'ELSTWICK GROUP builds and develops businesses through strategic thinking, disciplined execution, and a long-term approach to value creation.',
    ogAlt: 'ELSTWICK GROUP — Building businesses. Creating lasting value.',
    pages: {
      about: {
        title: 'About',
        description:
          'Who ELSTWICK GROUP is, why the group exists, and the vision, mission and operating principles that guide how it builds businesses.'
      },
      approach: {
        title: 'Our Approach',
        description:
          'The ELSTWICK GROUP business development lifecycle: eight evidence-led stages from opportunity discovery to sustainable growth.'
      },
      portfolio: {
        title: 'Portfolio',
        description:
          'The current status of the ELSTWICK GROUP portfolio, how ventures are classified, and the criteria used to evaluate new opportunities.'
      },
      contact: {
        title: 'Contact',
        description:
          'Contact ELSTWICK GROUP about business partnerships, venture proposals, business development or general inquiries.'
      },
      privacy: {
        title: 'Privacy Notice',
        description: 'How ELSTWICK GROUP handles information submitted through this website.'
      },
      notFound: { title: 'Page not found', description: 'The requested page could not be found.' },
      error: { title: 'Something went wrong', description: 'An unexpected error occurred.' }
    }
  },

  common: {
    skip: 'Skip to main content',
    menu: 'Menu',
    close: 'Close',
    primaryNav: 'Primary',
    homeLabel: 'ELSTWICK GROUP — home',
    langSwitch: 'Language',
    switchTo: 'Baca dalam Bahasa Indonesia',
    stage: 'Stage',
    stages: 'Stages'
  },

  nav: {
    about: 'About',
    approach: 'Our Approach',
    portfolio: 'Portfolio',
    contact: 'Contact'
  },

  footer: {
    tagline: 'Building businesses with purpose. Growing value through execution.',
    groupHeading: 'Group',
    connectHeading: 'Connect',
    footerNav: 'Footer',
    legalNav: 'Contact and legal',
    contact: 'Contact',
    partnerships: 'Partnerships',
    ventures: 'Venture proposals',
    privacy: 'Privacy notice',
    rights: 'All rights reserved.',
    disclaimer:
      'ELSTWICK GROUP is a business brand based in Indonesia. It does not offer investment products or solicit public investment.'
  },

  /* ---------------- Shared brand content ---------------- */
  vision:
    'To build a resilient portfolio of valuable businesses that create sustainable commercial and economic opportunities.',
  mission: [
    'Identify meaningful market opportunities.',
    'Develop businesses around validated customer needs.',
    'Build valuable products and services.',
    'Establish disciplined operational systems.',
    'Grow sustainable ventures.',
    'Develop a diversified and resilient business portfolio.'
  ],
  philosophy: [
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
  ],
  principles: [
    {
      title: 'Strategic thinking',
      body: 'We choose where to compete deliberately, grounded in customer evidence and a clear view of the market.'
    },
    {
      title: 'Disciplined execution',
      body: 'Small teams, clear ownership, measurable outcomes and a steady rhythm of review and improvement.'
    },
    {
      title: 'Commercial relevance',
      body: 'Every venture must create value customers will pay for. Revenue comes before complexity.'
    },
    {
      title: 'Long-term orientation',
      body: 'Patient allocation of resources and decisions measured in years, not quarters.'
    },
    {
      title: 'Operational excellence',
      body: 'Repeatable processes, low fixed costs, and tools added only where they remove a measurable bottleneck.'
    },
    {
      title: 'Integrity and transparency',
      body: 'We separate facts from plans and never claim customers, partners or results we have not earned.'
    }
  ],
  phases: [
    { label: 'Discover', from: 0, to: 2 },
    { label: 'Build', from: 3, to: 4 },
    { label: 'Prove', from: 5, to: 6 },
    { label: 'Grow', from: 7, to: 7 }
  ],
  lifecycle: [
    {
      title: 'Opportunity discovery',
      summary: 'Identify a specific customer group and a problem that is frequent, costly or urgent enough to matter.',
      question: 'Who has this problem, and how do they solve it today?',
      gate: 'A clearly defined customer, problem and set of existing alternatives.'
    },
    {
      title: 'Market research',
      summary: 'Size the opportunity, map competitors and substitutes, and understand the forces shaping the market.',
      question: 'Is the market reachable, and is there room for a better offer?',
      gate: 'A clear view of market size, competition and barriers to entry.'
    },
    {
      title: 'Customer validation',
      summary:
        'Speak directly with potential customers and observe behaviour to confirm the problem is real and worth paying to solve.',
      question: 'Is there evidence of demand beyond our own assumptions?',
      gate: 'Repeated, independent signals of demand and willingness to pay.'
    },
    {
      title: 'Business model development',
      summary: 'Define how value is created, delivered and captured — pricing logic, costs, channels and margins.',
      question: 'Can this create value for customers and still be economically sound?',
      gate: 'A plausible model with a price hypothesis and estimated contribution margin.'
    },
    {
      title: 'Product & offer development',
      summary: 'Shape the smallest offer that can be sold and delivered well, often with manual delivery at first.',
      question: 'What is the simplest version a customer would genuinely pay for?',
      gate: 'A concrete, deliverable offer with a clear promise and scope.'
    },
    {
      title: 'Market entry',
      summary: 'Reach first customers through focused, measurable channels — direct and organic before paid acquisition.',
      question: 'Can we reach the right buyers at a reasonable effort and cost?',
      gate: 'A working acquisition channel and first qualified conversations.'
    },
    {
      title: 'Revenue validation',
      summary: 'Collect real payments, deliver what was promised and record costs, time and feedback honestly.',
      question: 'Do customers pay, receive value and come back or refer others?',
      gate: 'Revenue collected and fulfilled, with documented customer feedback.'
    },
    {
      title: 'Operational improvement & sustainable growth',
      summary:
        'Turn what works into repeatable systems, then invest further only where economics and capacity support it.',
      question: 'Should we scale, continue, reshape or stop?',
      gate: 'Repeatable delivery with positive margins, and a deliberate allocation decision.'
    }
  ],
  ventureStatus: {
    active: { label: 'Active', description: 'Operating, serving paying customers, with an accountable owner.' },
    development: {
      label: 'In development',
      description: 'Validating demand and building a defined offer. Not yet operating at scale.'
    },
    concept: { label: 'Concept', description: 'An opportunity being researched. Not yet offered to customers.' },
    archived: { label: 'Archived', description: 'Stopped or divested. Listed for transparency and learning.' }
  },
  criteria: [
    { title: 'Time to first paying customer', body: 'How quickly can a real customer pay for a real outcome?' },
    { title: 'Upfront capital required', body: 'Low-capital, service-led or digital-first models are preferred at the start.' },
    { title: 'Margin & delivery effort', body: 'Healthy gross margin with a delivery model that can become repeatable.' },
    { title: 'Reachable demand', body: 'A customer group we can reach directly, starting in Indonesia.' },
    { title: 'Recurring potential', body: 'Repeat purchases, retention or recurring revenue potential.' },
    { title: 'Risk & compliance', body: 'Manageable operational, legal and regulatory exposure.' }
  ],
  categories: {
    general: { label: 'General inquiry', hint: 'Questions about ELSTWICK GROUP.' },
    partnership: { label: 'Business partnership', hint: 'Collaboration, distribution or strategic partnership.' },
    venture: { label: 'Venture proposal', hint: 'A business opportunity or venture you would like us to consider.' },
    'business-development': {
      label: 'Business development',
      hint: 'Commercial opportunities and new business discussions.'
    },
    other: { label: 'Other', hint: 'Anything that does not fit the categories above.' }
  },
  audiences: [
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
  ],

  /* ---------------- Pages ---------------- */
  home: {
    heroKicker: 'Parent company · Venture building · Indonesia',
    heroTitleA: 'Building businesses.',
    heroTitleB: 'Creating lasting value.',
    heroLede:
      'ELSTWICK GROUP builds and develops businesses through strategic thinking, disciplined execution, and a long-term approach to value creation.',
    ctaPrimary: 'Explore our approach',
    ctaSecondary: 'Start a conversation',
    heroFoot: ['A parent company for a long-term portfolio', 'Evidence before scale', 'Indonesia'],
    diagram: ['Strategy', 'Ventures', 'Operations', 'Growth'],
    intro: {
      kicker: 'Who we are',
      title: { a: 'A parent company built to ', em: 'own, build and grow', b: ' businesses.' },
      p1: 'ELSTWICK GROUP is the parent-company platform for a portfolio of focused businesses. We identify meaningful market opportunities, build ventures around validated customer needs and develop them with disciplined operating systems.',
      p2: 'Our work is commercial by design: each business must create real value for its customers and earn its place through evidence. We are at an early, deliberate stage — building the foundations properly before expanding the portfolio.',
      link: 'More about ELSTWICK GROUP'
    },
    visionMission: { kicker: 'Vision & mission', visionLabel: 'Vision', missionLabel: 'Mission', link: 'Read about our purpose' },
    philosophy: {
      kicker: 'Business-building philosophy',
      title: { a: 'Good businesses start with ', em: 'real needs.', b: '' }
    },
    approach: {
      kicker: 'Our approach',
      title: { a: 'Eight stages. ', em: 'One discipline.', b: '' },
      intro:
        'From the first customer conversation to sustainable growth, every venture moves through clear stages — and advances only when the evidence supports it.',
      cta: 'See the full lifecycle'
    },
    portfolio: {
      kicker: 'Portfolio',
      title: { a: 'One group. ', em: 'Distinct ventures.', b: '' },
      statusLabel: 'Portfolio status: under development',
      body: 'The ELSTWICK portfolio is being built. No venture is presented as an operating company until it has been verified and approved for publication. When ventures become operational, they will appear here with their status clearly labelled.',
      link: 'How the portfolio is built'
    },
    principles: {
      kicker: 'Operating principles',
      title: { a: 'Clarity over noise. ', em: 'Progress over theatre.', b: '' },
      link: 'All principles'
    },
    partnership: {
      kicker: 'Work with us',
      title: { a: 'Conversations worth ', em: 'having.', b: '' },
      intro:
        'We welcome serious conversations with people and organisations who share a long-term, evidence-led view of building businesses.'
    },
    cta: {
      title: { a: 'Let’s build ', em: 'what matters.', b: '' },
      body: 'For business inquiries, partnerships and venture proposals, use our inquiry form. Every submission is reviewed by the ELSTWICK team.',
      primary: 'Start a conversation',
      secondary: 'About the group'
    }
  },

  about: {
    kicker: 'About ELSTWICK GROUP',
    title: { a: 'A parent company for ', em: 'businesses built to last.', b: '' },
    lede: 'ELSTWICK GROUP exists to build, own, develop and grow a portfolio of businesses — with strategic thinking, disciplined execution and a long-term view of value.',
    who: {
      kicker: 'Who we are',
      title: { a: 'A business group in its ', em: 'foundation stage.', b: '' },
      p1: 'ELSTWICK GROUP is a parent-company brand based in Indonesia. Its role is to provide strategic direction, shared standards and disciplined resource allocation, while each venture stays close to its customers and accountable for its own results.',
      p2: 'We are early in our journey, and we say so plainly. The group is establishing its operating model and evaluating its first opportunities. We would rather build a small number of sound businesses well than announce many that do not yet exist.'
    },
    why: {
      kicker: 'Why the group exists',
      title: { a: 'Because good ideas need ', em: 'good ownership.', b: '' },
      p1: 'Many promising businesses fail not for lack of ideas, but for lack of focus, operating discipline and patient ownership. Others grow too quickly on assumptions rather than evidence.',
      p2: 'ELSTWICK GROUP is designed to close that gap: a structure that lets each venture move quickly with customers, while the group provides the standards, review and long-term perspective that help it last.'
    },
    visionLabel: 'Vision',
    missionLabel: 'Mission',
    philosophy: { kicker: 'Business philosophy', title: { a: 'How we think about ', em: 'building.', b: '' } },
    principles: { kicker: 'Operating principles', title: { a: 'The standards we ', em: 'hold ourselves to.', b: '' } },
    direction: {
      kicker: 'Long-term direction',
      title: { a: 'Patient growth, ', em: 'in deliberate steps.', b: '' },
      steps: [
        { title: 'Foundation', body: 'Establish the operating model, standards and the first validated opportunity.' },
        {
          title: 'First ventures',
          body: 'Prove that a venture can win paying customers and deliver repeatably with sound economics.'
        },
        { title: 'Portfolio', body: 'Add further ventures only when evidence, capacity and strategic fit support it.' }
      ],
      legal:
        'ELSTWICK GROUP is a business brand. References to a “group” or “parent company” describe our organisational intent and do not represent a registered holding company, licensed financial institution or investment offering.'
    },
    cta: {
      title: { a: 'See how we ', em: 'build.', b: '' },
      body: 'Our approach follows eight clear stages, from opportunity discovery to sustainable growth.',
      primary: 'Explore our approach',
      secondary: 'Start a conversation'
    }
  },

  approach: {
    kicker: 'Our approach',
    title: { a: 'From opportunity to ', em: 'sustainable business.', b: '' },
    lede: 'Every ELSTWICK venture follows the same eight-stage lifecycle. Each stage has a clear question and an exit gate — a venture advances only when the evidence is there.',
    phasesLabel: 'Lifecycle phases',
    lifecycle: { kicker: 'The lifecycle', title: { a: 'Eight stages. ', em: 'Clear gates.', b: '' } },
    railLabel: 'Jump to a stage',
    keyQuestion: 'Key question',
    exitGate: 'Exit gate',
    decision: {
      kicker: 'Decision rules',
      title: { a: 'Scale, continue, reshape ', em: 'or stop.', b: '' },
      intro:
        'At every review, a venture receives one of four decisions. Stopping a venture that is not working is a legitimate, responsible outcome — not a failure of the system.',
      items: [
        { term: 'Scale', body: 'Demand, economics and delivery capacity all support further investment.' },
        { term: 'Continue', body: 'Progress is real but incomplete. Keep going with the next smallest experiment.' },
        { term: 'Reshape', body: 'The customer need is real, but the offer, channel or model must change.' },
        { term: 'Stop', body: 'Evidence does not support the venture. Release the resources and capture the lessons.' }
      ]
    },
    measure: {
      kicker: 'What we measure',
      title: { a: 'Evidence over ', em: 'impressions.', b: '' },
      items: [
        'Qualified leads and paid conversion',
        'Revenue collected — not just booked',
        'Gross profit and contribution margin',
        'Delivery time, rework and refunds',
        'Repeat purchase and retention',
        'Cash runway and working capital'
      ],
      note: 'Follower counts and traffic alone are never treated as proof of a viable business.'
    },
    cta: {
      title: { a: 'Have an opportunity ', em: 'worth testing?', b: '' },
      body: 'If you are working on a venture that fits this approach, we would like to hear about it.',
      primary: 'Submit a venture proposal',
      secondary: 'View portfolio status'
    }
  },

  portfolio: {
    kicker: 'Portfolio',
    title: { a: 'A portfolio built on ', em: 'evidence, not announcements.', b: '' },
    lede: 'Every venture listed here carries a clear status. We distinguish operating businesses from ventures in development, early concepts and archived ventures.',
    status: { kicker: 'Current status', title: 'Ventures' },
    emptyTitle: 'The portfolio is under development.',
    emptyBody:
      'ELSTWICK GROUP has not yet published any operating ventures. Opportunities are being researched and evaluated using the criteria below. Ventures will be listed here — with their status clearly labelled — once they are verified and approved for publication.',
    visit: 'Visit',
    newTab: '(opens in a new tab)',
    definitions: { kicker: 'How we label ventures', title: { a: 'Four statuses. ', em: 'No ambiguity.', b: '' } },
    evaluation: {
      kicker: 'Evaluation criteria',
      title: { a: 'What earns a place ', em: 'in the portfolio.', b: '' },
      intro:
        'New opportunities are compared against the same criteria, favouring ventures that can reach paying customers quickly with modest upfront capital.'
    },
    cta: {
      title: { a: 'Building something ', em: 'that fits?', b: '' },
      body: 'Founders and operators with a relevant opportunity can submit a venture proposal for review.',
      primary: 'Submit a venture proposal',
      secondary: 'Our approach'
    }
  },

  contact: {
    kicker: 'Contact',
    title: { a: 'Start a ', em: 'serious conversation.', b: '' },
    lede: 'Tell us about your partnership idea, venture or business inquiry. Every submission is read and reviewed by the ELSTWICK team.',
    asideTitle: 'Before you write',
    steps: [
      { strong: 'Choose the inquiry type', text: ' that best matches your reason for contacting us.' },
      { strong: 'Share how to reach you.', text: ' We only ask for what we need to reply.' },
      {
        strong: 'Explain your inquiry.',
        text: ' For venture proposals, include the customer, the problem and any evidence of demand.'
      },
      { strong: 'Review and submit.', text: ' You will see a confirmation with a reference number.' }
    ],
    asideNote:
      'We review every inquiry, but we cannot guarantee a reply to every message or a specific response time. Please do not send confidential, financial or sensitive personal information through this form.',
    privacyPre: 'Read our ',
    privacyLink: 'privacy notice',
    privacyPost: ' to see how inquiry data is handled.',
    required: 'Fields marked * are required.',
    requiredSr: 'with an asterisk',
    stepTitles: ['Inquiry type', 'Your details', 'Your inquiry', 'Review & submit'],
    labels: {
      name: 'Full name',
      email: 'Email',
      organization: 'Organisation',
      optional: '(optional)',
      message: 'Message'
    },
    messageHint: (min: number, max: number) =>
      `Between ${min} and ${max} characters. Please avoid sharing confidential or sensitive information.`,
    consentPre: `I agree that ELSTWICK GROUP may store and use the information in this form to review and respond to my inquiry. Inquiry data is kept for up to ${RETENTION_DAYS} days, as described in the `,
    consentLink: 'privacy notice',
    consentPost: '.',
    turnstileNote: 'This form is protected by Cloudflare Turnstile.',
    noscript: 'Please enable JavaScript to complete the anti-spam verification. Without it, the inquiry cannot be sent.',
    submit: 'Submit inquiry',
    sending: 'Sending…',
    afterSubmit: 'You will see a confirmation on this page once your inquiry is received.',
    correctFields: (n: number) => `Please correct ${n} ${n === 1 ? 'field' : 'fields'} below.`,
    fieldsHint: 'Each issue is described next to the relevant field.',
    couldNotSend: 'Your inquiry could not be sent.',
    network:
      'We could not reach the server. Please check your connection and try again. Your message has not been lost — it is still in the form.',
    successTitle: 'Thank you — your inquiry has been received.',
    successPre: 'Your reference number is ',
    successPost:
      '. Please keep it for your records. Our team reviews every inquiry; if your inquiry is relevant, we will reply using the email address you provided.',
    duplicate: 'We had already received this inquiry, so it was not submitted twice.',
    notConnectedTitle: 'The inquiry form is not yet connected.',
    notConnectedBody:
      'Our inquiry system is being configured and cannot accept submissions at the moment. We have not published an alternative contact channel yet. Please check back soon.',
    returnHome: 'Return to the homepage',
    validation: {
      category: 'Please choose an inquiry type.',
      nameMissing: 'Please enter your full name.',
      nameShort: 'Your name looks too short.',
      nameLong: (max: number) => `Please keep your name under ${max} characters.`,
      emailMissing: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address, for example name@company.com.',
      orgLong: (max: number) => `Please keep the organisation name under ${max} characters.`,
      messageMissing: 'Please describe your inquiry.',
      messageShort: (min: number) => `Please add a little more detail (at least ${min} characters).`,
      messageLong: (max: number) => `Please keep your message under ${max} characters.`,
      messageLinks: 'Please include no more than three links in your message.',
      consent: 'Please confirm that we may use these details to respond to your inquiry.'
    },
    server: {
      spam: 'We could not verify this submission. Please reload the page and try again.',
      turnstile: 'The anti-spam check did not complete or has expired. Please complete the verification and try again.',
      rateLimited: 'Too many inquiries have been sent from your connection recently. Please try again later.',
      serverError: 'Something went wrong on our side and your inquiry was not saved. Please try again later.',
      notConnected: 'The inquiry form is not connected yet.',
      forbidden: 'This request is not allowed.',
      badRequest: 'The request could not be read.'
    }
  },

  privacy: {
    kicker: 'Privacy notice',
    title: { a: 'How we handle ', em: 'your information.', b: '' },
    lede: 'We collect as little personal information as possible and use it only to respond to your inquiry.',
    sections: [
      {
        h: 'What we collect',
        p: [
          'When you submit the inquiry form, we collect your full name, email address, optional organisation name, the inquiry type, your message, the language you used and the time you gave consent.',
          'To limit abuse, we also store a one-way, salted hash derived from your IP address. We do not store the IP address itself.'
        ]
      },
      {
        h: 'Why we collect it',
        p: [
          'We use this information only to review your inquiry and, where relevant, to reply to you. We do not sell it, use it for advertising or add you to a mailing list.'
        ]
      },
      {
        h: 'Where it is stored and who can access it',
        p: [
          'Inquiries are stored in Cloudflare Workers KV, a data store operated on Cloudflare infrastructure. Cloudflare also delivers this website and may process technical request data, such as IP addresses, to operate and secure its network.',
          'There is no public interface for reading inquiries. Access is limited to authorised ELSTWICK operators using authenticated Cloudflare account credentials.'
        ]
      },
      {
        h: 'Email notifications',
        p: [
          'Email notification of new inquiries is not currently enabled. If it is enabled in future, this notice will be updated to name the email delivery provider used.'
        ]
      },
      {
        h: 'How long we keep it',
        p: [
          `Inquiry records are set to expire and are deleted automatically ${RETENTION_DAYS} days after submission. Duplicate-detection and rate-limit records expire within one hour.`
        ]
      },
      {
        h: 'Security',
        p: [
          'Data is transmitted over HTTPS. The site uses strict security headers, input validation and anti-abuse controls. No method of storage or transmission is completely secure, but we limit what we collect and who can access it.'
        ]
      },
      {
        h: 'Cookies and tracking',
        p: [
          'This website does not use analytics, advertising trackers or marketing cookies.',
          'If you choose a language with the language selector, we store a small functional cookie (elstwick_lang) for up to one year to remember your choice. The contact form uses Cloudflare Turnstile, which may process limited technical data to distinguish people from automated traffic.'
        ]
      },
      {
        h: 'Your choices',
        p: [
          'You may ask us to access, correct or delete the information you submitted. Until a dedicated privacy contact channel is published, please submit your request through the inquiry form using the “Other” category and quote your reference number.'
        ]
      },
      {
        h: 'About this notice',
        p: [
          'This notice describes our current practices. It is being reviewed against applicable Indonesian personal data protection requirements and will be updated where needed.'
        ]
      }
    ],
    notifyOn:
      'New inquiries are forwarded by email to authorised ELSTWICK operators using Resend, an email delivery provider. The email contains the contents of your inquiry.',
    updated: 'Last updated: December 2026.'
  },

  notFound: {
    kicker: 'Error 404',
    title: { a: 'This page ', em: 'doesn’t exist.', b: '' },
    lede: 'The address may be mistyped, or the page may have moved.',
    usefulTitle: 'You may be looking for',
    home: 'Go to the homepage',
    contact: 'Start a conversation'
  },

  error: {
    kicker: 'Error',
    title: { a: 'Something ', em: 'went wrong.', b: '' },
    lede: 'Please try again in a moment.',
    home: 'Go to the homepage'
  }
}

export type Dict = typeof en
