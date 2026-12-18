// Crawl log: records each search-engine or AI-crawler page request as a PostHog event,
// so we can see which pages Google, Bing and AI crawlers fetch, and when.
// Runs from src/middleware.ts on server-rendered pages only. Prerendered pages (case studies,
// /features) and static files (robots.txt, sitemaps) are served by the CDN and never reach it.
// Identification is by user agent, so a spoofed UA would be counted too: treat counts as claimed bots.
import { waitUntil } from '@vercel/functions';

// Order matters: the first match wins.
const CRAWLERS: Array<[name: string, pattern: RegExp]> = [
  ['Google-InspectionTool', /Google-InspectionTool/i],
  ['Googlebot-Image', /Googlebot-Image/i],
  ['Googlebot', /Googlebot/i],
  ['GoogleOther', /GoogleOther/i],
  ['Bingbot', /bingbot/i],
  ['OAI-SearchBot', /OAI-SearchBot/i],
  ['ChatGPT-User', /ChatGPT-User/i],
  ['GPTBot', /GPTBot/i],
  ['PerplexityBot', /PerplexityBot/i],
  ['Perplexity-User', /Perplexity-User/i],
  ['Claude-SearchBot', /Claude-SearchBot/i],
  ['Claude-User', /Claude-User/i],
  ['ClaudeBot', /ClaudeBot/i],
  ['Applebot', /Applebot/i],
  ['DuckDuckBot', /DuckDuckBot/i],
  ['YandexBot', /YandexBot/i],
  ['Baiduspider', /Baiduspider/i],
  ['Amazonbot', /Amazonbot/i],
  ['Meta', /meta-externalagent|facebookexternalhit/i],
  ['Bytespider', /Bytespider/i],
  ['CCBot', /CCBot/i],
];

const POSTHOG_KEY = import.meta.env.PUBLIC_POSTHOG_KEY || 'phc_tZEysUqymcjUVCcKcvioofdps25FiPhMAjXQy9pddsnB';
const CAPTURE_URL = 'https://us.i.posthog.com/i/v0/e/';

export function crawlerName(userAgent: string): string | null {
  for (const [name, pattern] of CRAWLERS) if (pattern.test(userAgent)) return name;
  return null;
}

export function logCrawlerHit(request: Request, url: URL, status: number): void {
  if (!import.meta.env.PROD) return;
  const userAgent = request.headers.get('user-agent') || '';
  const bot = crawlerName(userAgent);
  if (!bot) return;

  const body = JSON.stringify({
    api_key: POSTHOG_KEY,
    event: 'crawler_hit',
    distinct_id: `crawler:${bot}`,
    timestamp: new Date().toISOString(),
    properties: {
      bot,
      path: url.pathname,
      status,
      method: request.method,
      user_agent: userAgent,
      country: request.headers.get('x-vercel-ip-country') || null,
      $current_url: `${url.origin}${url.pathname}`,
      $process_person_profile: false,
    },
  });

  // Send after the response, so crawlers never wait for analytics. Failures are ignored.
  waitUntil(
    fetch(CAPTURE_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body }).catch(() => {}),
  );
}
