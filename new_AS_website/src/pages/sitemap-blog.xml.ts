import type { APIRoute } from 'astro';
import { sanityClient } from "sanity:client";
import { RETIRED_BLOG_SLUGS } from '../data/retiredBlogPosts';

const staticBlogPosts = [
  {
    slug: 'whatsapp-ai-automation-malaysia-smes-2026',
    publishedAt: '2026-12-10',
    priority: '0.8'
  },
  {
    slug: 'lhdn-myinvois-e-invoice-automation-malaysia-2026',
    publishedAt: '2026-12-10',
    priority: '0.8'
  }
];

export const GET: APIRoute = async () => {
  const posts = await sanityClient.fetch(
    `*[_type == "post" && defined(slug.current)]{ "slug": slug.current, publishedAt }`
  ).catch(() => []);

  const seenSlugs = new Set<string>();
  const allPosts = [
    ...staticBlogPosts,
    ...posts.map((p: { slug: string; publishedAt?: string }) => ({ ...p, priority: '0.7' }))
  ].filter((post) => {
    if (!post.slug || seenSlugs.has(post.slug) || RETIRED_BLOG_SLUGS.has(post.slug)) return false;
    seenSlugs.add(post.slug);
    return true;
  });

  const urls = allPosts.map((post: { slug: string; publishedAt?: string; priority?: string }) => {
    const lastmod = post.publishedAt
      ? new Date(post.publishedAt).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0];
    return `  <url>
    <loc>https://autoflow-solutions.com/blog/${post.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${post.priority || '0.7'}</priority>
  </url>`;
  }).join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
