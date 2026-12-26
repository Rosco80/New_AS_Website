// Content for the platform pages (/my/tools/* and /uk/tools/*).
// One builder per tool, localised per market, so the MY and UK pages stay in step.
// Rules: no em dashes, no invented clients or metrics. Proof comes from src/data/caseStudies.ts.
// n8n and Zoho: no client builds to cite, so those pages describe capability only.
// HighLevel and Voiceflow: client builds exist but are unnamed, so they are mentioned without detail.

import { BOOK_CALL_URL, CTA_LABELS, briefHref } from '../lib/cta';

export type Market = 'my' | 'uk';
export type ToolSlug = 'n8n' | 'make' | 'highlevel' | 'zoho' | 'voiceflow';

export interface ToolPageContent {
  market: Market;
  slug: ToolSlug;
  title: string;
  description: string;
  badge: string;
  h1: string[];
  subhead: string;
  intro: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  flow: { label: string; steps: string[]; note: string };
  buildHeading: string;
  buildIntro: string;
  builds: { title: string; body: string }[];
  fit: {
    heading: string;
    intro: string;
    yesTitle: string;
    yes: string[];
    noTitle: string;
    no: string[];
    link?: { label: string; href: string };
  };
  proof: { slugs: string[]; label: string; heading: string; intro: string };
  pricing: { heading: string; intro: string; tiers: { name: string; price: string; body: string }[]; note: string };
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
  serviceName: string;
}

interface MarketConfig {
  market: Market;
  place: string; // "Malaysia" | "the UK"
  placeShort: string; // "Malaysia" | "UK"
  adj: string; // "Malaysian" | "UK"
  country: string; // ISO code for schema
  currency: 'MYR' | 'GBP';
  privacy: string;
  accounting: string;
  channel: string;
  prefix: string;
  pricingHref: string;
  tiers: { name: string; price: string; body: string }[];
  entryPrice: string;
  entryMonthly: string;
  midPrice: string;
  midMonthly: string;
  topPrice: string;
  topMonthly: string;
  setupFrom: number;
}

const MY: MarketConfig = {
  market: 'my',
  place: 'Malaysia',
  placeShort: 'Malaysia',
  adj: 'Malaysian',
  country: 'MY',
  currency: 'MYR',
  privacy: 'PDPA',
  accounting: 'AutoCount, SQL Accounting or Xero',
  channel: 'WhatsApp',
  prefix: '/my',
  pricingHref: '/my/pricing',
  entryPrice: 'RM 3,000',
  entryMonthly: 'RM 300',
  midPrice: 'RM 5,400',
  midMonthly: 'RM 540',
  topPrice: 'RM 6,000',
  topMonthly: 'RM 600',
  setupFrom: 3000,
  tiers: [
    { name: 'Lead handling', price: 'From RM 3,000 setup + RM 300/month', body: 'One lead or enquiry flow: capture, qualify, reply, sync to your CRM.' },
    { name: 'Workflow automation', price: 'From RM 5,400 setup + RM 540/month', body: 'Multi-step back-office systems: documents, accounting sync, approvals, reminders.' },
    { name: 'AI task execution', price: 'From RM 6,000 setup + RM 600/month', body: 'AI agents and larger custom systems, scoped per project.' },
  ],
};

const UK: MarketConfig = {
  market: 'uk',
  place: 'the UK',
  placeShort: 'UK',
  adj: 'UK',
  country: 'GB',
  currency: 'GBP',
  privacy: 'UK GDPR',
  accounting: 'Xero, QuickBooks or Sage',
  channel: 'email',
  prefix: '/uk',
  pricingHref: '/uk/services',
  entryPrice: '£719',
  entryMonthly: '£149',
  midPrice: '£1,319',
  midMonthly: '£200',
  topPrice: '£1,499',
  topMonthly: '£249',
  setupFrom: 719,
  tiers: [
    { name: 'Lead handling', price: 'From £719 setup + £149/month', body: 'One lead or enquiry flow: capture, qualify, reply, sync to your CRM.' },
    { name: 'Workflow automation', price: 'From £1,319 setup + £200/month', body: 'Multi-step back-office systems: documents, accounting sync, approvals, reminders.' },
    { name: 'AI task execution', price: 'From £1,499 setup + £249/month', body: 'AI agents and larger custom systems, scoped per project.' },
  ],
};

const MARKETS: Record<Market, MarketConfig> = { my: MY, uk: UK };

const process = [
  { title: 'Free 30-minute call', body: 'We go through how your team works today and find the process that costs you the most hours, so the first build is the one that pays back first.' },
  { title: 'Fixed scope and price', body: 'You get a written scope, the platform we recommend and why, and a fixed setup price before any work starts.' },
  { title: 'Built on your accounts', body: 'Everything runs on accounts in your company name. Platform and AI usage fees are billed to you directly, with no markup from us.' },
  { title: 'Handover and monitoring', body: 'You get documentation and a walkthrough. The monthly retainer covers monitoring, fixes and small changes.' },
];
export const toolProcess = process;

