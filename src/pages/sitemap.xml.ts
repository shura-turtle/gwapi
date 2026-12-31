import { getCollection } from 'astro:content';
import { categories } from '../data/catalog';
import { url } from '../lib/url';

// Structures content is built by a parallel lane; derive its pages from
// whichever collection name lands, and degrade to just the index page
// (linked from the homepage) if no such collection exists yet.
async function structureIds(names: string[]): Promise<string[]> {
  for (const name of names) {
    try {
      const entries = await (getCollection as (n: string) => Promise<{ id: string }[]>)(name);
      if (entries.length) return entries.map((e) => e.id);
    } catch { /* collection not defined yet */ }
  }
  return [];
}

export async function GET({ site }: { site: URL }) {
  const apis = await getCollection('api');
  const apisEn = await getCollection('apiEn');
  const guidesEn = await getCollection('guidesEn');
  const values = await getCollection('values');
  const valuesEn = await getCollection('valuesEn');
  const structures = await structureIds(['structures', 'structure']);
  const structuresEn = await structureIds(['structuresEn', 'structureEn', 'structures-en']);
  const enums = await structureIds(['enums']);
  const enumsEn = await structureIds(['enumsEn']);
  const paths = [...new Set([
    '/', '/api-list/', '/playground/', '/structures/', '/enums/', '/errors/', '/games/', '/games/missions/', '/games/quiz/', '/games/memory/', '/games/typing/', '/daily/', '/guides/conventions-hungarian/', '/guides/conventions-calling/', '/guides/conventions-null-bool/', '/guides/conventions-ownership/', '/guides/conventions-errors/', '/guides/conventions-struct-size/', '/guides/conventions-two-call/', '/guides/conventions-flags/', '/guides/sal-annotations/',
    '/guides/process-access/', '/guides/what-is-a-handle/', '/guides/glossary/', '/guides/aes-encryption/', '/guides/malicious-techniques/', '/guides/what-is-a-process/', '/guides/what-is-a-thread/', '/guides/what-is-memory/', '/guides/what-is-a-dll/', '/guides/what-is-a-window/', '/guides/what-is-registry/', '/guides/what-is-a-service/', '/guides/what-is-a-token/', '/guides/what-is-a-socket/', '/guides/what-is-a-file/', '/guides/what-is-unicode/', '/guides/what-is-an-error-code/', '/guides/what-is-a-pointer/', '/guides/what-is-stack/', '/guides/what-is-heap/', '/guides/what-is-a-callback/', '/guides/what-is-a-message-queue/', '/guides/what-is-a-mutex/', '/guides/what-is-a-driver/', '/guides/what-is-pe-file/', '/guides/what-is-an-address/',
    ...categories.map((c) => `/category/${c.slug}/`),
    ...apis.map((e) => `/api/${e.id}/`),
    ...values.map((e) => `/api/${e.id}/values/`),
    ...structures.map((id) => `/structures/${id}/`),
    ...enums.map((id) => `/enums/${id}/`),
    '/en/', '/en/api-list/', '/en/playground/', '/en/structures/', '/en/enums/', '/en/errors/', '/en/games/', '/en/games/missions/', '/en/games/quiz/', '/en/games/memory/', '/en/games/typing/', '/en/daily/', '/en/guides/sal-annotations/',
    ...categories.map((c) => `/en/category/${c.slug}/`),
    ...guidesEn.map((e) => `/en/guides/${e.id}/`),
    ...apisEn.map((e) => `/en/api/${e.id}/`),
    ...valuesEn.map((e) => `/en/api/${e.id}/values/`),
    ...(structuresEn.length ? structuresEn : structures).map((id) => `/en/structures/${id}/`),
    ...(enumsEn.length ? enumsEn : enums).map((id) => `/en/enums/${id}/`),
  ])];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((p) => `  <url><loc>${new URL(url(p), site)}</loc></url>`).join('\n') + '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
