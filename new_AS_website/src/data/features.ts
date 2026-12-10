export interface FeatureStep {
  step: string;
  title: string;
  detail: string;
}

export interface FeatureFaq {
  question: string;
  answer: string;
}

export interface FeaturePageData {
  slug: string;
  category: string;
  badge: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  subtitle: string;
  painPointHeadline: string;
  painPoints: string[];
  workflowTitle: string;
  workflowSteps: FeatureStep[];
  outcomes: { label: string; value: string }[];
  roiTier: 'engagement' | 'operations' | 'voice' | 'execution';
  roiHours: number;
  roiStaff: number;
  relatedVerticalUrl: string;
  relatedVerticalLabel: string;
  priceUsd: string;
  priceMyr: string;
  faqs: FeatureFaq[];
}

export const FEATURES: FeaturePageData[] = [
  {
    slug: 'automated-warehousing-ocr',
    category: 'Logistics & Supply Chain',
    badge: 'FEATURE // OCR_INGESTION',
    title: 'Automated Warehousing & Freight OCR Pipeline',
    metaTitle: 'Automated Warehousing OCR & Freight Document Pipeline',
    metaDescription: 'Eliminate manual airway bill, packing list, and customs invoice entry by 85% with automated OCR, LLM validation, and ERP/WMS sync.',
    subtitle: 'Stop keying packing lists, bills of lading, and supplier invoices by hand. Extract, validate, and push structured data into your WMS or ERP in seconds.',
    painPointHeadline: 'Why manual freight document entry stalls dispatch',
    painPoints: [
      'Operations coordinators spend 3+ hours daily re-typing PDFs, scanned DOs, and supplier invoices.',
      'Typos in HS codes, weights, or quantities trigger customs delays and billing disputes.',
      'Month-end reconciliation stalls while staff chase missing PODs across WhatsApp and email.'
    ],
    workflowTitle: 'How the OCR Ingestion Pipeline Works',
    workflowSteps: [
      { step: '01', title: 'Multi-Channel Capture', detail: 'Watches shared email inboxes, WhatsApp groups, and scanner folders for PDFs and photos.' },
      { step: '02', title: 'Vision + LLM Extraction', detail: 'Extracts line items, PO numbers, weights, and tax IDs even from skewed scans or mixed layouts.' },
      { step: '03', title: 'Confidence & Rule Checks', detail: 'Cross-checks totals against POs and flags mismatches automatically before anything reaches your ledger.' },
      { step: '04', title: 'Direct WMS / ERP Push', detail: 'Writes clean JSON directly into Zoho, SQL Accounting, SAP, or custom warehouse databases with full audit logs.' }
    ],
    outcomes: [
      { label: 'Manual Entry Reduction', value: '85%+' },
      { label: 'Extraction Accuracy', value: '99.2%' },
      { label: 'Processing Time / Doc', value: '< 8s' }
    ],
    roiTier: 'operations',
    roiHours: 18,
    roiStaff: 4,
    relatedVerticalUrl: '/logistics-automation',
    relatedVerticalLabel: 'Logistics Automation Solutions',
    priceUsd: '1699',
    priceMyr: '5400',
    faqs: [
      { question: 'Does it work with handwritten or low-quality WhatsApp scans?', answer: 'Yes. We combine vision OCR models with schema validation and confidence thresholds so unclear fields route to a 10-second human review queue.' },
      { question: 'Can it connect to our existing accounting or WMS software?', answer: 'Yes. We integrate via REST APIs, webhooks, or scheduled CSV/SQL bridges for Zoho, Xero, AutoCount, SQL Accounting, and custom ERPs.' }
    ]
  },
  {
    slug: 'omnichannel-inventory-sync',
    category: 'E-Commerce & Retail',
    badge: 'FEATURE // INVENTORY_SYNC',
    title: 'Omni-Channel Inventory & Order Sync Engine',
    metaTitle: 'Omni-Channel Inventory & Order Sync Automation',
    metaDescription: 'Sync Shopify, Shopee, Lazada, TikTok Shop, and your warehouse ERP in real time so you never oversell or reconcile stock manually.',
    subtitle: 'Keep stock levels, order statuses, and SKU bundles synchronized across every storefront and warehouse without spreadsheets.',
    painPointHeadline: 'Why manual stock updates cost e-commerce brands margin',
    painPoints: [
      'Overselling hot SKUs during campaign spikes causes cancellations and marketplace penalties.',
      'Staff export CSVs from Shopify, Shopee, and Lazada every evening just to update accounting stock.',
      'Bundle SKUs and multi-warehouse allocations break standard off-the-shelf connectors.'
    ],
    workflowTitle: 'How Real-Time Inventory Sync Works',
    workflowSteps: [
      { step: '01', title: 'Webhook Event Listener', detail: 'Captures order, refund, and stock-adjustment webhooks the moment a sale happens on any channel.' },
      { step: '02', title: 'SKU & Bundle Resolver', detail: 'Translates marketplace SKU aliases and bundle recipes into canonical warehouse unit deductions.' },
      { step: '03', title: 'Atomic Ledger Update', detail: 'Updates central inventory truth and queues safety-stock buffers to prevent race conditions.' },
      { step: '04', title: 'Channel Broadcast', detail: 'Pushes updated stock counts back to Shopify, WooCommerce, Shopee, Lazada, and ERP dashboards.' }
    ],
    outcomes: [
      { label: 'Sync Latency', value: '< 5s' },
      { label: 'Oversell Incidents', value: '0' },
      { label: 'Hours Saved / Week', value: '15+' }
    ],
    roiTier: 'operations',
    roiHours: 15,
    roiStaff: 3,
    relatedVerticalUrl: '/ecommerce-automation',
    relatedVerticalLabel: 'E-Commerce Automation Solutions',
    priceUsd: '1699',
    priceMyr: '5400',
    faqs: [
      { question: 'Does it handle bundle SKUs and multi-warehouse stock?', answer: 'Yes. The SKU resolver deducts component inventory accurately and can route fulfillment based on branch stock or postcode rules.' },
      { question: 'What happens if a marketplace API rate-limits or goes down?', answer: 'Every event enters a retry queue with dead-letter alerts and idempotency keys so zero orders are dropped or double-counted.' }
    ]
  },
  {
    slug: 'clinic-patient-intake-ai',
    category: 'Healthcare & Clinics',
    badge: 'FEATURE // CLINIC_OS',
    title: 'Clinic Patient Intake & Appointment AI',
    metaTitle: 'Clinic Patient Intake & WhatsApp Appointment AI',
    metaDescription: 'Automate patient intake, multilingual WhatsApp appointment booking, and no-show reminders for private clinics and dental practices.',
    subtitle: 'Book appointments 24/7 via WhatsApp and web chat, collect digital consent and pre-care forms, and cut patient no-shows by up to 40%.',
    painPointHeadline: 'Why front-desk bottlenecks leak clinic revenue',
    painPoints: [
      'Patients message on WhatsApp after clinic hours and book with a competitor if no one replies until morning.',
      'Receptionists spend half the day confirming appointments, chasing intake forms, and answering basic pricing FAQs.',
      'Empty chair slots from last-minute no-shows go unfilled without automated waitlist recovery.'
    ],
    workflowTitle: 'How Clinic Intake & Booking AI Works',
    workflowSteps: [
      { step: '01', title: '24/7 Multilingual Triage', detail: 'Responds on WhatsApp and web chat in English, Bahasa Melayu, or Mandarin within 3 seconds.' },
      { step: '02', title: 'Live Slot Booking', detail: 'Checks practitioner availability in your calendar or PMS and confirms the booking automatically.' },
      { step: '03', title: 'Digital Pre-Care Intake', detail: 'Sends registration and consent links immediately so patients arrive ready for treatment.' },
      { step: '04', title: 'Reminder & Recall Flows', detail: 'Triggers 48h/24h confirmations, rescheduling links, and post-visit follow-up reminders.' }
    ],
    outcomes: [
      { label: 'No-Show Reduction', value: '40%' },
      { label: 'Inquiry Response Time', value: '< 3s' },
      { label: 'After-Hours Bookings', value: '24/7' }
    ],
    roiTier: 'engagement',
    roiHours: 20,
    roiStaff: 3,
    relatedVerticalUrl: '/healthcare-automation',
    relatedVerticalLabel: 'Healthcare & Clinic Automation',
    priceUsd: '899',
    priceMyr: '3000',
    faqs: [
      { question: 'Can it handle English, Bahasa Melayu, and Mandarin patients?', answer: 'Yes. The AI detects the patient language automatically and replies in the same language while keeping your clinic tone and SOPs.' },
      { question: 'Does it integrate with our existing clinic management system?', answer: 'Yes. We integrate with Google Calendar, HighLevel, and clinic PMS APIs or build lightweight scheduling bridges where needed.' }
    ]
  },
  {
    slug: 'automated-contract-review',
    category: 'Legal & Professional Services',
    badge: 'FEATURE // LEGAL_REVIEW',
    title: 'Private AI Contract Review & Clause Triage',
    metaTitle: 'Private AI Contract Review & Clause Triage System',
    metaDescription: 'Accelerate NDA, MSA, and vendor contract reviews with private clause extraction, risk flagging, and playbook comparisons.',
    subtitle: 'Compare incoming NDAs, supplier contracts, and client agreements against your firm playbook in minutes instead of hours.',
    painPointHeadline: 'Why manual first-pass contract review slows deal closing',
    painPoints: [
      'Senior partners and legal teams spend billable hours hunting for non-standard indemnity, liability, or payment clauses.',
      'Sales and procurement deals stall in legal queues for days over routine third-party paper.',
      'Public consumer AI tools cannot be used safely with confidential client agreements.'
    ],
    workflowTitle: 'How Private Contract Review Works',
    workflowSteps: [
      { step: '01', title: 'Secure Document Upload', detail: 'Ingests DOCX or PDF agreements inside an isolated, zero-retention enterprise API pipeline.' },
      { step: '02', title: 'Clause-by-Clause Parsing', detail: 'Extracts governing law, liability caps, termination, IP ownership, and renewal dates.' },
      { step: '03', title: 'Playbook Deviation Flags', detail: 'Scores every clause against your firm standards and drafts redline suggestions for counsel review.' },
      { step: '04', title: 'Matter & CRM Summary', detail: 'Logs a structured risk summary and renewal alert directly into your practice management tool or CRM.' }
    ],
    outcomes: [
      { label: 'First-Pass Speedup', value: '5x' },
      { label: 'Data Retention', value: 'Zero' },
      { label: 'Audit Trail', value: '100%' }
    ],
    roiTier: 'execution',
    roiHours: 14,
    roiStaff: 3,
    relatedVerticalUrl: '/legal-automation',
    relatedVerticalLabel: 'Legal Automation Solutions',
    priceUsd: '1999',
    priceMyr: '6000',
    faqs: [
      { question: 'Is client contract data used to train public AI models?', answer: 'Never. We deploy via zero-data-retention enterprise endpoints or private VPC infrastructure with strict access controls.' },
      { question: 'Does this replace lawyer sign-off?', answer: 'No. It eliminates the manual first-pass reading and issue spotting so qualified counsel can review flagged risks and approve faster.' }
    ]
  },
  {
    slug: 'lean-ops-automation-stack',
    category: 'SaaS & Growing SMEs',
    badge: 'FEATURE // LEAN_OPS_STACK',
    title: 'Lean Ops Automation Stack (Scale Without Headcount)',
    metaTitle: 'Lean Ops Automation Stack — Scale Without Adding Headcount',
    metaDescription: 'Combine AI lead qualification, automated onboarding, billing sync, and internal ops alerts into one cohesive automation stack.',
    subtitle: 'Unify lead capture, client onboarding, invoicing, and internal notifications so a small team can operate with enterprise speed.',
    painPointHeadline: 'Why growing teams hit an operational ceiling',
    painPoints: [
      'Every new client requires 12 manual handoffs across CRM, Slack/WhatsApp, contracts, folders, and invoicing.',
      'Founders and managers get pulled into status-chasing instead of high-leverage delivery and sales.',
      'Disconnected SaaS subscriptions create data silos that require extra admin hires to bridge.'
    ],
    workflowTitle: 'How the Lean Ops Stack Connects Your Business',
    workflowSteps: [
      { step: '01', title: 'Inbound Capture & Qualification', detail: 'Web forms, WhatsApp, and chat inquiries qualify automatically and book discovery calls.' },
      { step: '02', title: 'One-Click Deal-to-Onboarding', detail: 'Marked-won deals auto-generate contracts, invoices, shared workspaces, and welcome emails.' },
      { step: '03', title: 'Automated Ops Alerts', detail: 'SLA timers, overdue invoices, and stalled tasks escalate to the right owner automatically.' },
      { step: '04', title: 'Executive KPI Digest', detail: 'Weekly summaries deliver pipeline, hours saved, and exception logs without manual reporting.' }
    ],
    outcomes: [
      { label: 'Admin Hours Saved', value: '25+/wk' },
      { label: 'Onboarding Time', value: '< 2 min' },
      { label: 'Manual Handoffs', value: '-80%' }
    ],
    roiTier: 'execution',
    roiHours: 25,
    roiStaff: 5,
    relatedVerticalUrl: '/professional-services-automation',
    relatedVerticalLabel: 'Professional Services Automation',
    priceUsd: '1999',
    priceMyr: '6000',
    faqs: [
      { question: 'Do we keep ownership of the workflows and accounts?', answer: 'Yes. Everything is deployed inside your n8n, Make, CRM, and cloud accounts with full documentation and handover.' },
      { question: 'How long does a full stack rollout take?', answer: 'Core workflows ship in phases over 2–4 weeks so you get measurable ROI in week one without disrupting live operations.' }
    ]
  }
];

export function getFeatureBySlug(slug: string): FeaturePageData | undefined {
  return FEATURES.find((f) => f.slug === slug);
}