function ctas(m: MarketConfig) {
  return {
    primaryCta: { label: CTA_LABELS.en.book, href: BOOK_CALL_URL },
    secondaryCta: { label: CTA_LABELS.en.brief, href: briefHref(m.prefix) },
  };
}

function related(m: MarketConfig, self: ToolSlug) {
  const tools: { slug: ToolSlug; label: string }[] = [
    { slug: 'n8n', label: 'n8n automation' },
    { slug: 'make', label: 'Make.com automation' },
    { slug: 'highlevel', label: 'HighLevel automation' },
    { slug: 'zoho', label: 'Zoho automation' },
    { slug: 'voiceflow', label: 'Voiceflow AI agents' },
  ];
  const links = tools.filter((t) => t.slug !== self).map((t) => ({ label: t.label, href: `${m.prefix}/tools/${t.slug}` }));
  // The tool pages kept outranking the service pages for owner searches; point them at the owner page.
  if (self === 'highlevel') links.unshift({ label: 'Lead follow-up automation', href: `${m.prefix}/services/lead-handling` });
  if (self === 'voiceflow') links.unshift({ label: 'AI receptionist for small businesses', href: '/services/ai-receptionist' });
  links.push({ label: 'Automation ROI calculator', href: `${m.prefix}/tools/automation-roi-calculator` });
  if (m.market === 'my') {
    links.push({ label: 'Pricing in RM', href: '/my/pricing' });
    links.push({ label: 'WhatsApp AI automation', href: '/my/whatsapp-automation' });
    links.push({ label: 'LHDN MyInvois automation', href: '/my/lhdn-myinvois-automation' });
  } else {
    links.push({ label: 'Services and pricing', href: '/uk/services' });
    links.push({ label: 'All case studies', href: '/case-studies' });
  }
  return links;
}

function pricing(m: MarketConfig, toolName: string, platformNote: string) {
  return {
    heading: `What a ${toolName} build costs`,
    intro: `Setup is a one-time fixed price. The monthly retainer covers monitoring, fixes and small changes. ${platformNote}`,
    tiers: m.tiers,
    note: 'Exact scope and price are confirmed in writing after the audit, before any work starts.',
  };
}

