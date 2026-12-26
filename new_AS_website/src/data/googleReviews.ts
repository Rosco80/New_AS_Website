// Client reviews left on Autoflow Solutions' Google Business Profile (Dec 2026).
// Quote them word for word. The only change allowed is a clarification in
// [square brackets] (e.g. the company name), which is the standard editorial mark.
// `short` is the trimmed version for review cards; any cut is shown with "…".
// No Review or AggregateRating schema: Google ignores self-published reviews.

export interface GoogleReview {
  /** Case-study slug the review belongs to. */
  slug: string;
  name: string;
  role: string;
  location: string;
  url: string;
  paragraphs: string[];
  short: string;
}

export const googleReviews: GoogleReview[] = [
  {
    slug: 'raci-kenya',
    name: 'Kashif',
    role: 'Rent A Car in Kenya',
    location: 'Kenya',
    url: 'https://share.google/rbABNubJe1zrId9M2',
    paragraphs: [
      '[Autoflow Solutions] built a custom app for managing our rental fleet and bookings plus a client facing booking page with live availability, pricing etc. This has completely transformed the way we work and present ourselves to clients - we are now more efficient, transparent and professional.',
      'One of the best parts of engaging with Andrea was that he very quickly understood WHY we needed this tool and so the digital solutions he provided were exactly tailored to solve our issues and achieve our goals. Several times he also counter proposed better solutions than we had thought of. He worked very fast, any snags were resolved almost immediately and he did not mind tweaking even the most minor aesthetic feedback points.',
      '100% recommend [Autoflow Solutions] for transforming the way we work and serve our clients.',
    ],
    short:
      '[Autoflow Solutions] built a custom app for managing our rental fleet and bookings plus a client facing booking page with live availability, pricing etc. This has completely transformed the way we work and present ourselves to clients - we are now more efficient, transparent and professional. … 100% recommend [Autoflow Solutions] for transforming the way we work and serve our clients.',
  },
  {
    slug: 'yap-chan-kor',
    name: 'YT Yap',
    role: 'Owner, Yap Chan Kor',
    location: 'Malaysia',
    url: 'https://share.google/L0BnqE0W5FihMcDcL',
    paragraphs: [
      'Working with Andrea at Autoflow Solutions opened up many possibilities for our clinic business. Using AI, our business now handles incoming inquiries and bookings much more efficiently through the chatbot and CRM system that he built for us. He was also able to help us redesign our website to be more AI-ready at a much more competitive price than designers not as well-versed in AI. We will continue to work with Autoflow Solutions 100%.',
    ],
    short:
      'Working with Andrea at Autoflow Solutions opened up many possibilities for our clinic business. Using AI, our business now handles incoming inquiries and bookings much more efficiently through the chatbot and CRM system that he built for us. He was also able to help us redesign our website to be more AI-ready at a much more competitive price than designers not as well-versed in AI. We will continue to work with Autoflow Solutions 100%.',
  },
  {
    slug: 'genera',
    name: 'Genera',
    role: 'Dog daycare booking software',
    location: 'United Kingdom',
    url: 'https://share.google/QDNuPeuPI2c0akbNG',
    paragraphs: [
      "We can't thank Andrea enough! We're a small team running Genera, our dog daycare booking software, and there were always annoying jobs we could never remember to do. Andrea took them off our hands and automated them: the emails that welcome and follow up every new sign-up, our blog, the WhatsApp chatbot that answers our customers, and our Meta ads.",
      "He's efficient and quick to reply, and he keeps tweaking things after they're live until they're right. He checks the details with us before anything goes out to our customers, and he's lovely to work with.",
      "We're in the UK and working with him in Kuala Lumpur has been easy. If you're a small business thinking about AI automation, talk to Andrea.",
    ],
    short:
      "We're a small team running Genera, our dog daycare booking software, and there were always annoying jobs we could never remember to do. Andrea took them off our hands and automated them: the emails that welcome and follow up every new sign-up, our blog, the WhatsApp chatbot that answers our customers, and our Meta ads. … If you're a small business thinking about AI automation, talk to Andrea.",
  },
];

export const reviewFor = (slug: string) => googleReviews.find((r) => r.slug === slug);

/** Shape used by the case-study quote block. */
export const reviewQuote = (slug: string) => {
  const r = reviewFor(slug);
  if (!r) return undefined;
  return { paragraphs: r.paragraphs, name: r.name, role: r.role, url: r.url, source: 'Google review' };
};
