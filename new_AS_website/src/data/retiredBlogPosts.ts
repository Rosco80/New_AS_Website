// Sanity posts merged into other pages. Their URLs 301 in vercel.json, so they are
// hidden from the blog listing and the blog sitemap even while they still exist in Sanity.
export const RETIRED_BLOG_SLUGS = new Set<string>([
  'business-automation-cost-in-malaysia-the-complete-guide', // merged into /my/pricing
  'case-study-ai-powered-diagnostic-software', // moved to /case-studies/compressor-diagnostics
  'automate-lead-generation', // merged into /services/lead-handling (Dec 2026: not indexed, competed with it)
]);