function n8n(m: MarketConfig): ToolPageContent {
  const isMY = m.market === 'my';
  return {
    market: m.market,
    slug: 'n8n',
    serviceName: `n8n automation agency ${m.placeShort}`,
    title: `n8n Agency ${m.placeShort}: Self-Hosted Workflow Automation`,
    description: `n8n workflow design, self-hosting and AI agents for ${m.adj} businesses. Fixed-scope builds from ${m.entryPrice}, on infrastructure you own. Free 30-minute call.`,
    badge: 'Platform: n8n',
    h1: ['n8n AGENCY', `${isMY ? 'MALAYSIA' : 'UNITED KINGDOM'}.`],
    subhead: 'Self-hosted workflow automation and AI agents, built and run for you',
    intro: `We design, build and maintain n8n workflows for ${m.adj} businesses that want automation on infrastructure they control. You own the instance, the workflows and the data. We handle the build, the monitoring and the fixes.`,
    ...ctas(m),
    flow: {
      label: 'EXAMPLE_WORKFLOW',
      steps: [
        'Webhook: new enquiry arrives',
        'AI Agent: classify and draft a reply',
        'IF: does a person need to approve?',
        `CRM update + ${isMY ? 'WhatsApp' : 'email'} reply`,
        'Error workflow: alert your team',
      ],
      note: 'Self-hosted on your server, your data',
    },
    buildHeading: 'What we build with n8n',
    buildIntro: 'n8n is a workflow engine you can run on your own server. It suits teams that need custom logic, AI agents or high volumes without per-task pricing.',
    builds: [
      { title: 'Self-hosted n8n setup', body: 'A production n8n instance on a server you own, in a region you choose, with backups, access control and managed updates. The self-hosted Community Edition has no execution fees; you pay for the server.' },
      { title: 'AI agents with guardrails', body: "n8n's AI Agent node connects a language model to your tools: answer questions from your own documents, triage inbound requests, draft replies for approval. We add the limits, fallbacks and logging that keep an agent on task." },
      isMY
        ? { title: 'WhatsApp and lead flows', body: 'WhatsApp Business API messages, website forms and ad leads routed into your CRM, qualified, and followed up in English, Bahasa Malaysia or Mandarin.' }
        : { title: 'Lead and enquiry flows', body: 'Website forms, inbound emails and ad leads routed into your CRM, qualified, and followed up within minutes instead of hours.' },
      isMY
        ? { title: 'Accounting and MyInvois sync', body: 'Invoices, receipts and orders pushed into AutoCount, SQL Accounting or Xero, with LHDN MyInvois submissions validated before anything is sent.' }
        : { title: 'Accounting sync', body: 'Invoices, receipts and orders pushed into Xero, QuickBooks or Sage, with reconciliation checks and a human approval step where it matters.' },
      { title: 'Custom API work', body: 'When an app has no ready-made node, we call its API directly with the HTTP Request node, or write the logic in a Code node in JavaScript or Python.' },
      { title: 'Monitoring built in', body: 'Every workflow ships with an error workflow that alerts your team, retry rules, and an execution log you can audit.' },
    ],
    fit: {
      heading: 'n8n or Make.com: which one?',
      intro: 'We build on both, and we tell you which fits before you pay for anything.',
      yesTitle: 'Choose n8n when',
      yes: [
        `Data location matters. You want workflows and data on a server you choose, which makes ${m.privacy} questions easier to answer.`,
        'Volume is high. Thousands of runs a day get expensive on per-operation pricing.',
        'Logic is complex: heavy branching, loops, custom code or AI agents.',
        'Someone on your team can, or wants to, own the workflows technically.',
      ],
      noTitle: 'Choose Make.com when',
      no: [
        'You want a fully managed cloud service with nothing to host.',
        'Your team wants to read and adjust scenarios visually, without code.',
        'Volumes are modest, so usage-based pricing stays cheap.',
      ],
      link: { label: 'See our Make.com page', href: `${m.prefix}/tools/make` },
    },
    proof: {
      slugs: isMY ? ['yap-chan-kor', 'accounting-back-office', 'genera'] : ['genera', 'accounting-back-office', 'yap-chan-kor'],
      label: 'Shipped automation',
      heading: 'Production systems we have built',
      intro: 'Our published case studies run on Make.com, not n8n. They show the engineering we bring to any engine: routers, fallbacks when an AI or CRM step fails, logging, and accounts the client owns.',
    },
    pricing: pricing(m, 'n8n', 'Server or n8n Cloud fees are separate and paid by you directly, at cost.'),
    faqs: [
      {
        q: `How much does an n8n automation project cost in ${m.place}?`,
        a: `Most single workflows start from ${m.entryPrice} setup plus ${m.entryMonthly} a month for monitoring and maintenance. Multi-step back-office systems start from ${m.midPrice} setup plus ${m.midMonthly} a month. Server or n8n Cloud fees are paid by you directly.`,
      },
      {
        q: 'Should we self-host n8n or use n8n Cloud?',
        a: 'Self-host when data location, volume or running cost matters most; a small server is usually enough for an SME. Use n8n Cloud when you want no infrastructure to manage. We can set up either and move you between them later.',
      },
      {
        q: `Does self-hosting n8n make us ${m.privacy} compliant?`,
        a: `No tool makes you compliant on its own. Self-hosting helps because you decide where data is stored and who can access it, which makes ${m.privacy} obligations easier to meet and to document. We also keep the personal data each workflow touches to the minimum it needs.`,
      },
      isMY
        ? { q: 'Can n8n connect to our accounting software and LHDN MyInvois?', a: 'Yes. n8n can call any system with an API. For AutoCount, SQL Accounting and Xero we use their APIs or a connector, and MyInvois submissions go through the LHDN API with validation before anything is sent.' }
        : { q: 'Can n8n connect to Xero, QuickBooks or Sage?', a: 'Yes. Xero and QuickBooks Online have ready-made n8n nodes, and anything else with an API can be reached through the HTTP Request node.' },
      {
        q: 'Who owns the workflows if we stop working with you?',
        a: 'You do. The instance, workflows and credentials are in your name from day one, and you get exported copies and documentation at handover.',
      },
      {
        q: 'Can you take over or fix an existing n8n setup?',
        a: 'Yes. We start with a review of your current workflows, fix what is fragile, add error alerts, and then maintain it on the same monthly retainer.',
      },
    ],
    related: related(m, 'n8n'),
  };
}

