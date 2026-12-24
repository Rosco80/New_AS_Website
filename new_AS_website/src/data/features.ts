import type { KitId } from '../lib/kitCalculators';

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
  deliveryTime?: string;
  stack?: string[];
  whatsIncluded?: string[];
  relatedBlogUrl?: string;
  relatedBlogLabel?: string;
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
    deliveryTime: '2–3 weeks',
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
    deliveryTime: '2–3 weeks',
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
    deliveryTime: '7–14 days',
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
    deliveryTime: '2–4 weeks',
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
    deliveryTime: '2–4 weeks',
    faqs: [
      { question: 'Do we keep ownership of the workflows and accounts?', answer: 'Yes. Everything is deployed inside your n8n, Make, CRM, and cloud accounts with full documentation and handover.' },
      { question: 'How long does a full stack rollout take?', answer: 'Core workflows ship in phases over 2–4 weeks so you get measurable ROI in week one without disrupting live operations.' }
    ]
  },
  {
    slug: 'whatsapp-lead-qualifier',
    category: 'Lead & Customer Automation',
    badge: 'FEATURE // WHATSAPP_QUALIFIER',
    title: 'Turn Inbound WhatsApp Enquiries Into Qualified, CRM-Ready Leads in Under 3 Seconds',
    metaTitle: 'WhatsApp AI Lead Qualifier & CRM Sync',
    metaDescription: 'Qualify inbound WhatsApp leads in under 3 seconds in English, BM, and Mandarin, sync clean records to your CRM, and route hot buyers to staff on the Official Cloud API.',
    subtitle: 'Stop losing paid Facebook, Instagram, and Google ad leads to slow replies and messy staff phones. Answer questions in English, Bahasa Malaysia, and Mandarin, capture qualification details, and push structured records straight into your CRM.',
    painPointHeadline: 'The Bottleneck It Fixes',
    painPoints: [
      'After-hours lead bleed: Enquiries arriving after 6 PM or on weekends sit unanswered until prospects have already messaged competitors.',
      'Unstructured chat history: Lead details, budgets, and requirements stay trapped on individual sales reps\' phones instead of your CRM.',
      'Compliance & ban risk: Unofficial WhatsApp Web bots risk number bans, while DIY setups ignore Meta\'s 24-hour window and PDPA opt-out rules.'
    ],
    workflowTitle: 'How the Workflow Runs',
    workflowSteps: [
      { step: '01', title: 'Official Cloud API Intake & Debounce', detail: 'Incoming messages hit your self-hosted n8n webhook with a 5–8 second debounce buffer so multi-bubble messages process as one turn.' },
      { step: '02', title: 'Deterministic Compliance Gate', detail: 'Code checks STOP/BERHENTI opt-outs (PDPA Section 43) and active human-agent assignments before any LLM call runs.' },
      { step: '03', title: 'Grounded Multilingual Qualification', detail: 'An LLM grounded strictly in your approved FAQ and pricing sheet answers questions, collects 3–5 qualifying fields, and proposes live calendar slots.' },
      { step: '04', title: 'CRM Write-Back & Human Handoff', detail: 'Qualified leads sync to your CRM with a 3-line summary. Complaints, refund requests, or high-value custom quotes trigger an instant Slack/WhatsApp alert.' }
    ],
    outcomes: [
      { label: 'Delivery Timeline', value: '7–14 days' },
      { label: 'Lead Response Time', value: '< 3s' },
      { label: 'Languages Supported', value: 'EN / BM / ZH' }
    ],
    roiTier: 'engagement',
    roiHours: 14,
    roiStaff: 3,
    relatedVerticalUrl: '/whatsapp-automation',
    relatedVerticalLabel: 'Explore WhatsApp Automation Services',
    relatedBlogUrl: '/blog/whatsapp-ai-automation-malaysia-smes-2026',
    relatedBlogLabel: 'Read the 2026 WhatsApp AI Automation Guide',
    priceUsd: '600',
    priceMyr: '2500',
    deliveryTime: '7–14 days',
    stack: [
      'Official WhatsApp Business Cloud API',
      'Self-Hosted n8n',
      'Supabase / PostgreSQL',
      'CRM Webhook Sync (HubSpot, Zoho, GoHighLevel, Airtable)'
    ],
    whatsIncluded: [
      'Official WhatsApp Business Cloud API webhook setup + 3–5 approved Meta follow-up templates',
      'Self-hosted n8n workflow deployed on your infrastructure (full code and data ownership)',
      '2-way CRM or Supabase sync + human-takeover pause toggle',
      'Dry-run testing on 20+ real historical enquiries + handover SOP'
    ],
    faqs: [
      { question: 'Does this module use the Official WhatsApp Business API?', answer: 'Yes. It runs strictly on the Official WhatsApp Business Cloud API with approved Meta message templates for follow-ups outside the 24-hour customer service window, eliminating unofficial scraper ban risks.' },
      { question: 'Can staff take over a WhatsApp conversation manually?', answer: 'Yes. Assigning a thread to a human agent—or triggering a complaint/escalation rule—immediately pauses automated replies so the bot never talks over your team.' },
      { question: 'Do I pay recurring SaaS per-seat markup fees?', answer: 'No. You own the deployed n8n workflow and pay only direct VPS hosting (~RM50–RM150/month) plus pay-as-you-go Meta Cloud API and LLM token usage.' }
    ]
  },
  {
    slug: 'lhdn-myinvois-connector',
    category: 'Finance & Compliance Automation',
    badge: 'FEATURE // MYINVOIS_CONNECTOR',
    title: 'Automate LHDN MyInvois Submissions Without Replacing Your POS or Accounting Software',
    metaTitle: 'LHDN MyInvois API Connector Add-On',
    metaDescription: 'Connect your POS, Shopify store, or accounting stack to LHDN MyInvois via API. Automates >RM10,000 individual e-Invoices, monthly consolidated batches, and QR write-back.',
    subtitle: 'Stop losing two days every month-end to manual MyInvois Portal uploads and CSV rejections. Bridge your existing POS, e-commerce store, or billing system directly to LHDN\'s MyInvois API with deterministic validation and exception handling.',
    painPointHeadline: 'The Bottleneck It Fixes',
    painPoints: [
      'The 7-day month-end crunch: Manually grouping B2C receipts into consolidated e-Invoices within LHDN\'s 7-calendar-day window creates recurring finance overtime.',
      'RM10,000 rule & B2B exceptions: Single transactions above RM10,000 and B2B buyers requesting individual e-Invoices break manual spreadsheet batches.',
      'Silent validation failures: Missing buyer TINs, wrong MSIC/classification codes, or SST mismatches cause portal rejections with no retry audit trail.'
    ],
    workflowTitle: 'How the Workflow Runs',
    workflowSteps: [
      { step: '01', title: 'Source Extraction', detail: 'Scheduled or webhook triggers pull paid orders and daily closes from Shopify, POS exports, clinic systems, or accounting databases.' },
      { step: '02', title: 'Deterministic Validation & Routing', detail: 'Python/Pydantic scripts validate TIN, BRN, SST, and classification codes—routing >RM10,000 or B2B individually and batching B2C receipts.' },
      { step: '03', title: 'Exception Queue (Human-in-the-Loop)', detail: 'Any record with missing TIN/BRN or mismatched totals is quarantined and pushed to a finance alert channel—never submitted blindly.' },
      { step: '04', title: 'MyInvois Submission, UIN Write-Back & Dispatch', detail: 'Validated JSON submits via OAuth2; returned UINs and QR codes write back to your database and dispatch automatically via email or WhatsApp.' }
    ],
    outcomes: [
      { label: 'Delivery Timeline', value: '2–4 weeks' },
      { label: 'Submission Routing', value: '>RM10k + B2C' },
      { label: 'Audit Trail', value: '100% Logged' }
    ],
    roiTier: 'operations',
    roiHours: 20,
    roiStaff: 4,
    relatedVerticalUrl: '/my/lhdn-myinvois-automation',
    relatedVerticalLabel: 'Explore LHDN MyInvois Services',
    relatedBlogUrl: '/blog/lhdn-myinvois-e-invoice-automation-malaysia-2026',
    relatedBlogLabel: 'Read our 2026 LHDN MyInvois Automation Guide',
    priceUsd: '1100',
    priceMyr: '4500',
    deliveryTime: '2–4 weeks',
    stack: [
      'LHDN MyInvois OAuth2 API',
      'Python 3.11 (Pydantic Validation)',
      'Self-Hosted n8n',
      'Supabase / PostgreSQL Audit Log'
    ],
    whatsIncluded: [
      'End-to-end MyInvois Sandbox + Production OAuth2 API integration',
      'Automated routing for individual (>RM10,000 / B2B) and monthly consolidated e-Invoices',
      'Full raw JSON request/response audit log in PostgreSQL/Supabase',
      'Optional WhatsApp buyer self-service TIN collection flow'
    ],
    faqs: [
      { question: 'Do we have to switch accounting or POS software to use this connector?', answer: 'No. The connector acts as a lightweight API middleware layer between your existing POS, Shopify store, or accounting exports and LHDN MyInvois.' },
      { question: 'Does AI calculate taxes or submit invoices directly to LHDN?', answer: 'Never. Tax math, schema validation, and MyInvois API submissions run on deterministic Python code. Any missing TIN or mismatched total routes to a human exception queue before submission.' },
      { question: 'Does it support both individual >RM10,000 e-Invoices and monthly consolidated submissions?', answer: 'Yes. The routing layer automatically separates single transactions over RM10,000 and B2B buyer requests for individual submission while batching eligible B2C receipts for consolidated submission within the 7-day month-end window.' }
    ]
  },
  {
    slug: 'pdf-invoice-accounting-extractor',
    category: 'Finance & Back-Office Automation',
    badge: 'FEATURE // PDF_ACCOUNTING_OCR',
    title: 'Eliminate Manual Supplier Invoice, DO, and Bank Statement Data Entry',
    metaTitle: 'PDF Invoice & Document-to-Accounting Extractor',
    metaDescription: 'Extract line items, totals, and tax codes from supplier PDFs, delivery orders, and bank statements directly into Xero, AutoCount, SQL Accounting, or Excel with discrepancy alerts.',
    subtitle: 'Finance and ops teams waste 10–20 hours every week re-keying vendor PDFs, delivery orders, and scanned receipts. Extract structured line items automatically, verify every total with deterministic math, and flag discrepancies before anything hits your ledger.',
    painPointHeadline: 'The Bottleneck It Fixes',
    painPoints: [
      'Copy-paste fatigue across layouts: Every supplier uses a different PDF template, forcing manual entry into AutoCount, SQL Accounting, Xero, or Excel.',
      'Hidden billing errors: Duplicate invoice numbers, PO price mismatches, and arithmetic errors slip through during month-end rushes.',
      'Zero approval trail: Invoices arrive across email attachments, WhatsApp photos, and shared folders with no centralized status tracking.'
    ],
    workflowTitle: 'How the Workflow Runs',
    workflowSteps: [
      { step: '01', title: 'Multi-Channel Document Intake', detail: 'Watches a dedicated accounts inbox (accounts@), watched folder, or WhatsApp upload channel for PDFs and scanned images.' },
      { step: '02', title: 'Structured Extraction + Deterministic Math Check', detail: 'Extracts vendor, invoice number, date, line items, tax, and total—then runs Python arithmetic verification and duplicate-invoice checks.' },
      { step: '03', title: 'PO / 3-Way Match & Exception Routing', detail: 'Clean invoices auto-draft into your accounting tool; mismatched totals, missing PO numbers, or unclear scans route to human review.' },
      { step: '04', title: 'Ledger Export & Archival', detail: 'Approved records write to Xero/API or formatted AutoCount/SQL CSVs while archiving the renamed PDF (YYYY-MM-DD_Vendor_InvNo.pdf).' }
    ],
    outcomes: [
      { label: 'Delivery Timeline', value: '7–14 days' },
      { label: 'Math Verification', value: 'Deterministic' },
      { label: 'Time Reclaimed', value: '10–20h/wk' }
    ],
    roiTier: 'operations',
    roiHours: 16,
    roiStaff: 3,
    relatedVerticalUrl: '/services/workflow-automation',
    relatedVerticalLabel: 'Explore Workflow Automation Services',
    relatedBlogUrl: '/my/pricing',
    relatedBlogLabel: 'See Malaysia Automation Pricing (RM)',
    priceUsd: '700',
    priceMyr: '2800',
    deliveryTime: '7–14 days',
    stack: [
      'Python (pdfplumber + Structured LLM Extraction)',
      'Self-Hosted n8n',
      'Pydantic Math Verification',
      'Accounting API / CSV Export (Xero, AutoCount, SQL, Excel)'
    ],
    whatsIncluded: [
      'Multi-format PDF + scanned image extraction pipeline tuned on 20–30 of your real vendor documents',
      'Deterministic duplicate detection and line-item math verification',
      'Direct Xero/API draft creation or formatted AutoCount/SQL/Excel export',
      'Exception alert workflow (Slack, email, or WhatsApp) with human-approval gate'
    ],
    faqs: [
      { question: 'Can it handle different supplier invoice layouts without template setup?', answer: 'Yes. Unlike brittle legacy OCR templates, structured AI extraction handles varied vendor PDF and scanned layouts automatically, while deterministic Python validation enforces schema and math accuracy.' },
      { question: 'Will the system post unreviewed entries directly into my accounting ledger?', answer: 'No. By default, clean invoices are created as drafts for one-click approval, and any document with a math discrepancy, duplicate invoice number, or missing PO is held in an exception queue.' },
      { question: 'Which accounting tools are supported?', answer: 'It integrates directly via API with cloud tools like Xero and QuickBooks, and generates clean import-ready CSV/Excel batches for local Malaysian packages such as AutoCount and SQL Accounting.' }
    ]
  }
];

