import { getCollection } from 'astro:content';
import { categories } from '../data/catalog';
import { url } from '../lib/url';
export async function GET({ site }: { site: URL }) {
  const apis = await getCollection('api');
  const apisEn = await getCollection('apiEn');
  const guidesEn = await getCollection('guidesEn');
  const paths = ['/', '/api-list/', '/guides/process-access/', '/guides/what-is-a-handle/', '/guides/glossary/', '/guides/aes-encryption/', '/guides/malicious-techniques/', '/guides/what-is-a-process/', '/guides/what-is-a-thread/', '/guides/what-is-memory/', '/guides/what-is-a-dll/', '/guides/what-is-a-window/', '/guides/what-is-registry/', '/guides/what-is-a-service/', '/guides/what-is-a-token/', '/guides/what-is-a-socket/', '/guides/what-is-a-file/', '/guides/what-is-unicode/', '/guides/what-is-an-error-code/', '/guides/what-is-a-pointer/', '/guides/what-is-stack/', '/guides/what-is-heap/', '/guides/what-is-a-callback/', '/guides/what-is-a-message-queue/', '/guides/what-is-a-mutex/', '/guides/what-is-a-driver/', '/guides/what-is-pe-file/', '/guides/what-is-an-address/', 
    ...categories.map((c) => `/category/${c.slug}/`),
    ...apis.map((e) => `/api/${e.id}/`),
    '/en/', '/en/api-list/', ...categories.map((c) => `/en/category/${c.slug}/`),
    ...guidesEn.map((e) => `/en/guides/${e.id}/`),
    ...apisEn.map((e) => `/en/api/${e.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((p) => `  <url><loc>${new URL(url(p), site)}</loc></url>`).join('\n') + '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