function make(m: MarketConfig): ToolPageContent {
  const isMY = m.market === 'my';
  return {
    market: m.market,
    slug: 'make',
    serviceName: `Make.com automation agency ${m.placeShort}`,
    title: `Make.com Agency ${m.placeShort}: Automation Built and Run for You`,
    description: `Make.com scenarios built and maintained for ${m.adj} businesses: chatbots, CRM funnels, document extraction. Proven in production. From ${m.entryPrice} setup.`,
    badge: 'Platform: Make.com',
    h1: ['MAKE AGENCY', `${isMY ? 'MALAYSIA' : 'UNITED KINGDOM'}.`],
    subhead: 'Make.com scenarios we build, run and fix for you',
    intro: `We design and maintain Make.com automation for ${m.adj} businesses. Our production builds include a WhatsApp chatbot that books appointments for a four-branch clinic, a demo-to-trial funnel of ten scenarios for a UK software company, and an accounting back office that reads and files its own paperwork. Each runs on the client's own Make account.`,
    ...ctas(m),
    flow: {
      label: 'EXAMPLE_SCENARIO',
      steps: [
        'Watch: form, chat or webhook',
        'Router: new or returning contact',
        'AI module, with a fallback path',
        'Write to CRM or accounting',
        'Alert the team on any failure',
      ],
      note: "Runs on your company's Make account",
    },
    buildHeading: 'What we build with Make.com',
    buildIntro: 'Make is a visual automation platform: each scenario is a map of modules your team can open and read. We use it when speed, readability and ready-made app modules matter most.',
    builds: [
      { title: 'WhatsApp and chat automation', body: 'Chatbots wired through ManyChat or the WhatsApp Business API that answer from your own knowledge base, capture leads and write bookings into your system. We built one for a four-branch clinic.' },
      { title: 'Lead-to-customer funnels', body: 'Form, booking, CRM and email steps joined into one path, with follow-ups that react to what each lead actually does instead of a fixed timer.' },
      { title: 'Document extraction', body: 'PDFs, receipts and statements read by AI, checked, filed in Drive and logged to a sheet or your accounting tool, with a duplicate check first.' },
      { title: 'CRM and accounting sync', body: `Contacts, deals and invoices kept in step between your CRM, Google Workspace and ${m.accounting}.` },
      { title: 'AI steps with fallbacks', body: 'Claude, OpenAI or Gemini modules for writing and extraction, with a fallback path when the AI or an API call fails, so one bad response never stops the scenario.' },
      { title: 'Audits and rescues', body: 'Existing scenarios reviewed for wasted operations, missing error handlers and silent failures, then fixed and documented.' },
    ],
    fit: {
      heading: 'Make.com or n8n: which one?',
      intro: 'We build on both, and we tell you which fits before you pay for anything.',
      yesTitle: 'Choose Make.com when',
      yes: [
        'You want a managed cloud service with nothing to host or patch.',
        'Your team wants to open a scenario and understand it without reading code.',
        'You connect many SaaS apps that already have Make modules.',
        'Volumes are moderate, so usage-based pricing stays low.',
      ],
      noTitle: 'Choose n8n when',
      no: [
        `Data has to stay on a server you choose, for ${m.privacy} or client reasons.`,
        'You run very high volumes where per-operation pricing adds up.',
        'The logic needs a lot of custom code or long-running AI agents.',
      ],
      link: { label: 'See our n8n page', href: `${m.prefix}/tools/n8n` },
    },
    proof: {
      slugs: isMY ? ['yap-chan-kor', 'accounting-back-office', 'genera'] : ['genera', 'accounting-back-office', 'yap-chan-kor'],
      label: 'Make.com in production',
      heading: 'Make.com systems we run for clients',
      intro: 'Three published builds, each with screenshots of the live scenarios.',
    },
    pricing: pricing(m, 'Make.com', 'Your Make plan is separate and paid to Make directly.'),
    faqs: [
      {
        q: `How much does a Make.com automation cost in ${m.place}?`,
        a: `Most single scenarios or lead flows start from ${m.entryPrice} setup plus ${m.entryMonthly} a month for monitoring and maintenance. Multi-scenario back-office systems start from ${m.midPrice} setup plus ${m.midMonthly} a month. Your Make plan is paid to Make directly.`,
      },
      {
        q: 'Do we need our own Make.com account?',
        a: "Yes, and we recommend it. The account and scenarios are in your company's name, you pay Make directly for your plan, and nothing is locked to us.",
      },
      {
        q: 'Which Make.com plan do we need?',
        a: 'It depends on how much usage your scenarios consume each month. We estimate it during scoping and design scenarios to avoid wasted runs, so most SMEs start on one of the lower paid plans.',
      },
      isMY
        ? { q: 'Can Make.com handle WhatsApp for a Malaysian business?', a: 'Yes. Our clinic chatbot runs on Make with ManyChat on WhatsApp: it answers questions, captures ad leads and books, reschedules or cancels appointments. Make can also call the WhatsApp Business API directly.' }
        : { q: 'Can Make.com run our CRM and email onboarding?', a: "Yes. Our Genera build runs ten Make scenarios with Brevo as the CRM and email platform and Cal.com for bookings, including product events from Genera's app that change which emails each user gets." },
      {
        q: 'What happens when a scenario fails?',
        a: 'Every scenario we ship has error handlers and alerts. The monthly retainer covers watching for failures, fixing them, and updating scenarios when a connected app changes its API.',
      },
      {
        q: 'Can you fix scenarios someone else built?',
        a: 'Yes. We audit them for wasted operations, missing error handling and fragile mappings, fix what matters, and document the result so your team knows what each scenario does.',
      },
    ],
    related: related(m, 'make'),
  };
}

