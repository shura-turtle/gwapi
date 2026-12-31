import { getCollection } from 'astro:content';
import { catalog, categoryBySlug } from '../../data/catalog';
import { lurl } from '../../lib/url';

// Static JSON search index consumed by the Ctrl+K UI in Base.astro.
// Covers all catalog entries; written pages also contribute their
// Burmese summary + keywords so Myanmar-word search works. Pagefind
// additionally indexes the built HTML (see `npm run build`).
export async function GET() {
  const written = new Map((await getCollection('apiEn')).map((e) => [e.id, e]));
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
      href: page ? lurl('en',`/api/${e.slug}/`) : lurl('en',`/category/${e.category}/#${e.slug}`),
      search,
    };
  });
  items.push({
    name: 'Process Access guide',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/process-access/'),
    search: 'process access rights guide beginner handle access denied',
  });
  items.push({
    name: 'What is a Handle (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: ['handle'],
    written: true,
    href: lurl('en','/guides/what-is-a-handle/'),
    search: 'handle လက်မှတ် နံပါတ် ticket closehandle invalid_handle_value pseudo beginner guide',
  });
  items.push({
    name: 'Glossary (Glossary)',
    dll: 'guide',
    category: 'Guides',
    aliases: ['glossary'],
    written: true,
    href: lurl('en','/guides/glossary/'),
    search: 'glossary pointer buffer dword lpwstr null struct callback flags pid tid socket token section apc context စကားလုံး beginner guide',
  });
  items.push({
    name: 'AES Encryption (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: ['aes'],
    written: true,
    href: lurl('en','/guides/aes-encryption/'),
    search: 'aes encrypt decrypt cbc gcm bcrypt key iv nonce tag padding guide',
  });
  items.push({
    name: 'What is a Process (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-process/'),
    search: 'process pid program run beginner guide',
  });
  items.push({
    name: 'What is a Thread (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-thread/'),
    search: 'thread tid main thread beginner guide',
  });
  items.push({
    name: 'What is Memory (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-memory/'),
    search: 'memory virtual ram page address beginner guide',
  });
  items.push({
    name: 'What is a DLL (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-dll/'),
    search: 'dll library kernel32 user32 ntdll export beginner guide',
  });
  items.push({
    name: 'What is a Window / HWND (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-window/'),
    search: 'window hwnd message ui beginner guide',
  });
  items.push({
    name: 'What is Registry (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-registry/'),
    search: 'registry key value hklm hkcu beginner guide',
  });
  items.push({
    name: 'What is a Service (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-service/'),
    search: 'service scm system background beginner guide',
  });
  items.push({
    name: 'What is a Token / Privilege (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-token/'),
    search: 'token privilege sid admin uac beginner guide',
  });
  items.push({
    name: 'What is a Socket (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-socket/'),
    search: 'socket network tcp udp port winsock beginner guide',
  });
  items.push({
    name: 'What is a File / Path (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-file/'),
    search: 'file path folder drive beginner guide',
  });
  items.push({
    name: 'What is Unicode / W vs A (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-unicode/'),
    search: 'unicode ansi wide utf-16 lpwstr beginner guide',
  });
  items.push({
    name: 'What is Error Code (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-an-error-code/'),
    search: 'error code getlasterror ntstatus access denied beginner guide',
  });
  items.push({
    name: 'What is Pointer / Buffer (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-pointer/'),
    search: 'pointer buffer null address lpvoid beginner guide',
  });
  items.push({
    name: 'What is Stack',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-stack/'),
    search: 'stack call stack frame return address overflow local variable rsp beginner guide',
  });
  items.push({
    name: 'What is Heap',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-heap/'),
    search: 'heap malloc free heapalloc virtualalloc leak fragmentation beginner guide',
  });
  items.push({
    name: 'What is a Callback',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-callback/'),
    search: 'callback function pointer wndproc enumwindows hook beginner guide',
  });
  items.push({
    name: 'What is Message Queue',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-message-queue/'),
    search: 'message queue wm_ getmessage dispatch postmessage sendmessage beginner guide',
  });
  items.push({
    name: 'What is Mutex / Sync',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-mutex/'),
    search: 'mutex event semaphore critical section sync deadlock race condition beginner guide',
  });
  items.push({
    name: 'What is a Driver / Kernel',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-a-driver/'),
    search: 'driver kernel ring0 ring3 syscall user mode bsod beginner guide',
  });
  items.push({
    name: 'What is PE File',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-pe-file/'),
    search: 'pe file exe dll section text data import export entry point mz beginner guide',
  });
  items.push({
    name: 'What is Address / ASLR',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: lurl('en','/guides/what-is-an-address/'),
    search: 'address va rva base aslr offset pointer beginner guide',
  });
  items.push({
    name: 'Malicious Techniques',
    dll: 'guide',
    category: 'Guides',
    aliases: ['malicious', 'malware'],
    written: true,
    href: lurl('en','/guides/malicious-techniques/'),
    search: 'malicious malware injection hollowing credential dumping lsass persistence ransomware c2 keylogging mitre att&ck sysmon detection တိုက်ခိုက်',
  });
  // Playground / Structures / SAL (parallel lanes; linked ahead of landing).
  items.push({
    name: 'Playground',
    dll: 'playground',
    category: 'Playground',
    aliases: ['playground', 'try', 'run', 'lessons', 'lesson', 'checker', 'wasm', 'easy', 'advanced'],
    written: true,
    href: lurl('en','/playground/'),
    search: 'playground lessons lesson checker wasm easy intermediate advanced write code declare handle openprocess try run browser example စမ်းရေး သင်ခန်းစာ',
  });
  items.push({
    name: 'Structures',
    dll: 'struct',
    category: 'Structures',
    aliases: ['structures', 'struct'],
    written: true,
    href: lurl('en','/structures/'),
    search: 'structures struct fields layout size offset alignment',
  });
  items.push({
    name: 'SAL Annotations (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: ['sal', '_in_', '_out_'],
    written: true,
    href: lurl('en','/guides/sal-annotations/'),
    search: 'sal annotations _in_ _out_ _inout_ _reserved_ _opt_ _success_ parameter annotation guide',
  });
  // Individual structure pages, derived from the structures collection
  // when it lands; silently skipped until then.
  for (const collName of ['structuresEn', 'structureEn', 'structures-en', 'structures']) {
    try {
      const structs = await (getCollection as (n: string) => Promise<any[]>)(collName);
      if (!structs.length) continue;
      for (const e of structs) {
        const d = e.data ?? {};
        const name = d.name ?? d.title ?? e.id;
        const extra = [d.summary, d.description, d.header, d.category,
          ...(Array.isArray(d.keywords) ? d.keywords : []),
          ...(Array.isArray(d.fields) ? d.fields.map((f: any) => f?.name ?? f) : [])]
          .filter((x) => typeof x === 'string').join(' ');
        items.push({
          name: `${name} (structure)`,
          dll: d.header ?? 'struct',
          category: 'Structures',
          aliases: [String(name).toLowerCase()],
          written: true,
          href: lurl('en','/structures/') + e.id + '/',
          search: `${name} structure struct ${extra}`.replace(/<[^>]+>/g, '').toLowerCase(),
        });
      }
      break;
    } catch { /* collection not defined yet */ }
  }
  items.push({ name: 'Games', dll: 'gwapi', category: 'gwapi', aliases: ['games'], written: true, href: lurl('en','/games/'), search: 'games quiz memory typing play ဆော့' });
  items.push({ name: 'Missions', dll: 'gwapi', category: 'gwapi', aliases: ['missions','attach 4141'], written: true, href: lurl('en','/games/missions/'), search: 'missions attach process 4141 change hp memory game' });
  items.push({ name: 'Quiz', dll: 'gwapi', category: 'gwapi', aliases: ['quiz'], written: true, href: lurl('en','/games/quiz/'), search: 'quiz guess api' });
  items.push({ name: 'Memory Game', dll: 'gwapi', category: 'gwapi', aliases: ['memory game'], written: true, href: lurl('en','/games/memory/'), search: 'memory match game' });
  items.push({ name: 'Typing Challenge', dll: 'gwapi', category: 'gwapi', aliases: ['typing challenge'], written: true, href: lurl('en','/games/typing/'), search: 'typing challenge speed' });
  items.push({ name: 'Daily API', dll: 'gwapi', category: 'gwapi', aliases: ['daily api'], written: true, href: lurl('en','/daily/'), search: 'daily api of the day achievements streak' });
  items.push({ name: 'Error Codes', dll: 'gwapi', category: 'gwapi', aliases: ['error codes'], written: true, href: lurl('en','/errors/'), search: 'error codes win32 ntstatus getlasterror ERROR_ STATUS_' });
  items.push({ name: 'Enums', dll: 'gwapi', category: 'gwapi', aliases: ['enums'], written: true, href: lurl('en','/enums/'), search: 'enums constants values' });
  try {
    const enums = await (getCollection as (n: string) => Promise<any[]>)('enumsEn');
    for (const e of enums) {
      const d = e.data ?? {}; const name = d.name ?? d.title ?? e.id;
      items.push({ name: `${name} (enum)`, dll: d.header ?? 'enum', category: 'Enums', aliases: [String(name).toLowerCase()], written: true, href: lurl('en','/enums/') + e.id + '/', search: `${name} enum constants values`.toLowerCase() });
    }
  } catch {}
  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json' },
  });
}
