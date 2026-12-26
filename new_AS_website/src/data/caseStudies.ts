// Portfolio case studies, told in Autoflow's voice. Every claim traces to the
// client build. No business or ad-performance metric is asserted unless it was
// measured. Shared by /case-studies/[slug] and the proof blocks on money pages.
export const caseStudies: Record<string, any> = {
'yap-chan-kor': {
  seoTitle: 'Cutting Clinic No-Shows by 40%: Yap Chan Kor Case Study',
  tag: 'Connected AI System',
  client: 'Yap Chan Kor',
  country: 'Malaysia',
  headline: '40% fewer no-shows across four clinic branches.',
  resultLine: '40% fewer no-shows in the first two months, worth about RM 14,500 a month in patient visits kept.',
  results: {
    items: [
      { value: '40%', label: 'fewer no-shows in the first two months' },
      { value: 'RM 14,500', label: 'a month in patient visits kept that would otherwise have been no-shows' },
      { value: 'Front desk', label: 'freed from answering booking questions and sending reminders by hand' },
      { value: 'Ad to patient', label: 'every booking traced back to the campaign that paid for it' },
    ],
    note: 'Figures from the clinic’s own records. The 40% compares no-shows before reminders (October 2026) with reminded patients after launch. The monthly value is more cautious: it compares patients who got a WhatsApp reminder with patients who did not, in the same months (November and December 2026), at the clinic’s average visit value of RM 1,070.95.',
  },
  changed: [
    'Patients get answers and book on WhatsApp at any hour, in English, Malay or Chinese, without waiting for the front desk.',
    'Reminders and recovery guides go out on their own, so fewer patients forget or skip their appointment.',
    'Every booking is tagged to the ad that brought the patient in, so the owner can see which campaigns pay and which waste money.',
    'The AI suggests ad changes, but nothing touches the live ad budget without approval.',
    'All four branches work from one clinic system the clinic owns, instead of renting software it could not change.',
  ],
  quote: {
    text: 'Our AI assistant handles bookings, answers treatment questions, and sends reminders. Reduced no-shows by 40% and freed up front desk staff completely.',
    name: 'YT Yap',
    role: 'Owner, Yap Chan Kor',
  },
  summary:
    'A four-branch pain-treatment clinic ran its ads, its patient chats, and its clinic operations in three separate places, with no line from ad spend to a booked patient. Autoflow built the connected system: an AI marketing dashboard, an AI WhatsApp chatbot, and a clinic CRM that share one attribution spine.',
  role:
    'Autoflow Solutions designed and built the full system end to end: discovery, architecture, all three applications, the automation layer that connects them, migration off the clinic’s old software, and deployment.',
  scope: ['3-part AI system', '4 branches', 'EN / MS / ZH', 'Ads-to-CRM attribution'],
  stack: ['Next.js + Modal (dashboard)', 'ManyChat + Make.com (bot)', 'React + Supabase (CRM)', 'Python (e-invoicing)'],
  system: {
    caption: 'Campaigns bring patients in. The chatbot books them. The CRM records what happens, tagged back to the campaign that paid for it.',
    nodes: [
      { label: 'AI Marketing Dashboard', sub: 'AdsPulse: Google + Meta in one place, an AI planner, and a guardrailed executor.' },
      { label: 'AI WhatsApp Chatbot', sub: 'ManyChat + Make.com over a retrieval knowledge base. Answers, captures, books.' },
      { label: 'Clinic CRM', sub: 'Supabase PWA: patient records, clinical capture, invoicing, reporting.' },
    ],
  },
  challenge: [
    'Yap Chan Kor is a Malaysian pain-treatment clinic chain across four branches (Ampang, Old Klang Road, Shah Alam, Subang Jaya), serving patients in English, Malay, and Chinese.',
    'Three things ran in three separate places. Ad spend lived in Google and Meta. Patient conversations lived in WhatsApp. Clinic operations lived in an off-the-shelf system the clinic could not shape. Nothing connected them, so no one could draw a line from a ringgit of ad spend to a booked, paying patient.',
  ],
  constraints: [
    'The build had to connect three tools that normally never talk: two ad platforms, a WhatsApp bot, and a clinic database.',
    'It is the system of record for both care and money across four branches, so reliability came before features.',
    'Patients speak three languages, so the bot, the CRM, and the patient guides all had to work in English, Malay, and Chinese.',
    'An AI touching live ad accounts and patient data needed hard guardrails, not blind trust.',
  ],
  decisions: [
    {
      h: 'One attribution spine across all three tools',
      p: 'We tied every step together. An ad click carries its campaign tags into the WhatsApp chat, the chatbot books the patient, and the booking lands in the CRM still tagged to the campaign that paid for it. For the first time the clinic can see which ad produced which patient.',
    },
    {
      h: 'The chatbot touches the CRM only through a locked-down contract',
      p: 'The bot reads and writes patient data through a small set of server-side functions, never the database directly. A returning-patient lookup needs both phone and full name and never echoes stored details back, so the chat cannot be used to fish for who is a patient.',
    },
    {
      h: 'A guardrail layer between the AI and the live ad accounts',
      p: 'The dashboard’s AI proposes changes, but every recommendation is graded eligible, manual-only, or suppressed before anything reaches the live Google or Meta account. Entity IDs are validated and changes can be rolled back, so the AI can optimise without spending money by mistake.',
    },
  ],
  deliverables: [
    'AI marketing dashboard (AdsPulse): Google and Meta ads in one place, an AI planner that ranks optimisations, and a guardrailed executor that applies approved changes through the ad APIs.',
    'AI WhatsApp chatbot (ManyChat + Make.com) backed by a retrieval knowledge base: answers pain-condition questions, captures and attributes ad leads, looks up returning patients, and books, reschedules, or cancels appointments.',
    'Clinic CRM (Supabase PWA) replacing the old system across four branches: patient records, scheduling, clinical session capture with pain scores and a body diagram, invoicing, and reporting.',
    'Multilingual marketing website (Next.js) in English, Malay, and Chinese, with dedicated ad landing pages.',
    'Malaysia LHDN e-invoicing service and a full data migration off the incumbent clinic system.',
    'Trilingual new-patient recovery guides, delivered automatically by the chatbot after a patient’s first plan.',
  ],
  evidence: [
    {
      src: '/case-studies/yap-chan-kor/dashboard-overview.png',
      alt: 'The AdsPulse marketing dashboard overview: unified spend, blended CPA, conversions, and an AI alert.',
      caption:
        'The marketing dashboard (AdsPulse) pulls Google and Meta into one command centre. The image shows the live account overview: unified spend, blended CPA, conversions, and an AI alert flagging campaigns that need attention.',
      wide: true,
    },
    {
      src: '/case-studies/yap-chan-kor/dashboard-recommendations.png',
      alt: 'The recommendations engine grading AI suggestions, several marked manual required.',
      caption:
        'The AI proposes changes, but a guardrail decides what is safe. The image shows the recommendations engine grading each action, with several marked "manual required" rather than applied automatically.',
      wide: true,
    },
    {
      src: '/case-studies/yap-chan-kor/agent-make-scenario.png',
      alt: 'The Make.com scenario canvas for the YCK WhatsApp chatbot, wired to ManyChat and the CRM.',
      caption:
        'The WhatsApp chatbot runs on a Make.com scenario wired into ManyChat and the CRM. The image shows the live automation: the router and modules that answer questions, capture leads, and write bookings back to the clinic database.',
      wide: true,
    },
    {
      src: '/case-studies/yap-chan-kor/crm-today.png',
      alt: 'The clinic CRM daily view on a phone: appointments, arrivals, collections, and sessions needing documentation.',
      caption:
        'The clinic CRM, installed as an app on staff phones. The image shows the daily view: appointments, arrivals, collections, and sessions still needing documentation, across all four branches.',
      portrait: true,
    },
    {
      src: '/case-studies/yap-chan-kor/crm-patient.png',
      alt: 'A CRM patient profile showing condition, sessions remaining, outstanding balance, and booking actions.',
      caption:
        'One patient record holds care and money together. The image shows a patient profile with condition, sessions remaining, outstanding balance, and booking, on a test record.',
      portrait: true,
    },
    {
      src: '/case-studies/yap-chan-kor/crm-attribution.png',
      alt: 'The CRM campaign report grouping leads and attendance by originating source and campaign.',
      caption:
        'The attribution spine made visible. The image shows the CRM’s campaign report: leads and attendance grouped by the originating source and campaign, so ad spend ties back to real patients.',
      portrait: true,
    },
  ],
},

'raci-kenya': {
  seoTitle: 'Car Rental Booking System: 233 Bookings Taken Online',
  tag: 'Operations Platform',
  client: 'Rent A Car in Kenya',
  country: 'Kenya',
  headline: '233 bookings taken online, and the whole fleet run from one system.',
  resultLine: '233 bookings taken online in five languages, by card or M-Pesa, and the owner gets daily ops and weekly finance numbers without asking.',
  results: {
    items: [
      { value: '233', label: 'bookings taken online through the new booking site' },
    ],
    note: 'Figure reported by the business.',
  },
  changed: [
    'Overseas tourists book and pay in their own language, by international card or M-Pesa.',
    'A booking is only marked paid when the money has actually landed, and the invoice drafts itself.',
    'Prices cannot be changed at checkout, so every booking is paid at the real price.',
    'The owner gets a daily operations digest and a weekly finance brief without pulling a report.',
    'Every vehicle’s servicing and defects are logged and assigned, not remembered.',
  ],
  summary:
    'A Nairobi safari 4x4 hire business needed to take bookings and payments from international tourists and run the whole operation behind them. Autoflow built the multilingual booking site and the back-office platform on one shared backend.',
  role:
    'Autoflow Solutions built this end to end: architecture, the full-stack build across both apps, the payments integration, and the security hardening.',
  scope: ['Booking site + back office', '5 languages', 'M-Pesa + card', 'Quote to invoice'],
  stack: ['React + Vite (PWA)', 'Supabase / Postgres', 'Pesapal (M-Pesa + card)', 'Edge functions'],
  challenge: [
    'Rent A Car in Kenya rents self-drive and chauffeur-driven 4x4s for safaris out of Nairobi and Nanyuki, mostly to international tourists planning a trip from abroad.',
    'They needed two things at once: a customer-facing site that could take booking requests and payments in the way overseas visitors and local customers actually pay, and an internal system to run the whole operation behind it, from quote to booking to payment to invoice to vehicle maintenance.',
  ],
  constraints: [
    'Customers pay from two worlds: international cards from abroad and M-Pesa locally. Payments had to cover both.',
    'Prices are money. The system had to be safe against a customer tampering with a total in the browser.',
    'Inbound tourists arrive in several languages, so the booking site is built in five: English, French, German, Spanish, and Italian.',
    'A small team runs the fleet day to day, so the back office had to cover the full lifecycle rather than just bookings.',
  ],
  decisions: [
    {
      h: 'Take payment the way Kenya actually pays',
      p: 'Bookings run on Pesapal, covering both local M-Pesa and international cards. Payment is confirmed server-to-server through a webhook, so a booking only flips to paid when the money has truly landed, and an invoice drafts itself the moment it is paid in full.',
    },
    {
      h: 'Never trust a price from the browser',
      p: 'Every quote and booking total is recomputed on the server before payment, so a customer cannot edit a total client-side and pay less than the real price. This was a deliberate security decision, enforced through the whole payment flow.',
    },
    {
      h: 'Build the back office that keeps a fleet on the road',
      p: 'Not just bookings, but the full lifecycle: quotes, VAT invoicing, per-vehicle records, maintenance and defect (snag) tracking, plus an automated daily operations digest and weekly finance brief so the owner sees the numbers without pulling them.',
    },
  ],
  deliverables: [
    'Five-language customer booking site: booking requests, status lookup, my-bookings, payment return, tour packages, group inquiries, and a blog.',
    'Back-office operations app: bookings, fleet and vehicle records, a quotation calculator, VAT invoicing, pricing admin, maintenance, defect (snag) tracking, and reporting.',
    'Pesapal payments (M-Pesa and card) with server-to-server confirmation and an invoice drafted automatically once a booking is paid in full.',
    'Automated daily operations and weekly finance emails, plus calendar and review syncing and web-push notifications.',
    'Role-based access with server-side user provisioning.',
  ],
  evidence: [
    {
      src: '/case-studies/raci-kenya/landing-hero.png',
      alt: 'The Rent A Car in Kenya landing hero with a check-availability call to action.',
      caption:
        'The customer booking site. The image shows the live landing hero, where a visitor checks availability and starts a booking in one of five languages.',
      wide: true,
    },
    {
      src: '/case-studies/raci-kenya/booking-wizard.png',
      alt: 'The multi-step booking request with a live price summary and deposit split.',
      caption:
        'The booking request flow. The image shows the multi-step request with a live price summary and deposit split, and the note that sub-48h requests skip Pesapal checkout and are handled by staff.',
      wide: true,
    },
    {
      src: '/case-studies/raci-kenya/admin-dashboard.png',
      alt: 'The back-office dashboard showing fleet status across two branches.',
      caption:
        'The back office, opened to the fleet. The image shows the ops dashboard: total, available, on-hire, and grounded vehicles, split across the Nairobi and Nanyuki branches.',
      wide: true,
    },
    {
      src: '/case-studies/raci-kenya/snags.png',
      alt: 'The snags board tracking vehicle defects by severity.',
      caption:
        'Every defect is tracked, not remembered. The image shows the snags board for one vehicle, each issue graded by severity with assign and resolve actions.',
      wide: true,
    },
    {
      src: '/case-studies/raci-kenya/maintenance.png',
      alt: 'The maintenance log for one vehicle with mileage and work performed.',
      caption:
        'Service history per vehicle. The image shows the maintenance log for one car: current mileage, last service, and the work performed.',
      wide: true,
    },
    {
      src: '/case-studies/raci-kenya/reports.png',
      alt: 'Scheduled daily operations digest and weekly finance brief settings.',
      caption:
        'The reporting runs itself. The image shows the scheduled daily operations digest and weekly finance brief, delivered to the team on a set schedule.',
      wide: true,
    },
  ],
},

'stem-agro': {
  seoTitle: 'Farm Pest and Disease Dashboard: STEM Agro Case Study',
  tag: 'Farm Intelligence',
  client: 'STEM Agro',
  country: 'Agri-tech',
  headline: 'Turning fragmented farm data into pest and disease decisions a manager can trust.',
  resultLine: 'Spreadsheets, WhatsApp photos and PDFs turned into one view that shows a farm manager where the pests are and what to do next.',
  outcomes: [
    'Scouts record every trap in the greenhouse, even with no signal, and no reading gets lost.',
    'Pests are counted automatically, and any doubtful count is checked by a person before a manager sees it.',
    'Managers see where the problem is, down to the greenhouse line, with a clear next step and the evidence behind it.',
    'The numbers come from fixed rules, never an AI guess, so a manager is not pointed at the wrong spray.',
  ],
  outcomesNote: 'The field app and data foundation are delivered and accepted by the client. The decision layer is now in its live pilot.',
  summary:
    'STEM Agro’s farm data lived in spreadsheets, WhatsApp, and PDFs. Autoflow built the platform that runs the whole decision loop: scouts capture in the greenhouse, deterministic code counts the pests, and farm managers get heatmaps, an explainable Farm Health Score, agronomy interpretation, and clear next-step recommendations. The AI assembles the report; it never invents the numbers. The foundation and field app are delivered and client-accepted, with the intelligence layer going into its live pilot.',
  role:
    'Autoflow Solutions built the platform end to end: architecture, the offline scout app, the computer-vision counting pipeline with human review, the multi-tenant backend on Google Cloud, and the farm-manager intelligence dashboards.',
  scope: ['Capture to recommend', 'CV + human review', 'Multi-tenant', 'M1 + M2 accepted'],
  stack: ['React + Vite (PWA)', 'FastAPI + Python CV', 'Cloud SQL + PostGIS', 'Google Cloud Run'],
  system: {
    caption: 'The AI assembles the report from verified numbers. It never invents the figures, so a manager can act on it rather than second-guess it.',
    nodes: [
      { label: 'Capture', sub: 'Offline scout app: QR scan, one photo, full observations, GPS.' },
      { label: 'Count + review', sub: 'Deterministic CV counts pests; low-confidence goes to human review.' },
      { label: 'Score + map', sub: 'Heatmaps, trends, and an explainable Farm Health Score, down to the line.' },
      { label: 'Interpret + recommend', sub: 'Agronomy interpretation and clear next-step actions, with the evidence.' },
    ],
  },
  challenge: [
    'STEM Agro is building a farm-intelligence platform for commercial greenhouse growers. The data that should drive agronomy decisions, sticky-trap pest counts, scout observations, soil and sap readings, Brix, EC and pH, today lives scattered across Excel, WhatsApp, and PDFs.',
    'A farm manager carries every call alone, with no reliable second opinion. The job was to run the full loop on real farms, capture, count, validate, map, score, and recommend, so the manager acts on objective numbers instead of a hunch, and never on an AI’s guess.',
  ],
  constraints: [
    'Scouts work in greenhouses where connectivity is poor or absent, so capture has to work fully offline and never lose a reading.',
    'A wrong count leads to a wrong spray, so the numbers had to be trustworthy, not an AI’s best guess.',
    'It is multi-tenant from day one, built to scale from the pilot farms to hundreds without a redesign.',
    'Managers needed interpretation, not just storage: what a reading means and what to do next.',
  ],
  decisions: [
    {
      h: 'A data engine that does not guess',
      p: 'The counts, scores, and trends are produced by deterministic Python, which gives the same answer every time. The AI is only the orchestrator that assembles the report from those verified numbers. It never invents a figure, so a manager is never quietly pointed at the wrong spray.',
    },
    {
      h: 'Low-confidence counts go to a human, not a manager',
      p: 'Every trap photo gets a pest count with a confidence score. Anything below the threshold routes to an AI Review Centre where a person confirms it before it reaches a farm manager, and that correction feeds back into the model.',
    },
    {
      h: 'Model the farm as a digital twin, isolated per tenant',
      p: 'Every trap, reading, and score is tied to its exact place: farm, site, greenhouse, bay, side, and line, down to the crop, in a spatial database. Row-level security means a user physically cannot query another farm’s data.',
    },
  ],
  deliverables: [
    'An offline-first scout app: QR scan to the exact trap, single-photo capture, structured observations (pest and disease, severity, life stage, beneficials, GPS), with a durable sync queue that never loses or double-uploads a capture.',
    'A computer-vision counting pipeline (thrips, whitefly, aphid) with confidence scoring, and an AI Review Centre where low-confidence counts are confirmed by a human.',
    'A farm-manager dashboard: layered per-pest and per-disease heatmaps you can zoom from farm to bay and line, trends, and an explainable Farm Health Score that drills down to the greenhouse driving it.',
    'An agronomy-interpretation layer: it reads the lab’s DRIS report and computes sap nutrient balance, root-zone EC and pH against target ranges, and crop-physiology scores, on agronomist-signed-off norms.',
    'A recommendation engine (issue, location, likely cause, risk, next action, with the evidence) and automated alerts: a daily review digest for the admin, and a high-pressure brief to the manager carrying the day’s Farm Health Score.',
    'A multi-tenant FastAPI backend on Google Cloud, isolated per farm with row-level security.',
  ],
  evidence: [
    {
      src: '/case-studies/stem-agro/site-hero.png',
      alt: 'The STEM Agro platform landing page.',
      caption:
        'The public platform site. The image shows the STEM Agro landing, where a farm registers and logs in.',
      wide: true,
    },
    {
      src: '/case-studies/stem-agro/solution-modules.png',
      alt: 'The platform overview showing six integrated intelligence modules.',
      caption:
        'One platform, six intelligence modules. The image shows the offer laid out: sticky-trap, scout, pest and agronomy intelligence, an executive dashboard, and an AI recommendation engine.',
      wide: true,
    },
    {
      src: '/case-studies/stem-agro/scout-rounds-synced.png',
      alt: 'The scout app showing assigned rounds with a capture-status banner reading all saved work is synced.',
      caption:
        'The scout app, designed around trust in sync. The image shows the assigned-rounds screen with the capture-status banner confirming all saved work is synced, so the scout always knows nothing is stuck.',
      portrait: true,
    },
    {
      src: '/case-studies/stem-agro/trap-capture.png',
      alt: 'The single-photo trap capture screen with a framing guide over a yellow sticky trap.',
      caption:
        'Field capture kept to one deliberate photo. The image shows the capture screen with a framing guide over a sticky trap and a usable-quality check before the photo is accepted.',
      portrait: true,
    },
    {
      src: '/case-studies/stem-agro/scouting-console.png',
      alt: 'The agronomy console showing scouting rounds on production data.',
      caption:
        'The agronomy console, on production data. The image shows scouting rounds assigned to a scout, each snapshotted for reliable offline work and an audit trail.',
      wide: true,
    },
    {
      src: '/case-studies/stem-agro/vision-benchmark.png',
      alt: 'The vision benchmark screen listing seven monitored pests for expert confirmation.',
      caption:
        'The counting foundation, kept honest. The image shows the vision benchmark, where an expert confirms what each of the seven monitored pests looks like on a card before any AI count is trusted.',
      wide: true,
    },
  ],
},

'genera': {
  seoTitle: 'Automated Demo Follow-Up: 48 Trial Sign-Ups in 3 Months',
  tag: 'Growth Automation',
  client: 'Genera Software',
  country: 'United Kingdom',
  headline: '48 trial sign-ups in three months, without anyone having to chase.',
  resultLine: '48 businesses started a trial in the first three months, with every demo request followed up on its own.',
  results: {
    items: [
      { value: '48', label: 'businesses started a trial in the first three months' },
    ],
    note: 'Trial sign-ups reported by Genera for the first three months.',
  },
  changed: [
    'No demo request is missed: every enquiry gets a personal welcome and a booking link the moment it arrives.',
    'Follow-up runs itself and stops the moment someone signs up, so nobody is chased for something they already did.',
    'Trial users get setup help matched to how their business runs, and a nudge only when a step is still missing.',
    'Every "not now" is logged with its reason, so the team can see what stops people buying.',
  ],
  summary:
    'Genera had a working product for UK dog-care businesses and no engine around it to turn a website visitor into an active, paying user. Autoflow built the full path on the tools Genera already used, Make.com, Brevo, and Cal.com: demo request, booked call, trial, and a 31-day onboarding that reacts to what each business actually does in the app.',
  role:
    'Autoflow Solutions designed and built the funnel end to end: the journey and CRM design, every Make.com scenario, the Brevo pipeline, segmentation, and email journeys, the 15-email onboarding sequence, and the product-event spec Genera’s developer built against.',
  scope: ['Demo to trial', '10 Make scenarios', '15-email onboarding', 'Product-event triggers'],
  stack: ['Make.com (orchestration)', 'Brevo (CRM + journeys)', 'Cal.com (booking)', 'Claude API (welcome copy)'],
  system: {
    caption: 'Every follow-up checks first. The moment someone registers, they drop out of the chase and into onboarding, so nobody gets nagged about something they have already done.',
    nodes: [
      { label: 'Capture', sub: 'Website form into Brevo: contact, segment flags, a pipeline deal, and a personalised welcome.' },
      { label: 'Book + follow up', sub: 'Cal.com bookings move the deal. Non-bookers get one reminder, then Day 3 and Day 7 emails.' },
      { label: 'Demo to trial', sub: 'One click from the team after the call decides the path: trial invite, personal follow-up, or a polite exit.' },
      { label: 'Onboard + react', sub: '15 emails over 31 days, matched to how the business runs and adjusted to what the user does in the app.' },
    ],
  },
  challenge: [
    'Genera is UK software for dog daycares, dog walkers, groomers, and boarders: bookings, customer records, invoicing, and payments in one place. It is founder-led, with a small team.',
    'The product worked. What was missing was everything around it. Without a system, every step depended on someone remembering: spotting a new demo request, chasing a prospect who never booked, deciding what happens after a call, and checking in on a trial user before they quietly went cold.',
  ],
  constraints: [
    'A small, founder-led team, so the funnel had to run on its own and pull a person in only where a human call beats an email.',
    'Genera’s customers run very different businesses. A solo walker who does collections needs different setup help from a daycare with staff, so one generic sequence would miss most of them.',
    'Automated follow-up is only friendly when it is right. Chasing someone who has already signed up costs more trust than it wins.',
    'Built on the tools Genera already pays for, within the limits of their existing Brevo plan, with no new platform to adopt.',
  ],
  decisions: [
    {
      h: 'Segment at the form, not after',
      p: 'The application form asks the questions that shape everything later: team or solo, whether they do collections, and which services they offer. Make turns the answers into flags on the Brevo contact, so every email after that, from the welcome to the setup guide, is picked for how that business actually runs. Four setup paths, one sequence to maintain.',
    },
    {
      h: 'Track what users do, not what they say',
      p: 'Genera’s app sends four product events to a Make webhook: payments connected, first customer added, first booking taken, and branding finished. Each one sets a flag in Brevo, and the onboarding reacts. No payments by day six triggers a payments nudge, no bookings by day ten triggers a first-booking push, and the end-of-trial checklist only lists what is still left to do.',
    },
    {
      h: 'One click hands the call outcome back to the system',
      p: 'When a demo call ends, the host gets an email with a Yes and a No button. Yes starts a timed trial path: if the prospect has not registered two days after the call, they get their trial link; at seven days the team gets an alert to follow up personally; at fourteen days the contact moves to a "not now" list. No waits fifteen minutes in case they sign up straight after the call, then sends a short, no-hard-feelings email with six one-click reasons (price, timing, a missing feature, happy with their current system, a team decision, something else). Each click is logged to a Google Sheet, so Genera can see what actually stops people, and the contact is parked for one check-in about three months later.',
    },
    {
      h: 'Register anywhere and the chasing stops',
      p: 'A prospect can register on the call, from any email, or straight from the website. Every timed step checks registration before it sends, so the moment someone signs up they leave the demo journey and start onboarding, and nobody who has already said yes gets another reminder.',
    },
    {
      h: 'Failure paths designed in, not discovered later',
      p: 'The AI-written welcome paragraph has a fallback, so the email still goes out if the model call fails. The 24-hour reminder deletes its own record once sent, so a prospect gets one reminder, never five. Someone who requests a demo twice gets a "good to hear from you again" email with their answers updated, instead of a silent error.',
    },
  ],
  deliverables: [
    'Application intake: the website form creates the Brevo contact with its segment flags and a deal on a seven-stage sales pipeline, then sends a welcome email with a paragraph written by Claude from the prospect’s own biggest challenge and a pre-filled booking link.',
    'Booking follow-up: a Cal.com booking updates the contact and the deal and stops the reminders. Prospects who have not booked get one 24-hour reminder, then Day 3 and Day 7 emails, then move to a longer-term list.',
    'A post-call decision layer: a one-click Yes/No email to the host when a demo ends. Yes: trial link at two days, a personal-follow-up alert to the team at seven days, and a move to "not now" at fourteen days if the prospect still has not registered. No: a polite exit email after fifteen minutes with six one-click reasons, each logged to a Google Sheet.',
    'Trial registration: sign-ups from the Genera app land in Brevo, start onboarding, and stamp a 30-day trial end date that the emails count down to.',
    'A 15-email, 31-day onboarding sequence split into four setup paths (team or solo, with or without collections), each opening with its matching setup guide attached.',
    'Product-event tracking: four in-app actions feed Brevo and drive payment and first-booking rescue emails, plus an end-of-trial checklist that only shows what is left.',
    'A long-term "not now" path: one check-in about three months later for anyone who was not ready yet.',
  ],
  evidence: [
    {
      src: '/case-studies/genera/make-intake.png',
      alt: 'The Make.com intake scenario: form webhook, Brevo contact check, a router for new and returning requests, Claude, email, and pipeline steps.',
      caption:
        'Every application is handled the moment it arrives. The image shows the live Make.com intake scenario: Brevo checks whether the person is new, returning requests get their own reply, and new ones get a contact, a Claude-written welcome, a tracking record, and a pipeline deal, with fallbacks if the AI or Brevo step fails.',
      wide: true,
    },
    {
      src: '/case-studies/genera/brevo-nurture.png',
      alt: 'The Brevo Day 3 and Day 7 nurture automation, with a check before each email that exits anyone who has started onboarding.',
      caption:
        'Prospects who have not booked get followed up, and anyone who has already started gets left alone. The image shows the Day 3 and Day 7 nurture in Brevo: before each email, a split checks whether the person has started onboarding and exits them if so. Everyone else gets a real customer story on Day 3 and an easy way back in on Day 7.',
      wide: true,
    },
    {
      src: '/case-studies/genera/make-call-outcome.png',
      alt: 'The Make.com scenario behind the post-call Yes and No buttons, with a yes branch and a timed no branch.',
      caption:
        'One click from the team after a demo call drives what happens next. The image shows the Make.com scenario behind the Yes and No buttons. Yes records the outcome and starts the trial path. No records it, waits, checks the prospect still has not registered, then sends a feedback request and moves them to the "not now" list.',
      wide: true,
    },
    {
      src: '/case-studies/genera/brevo-onboarding.png',
      alt: 'The Brevo 15-email onboarding automation splitting by team or solo, then by collections, into four setup paths.',
      caption:
        'One onboarding automation, four setup paths. The image shows the start of the 15-email sequence in Brevo: a webhook stamps the trial end date, two splits sort the business by team or solo and by collections, each path gets its own setup guide, and all four then join one shared run of emails.',
      wide: true,
    },
    {
      src: '/case-studies/genera/make-product-events.png',
      alt: 'The Make.com scenario receiving Genera product events and routing them to four Brevo contact updates.',
      caption:
        'What a user does in the app is fed straight into the email system. The image shows the Make.com scenario that receives Genera’s product events, confirms receipt, and routes each one to its flag on the Brevo contact: payment connected, first booking, first customer, and branding done.',
      wide: true,
    },
    {
      src: '/case-studies/genera/brevo-adaptive.png',
      alt: 'The Brevo missing-payment automation: wait six days, then exit if payments are connected or send a nudge if not.',
      caption:
        'The onboarding reacts to what has not happened yet. The image shows the missing-payment follow-up in Brevo: six days in, anyone who has connected payments exits quietly, and everyone else gets a short nudge on choosing how owners pay them.',
      wide: true,
    },
  ],
},

'accounting-back-office': {
  seoTitle: 'Accounting Firm Automation: 60% Fewer Manual Tasks',
  tag: 'Back-Office Automation',
  client: 'Studio Giovanni Carnevale',
  country: 'Italy',
  headline: 'Two people’s worth of manual typing gone. Zero late tax reminders.',
  resultLine: '60% fewer manual tasks, 2 fewer people needed, 35% fewer errors and zero late tax reminders.',
  changed: [
    'Tax forms, receipts and bank statements are read and typed in automatically, then checked so nothing is entered twice.',
    'Staff only approve or reject. Filing into the right folder happens on its own.',
    'Each client gets one reminder email with the total already added up and the forms attached, 10 days, under 10 days and 1 day before the deadline.',
    'If something is missing, such as a client email address, a person is told before the deadline passes.',
    'It all runs in the Google Sheets and Drive folders the practice already used. No new software to learn.',
  ],
  quote: {
    text: 'AI now handles invoice processing, data entry, and compliance checks automatically. We\'ve cut manual tasks by 60% and can focus on strategic advisory work.',
    name: 'Giovanni Carnevale',
    role: 'Founder, Studio Giovanni Carnevale',
  },
  summary:
    'An Italian accounting practice spent its days keying tax forms, receipts, and bank statements by hand and chasing clients before payment deadlines. Autoflow built the back office that does it instead: documents are read and checked automatically, logged to the practice’s sheets, filed in Drive, and every client gets their tax payment reminder, with the right amount and form attached, on time.',
  role:
    'Autoflow Solutions designed and built the full set of automations: the document-reading pipelines, the approval and filing flow, the scheduled client reminders, and the conversions into the formats the practice’s accounting tools need.',
  scope: ['Tax-form pipeline', 'Client reminders', 'VAT receipts', 'Statements to CSV'],
  stack: ['Make.com (orchestration)', 'PDF.co (document parsing)', 'OpenAI + Gemini (extraction)', 'Google Sheets + Drive'],
  system: {
    caption: 'People approve and handle exceptions. Everything repetitive, the reading, the typing, the filing, and the reminding, runs on its own.',
    nodes: [
      { label: 'Read', sub: 'Tax forms, receipts, and statements are parsed and the figures extracted by AI.' },
      { label: 'Record', sub: 'Data lands in the practice’s Google Sheets, checked against what is already there.' },
      { label: 'Approve + file', sub: 'Staff mark each form approved or rejected; the PDF moves to the right Drive folder.' },
      { label: 'Remind', sub: 'Clients get the amount due and their forms by email at 10 days, under 10 days, and 1 day.' },
    ],
  },
  challenge: [
    'The practice handles tax payments, VAT, and bookkeeping for companies and individuals. A large share of that work is the same steps on repeat: open a PDF, find the figures, type them into a sheet, file the document, and email the client before the deadline.',
    'Done by hand, it kept two people busy, and every manual step was a chance to mistype an amount or send a reminder late. With tax payments, a late or wrong reminder is not a small slip: it lands on the client.',
  ],
  constraints: [
    'Italian F24 tax forms come in more than one layout and belong to either a company or a person, so the extraction had to tell them apart rather than assume one format.',
    'Amounts sent to clients had to be exactly right, including when one client has several forms due on the same date.',
    'The practice already worked in Google Sheets and Drive, so the build had to fit their existing files and folders rather than move them to a new system.',
    'A person still decides what is approved. The automation does the work around that decision, not the decision itself.',
  ],
  decisions: [
    {
      h: 'Teach the extraction the real document, not a generic one',
      p: 'Each F24 is first sorted by layout, one page or two, and then by who it belongs to, a company or a person. Each combination has its own extraction prompt written around Italian tax-form structure, and the result is checked against the sheet first so the same form is never recorded twice.',
    },
    {
      h: 'One reminder per client, with the total already worked out',
      p: 'When a client has several forms due on the same date, the reminder adds them up, formats the total, and attaches every PDF to a single email. Reminders go out on a fixed schedule at 10 days, under 10 days, and 1 day before the deadline, and each send is recorded so nothing goes twice.',
    },
    {
      h: 'Missing data stops the line and tells someone',
      p: 'If a client has no email address on file, the reminder does not fail silently. The practice’s admin gets an alert naming the form and the deadline, so a person can step in before the date passes.',
    },
  ],
  deliverables: [
    'F24 tax-form pipeline: PDFs are read with PDF.co, the taxpayer, amounts, and due date extracted with OpenAI, checked for duplicates, logged to Google Sheets, and handed on to a Google Apps Script step.',
    'An approve-or-reject flow: marking a form in the sheet moves the PDF to the matching Drive folder and updates its record.',
    'Scheduled client reminders at 10 days, under 10 days, and 1 day before each payment date, with the total due and the forms attached, and an admin alert when a client email is missing.',
    'VAT receipt processing for two client businesses: receipts dropped in Drive are read, sorted, and logged for VAT automatically.',
    'Bank statements to CSV: statement PDFs are read with Gemini and converted into clean CSV files ready for import.',
    'Document conversions: Meta ad invoices turned into XML, and a scanner that reads case documents with OCR (optical character recognition) and logs their type.',
  ],
  // Client-reported outcomes, supplied by Andrea from the practice.
  results: {
    items: [
      { value: '60%', label: 'fewer manual tasks' },
      { value: '2 fewer', label: 'people needed (an admin and a clerk) for work the team used to do by hand' },
      { value: '35%', label: 'fewer errors, with no mistakes in reminder sends or tax amounts' },
      { value: '0', label: 'late reminders to clients' },
    ],
    note: 'Figures reported by the practice after the system replaced its manual process.',
  },
  evidence: [
    {
      src: '/case-studies/accounting-back-office/f24-extraction.png',
      alt: 'The Make.com F24 extraction scenario, splitting by one-page or two-page forms and then by company or person.',
      caption:
        'Every F24 is read the way it is actually laid out. The image shows the Make.com extraction scenario: a duplicate check first, then a split by one-page or two-page form, then by company or person, each with its own AI extraction before the data is logged to the sheet.',
      wide: true,
    },
    {
      src: '/case-studies/accounting-back-office/f24-tracking-sheet.png',
      alt: 'The F24 tracking sheet with due dates, amounts, approval status, and sent-email ticks. Client details are hidden.',
      caption:
        'The practice works from one sheet the automation fills in. The image shows the F24 tracking sheet: due date, amount, approval status, and a tick once the client email has gone out. Client names, tax codes, and notes are hidden.',
      wide: true,
    },
    {
      src: '/case-studies/accounting-back-office/f24-reminders.png',
      alt: 'The Make.com reminder scenario that totals amounts per client, attaches the forms, and emails the client or alerts the admin.',
      caption:
        'One reminder per client, with the sum already done. The image shows the scheduled reminder scenario: it finds forms due, adds up each client’s total, attaches every PDF, emails one or two client addresses, records the send, and alerts the admin if an address is missing.',
      wide: true,
    },
    {
      src: '/case-studies/accounting-back-office/vat-receipts.png',
      alt: 'The Make.com VAT receipts scenario: Drive folder watch, PDF conversion, AI extraction, filing, and Google Sheets logging.',
      caption:
        'Receipts for VAT log themselves. The image shows the scenario for one client business: new receipts in Drive are converted, read by AI, filed into the right monthly folder, and added to that month’s sheet, with retries if a step fails.',
      wide: true,
    },
    {
      src: '/case-studies/accounting-back-office/bank-statement-csv.png',
      alt: 'The Make.com bank statement scenario converting a PDF statement into a CSV file in Drive.',
      caption:
        'Bank statements become import-ready files. The image shows the scenario that splits a statement PDF, has Gemini extract the transactions, cleans them with code, and saves a CSV back to Drive.',
      wide: true,
    },
  ],
},
'compressor-diagnostics': {
  seoTitle: 'Compressor Valve-Leak Detection in Under 2 Minutes',
  tag: 'Industrial AI Diagnostics',
  client: 'Condition monitoring team',
  country: 'USA',
  headline: 'Valve-leak checks cut from hours to under 2 minutes per machine.',
  resultLine: 'Compressor valve-leak checks cut from 2 to 4 hours of expert time to under 2 minutes per machine, with 93% of known leaks found.',
  changed: [
    'Engineers upload the field data they already collect, and the platform flags likely leaking valves in under two minutes.',
    'Every flag comes with the waveforms behind it, so an engineer checks a finding in minutes instead of reading every channel by eye.',
    'The aim is to catch a leaking valve early, before one repair turns into a multi-valve rebuild or an unplanned shutdown.',
    'It gets more accurate as engineers label more of their own data.',
  ],
  summary:
    'Condition monitoring engineers spent two to four hours per compressor reading Windrock waveforms by hand to spot leaking valves. Autoflow built a web platform that reads the field data, including Windrock\'s undocumented binary format, and flags valve leaks automatically. It detected 93% of known leak cases and returns a result in under two minutes.',
  role:
    'Autoflow Solutions designed and built the platform end to end: the parsers for Windrock XML and WRPM binary files, the physics-based detection engine, the interactive waveform views, the machine-learning training pipeline, and the documentation.',
  scope: ['Windrock XML + WRPM ingestion', 'Valve-leak detection', '93% on known leaks', 'Under 2 min per machine'],
  stack: ['Python + Streamlit', 'Plotly (waveform views)', 'XGBoost + Random Forest', 'Turso (sessions)'],
  system: {
    caption: 'Engineers upload what they already collect in the field. The platform reads it, flags likely leaks, and shows the waveforms behind every finding so a person can verify it.',
    nodes: [
      { label: 'Ingest', sub: 'Windrock XML sets and WRPM binary archives, detected and parsed automatically.' },
      { label: 'Detect', sub: 'Physics-based rules on acoustic emission amplitude score each valve for leak probability.' },
      { label: 'Verify', sub: 'Interactive pressure and acoustic waveforms so engineers can check every flag.' },
      { label: 'Improve', sub: 'A labelling app and 28-feature ML pipeline that sharpen detection as data grows.' },
    ],
  },
  challenge: [
    'Reciprocating compressors run natural gas and petrochemical operations, and a leaking valve that goes unnoticed can turn a single repair into a multi-valve rebuild or an unplanned shutdown. Engineers collect data with Windrock portable analysers, but the analysis stayed manual: open each pressure and acoustic waveform in desktop software, judge it by eye, and write a report.',
    'A single machine took two to four hours of expert time, results depended on who did the review, and by the time a report went out, days or weeks could have passed. The skill to read the waveforms sat with a few experienced engineers.',
  ],
  constraints: [
    'Most historical field data exists only as WRPM files: ZIP archives of binary channel data in formats Windrock does not document.',
    'Only eight confirmed valve-leak examples were available, far too few to train a reliable machine-learning model from scratch.',
    'Data from engine-driven compressors contains large spikes from ignition events that can swamp the acoustic signal.',
    'Engineers had to be able to check every automated finding against the raw waveforms, to the standard they expect from Windrock\'s own software.',
  ],
  decisions: [
    {
      h: 'Physics first, machine learning second',
      p: 'With eight leak examples, a supervised model would have guessed. We built detection on the known relationship between acoustic emission amplitude and valve condition, which reached 93% on known leaks straight away, and added the machine-learning pipeline as a layer that improves as engineers label more data.',
    },
    {
      h: 'Validate the parser at every layer',
      p: 'The first WRPM parser read the wrong file type and produced plausible but wrong numbers. We rebuilt it to read the waveform files and checked every output against Windrock\'s own software. Plausible output is not the same as correct output.',
    },
    {
      h: 'Configure itself from the data',
      p: 'Instead of asking engineers to set up each machine, the platform reads cylinder counts, valve positions and sensor types from the files, and filters engine ignition spikes before analysis. The first upload produces a result.',
    },
  ],
  deliverables: [
    'A unified loader for Windrock XML three-file sets and WRPM binary archives, with file type detected automatically.',
    'A physics-based valve-leak detection engine scoring each valve, with filtering for engine ignition interference.',
    'Interactive pressure, P-V and acoustic emission views so engineers can verify each finding.',
    'A browser-based labelling app and a 28-feature extraction pipeline training XGBoost and Random Forest models.',
    'A hybrid detector that combines the physics rules with the trained models as labelled data grows.',
    'Ten production Python modules with a developer guide, training guide, WRPM guide and labelling instructions.',
  ],
  results: {
    items: [
      { value: '93%', label: 'of known valve-leak cases detected' },
      { value: 'Under 2 min', label: 'from upload to diagnostic result, against 2 to 4 hours by hand' },
    ],
    note: 'Validated against historical records where valve condition was confirmed by inspection. A valve known to be healthy scored a 12% leak probability, a clear gap from the leaking ones. The set of known cases is small, and accuracy is designed to improve as engineers label more data.',
  },
},
};