function highlevel(m: MarketConfig): ToolPageContent {
  const isMY = m.market === 'my';
  return {
    market: m.market,
    slug: 'highlevel',
    serviceName: `HighLevel automation agency ${m.placeShort}`,
    title: `HighLevel (GHL) Agency ${m.placeShort}: CRM and Lead Automation`,
    description: `HighLevel setup and automation for ${m.adj} businesses: pipelines, ${isMY ? 'WhatsApp' : 'SMS and email'} follow-up, booking and reviews. Built on your own account. From ${m.entryPrice} setup.`,
    badge: 'Platform: HighLevel',
    h1: ['HIGHLEVEL AGENCY', `${isMY ? 'MALAYSIA' : 'UNITED KINGDOM'}.`],
    subhead: 'HighLevel set up properly: pipelines, follow-up and booking that run without chasing',
    intro: `We set up and automate HighLevel (GoHighLevel) for ${m.adj} businesses that lose leads between the ad, the conversation and the booking. For a UK lead-generation agency that books appointments for estate agents and roofing companies, we built AI booking automation on top of HighLevel: it reads each lead's text reply, offers real free slots from the HighLevel calendar, books or reschedules, and flags warm leads to the team. Every build runs on accounts the client owns.`,
    ...ctas(m),
    flow: {
      label: 'EXAMPLE_PIPELINE',
      steps: [
        'Ad lead or website form',
        `Instant ${isMY ? 'WhatsApp' : 'SMS'} reply`,
        'Pipeline: New, Contacted, Booked',
        'Reminders before the appointment',
        'Review request after the visit',
      ],
      note: 'Built in your own HighLevel account',
    },
    buildHeading: 'What we build in HighLevel',
    buildIntro: 'HighLevel puts the CRM, calendars, inbox, forms and follow-up in one platform. Most accounts we see have the pieces switched on but not connected. That is the gap we close.',
    builds: [
      { title: 'Pipelines that match how you sell', body: 'Stages from first enquiry to paid, with leads moving automatically when they book, reply or go quiet, so your team sees who needs a call today.' },
      isMY
        ? { title: 'WhatsApp follow-up', body: 'WhatsApp replies in English, Bahasa Malaysia or Mandarin sent the moment a lead comes in, and again if they go quiet, from your own +60 business number.' }
        : { title: 'SMS, email and WhatsApp follow-up', body: 'Replies sent the moment a lead comes in, and again if they go quiet, on the channel each lead actually answers.' },
      { title: 'Booking and reminders', body: 'Calendars connected to your team, with confirmations and reminders that cut no-shows and reschedule links that do not need a phone call.' },
      { title: 'AI replies that book appointments', body: "An AI step reads each lead's reply, works out whether they agreed, want another time or need a person, then pulls free slots through the HighLevel API, books or reschedules, and tags the contact. We built this for a client and it runs in production." },
      { title: 'Reviews and reputation', body: 'Google review requests sent automatically after a completed job or visit, only to real customers, with negative feedback routed to you first.' },
      { title: 'Integrations beyond HighLevel', body: `Make.com or n8n connecting HighLevel to ${m.accounting}${isMY ? ', e-invoicing' : ''} and your operations systems.` },
    ],
    fit: {
      heading: 'Is HighLevel right for your business?',
      intro: 'HighLevel is a strong fit for some businesses and the wrong tool for others. We will say which before you commit.',
      yesTitle: 'HighLevel fits when',
      yes: [
        'You want one platform for CRM, calendar, inbox, forms and follow-up.',
        'Most of your leads come from ads, your website or social media.',
        'Your team will work from the pipeline and inbox every day.',
        'You want reviews, reminders and follow-ups handled without extra tools.',
      ],
      noTitle: 'Something else fits better when',
      no: [
        'Your team already runs well on HubSpot or Zoho. We automate that instead of switching you.',
        'You need deep operational records, like patient files or fleet bookings. A custom system fits better.',
        'Most of the work is back office, such as invoices and documents. Make.com or n8n fits better.',
      ],
      link: { label: 'See our Zoho page', href: `${m.prefix}/tools/zoho` },
    },
    proof: {
      slugs: isMY ? ['yap-chan-kor', 'genera'] : ['genera', 'yap-chan-kor'],
      label: 'Related builds',
      heading: 'Lead capture and CRM systems we have shipped',
      intro: 'Our HighLevel booking automation for a UK lead-generation agency serving estate agents and roofers is not published as a case study. These two builds run on other stacks, a custom clinic CRM and Brevo, and solve the same problem: every lead captured, followed up and tracked to a booking.',
    },
    pricing: pricing(m, 'HighLevel', 'Your HighLevel subscription and messaging fees are separate and billed to your own account.'),
    faqs: [
      {
        q: `How much does a HighLevel setup cost in ${m.place}?`,
        a: `A focused lead-handling setup starts from ${m.entryPrice} plus ${m.entryMonthly} a month for monitoring and changes. Larger builds with integrations into accounting or operations start from ${m.midPrice} plus ${m.midMonthly} a month. Your HighLevel subscription is paid to HighLevel directly.`,
      },
      {
        q: 'Do we need our own HighLevel account?',
        a: "Yes. The account is in your company's name and you pay HighLevel directly. If another agency set you up inside their account, we can help you move the setup into one you own.",
      },
      {
        q: `Can HighLevel send WhatsApp messages from a ${isMY ? 'Malaysian (+60)' : 'UK (+44)'} number?`,
        a: "Yes. HighLevel's WhatsApp integration uses Meta's official WhatsApp Business Platform, so your own business number can be connected. Meta's messaging fees apply and are billed through your account.",
      },
      {
        q: `Can we use HighLevel and still meet ${m.privacy}?`,
        a: `Yes, if it is set up with care. We add consent capture to forms, opt-out handling to every message sequence, and keep only the contact data you need. Your privacy notice should say that contact data is stored in HighLevel.`,
      },
      {
        q: 'HighLevel, HubSpot or Zoho: which should we use?',
        a: 'HighLevel bundles CRM, calendars, inbox, forms and follow-up at one price, which suits marketing-led SMEs. If your team already works well in HubSpot or Zoho, we automate that instead of moving you.',
      },
      {
        q: 'Can AI book appointments from text replies in HighLevel?',
        a: "Yes, and we have built it. When a lead replies to a reminder or follow-up, an AI step classifies the reply, offers real free slots from your HighLevel calendar, and books or reschedules through the HighLevel API. Anything unclear is flagged to your team in Slack or the HighLevel inbox instead of guessed.",
      },
      {
        q: 'Can you fix an existing HighLevel account?',
        a: 'Yes. We review the pipelines, workflows and triggers, remove the ones that fight each other, fix broken follow-ups and document what is left.',
      },
    ],
    related: related(m, 'highlevel'),
  };
}

