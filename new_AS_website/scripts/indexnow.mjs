// Submit the site's URLs to IndexNow (Bing, Yandex and others share submissions).
// Usage:
//   npm run indexnow                 -> every URL in the live sitemaps
//   npm run indexnow -- /about /my   -> only these paths
// Run it after the deploy is live, not before: search engines fetch the pages right away.
// The key is public by design. It must match public/<key>.txt.

const HOST = 'autoflow-solutions.com';
const KEY = '49bdd4c3694a47e8b7f86fdfdad8708c';
const ORIGIN = `https://${HOST}`;
const SITEMAPS = [`${ORIGIN}/sitemap-index.xml`, `${ORIGIN}/sitemap-blog.xml`];

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

async function sitemapUrls(url, seen = new Set()) {
  if (seen.has(url)) return [];
  seen.add(url);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} returned ${res.status}`);
  const xml = await res.text();
  const found = locs(xml);
  if (xml.includes('<sitemapindex')) {
    const nested = await Promise.all(found.map((u) => sitemapUrls(u, seen)));
    return nested.flat();
  }
  return found;
}

const args = process.argv.slice(2);
const urls = args.length
  ? args.map((p) => (p.startsWith('http') ? p : `${ORIGIN}${p.startsWith('/') ? '' : '/'}${p}`))
  : [...new Set((await Promise.all(SITEMAPS.map((s) => sitemapUrls(s)))).flat())];

const offSite = urls.filter((u) => new URL(u).host !== HOST);
if (offSite.length) throw new Error(`Not on ${HOST}: ${offSite.join(', ')}`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: urls }),
});

console.log(`Submitted ${urls.length} URL(s). IndexNow answered ${res.status} ${res.statusText}`);
if (![200, 202].includes(res.status)) {
  console.log(await res.text());
  process.exit(1);
}
