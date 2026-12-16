/**
 * All content is fictional demo data.
 */
import {getCliClient} from 'sanity/cli'
import {INDUSTRIES, ROLES} from '../schemaTypes/tags'

const client = getCliClient({apiVersion: '2025-01-01'})

type Doc = {_id: string; _type: string} & Record<string, unknown>

const PUBLISHED_IDS = new Set<string>()

async function put(doc: Doc) {
  PUBLISHED_IDS.add(doc._id)
  await client.createOrReplace(doc)
  try {
    await client.delete(`drafts.${doc._id}`)
  } catch {
    // no draft — published document only
  }
}

async function purgeStaleContent() {
  const staleIds = await client.fetch<string[]>(
    `*[_type in ["product", "section", "question"] && !(_id in path("drafts.**"))]._id`,
  )
  for (const id of staleIds) {
    if (PUBLISHED_IDS.has(id)) continue
    try {
      await client.delete(id)
    } catch {
      // already gone
    }
    try {
      await client.delete(`drafts.${id}`)
    } catch {
      // no draft
    }
  }
}

function heroDoc(
  role: string,
  title: string,
  heading: string,
  subheading: string,
  secondary: {label: string; href: string},
): Doc {
  return {
    _id: `section-hero-${role}`,
    _type: 'section',
    title,
    kind: 'hero',
    roles: [role],
    priority: 10,
    heading,
    subheading,
    ctaPrimary: {label: 'Book a demo', href: '#contact'},
    ctaSecondary: secondary,
  }
}

function faqDoc(role: string, title: string, faqs: {question: string; answer: string}[]): Doc {
  return {
    _id: `section-faq-${role}`,
    _type: 'section',
    title,
    kind: 'faq',
    roles: [role],
    priority: 10,
    faqs,
  }
}

function ctaDoc(
  role: string,
  title: string,
  heading: string,
  subheading: string,
  ctaLabel: string,
): Doc {
  return {
    _id: `section-cta-${role}`,
    _type: 'section',
    title,
    kind: 'cta',
    roles: [role],
    priority: 10,
    heading,
    subheading,
    ctaPrimary: {label: ctaLabel, href: '#contact'},
  }
}

function roleSection(
  role: string,
  kind: string,
  title: string,
  fields: Record<string, unknown>,
): Doc {
  return {
    _id: `section-${kind}-${role}`,
    _type: 'section',
    title,
    kind,
    roles: [role],
    priority: 10,
    ...fields,
  }
}

type RoiTabSeed = {
  tabLabel: string
  headlineStat: string
  before: {label: string; detail: string}[]
  after: {label: string; detail: string}[]
  roles?: string[]
  interests?: string[]
}

const ROI_TAB_CIV: RoiTabSeed = {
  tabLabel: 'Validation & Quality — cIV',
  headlineStat: 'Up to 75% faster validation',
  before: [
    {label: '6-week cycles', detail: 'Manual test scripts'},
    {label: '$120K per release', detail: 'Rework and documentation gaps'},
    {label: 'Spreadsheet traceability', detail: 'Hard to defend in audits'},
  ],
  after: [
    {label: 'Days, not weeks', detail: 'Parallel AI execution'},
    {label: '60% lower cost', detail: 'Payback in under 4 months'},
    {label: 'Live trace matrix', detail: 'Always audit-ready'},
  ],
  interests: ['validation'],
}

const ROI_TAB_MONITOR: RoiTabSeed = {
  tabLabel: 'Monitoring — cEMS + cTM',
  headlineStat: '80% less manual effort',
  before: [
    {label: 'Manual logging', detail: 'Clipboards and overnight reviews'},
    {label: 'Late excursion detection', detail: 'Findings after the fact'},
    {label: 'Costly mapping studies', detail: 'Weeks of consultant time'},
  ],
  after: [
    {label: '24/7 automated capture', detail: 'Every sensor in one view'},
    {label: 'Alerts in under 60 seconds', detail: 'Act before product impact'},
    {label: 'Mapping reports in one click', detail: 'Acceptance summaries on demand'},
  ],
  interests: ['monitoring'],
}

const ROI_TAB_CIGA: RoiTabSeed = {
  tabLabel: 'GxP Audit — cIGA',
  headlineStat: '2.5x more audits, same team',
  before: [
    {label: '5-week audit cycles', detail: 'Reactive evidence hunts'},
    {label: 'SME bottlenecks', detail: 'Experts pulled from release work'},
    {label: 'Missed findings', detail: 'Inconsistent coverage'},
  ],
  after: [
    {label: '2.5x throughput', detail: 'Always-on inspection packs'},
    {label: 'AI risk scoring', detail: 'Focus on what matters most'},
    {label: 'Complete evidence packs', detail: 'Linked CAPA and records'},
  ],
  interests: ['compliance'],
}