function zoho(m: MarketConfig): ToolPageContent {
  const isMY = m.market === 'my';
  return {
    market: m.market,
    slug: 'zoho',
    serviceName: `Zoho automation ${m.placeShort}`,
    title: `Zoho Automation ${m.placeShort}: CRM, Books and Deluge Workflows`,
    description: `Zoho CRM, Zoho Books and Deluge automation for ${m.adj} businesses, connected to ${isMY ? 'WhatsApp, e-invoicing' : 'email, accounting'} and your other tools. Fixed-scope builds from ${m.entryPrice}.`,
    badge: 'Platform: Zoho',
    h1: ['ZOHO AGENCY', `${isMY ? 'MALAYSIA' : 'UNITED KINGDOM'}.`],
    subhead: 'Zoho CRM and Books, connected and automated around how you actually work',
    intro: `We automate Zoho for ${m.adj} businesses: workflow rules, Deluge scripts, Blueprints and integrations that connect Zoho to the tools it does not cover well on its own. We are an independent automation agency, not a Zoho reseller, so we only recommend Zoho where it fits.`,
    ...ctas(m),
    flow: {
      label: 'EXAMPLE_FLOW',
      steps: [
        `Web form or ${isMY ? 'WhatsApp' : 'email'} enquiry`,
        'Zoho CRM: lead created and assigned',
        'Blueprint: stage rules and approvals',
        'Zoho Books: quote to invoice',
        'Deluge or webhook: sync other systems',
      ],
      note: 'Built in your own Zoho organisation',
    },
    buildHeading: 'What we build with Zoho',
    buildIntro: 'Zoho has an app for almost everything. The value is in connecting the ones you use, so data is entered once and then moves on its own.',
    builds: [
      { title: 'Zoho CRM setup and clean-up', body: 'Modules, fields, layouts and assignment rules that match how you sell, plus de-duplication and imports from spreadsheets or an old CRM.' },
      { title: 'Blueprints and workflow rules', body: 'Stage-by-stage processes with required fields, approvals and automatic follow-up tasks, so deals and requests cannot skip steps.' },
      { title: 'Deluge scripting', body: "Custom functions in Zoho's own scripting language for the rules standard workflows cannot express: calculations, cross-module updates and API calls." },
      isMY
        ? { title: 'Zoho Books and e-invoicing', body: 'Quotes, invoices and payments flowing from Zoho CRM into Zoho Books, with LHDN MyInvois e-invoicing set up and tested before go-live.' }
        : { title: 'Zoho Books and accounting', body: 'Quotes, invoices and payments flowing from Zoho CRM into Zoho Books, or into Xero or QuickBooks if your accountant prefers them.' },
      isMY
        ? { title: 'WhatsApp into Zoho', body: 'WhatsApp enquiries captured as Zoho CRM leads, with replies and reminders sent from the same record, in English, Bahasa Malaysia or Mandarin.' }
        : { title: 'Lead capture into Zoho', body: 'Website forms, inbound emails and ad leads created as Zoho CRM leads, assigned and followed up within minutes.' },
      { title: 'Integrations with Make.com or n8n', body: "When Zoho's native integrations stop, we connect it to the rest of your stack with Make.com or n8n, with error alerts on every flow." },
    ],
    fit: {
      heading: 'Is Zoho right for your business?',
      intro: 'Zoho is good value for many SMEs and a poor fit for some. We will say which before you commit.',
      yesTitle: 'Zoho fits when',
      yes: [
        'You want CRM, accounting, helpdesk and more from one vendor at a low per-user price.',
        'You already pay for Zoho and use only a fraction of it.',
        'Your processes need stages and approvals enforced, which Blueprints handle well.',
        'Someone on your team is willing to own the system day to day.',
      ],
      noTitle: 'Something else fits better when',
      no: [
        'Your sales run on WhatsApp, ads and bookings, and you want it all in one inbox. HighLevel can be simpler.',
        `Your accountant works in ${isMY ? 'AutoCount or SQL Accounting' : 'Xero or QuickBooks'}. We connect Zoho CRM to it rather than moving your books.`,
        'You only need one or two automations between existing apps. Make.com or n8n costs less than a platform switch.',
      ],
      link: { label: 'See our HighLevel page', href: `${m.prefix}/tools/highlevel` },
    },
    proof: {
      slugs: isMY ? ['yap-chan-kor', 'accounting-back-office', 'genera'] : ['genera', 'accounting-back-office', 'yap-chan-kor'],
      label: 'Shipped automation',
      heading: 'Production systems we have built',
      intro: 'Our published case studies run on Make.com and custom builds, not Zoho. They show the engineering we bring to any platform: clean data models, fallbacks when a step fails, logging, and accounts the client owns.',
    },
    pricing: pricing(m, 'Zoho', 'Your Zoho subscription is separate and paid to Zoho directly.'),
    faqs: [
      {
        q: `How much does Zoho automation cost in ${m.place}?`,
        a: `A focused build, such as lead capture and follow-up in Zoho CRM, starts from ${m.entryPrice} setup plus ${m.entryMonthly} a month. CRM-to-Books processes with approvals and integrations start from ${m.midPrice} setup plus ${m.midMonthly} a month. Your Zoho subscription is paid to Zoho directly.`,
      },
      {
        q: 'Are you a Zoho Partner?',
        a: 'No. We are an independent automation agency. You buy Zoho directly or through any reseller, and we build and maintain the automation on your account. That keeps our advice on which tool to use independent.',
      },
      {
        q: 'Do we need Zoho One, or just Zoho CRM?',
        a: 'It depends on how many Zoho apps you will really use. If it is two or three, separate subscriptions are often cheaper. We check this during the audit, before you upgrade anything.',
      },
      isMY
        ? { q: 'Can Zoho connect to WhatsApp and LHDN MyInvois?', a: "Yes. WhatsApp connects to Zoho CRM through the WhatsApp Business Platform, using Zoho's own integration or a connector we build. MyInvois e-invoices can be issued from Zoho Books or through a separate integration, and we test submissions before go-live." }
        : { q: 'Can Zoho CRM work with Xero or QuickBooks?', a: 'Yes. Contacts and invoices can sync between Zoho CRM and Xero or QuickBooks through ready-made integrations or a Make.com or n8n flow, so your accountant keeps the tool they prefer.' },
      {
        q: `Can we use Zoho and meet ${m.privacy}?`,
        a: `Yes, with care. We set up role-based access, consent fields and retention rules so the system holds only the data you need, and document where it is stored. Compliance still depends on how your team uses it.`,
      },
      {
        q: 'Can you fix a Zoho setup someone else built?',
        a: 'Yes. We review the workflow rules, Blueprints and Deluge functions, remove the ones that conflict, fix what is broken and document the rest.',
      },
    ],
    related: related(m, 'zoho'),
  };
}

