export const ROI_CALCULATOR_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How long does SME automation take to pay back?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Teams replacing 15 to 25 hours a week of manual work, such as WhatsApp lead replies, LHDN MyInvois preparation or supplier invoice keying, typically recover setup costs within 2 to 4 months. Smaller workloads take longer, so run your own numbers in the calculator."
      }
    },
    {
      "@type": "Question",
      "name": "How does the Autoflow ROI calculator compute annual net savings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We calculate hourly loaded cost from monthly gross salary divided by 160 working hours, multiply by weekly manual hours and 52 weeks, apply your efficiency gain percentage (default 70%), add error-rework savings (error reduction weighted at 0.25) and productivity reinvestment (default 5%), and subtract 12 months of maintenance retainer. Payback in months is setup cost divided by monthly net savings."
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
        "text": "An AI readiness assessment evaluates where repetitive manual tasks, fragmented software tools, and slow customer response times are costing your business time and margin, scoring readiness across lead response, document admin, CRM hygiene, and exception handling before you spend on custom builds."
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
        "text": "It scores (1) Lead Response Speed across email, web and messaging enquiries (WhatsApp included), (2) Document and Invoice Admin including PDF extraction and e-invoicing workflows such as LHDN MyInvois in Malaysia, (3) CRM and Data Hygiene, and (4) Exception Ownership for human-in-the-loop escalations."
      }
    }
  ]
};

// WebApplication schema for the ROI calculator pages (link-asset positioning).
export function roiCalculatorAppSchema(path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Automation ROI Calculator",
    "url": `https://autoflow-solutions.com${path}`,
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Any (web browser)",
    "isAccessibleForFree": true,
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    "description": "Free calculator for SME automation payback, first-year ROI and annual savings, with a published formula and default assumptions.",
    "creator": { "@id": "https://autoflow-solutions.com/#organization" }
  };
}