const ROI_TAB_CPDM: RoiTabSeed = {
  tabLabel: 'Predictive maintenance — cPdM',
  headlineStat: '15% less unplanned downtime',
  before: [
    {label: 'Reactive work orders', detail: 'Failures stop batches'},
    {label: 'Calendar maintenance', detail: 'Misaligned with production'},
    {label: 'Siloed asset data', detail: 'No unified criticality view'},
  ],
  after: [
    {label: '3-week failure lead time', detail: 'Predict before breakdown'},
    {label: 'Maintenance aligned to runs', detail: 'Windows planned around batches'},
    {label: 'Unified asset risk', detail: 'Critical equipment on one board'},
  ],
  interests: ['manufacturing'],
  roles: ['manufacturing'],
}

const ROI_TAB_CRPA: RoiTabSeed = {
  tabLabel: 'Process automation — cRPA',
  headlineStat: '50% faster repetitive GxP tasks',
  before: [
    {label: 'Copy-paste between systems', detail: 'PDFs and portals'},
    {label: 'Manual batch data entry', detail: 'Error-prone handoffs'},
    {label: 'Integration backlog', detail: 'IT queue for every change'},
  ],
  after: [
    {label: 'Bots on governed workflows', detail: 'Human approval where required'},
    {label: 'Hours back per batch', detail: 'Operators focus on exceptions'},
    {label: 'Audit-friendly logs', detail: 'Every robot action traced'},
  ],
  interests: ['automation'],
  roles: ['it', 'manufacturing'],
}

function roiTabsForRole(
  role: string,
  order: RoiTabSeed[],
): RoiTabSeed[] {
  return order.map((tab, index) =>
    index === 0 ? {...tab, roles: [role, ...(tab.roles ?? [])]} : {...tab},
  )
}

const SHARED_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We map your processes and spot the biggest compliance and cost risks.',
  },
  {
    number: '02',
    title: 'Automate',
    description:
      'Deploy xLM AI apps in weeks, not months, pre-validated and configured for your environment.',
  },
  {
    number: '03',
    title: 'Assure',
    description: 'Continuous monitoring keeps you audit-ready.',
    badge: 'Always on',
  },
]