function voiceflow(m: MarketConfig): ToolPageContent {
  const isMY = m.market === 'my';
  return {
    market: m.market,
    slug: 'voiceflow',
    serviceName: `Voiceflow AI agent development ${m.placeShort}`,
    title: `Voiceflow Agency ${m.placeShort}: AI Chat and Voice Agents`,
    description: `Voiceflow AI agents for ${m.adj} businesses: website and ${isMY ? 'WhatsApp' : 'messaging'} chat, answers from your own documents, bookings and human handover. Fixed-scope builds from ${m.entryPrice}.`,
    badge: 'Platform: Voiceflow',
    h1: ['VOICEFLOW AGENCY', `${isMY ? 'MALAYSIA' : 'UNITED KINGDOM'}.`],
    subhead: 'AI agents that answer, act, and know when to hand over',
    intro: `We design and build Voiceflow AI agents for ${m.adj} businesses: chat on your website and ${isMY ? 'WhatsApp' : 'messaging channels'}, and voice agents for routine calls. We have built Voiceflow agents for clients, always on accounts the client owns, and we connect them to your CRM and booking systems so they finish the job instead of just talking.`,
    ...ctas(m),
    flow: {
      label: 'EXAMPLE_AGENT',
      steps: [
        'Customer asks a question',
        'Knowledge base: answer from your documents',
        'Intent: booking, quote or support?',
        'API call: check availability or CRM',
        'Hand over to a person when needed',
      ],
      note: "Runs on your company's Voiceflow workspace",
    },
    buildHeading: 'What we build with Voiceflow',
    buildIntro: 'Voiceflow is a platform for designing, testing and running AI agents. Its strength is control: you can see every path the agent can take and change it without a developer.',
    builds: [
      { title: 'Knowledge-base agents', body: 'Agents that answer from your own documents, price lists and policies, and say so when they do not know instead of guessing.' },
      isMY
        ? { title: 'Website and WhatsApp chat', body: 'The same agent on your website widget and on WhatsApp through the WhatsApp Business Platform, answering in English, Bahasa Malaysia or Mandarin.' }
        : { title: 'Website and messaging chat', body: 'The same agent on your website widget and messaging channels such as WhatsApp, so customers get consistent answers everywhere.' },
      { title: 'Voice agents', body: 'Phone agents for routine calls such as opening hours, booking changes and order status, with transfer to your team for anything else.' },
      { title: 'Bookings and CRM actions', body: 'API steps that check availability, create bookings, look up orders and update your CRM, so the conversation ends with the task done.' },
      { title: 'Human handover', body: 'Clear rules for when a person takes over, with the conversation history passed along so the customer never has to repeat themselves.' },
      { title: 'Testing and guardrails', body: 'Test conversations before launch, limits on what the agent may say or promise, and transcript reviews in the first weeks to tighten weak answers.' },
    ],
    fit: {
      heading: 'Voiceflow or a simpler chatbot?',
      intro: 'Not every business needs Voiceflow. We will tell you which fits before you pay for anything.',
      yesTitle: 'Voiceflow fits when',
      yes: [
        'Conversations branch a lot, and you want to see and control every path.',
        'The agent has to take actions through APIs, not just answer questions.',
        'You want one agent across chat and voice.',
        'Several people need to review and edit the agent without code.',
      ],
      noTitle: 'Something simpler fits when',
      no: [
        'You only need FAQ answers on one channel. A ManyChat or WhatsApp flow may be enough, like our clinic chatbot.',
        "Your team already lives in HighLevel. Its Conversation AI may cover the basics.",
        'The AI is one small step inside a bigger process. n8n or Make.com can run it there.',
      ],
      link: isMY
        ? { label: 'See WhatsApp AI automation', href: '/my/whatsapp-automation' }
        : { label: 'See our Make.com page', href: '/uk/tools/make' },
    },
    proof: {
      slugs: isMY ? ['yap-chan-kor', 'genera'] : ['genera', 'yap-chan-kor'],
      label: 'Related builds',
      heading: 'Conversational and lead systems we have shipped',
      intro: 'Our Voiceflow client work is not published as case studies. These builds use other stacks: the clinic chatbot runs on ManyChat and Make.com over a retrieval knowledge base, and the Genera funnel uses Claude to write each welcome message. The same rules apply: grounded answers, fallbacks, and a person in the loop.',
    },
    pricing: pricing(m, 'Voiceflow', 'Your Voiceflow plan and AI model usage are separate and billed to your own accounts.'),
    faqs: [
      {
        q: `How much does a Voiceflow AI agent cost in ${m.place}?`,
        a: `A focused chat agent on one channel starts from ${m.entryPrice} setup plus ${m.entryMonthly} a month. Agents that take actions across your systems, or voice agents, start from ${m.topPrice} setup plus ${m.topMonthly} a month. Voiceflow and AI usage are billed to your own accounts.`,
      },
      isMY
        ? { q: 'Can the agent handle English, Bahasa Malaysia and Mandarin?', a: "Yes. The underlying language models handle all three, including messages that mix them. We test with real phrasing from your past chats and set the agent to reply in the customer's language." }
        : { q: 'Can the agent work on the phone as well as chat?', a: 'Yes. Voiceflow supports voice agents on a phone number, so routine calls are answered the same way as chats, with transfer to your team when needed.' },
      {
        q: 'How do you stop the agent making things up?',
        a: 'We ground answers in your own knowledge base, instruct the agent to say when it does not know, limit what it may promise on price or availability, and review transcripts in the first weeks to fix weak answers.',
      },
      {
        q: 'Can the agent hand over to a person?',
        a: 'Yes. We set rules for when a human takes over, such as complaints, pricing exceptions or low confidence, and pass the full conversation along so the customer does not have to repeat anything.',
      },
      {
        q: 'Do we need our own Voiceflow account?',
        a: "Yes. The workspace is in your company's name, and AI usage runs on your own plan or keys, billed directly with no markup. If we stop working together, the agent stays with you.",
      },
      {
        q: `Can we use an AI agent and meet ${m.privacy}?`,
        a: 'Yes, with care. The agent should tell people they are talking to an AI, collect only the personal data the task needs, and your privacy notice should name the services that process it. We set this up as part of the build.',
      },
    ],
    related: related(m, 'voiceflow'),
  };
}

const BUILDERS: Record<ToolSlug, (m: MarketConfig) => ToolPageContent> = { n8n, make, highlevel, zoho, voiceflow };

export function getToolPage(slug: ToolSlug, market: Market): ToolPageContent {
  return BUILDERS[slug](MARKETS[market]);
}

export function getToolMarket(market: Market) {
  const m = MARKETS[market];
  return { currency: m.currency, country: m.country, setupFrom: m.setupFrom, place: m.place };
}
