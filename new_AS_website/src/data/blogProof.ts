// Links each blog post, near the top, to the page that sells the matching service and to
// the client result that proves it. Posts used to link only to the self-audit, so they passed
// readers and ranking signals to nothing that sells. Case-study slugs match src/data/caseStudies.ts.
export interface BlogProof {
  service: { href: string; label: string };
  caseStudy?: string;
}

export const BLOG_PROOF: Record<string, BlogProof> = {
  'ai-agents-for-small-business': {
    service: { href: '/services/ai-receptionist', label: 'AI receptionist for small businesses' },
    caseStudy: 'genera',
  },
  'automating-contract-review-for-malaysian-law-firms': {
    service: { href: '/legal-automation', label: 'Private AI for law firms' },
  },
  'business-automation-for-smes': {
    service: { href: '/services', label: 'AI automation services for small businesses' },
    caseStudy: 'accounting-back-office',
  },
  'clinic-appointment-automation-malaysia': {
    service: { href: '/my/healthcare-automation', label: 'Clinic booking and no-show reminders' },
    caseStudy: 'yap-chan-kor',
  },
  'crm-automation-for-malaysian-consultancies-2026-guide': {
    service: { href: '/my/professional-services-automation', label: 'Automation for accounting and consulting firms' },
    caseStudy: 'accounting-back-office',
  },
  'freight-forwarding-automation-malaysia': {
    service: { href: '/my/logistics-automation', label: 'Logistics automation' },
  },
  'how-to-automate-shipping-updates-and-boost-loyalty': {
    service: { href: '/logistics-automation', label: 'Logistics automation' },
  },
  'lhdn-myinvois-e-invoice-automation-malaysia-2026': {
    service: { href: '/my/lhdn-myinvois-automation', label: 'LHDN MyInvois e-invoice automation' },
  },
  'openclaw-for-your-sme': {
    service: { href: '/services', label: 'AI automation services for small businesses' },
  },
  'sme-automation-roi-in-2026': {
    service: { href: '/pricing', label: 'Prices and payback' },
    caseStudy: 'accounting-back-office',
  },
  'whatsapp-ai-automation-malaysia-smes-2026': {
    service: { href: '/my/whatsapp-automation', label: 'WhatsApp chatbot for business' },
    caseStudy: 'yap-chan-kor',
  },
};
