export const ROI_CALCULATOR_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How long does SME automation take to pay back?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most fixed-scope SME automation workflows pay back their build cost within 2 to 5 months. High-volume workflows such as WhatsApp lead qualification, LHDN MyInvois middleware, and supplier PDF invoice extraction typically recover 14 to 25 staff hours per week, generating 200%+ first-year ROI."
      }
    },
    {
      "@type": "Question",
      "name": "How does the Autoflow ROI calculator compute annual net savings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We calculate hourly loaded cost from monthly gross salary divided by 160 working hours, multiply by weekly manual hours and 52 weeks, apply your efficiency gain percentage (typically 70%–80%), add estimated error-rework savings and productivity reinvestment, and subtract 12 months of ongoing maintenance retainer."
      }
    },
    {
      "@type": "Question",
      "name": "Are OpenAI, WhatsApp Cloud API, and VPS hosting costs included?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The setup and monthly retainer inputs cover build engineering and workflow maintenance. Direct infrastructure and API usage (such as VPS hosting, LLM tokens, and Meta WhatsApp conversation fees) are billed directly on your own accounts so there is zero SaaS per-seat markup."
      }
    },
    {
      "@type": "Question",
      "name": "Which workflow should our team automate first?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Start with the highest-frequency bottleneck that either loses revenue (slow WhatsApp lead replies and clinic no-shows) or creates recurring month-end overtime (invoice OCR, CRM data entry, and LHDN MyInvois submissions)."
      }
    }
  ]
};

export const SELF_AUDIT_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is an AI readiness assessment for SMEs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "An AI readiness assessment evaluates where repetitive manual tasks, fragmented software tools, and slow customer response times are costing your business time and margin—scoring readiness across lead response, document admin, CRM hygiene, and exception handling before you spend on custom builds."
      }
    },
    {
      "@type": "Question",
      "name": "How long does the business process automation audit take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The interactive self-audit takes about 5 minutes to complete and produces a 0–100 readiness score, bottleneck breakdown, and phased 30-60-90 day implementation roadmap."
      }
    },
    {
      "@type": "Question",
      "name": "What four operational bottlenecks does the audit score?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It scores (1) Lead Response Speed across WhatsApp and web inquiries, (2) Document and Invoice Admin including PDF extraction and LHDN MyInvois workflows, (3) CRM and Data Hygiene, and (4) Exception Ownership for human-in-the-loop escalations."
      }
    }
  ]
};
