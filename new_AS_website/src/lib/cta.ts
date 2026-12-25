// The site's two conversion actions. Every link to BOOK_CALL_URL opens the
// cal.com booking popup (see the Cal.com script in BaseLayout.astro); without
// JavaScript it opens the cal.com booking page instead.
export const BOOK_CALL_URL = 'https://cal.com/autoflow-solutions/book-a-discovery-call';

export const CTA_LABELS = {
  en: { book: 'Book a Free 30-Min Call', brief: 'Send a Quick Brief' },
  ms: { book: 'Tempah Panggilan Percuma 30 Minit', brief: 'Hantar Brif Ringkas' },
} as const;

/** The 4-question enquiry form on the services page for a locale prefix ('', '/my', '/uk', '/ms'). */
export const briefHref = (prefix: string) => `${prefix}/services#request`;