export function getFeatureBySlug(slug: string): FeaturePageData | undefined {
  return FEATURES.find((f) => f.slug === slug);
}

export interface ResourceCardItem {
  category: string;
  type: string;
  title: string;
  description: string;
  meta: string;
  linkText: string;
  url: string;
  visual?: string | null;
  isSvg?: boolean;
  isCalculator?: boolean;
  isWebinar?: boolean;
  isCode?: boolean;
  isResults?: boolean;
}

export const NEW_FEATURE_RESOURCE_CARDS: ResourceCardItem[] = [
  {
    category: 'Lead & Customer',
    type: 'Blueprint',
    title: 'WhatsApp AI Lead Qualifier & CRM Sync',
    description: 'Qualify inbound WhatsApp leads in under 3 seconds in EN, BM, and Mandarin on the Official Cloud API.',
    meta: '7–14 Days',
    linkText: 'VIEW FEATURE →',
    url: '/features/whatsapp-lead-qualifier',
    visual: 'WHATSAPP AI'
  },
  {
    category: 'Finance & Compliance',
    type: 'Blueprint',
    title: 'LHDN MyInvois API Connector Add-On',
    description: 'Connect your POS, Shopify store, or accounting stack to LHDN MyInvois with >RM10k individual and consolidated routing.',
    meta: '2–4 Weeks',
    linkText: 'VIEW FEATURE →',
    url: '/features/lhdn-myinvois-connector',
    isCode: true
  },
  {
    category: 'Finance & Compliance',
    type: 'Blueprint',
    title: 'PDF Invoice-to-Accounting Extractor',
    description: 'Extract line items and tax codes from vendor PDFs and DOs into Xero, AutoCount, or SQL Accounting with math checks.',
    meta: '7–14 Days',
    linkText: 'VIEW FEATURE →',
    url: '/features/pdf-invoice-accounting-extractor',
    isSvg: true
  }
];

