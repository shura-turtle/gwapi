import { getCollection } from 'astro:content';
import { categories } from '../data/catalog';
import { url } from '../lib/url';
export async function GET({ site }: { site: URL }) {
  const apis = await getCollection('api');
  const paths = ['/', '/api-list/', '/guides/process-access/', '/guides/what-is-a-handle/', '/guides/glossary/', '/guides/aes-encryption/',
    ...categories.map((c) => `/category/${c.slug}/`),
    ...apis.map((e) => `/api/${e.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((p) => `  <url><loc>${new URL(url(p), site)}</loc></url>`).join('\n') + '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
