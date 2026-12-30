import { getCollection } from 'astro:content';
import { catalog, categoryBySlug } from '../data/catalog';
import { url } from '../lib/url';

// Static JSON search index consumed by the Ctrl+K UI in Base.astro.
// Covers all catalog entries; written pages also contribute their
// Burmese summary + keywords so Myanmar-word search works. Pagefind
// additionally indexes the built HTML (see `npm run build`).
export async function GET() {
  const written = new Map((await getCollection('api')).map((e) => [e.id, e]));
  const items = catalog.map((e) => {
    const page = written.get(e.slug);
    const cat = categoryBySlug.get(e.category);
    const aliases: string[] = [];
    if (/W$/.test(e.name)) aliases.push(e.name.slice(0, -1) + 'A', e.name.slice(0, -1));
    if (/^Nt/.test(e.name)) aliases.push('Zw' + e.name.slice(2));
    const search = [
      e.name, ...aliases, e.dll, cat?.title ?? '', e.status,
      page?.data.summary.replace(/<[^>]+>/g, '') ?? '',
      page?.data.why_use.replace(/<[^>]+>/g, '') ?? '',
      ...(page?.data.keywords ?? []),
    ].join(' ').toLowerCase();
    return {
      name: e.name,
      dll: e.dll,
      category: cat?.title ?? e.category,
      aliases,
      written: Boolean(page),
      href: page ? url(`/api/${e.slug}/`) : url(`/category/${e.category}/#${e.slug}`),
      search,
    };
  });
  items.push({
    name: 'Process Access guide',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/process-access/'),
    search: 'process access rights guide beginner handle access denied',
  });
  items.push({
    name: 'Handle ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: ['handle'],
    written: true,
    href: url('/guides/what-is-a-handle/'),
    search: 'handle လက်မှတ် နံပါတ် ticket closehandle invalid_handle_value pseudo beginner guide',
  });
  items.push({
    name: 'စကားလုံးရှင်းပြချက် (Glossary)',
    dll: 'guide',
    category: 'Guides',
    aliases: ['glossary'],
    written: true,
    href: url('/guides/glossary/'),
    search: 'glossary pointer buffer dword lpwstr null struct callback flags pid tid socket token section apc context စကားလုံး beginner guide',
  });
  items.push({
    name: 'AES Encrypt လုပ်နည်း (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: ['aes'],
    written: true,
    href: url('/guides/aes-encryption/'),
    search: 'aes encrypt decrypt cbc gcm bcrypt key iv nonce tag padding guide',
  });
  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json' },
  });
}