export function mergeResourcesWithAddOns(
  sanityResources: any[],
  fallbackResources: ResourceCardItem[],
  addOnCards: ResourceCardItem[] = NEW_FEATURE_RESOURCE_CARDS
): ResourceCardItem[] {
  if (!sanityResources || sanityResources.length === 0) {
    return fallbackResources;
  }
  const sanityMapped: ResourceCardItem[] = sanityResources.map((res: any) => ({
    category: res.category,
    type: res.type,
    title: res.title,
    description: res.description,
    meta: res.meta,
    linkText: res.linkText,
    isSvg: res.visualType === 'svg',
    isCalculator: res.visualType === 'calculator',
    isWebinar: res.visualType === 'webinar',
    isCode: res.visualType === 'code',
    isResults: res.visualType === 'results',
    visual: res.visualType === 'text' ? res.visualText : null,
    url: res.url || '#'
  }));
  const seenUrls = new Set(sanityMapped.map((r) => r.url));
  return [
    ...sanityMapped,
    ...addOnCards.filter((card) => !seenUrls.has(card.url || ''))
  ];
}

export interface LeadKit {
  id: KitId;
  featureSlug: string;
  category: string;
  title: string;
  promise: string;
  contents: string[];
  previewImage: string;
  pdfUrl: string;
  pdfFilename: string;
  xlsxUrl: string;
  xlsxFilename: string;
}