function buildRoleMiddleSections(): Doc[] {
  const productsCopy: Record<string, {title: string; heading: string}> = {
    quality: {
      title: 'Products — Quality / Compliance',
      heading: 'Close audit gaps before inspectors arrive',
    },
    validation_eng: {
      title: 'Products — Validation / CSV',
      heading: 'From URS to signed protocols on one spine',
    },
    it: {
      title: 'Products — IT',
      heading: 'Ship patches without freezing releases',
    },
    lab_qc: {
      title: 'Products — Lab / QC',
      heading: 'Live monitoring that replaces paper logs',
    },
    manufacturing: {
      title: 'Products — Manufacturing',
      heading: 'Keep batches on track with predictive ops',
    },
    exec: {
      title: 'Products — Executive',
      heading: 'Portfolio modules with board-ready ROI',
    },
  }

  const howCopy: Record<string, {title: string; heading: string; step2: string}> = {
    quality: {
      title: 'How it works — Quality',
      heading: 'Inspection-ready in three moves',
      step2: 'Automate evidence capture and CAPA linkages across systems.',
    },
    validation_eng: {
      title: 'How it works — Validation',
      heading: 'CSV in weeks, not quarters',
      step2: 'Generate and execute protocols with live trace matrices.',
    },
    it: {
      title: 'How it works — IT',
      heading: 'Continuous qualification for every change',
      step2: 'Regression packs run after every patch or cloud upgrade.',
    },
    lab_qc: {
      title: 'How it works — Lab / QC',
      heading: 'From sensors to signed reports',
      step2: 'Connect chambers and fridges for alerts in under a minute.',
    },
    manufacturing: {
      title: 'How it works — Manufacturing',
      heading: 'Predict, maintain, release',
      step2: 'Align maintenance windows with production schedules.',
    },
    exec: {
      title: 'How it works — Executive',
      heading: 'Prove ROI on your quality budget',
      step2: 'Phase modules by value stream with measurable payback.',
    },
  }

  const statsByRole: Record<string, {value: string; label: string}[]> = {
    quality: [
      {value: '2.5x', label: 'Audit throughput (fictional)'},
      {value: '24/7', label: 'Evidence trails'},
      {value: '60%', label: 'Faster CAPA closure (fictional)'},
      {value: '100%', label: 'Inspection pack coverage'},
    ],
    validation_eng: [
      {value: '75%', label: 'Faster validation (fictional)'},
      {value: '4 days', label: 'URS-to-OQ on pilot systems'},
      {value: '90%', label: 'Regression reuse (fictional)'},
      {value: '1 matrix', label: 'Live traceability'},
    ],
    it: [
      {value: '0', label: 'Release freezes on demo patches'},
      {value: '80%', label: 'Less manual regression (fictional)'},
      {value: 'SSO', label: 'Enterprise identity'},
      {value: '24/7', label: 'Change monitoring'},
    ],
    lab_qc: [
      {value: '<60s', label: 'Excursion alerts (fictional)'},
      {value: '80%', label: 'Less manual logging'},
      {value: '1-click', label: 'Mapping summaries'},
      {value: '24/7', label: 'Sensor coverage'},
    ],
    manufacturing: [
      {value: '3 wks', label: 'Failure lead time (fictional)'},
      {value: '15%', label: 'Less unplanned downtime'},
      {value: 'Flow', label: 'Digitized batch records'},
      {value: 'Predict', label: 'Critical asset list'},
    ],
    exec: [
      {value: '60%', label: 'Lower quality cost (fictional)'},
      {value: '1 Qtr', label: 'Target payback'},
      {value: '6', label: 'Modules, one platform'},
      {value: '2.5x', label: 'Audit throughput'},
    ],
  }

  const insightHeadings: Record<string, string> = {
    quality: 'Insights for quality leaders',
    validation_eng: 'Validation playbooks',
    it: 'IT change management',
    lab_qc: 'Lab monitoring guides',
    manufacturing: 'Line and asset reliability',
    exec: 'Executive briefings',
  }

  const roiCopy: Record<
    string,
    {title: string; heading: string; subheading: string; tabs: RoiTabSeed[]}
  > = {
    quality: {
      title: 'ROI — Quality / Compliance',
      heading: 'Audit-ready ROI for quality teams',
      subheading: 'Prove CAPA closure and inspection readiness without adding headcount.',
      tabs: roiTabsForRole('quality', [ROI_TAB_CIGA, ROI_TAB_CIV, ROI_TAB_MONITOR]),
    },
    validation_eng: {
      title: 'ROI — Validation / CSV',
      heading: 'Validation cycles measured in days',
      subheading: 'See parallel IQ/OQ/PQ execution and live traceability payback.',
      tabs: roiTabsForRole('validation_eng', [
        ROI_TAB_CIV,
        ROI_TAB_CIGA,
        ROI_TAB_MONITOR,
      ]),
    },
    it: {
      title: 'ROI — IT / Digital',
      heading: 'Release velocity without compliance risk',
      subheading: 'Model patch qualification and automation savings on one view.',
      tabs: roiTabsForRole('it', [ROI_TAB_CIV, ROI_TAB_CRPA, ROI_TAB_CIGA]),
    },
    lab_qc: {
      title: 'ROI — Lab / QC',
      heading: 'Monitoring ROI on the bench and in the warehouse',
      subheading: 'Quantify excursion prevention, mapping effort, and technician time.',
      tabs: roiTabsForRole('lab_qc', [ROI_TAB_MONITOR, ROI_TAB_CIV, ROI_TAB_CIGA]),
    },
    manufacturing: {
      title: 'ROI — Manufacturing',
      heading: 'Uptime and batch release economics',
      subheading: 'Align maintenance with production runs and automate line paperwork.',
      tabs: roiTabsForRole('manufacturing', [
        ROI_TAB_CPDM,
        ROI_TAB_CRPA,
        ROI_TAB_CIV,
      ]),
    },
    exec: {
      title: 'ROI — Executive',
      heading: 'Portfolio ROI for the quality budget',
      subheading: 'Stack validation, monitoring, audit, and maintenance outcomes for the board.',
      tabs: roiTabsForRole('exec', [ROI_TAB_CIV, ROI_TAB_CPDM, ROI_TAB_CIGA]),
    },
  }

  const testimonialHeadings: Record<string, string> = {
    quality: 'Teams that stopped scrambling before audits',
    validation_eng: 'Validation teams shipping faster',
    it: 'IT groups unblocking releases',
    lab_qc: 'Labs that retired clipboards',
    manufacturing: 'Plants predicting downtime',
    exec: 'Leaders proving ROI on quality',
  }

  return ROLES.flatMap((r) => {
    const role = r.value
    const how = howCopy[role]
    const products = productsCopy[role]
    const roi = roiCopy[role]
    const steps = SHARED_STEPS.map((s, i) =>
      i === 1 ? {...s, description: how.step2} : {...s},
    )

    return [
      roleSection(role, 'products', products.title, {heading: products.heading}),
      roleSection(role, 'howItWorks', how.title, {heading: how.heading, steps}),
      roleSection(role, 'roi', roi.title, {
        heading: roi.heading,
        subheading: roi.subheading,
        roiTabs: roi.tabs,
      }),
      roleSection(role, 'stats', `Stats — ${r.title}`, {stats: statsByRole[role]}),
      roleSection(role, 'testimonials', `Testimonials — ${r.title}`, {
        heading: testimonialHeadings[role],
      }),
      roleSection(role, 'insights', `Insights — ${r.title}`, {
        heading: insightHeadings[role],
      }),
    ]
  })
}