export const LEAD_KITS: LeadKit[] = [
  {
    id: 'whatsapp-lead-leakage',
    featureSlug: 'whatsapp-lead-qualifier',
    category: 'Lead & WhatsApp',
    title: 'WhatsApp Lead Leakage Calculator & Response-Time Playbook',
    promise: 'See how much revenue slow and after-hours WhatsApp replies cost you each month.',
    contents: ['Lead leakage calculator (Excel)', '5-minute mystery-shop scorecard', 'Qualification and PDPA opt-out reply scripts'],
    previewImage: '/kits/previews/whatsapp-lead-leakage.webp',
    pdfUrl: '/kits/whatsapp-lead-leakage-playbook.pdf',
    pdfFilename: 'whatsapp-lead-leakage-playbook.pdf',
    xlsxUrl: '/kits/whatsapp-lead-leakage-calculator.xlsx',
    xlsxFilename: 'whatsapp-lead-leakage-calculator.xlsx'
  },
  {
    id: 'myinvois-readiness',
    featureSlug: 'lhdn-myinvois-connector',
    category: 'Finance & Compliance',
    title: 'LHDN MyInvois Readiness & Penalty-Risk Self-Audit Kit',
    promise: 'Check whether you are in scope, then score your readiness Red, Amber or Green.',
    contents: ['Readiness scorecard (Excel)', 'Client and supplier TIN collection messages', 'Cost comparison: manual portal vs ERP upgrade vs connector'],
    previewImage: '/kits/previews/myinvois-readiness.webp',
    pdfUrl: '/kits/myinvois-readiness-kit.pdf',
    pdfFilename: 'myinvois-readiness-kit.pdf',
    xlsxUrl: '/kits/myinvois-readiness-scorecard.xlsx',
    xlsxFilename: 'myinvois-readiness-scorecard.xlsx'
  },
  {
    id: 'manual-ap-cost',
    featureSlug: 'pdf-invoice-accounting-extractor',
    category: 'Back-Office & Accounts',
    title: 'Manual Bookkeeping Cost Calculator & Month-End Audit SOP',
    promise: 'Work out the hours, rework and money your team burns keying supplier invoices.',
    contents: ['Hidden cost of manual AP calculator (Excel)', '1-page 3-way match and duplicate-billing SOP', 'Works with AutoCount, SQL Accounting and Xero'],
    previewImage: '/kits/previews/manual-ap-cost.webp',
    pdfUrl: '/kits/manual-ap-cost-sop.pdf',
    pdfFilename: 'manual-ap-cost-sop.pdf',
    xlsxUrl: '/kits/manual-ap-cost-calculator.xlsx',
    xlsxFilename: 'manual-ap-cost-calculator.xlsx'
  },
  {
    id: 'clinic-no-show',
    featureSlug: 'clinic-patient-intake-ai',
    category: 'Healthcare & Clinics',
    title: 'Clinic No-Show Revenue Calculator & Front-Desk Recovery Kit',
    promise: 'Find out how much revenue no-shows cost your clinic each year, and how much a 40% drop brings back.',
    contents: ['No-show revenue leak calculator (Excel)', 'Front-desk reminder and waitlist scripts', '10-question front-desk bottleneck audit'],
    previewImage: '/kits/previews/clinic-no-show.webp',
    pdfUrl: '/kits/clinic-no-show-recovery-kit.pdf',
    pdfFilename: 'clinic-no-show-recovery-kit.pdf',
    xlsxUrl: '/kits/clinic-no-show-calculator.xlsx',
    xlsxFilename: 'clinic-no-show-calculator.xlsx'
  }
];

export function getKitForFeature(slug: string): LeadKit | undefined {
  return LEAD_KITS.find((k) => k.featureSlug === slug);
}