async function seed() {
  await put({
    _id: 'siteSettings',
    _type: 'siteSettings',
    siteName: 'xLM Continuous Intelligence',
    announcement: {
      text: 'NOW LIVE | 30-day zero-risk trial of cIV, cTM and cIGA with a Forward Deployed Engineer',
      href: '#insights',
      show: true,
    },
    navbar: [
      {label: 'Products', href: '#products', isButton: false},
      {label: 'How it works', href: '#how', isButton: false},
      {label: 'ROI', href: '#roi', isButton: false},
      {label: 'Customers', href: '#customers', isButton: false},
      {label: 'Insights', href: '#insights', isButton: false},
      {label: 'Contact', href: '#contact', isButton: false},
      {label: 'Book a demo', href: '#contact', isButton: true},
    ],
    footer: {
      tagline: 'Streamline GxP processes using agentic AI.',
      columns: [
        {
          heading: 'Products',
          links: [
            {label: 'cIV', href: '#products'},
            {label: 'cEMS', href: '#products'},
            {label: 'cIGA', href: '#products'},
            {label: 'cTM', href: '#products'},
          ],
        },
        {
          heading: 'Company',
          links: [
            {label: 'About', href: '#'},
            {label: 'Careers', href: '#'},
            {label: 'Partners', href: '#'},
            {label: 'Press', href: '#'},
          ],
        },
        {
          heading: 'Resources',
          links: [
            {label: 'Blog', href: '#insights'},
            {label: 'Guides', href: '#insights'},
            {label: 'Webinars', href: '#insights'},
            {label: 'Trust center', href: '#'},
          ],
        },
      ],
      social: [
        {platform: 'LinkedIn', url: '#'},
        {platform: 'YouTube', url: '#'},
        {platform: 'X', url: '#'},
      ],
      copyright: '© 2026 xLM LLC. All rights reserved.',
    },
    offices: [
      {
        name: 'USA Headquarters',
        address:
          '10151 Deerwood Park Blvd, Bldg 200-250, Jacksonville, FL 32256',
        phone: '+1 302-319-4827',
      },
      {
        name: 'USA Northeast',
        address: '1055 Westlakes Drive, Suite 300, Berwyn, PA, USA',
        phone: '+1 484-238-6915',
      },
      {
        name: 'India — Nashik',
        address:
          'Regus Uttam Towers, 411-412, 4th Floor, Sharanpur Link Rd., Nashik 422005',
        phone: '+91 81049 82660',
      },
    ],
    seo: {
      title: 'Continuous Intelligence — Streamline GxP Processes Using AI',
      description:
        'Validate faster, audit smarter, and stay inspection-ready with xLM Continuous Intelligence.',
    },
  })

  const products: Doc[] = [
    {
      _id: 'product-civ',
      _type: 'product',
      code: 'cIV',
      name: 'Continuous Intelligent Validation (cIV)',
      icon: '✅',
      shortValue:
        'Automates URS, test cases, and execution with GxP-ready evidence in minutes.',
      bullets: [
        'URS Agent and Test Script Agent',
        'Automated IQ/OQ/PQ execution',
        'Live TraceMatrix for every release',
      ],
      roles: ['quality', 'validation_eng', 'it'],
      interests: ['validation'],
      isDefault: true,
      priority: 10,
    },
    {
      _id: 'product-cems',
      _type: 'product',
      code: 'cEMS',
      name: 'Continuous Environmental Monitoring System (cEMS)',
      icon: '🌡️',
      shortValue: '24/7 environmental monitoring with excursion alerts in seconds.',
      bullets: [
        'EMS Agent and continuous sensor capture',
        'Smart alerts before excursions escalate',
        'Audit-ready trending and reports',
      ],
      roles: ['lab_qc'],
      interests: ['monitoring'],
      isDefault: true,
      priority: 9,
    },
    {
      _id: 'product-ctm',
      _type: 'product',
      code: 'cTM',
      name: 'Continuous Temperature Mapping (cTM)',
      icon: '📊',
      shortValue: 'Continuous temperature mapping with spatial context and analytics.',
      bullets: [
        'Temperature Mapping Agent guidance',
        'Chamber, freezer, and warehouse mapping',
        'One-click acceptance summaries',
      ],
      roles: ['lab_qc', 'manufacturing'],
      interests: ['monitoring'],
      isDefault: true,
      priority: 8,
    },
    {
      _id: 'product-ciga',
      _type: 'product',
      code: 'cIGA',
      name: 'Continuous Intelligent GxP Auditor (cIGA)',
      icon: '🔍',
      shortValue: 'AI risk scoring with evidence packs and vendor audit support.',
      bullets: [
        'Vendor Audit Agent and risk scoring',
        'Automated evidence collection',
        'Inspection-ready audit drafts',
      ],
      roles: ['quality', 'exec'],
      interests: ['compliance'],
      isDefault: true,
      priority: 8,
    },
    {
      _id: 'product-cpdm',
      _type: 'product',
      code: 'cPdM',
      name: 'Continuous Predictive Maintenance (cPdM)',
      icon: '⚙️',
      shortValue: 'Predict equipment failures weeks ahead of batch impact.',
      bullets: [
        'Predictive Maintenance Agent models',
        'Maintenance aligned to production schedule',
        'Downtime and spare-parts forecasting',
      ],
      roles: ['manufacturing', 'exec'],
      interests: ['cost'],
      isDefault: true,
      priority: 7,
    },
    {
      _id: 'product-crpa',
      _type: 'product',
      code: 'cRPA',
      name: 'Continuous Robotic Process Automation (cRPA)',
      icon: '🤖',
      shortValue: 'Agentic RPA for GxP workflows with human review for approvals.',
      bullets: [
        'RPA, Browser, and Desktop Agents',
        'Human-in-the-loop for review and sign-off',
        'Digitized batch and quality records',
      ],
      roles: ['it', 'manufacturing', 'exec'],
      interests: ['cost', 'compliance'],
      isDefault: true,
      priority: 7,
    },
  ]

  for (const p of products) await put(p)

  const roleHeroes: Doc[] = [
    heroDoc(
      'quality',
      'Hero — Quality / Compliance',
      'Be inspection-ready every single day',
      'Real-time audit trails, automated CAPA evidence and AI risk scoring in one place.',
      {label: 'Explore cIGA', href: '#products'},
    ),
    heroDoc(
      'validation_eng',
      'Hero — Validation / CSV',
      'From URS to executed protocol in hours',
      'cIV writes your test scripts, runs them, and builds the TraceMatrix for you.',
      {label: 'Explore cIV', href: '#products'},
    ),
    heroDoc(
      'it',
      'Hero — IT',
      'Ship every patch without the validation backlog',
      'Continuous regression testing keeps your GxP systems compliant through every cloud update.',
      {label: 'Explore cRPA', href: '#products'},
    ),
    heroDoc(
      'lab_qc',
      'Hero — Lab / QC',
      'No more clipboards. No more missed excursions.',
      'Live environmental and temperature data, with alerts before a deviation becomes a finding.',
      {label: 'Explore monitoring', href: '#products'},
    ),
    heroDoc(
      'manufacturing',
      'Hero — Manufacturing',
      'Fix it before it fails',
      'Predict equipment issues weeks ahead and keep batches on schedule.',
      {label: 'Explore cPdM', href: '#products'},
    ),
    heroDoc(
      'exec',
      'Hero — Executive',
      'Cut quality costs by up to 60%',
      'Do more releases and audits with the same team, with ROI in a single quarter.',
      {label: 'View ROI', href: '#roi'},
    ),
  ]

  const roleFaqs: Doc[] = [
    faqDoc('quality', 'FAQ — Quality / Compliance', [
      {
        question: 'How does cIGA help before an inspection?',
        answer:
          'It continuously scores risk, clusters evidence and highlights gaps so your team fixes issues early—not the night before auditors arrive.',
      },
      {
        question: 'Can CAPA records link to source evidence?',
        answer:
          'Yes. CAPA items can trace to protocols, monitoring events and workflow records in a single fictional demo trail.',
      },
      {
        question: 'Is data integrity supported?',
        answer:
          'Versioned artifacts, audit trails and role-based access are built in to support ALCOA+ style expectations in qualified deployments.',
      },
    ]),
    faqDoc('validation_eng', 'FAQ — Validation / CSV', [
      {
        question: 'Does cIV cover IQ/OQ/PQ?',
        answer:
          'Yes. Templates span the full lifecycle from URS through executed protocols and summary reports.',
      },
      {
        question: 'How is traceability maintained?',
        answer:
          'A live trace matrix links requirements, risks, tests and results—updated as scripts run.',
      },
      {
        question: 'Can we reuse scripts after changes?',
        answer:
          'Regression libraries and impact analysis help re-run only what changed after each release.',
      },
    ]),
    faqDoc('it', 'FAQ — IT', [
      {
        question: 'How are cloud patches validated?',
        answer:
          'Continuous regression packs re-test critical workflows after each upgrade, with change records attached.',
      },
      {
        question: 'What integrations are available?',
        answer:
          'APIs and connectors for QMS, MES, LIMS and cloud infrastructure are included in the fictional demo catalog.',
      },
      {
        question: 'How is access controlled?',
        answer:
          'SSO, role-based permissions and encrypted data paths are standard in qualified deployments.',
      },
    ]),
    faqDoc('lab_qc', 'FAQ — Lab / QC', [
      {
        question: 'How fast are excursion alerts?',
        answer:
          'cEMS can notify your team within seconds when a trend breaches limits—before product impact.',
      },
      {
        question: 'Is chamber mapping automated?',
        answer:
          'cTM guides sensor placement and produces acceptance summaries without manual spreadsheets.',
      },
      {
        question: 'Are reports audit-ready?',
        answer:
          'Trends, excursions and mapping studies export as signed PDFs with full metadata for fictional audits.',
      },
    ]),
    faqDoc('manufacturing', 'FAQ — Manufacturing', [
      {
        question: 'Which assets does cPdM cover?',
        answer:
          'Compressors, fillers, HVAC utilities and other batch-critical equipment can be modeled in the demo.',
      },
      {
        question: 'How does cRPA help on the line?',
        answer:
          'Digitize line clearance, material checks and batch steps with e-signatures and automatic timestamps.',
      },
      {
        question: 'Can maintenance align to production?',
        answer:
          'Predictions surface windows that avoid high-value batch runs when possible.',
      },
    ]),
    faqDoc('exec', 'FAQ — Executive', [
      {
        question: 'What ROI should we expect?',
        answer:
          'Fictional customers report up to 60% lower quality cost and payback in one quarter on targeted pilots.',
      },
      {
        question: 'Can we start with one module?',
        answer:
          'Most teams begin with cIV or cEMS, then expand by site or value stream.',
      },
      {
        question: 'Are metrics board-ready?',
        answer:
          'Executive dashboards roll up validation time, audit throughput and monitoring effort savings.',
      },
    ]),
  ]

  const roleCtas: Doc[] = [
    ctaDoc(
      'quality',
      'CTA — Quality / Compliance',
      'Get your free inspection-readiness check',
      'A 30-minute review of your audit posture—no real customer data required.',
      'Book my readiness check',
    ),
    ctaDoc(
      'validation_eng',
      'CTA — Validation / CSV',
      'See your next protocol drafted in real time',
      'Walk through URS-to-execution on a sample system.',
      'Book a validation demo',
    ),
    ctaDoc(
      'it',
      'CTA — IT',
      'Validate the next patch before you ship it',
      'Map your change calendar to continuous regression.',
      'Talk to an IT specialist',
    ),
    ctaDoc(
      'lab_qc',
      'CTA — Lab / QC',
      'Retire manual monitoring logs for good',
      'Live cEMS + cTM dashboards tuned to your lab layout.',
      'See monitoring in action',
    ),
    ctaDoc(
      'manufacturing',
      'CTA — Manufacturing',
      'Plan maintenance around production, not the other way around',
      'Preview cPdM on your critical asset list.',
      'Book a manufacturing briefing',
    ),
    ctaDoc(
      'exec',
      'CTA — Executive',
      'Model ROI on your quality budget',
      'Fictional benchmarks tailored to your team size and release cadence.',
      'Schedule an executive briefing',
    ),
  ]

  const roleMiddleSections = buildRoleMiddleSections()

  const sections: Doc[] = [
    {
      _id: 'section-hero-default',
      _type: 'section',
      title: 'Hero — default',
      kind: 'hero',
      isDefault: true,
      priority: 0,
      heading: 'Validate faster. Audit smarter. Stay inspection-ready.',
      subheading:
        'Agentic AI for GxP validation, monitoring and audits. High ROI in under 90 days with human review for approvals only.',
      ctaPrimary: {label: 'Book a demo', href: '#contact'},
      ctaSecondary: {label: 'See the platform', href: '#products'},
    },
    ...roleHeroes,
    {
      _id: 'section-products-default',
      _type: 'section',
      title: 'Products — default',
      kind: 'products',
      isDefault: true,
      heading: 'AI Apps for every GxP workflow',
    },
    ...roleMiddleSections.filter((d) => d.kind === 'products'),
    {
      _id: 'section-how-default',
      _type: 'section',
      title: 'How it works — default',
      kind: 'howItWorks',
      isDefault: true,
      heading: 'How we work',
      steps: [
        {
          number: '01',
          title: 'Discover',
          description:
            'We map your processes and spot the biggest compliance and cost risks.',
        },
        {
          number: '02',
          title: 'Automate',
          description:
            'Deploy xLM AI apps in weeks, not months, pre-validated and configured for your environment.',
        },
        {
          number: '03',
          title: 'Assure',
          description: 'Continuous monitoring keeps you audit-ready.',
          badge: 'Always on',
        },
      ],
    },
    ...roleMiddleSections.filter((d) => d.kind === 'howItWorks'),
    {
      _id: 'section-how-interest-compliance',
      _type: 'section',
      title: 'How it works — Compliance interest',
      kind: 'howItWorks',
      interests: ['compliance'],
      priority: 12,
      heading: 'Audit-ready compliance without the scramble',
      subheading: 'Prioritize GxP risk, automate evidence, and keep inspectors focused on outcomes—not paperwork.',
      steps: [
        {
          number: '01',
          title: 'Assess',
          description: 'Map data integrity, CAPA, and validation gaps against your quality system.',
        },
        {
          number: '02',
          title: 'Govern',
          description: 'Deploy cIGA and cIV-style workflows for controlled evidence and audit analytics.',
        },
        {
          number: '03',
          title: 'Assure',
          description: 'Sustain continuous audit readiness with monitored remediation status.',
          badge: 'Always on',
        },
      ],
    },
    {
      _id: 'section-how-interest-validation',
      _type: 'section',
      title: 'How it works — Validation interest',
      kind: 'howItWorks',
      interests: ['validation'],
      priority: 12,
      heading: 'Validation velocity with traceability intact',
      subheading: 'Scope IQ/OQ/PQ work, execute with live matrices, and sustain change control.',
      steps: [
        {
          number: '01',
          title: 'Scope',
          description: 'Rank systems and changes that need qualification this quarter.',
        },
        {
          number: '02',
          title: 'Execute',
          description: 'Run protocol generation and execution with requirements traceability.',
        },
        {
          number: '03',
          title: 'Sustain',
          description: 'Re-qualify after patches with reusable regression packs.',
          badge: 'Change-aware',
        },
      ],
    },
    {
      _id: 'section-how-interest-monitoring',
      _type: 'section',
      title: 'How it works — Monitoring interest',
      kind: 'howItWorks',
      interests: ['monitoring'],
      priority: 12,
      heading: 'Environmental monitoring that QA can defend',
      subheading: 'Instrument assets, automate excursions, and attach CAPA context in one flow.',
      steps: [
        {
          number: '01',
          title: 'Connect',
          description: 'Onboard chambers, utilities, and cold chain with mapped alert thresholds.',
        },
        {
          number: '02',
          title: 'Monitor',
          description: 'Stream cEMS and cTM-class signals with trend dashboards for QC teams.',
        },
        {
          number: '03',
          title: 'Respond',
          description: 'Route excursions to investigators with signed monitoring summaries.',
          badge: '24/7 signal',
        },
      ],
    },
    {
      _id: 'section-how-interest-cost',
      _type: 'section',
      title: 'How it works — Cost / reliability interest',
      kind: 'howItWorks',
      interests: ['cost'],
      priority: 12,
      heading: 'Reliability wins that still respect quality gates',
      subheading: 'Baseline assets, predict maintenance, and feed re-qualification when risk shifts.',
      steps: [
        {
          number: '01',
          title: 'Baseline',
          description: 'Profile equipment health and failure modes tied to batch risk.',
        },
        {
          number: '02',
          title: 'Predict',
          description: 'Schedule maintenance using operational signals before downtime hits.',
        },
        {
          number: '03',
          title: 'Release',
          description: 'Hand outcomes to QA with traceable evidence for re-qualification triggers.',
          badge: 'Ops + QA',
        },
      ],
    },
    {
      _id: 'section-roi-default',
      _type: 'section',
      title: 'ROI — default',
      kind: 'roi',
      isDefault: true,
      heading: 'Proven ROI across GxP operations',
      roiTabs: [
        {
          tabLabel: 'Validation & Quality — cIV',
          headlineStat: 'Up to 75% faster validation',
          before: [
            {label: '6-week cycles', detail: 'Manual test scripts'},
            {label: '$120K per release', detail: 'Rework and documentation gaps'},
            {label: 'Spreadsheet traceability', detail: 'Hard to defend in audits'},
          ],
          after: [
            {label: 'Days, not weeks', detail: 'Parallel AI execution'},
            {label: '60% lower cost', detail: 'Payback in under 4 months'},
            {label: 'Live trace matrix', detail: 'Always audit-ready'},
          ],
          interests: ['validation'],
          roles: ['validation_eng', 'quality', 'it', 'exec'],
        },
        {
          tabLabel: 'Monitoring — cEMS + cTM',
          headlineStat: '80% less manual effort',
          before: [
            {label: 'Manual logging', detail: 'Clipboards and overnight reviews'},
            {label: 'Late excursion detection', detail: 'Findings after the fact'},
            {label: 'Costly mapping studies', detail: 'Weeks of consultant time'},
          ],
          after: [
            {label: '24/7 automated capture', detail: 'Every sensor in one view'},
            {label: 'Alerts in under 60 seconds', detail: 'Act before product impact'},
            {label: 'Mapping reports in one click', detail: 'Acceptance summaries on demand'},
          ],
          interests: ['monitoring'],
          roles: ['lab_qc', 'quality'],
        },
        {
          tabLabel: 'GxP Audit — cIGA',
          headlineStat: '2.5x more audits, same team',
          before: [
            {label: '5-week audit cycles', detail: 'Reactive evidence hunts'},
            {label: 'SME bottlenecks', detail: 'Experts pulled from release work'},
            {label: 'Missed findings', detail: 'Inconsistent coverage'},
          ],
          after: [
            {label: '2.5x throughput', detail: 'Always-on inspection packs'},
            {label: 'AI risk scoring', detail: 'Focus on what matters most'},
            {label: 'Complete evidence packs', detail: 'Linked CAPA and records'},
          ],
          interests: ['compliance'],
          roles: ['quality', 'exec'],
        },
      ],
    },
    ...roleMiddleSections.filter((d) => d.kind === 'roi'),
    {
      _id: 'section-stats-default',
      _type: 'section',
      title: 'Stats — default',
      kind: 'stats',
      isDefault: true,
      stats: [
        {value: '75%', label: 'Faster validation (fictional)'},
        {value: '60%', label: 'Lower quality cost (fictional)'},
        {value: '2.5x', label: 'Audit throughput (fictional)'},
        {value: '24/7', label: 'Monitoring coverage'},
      ],
    },
    ...roleMiddleSections.filter((d) => d.kind === 'stats'),
    {
      _id: 'section-testimonials-default',
      _type: 'section',
      title: 'Testimonials — default',
      kind: 'testimonials',
      isDefault: true,
      logos: [
        'Northwind Biologics',
        'Helix Pharma',
        'Aurora MedTech',
        'BlueRiver Labs',
        'Orion Therapeutics',
      ],
      testimonials: [
        {
          quote:
            'Our validation cycle dropped from six weeks to four days. This was our smoothest inspection yet.',
          name: 'Priya Raman',
          title: 'Head of Quality',
          company: 'Helix Pharma (fictional)',
        },
        {
          quote:
            'Cloud updates no longer freeze releases. Regression packs give us confidence to ship on schedule.',
          name: 'Daniel Ortiz',
          title: 'IT Director',
          company: 'Northwind Biologics (fictional)',
        },
        {
          quote:
            'We retired manual temperature logs. Excursions are caught in real time before they become findings.',
          name: 'Sarah Chen',
          title: 'QC Lab Manager',
          company: 'Aurora MedTech (fictional)',
        },
      ],
    },
    ...roleMiddleSections.filter((d) => d.kind === 'testimonials'),
    {
      _id: 'section-insights-default',
      _type: 'section',
      title: 'Insights — default',
      kind: 'insights',
      isDefault: true,
      heading: 'Insights',
      articles: [
        {
          category: 'Validation',
          title: 'Continuous validation, explained in 5 minutes',
          excerpt:
            'A quick fictional guide to keeping systems qualified between releases.',
          href: '#',
        },
        {
          category: 'Compliance',
          title: 'How AI is changing GxP audits',
          excerpt:
            'Practical patterns for always-ready evidence—without adding headcount.',
          href: '#',
        },
        {
          category: 'Operations',
          title: 'The hidden cost of manual monitoring',
          excerpt:
            'Where labs lose time to paper logs and how automation pays back.',
          href: '#',
        },
      ],
    },
    ...roleMiddleSections.filter((d) => d.kind === 'insights'),
    {
      _id: 'section-faq-default',
      _type: 'section',
      title: 'FAQ — default',
      kind: 'faq',
      isDefault: true,
      faqs: [
        {
          question: 'What is xLM Continuous Intelligence?',
          answer:
            'xLM delivers agentic AI apps for validation, monitoring, audits, and GxP operations with human review for approvals.',
        },
        {
          question: 'How long does implementation take?',
          answer:
            'Pilot modules typically go live in a few weeks depending on scope and integrations.',
        },
        {
          question: 'Is it 21 CFR Part 11 ready?',
          answer:
            'Qualified deployments include audit trails and e-signatures aligned with Part 11 expectations (fictional demo).',
        },
        {
          question: 'Which systems does it integrate with?',
          answer:
            'QMS, LIMS, MES, building management and cloud platforms via APIs and pre-built connectors.',
        },
      ],
    },
    ...roleFaqs,
    {
      _id: 'section-cta-default',
      _type: 'section',
      title: 'CTA — default',
      kind: 'cta',
      isDefault: true,
      heading: 'See Continuous Intelligence on your process',
      subheading: '30-minute walkthrough tailored to your team.',
      ctaPrimary: {label: 'Book a demo', href: '#contact'},
    },
    ...roleCtas,
    {
      _id: 'section-contact-default',
      _type: 'section',
      title: 'Contact — default',
      kind: 'contact',
      isDefault: true,
      heading: "Let's talk",
      subheading:
        "Tell us what you're working on and we'll show you how xLM can help.",
    },
  ]

  for (const s of sections) await put(s)

  const roleQuestionOptions = [
    ...ROLES.map((r) => ({label: r.title, value: r.value})),
    {label: 'Other / Just exploring', value: 'other'},
  ]

  const questions: Doc[] = [
    {
      _id: 'question-role',
      _type: 'question',
      order: 1,
      key: 'role',
      text: 'What is your primary role?',
      type: 'single',
      required: true,
      options: roleQuestionOptions,
    },
    {
      _id: 'question-interests',
      _type: 'question',
      order: 2,
      key: 'interests',
      text: 'Which topics matter most? (pick all that apply)',
      type: 'multi',
      required: true,
      options: [
        {label: 'Faster validation', value: 'validation'},
        {label: 'Monitoring', value: 'monitoring'},
        {label: 'Audit & compliance', value: 'compliance'},
        {label: 'Cost savings', value: 'cost'},
      ],
    },
    {
      _id: 'question-industry',
      _type: 'question',
      order: 3,
      key: 'industry',
      text: 'Which industry are you in?',
      type: 'single',
      required: true,
      options: [
        {label: 'Pharma', value: 'pharma'},
        {label: 'Biotech', value: 'biotech'},
        {label: 'Medical devices', value: 'meddevice'},
        {label: 'CDMO / CRO', value: 'cdmo'},
      ],
    },
    {
      _id: 'question-lookingFor',
      _type: 'question',
      order: 4,
      key: 'lookingFor',
      text: 'What are you hoping to solve? (optional)',
      type: 'text',
      required: false,
    },
  ]

  for (const q of questions) await put(q)

  await purgeStaleContent()

  // eslint-disable-next-line no-console
  console.log(
    'Seed complete: xLM Continuous Intelligence demo. Stale product/section/question docs removed.',
  )
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})