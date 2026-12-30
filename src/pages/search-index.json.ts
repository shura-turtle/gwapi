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
  items.push({
    name: 'Process ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-process/'),
    search: 'process pid program run beginner guide',
  });
  items.push({
    name: 'Thread ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-thread/'),
    search: 'thread tid main thread beginner guide',
  });
  items.push({
    name: 'Memory ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-memory/'),
    search: 'memory virtual ram page address beginner guide',
  });
  items.push({
    name: 'DLL ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-dll/'),
    search: 'dll library kernel32 user32 ntdll export beginner guide',
  });
  items.push({
    name: 'Window / HWND ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-window/'),
    search: 'window hwnd message ui beginner guide',
  });
  items.push({
    name: 'Registry ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-registry/'),
    search: 'registry key value hklm hkcu beginner guide',
  });
  items.push({
    name: 'Service ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-service/'),
    search: 'service scm system background beginner guide',
  });
  items.push({
    name: 'Token / Privilege ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-token/'),
    search: 'token privilege sid admin uac beginner guide',
  });
  items.push({
    name: 'Socket ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-socket/'),
    search: 'socket network tcp udp port winsock beginner guide',
  });
  items.push({
    name: 'File / Path ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-file/'),
    search: 'file path folder drive beginner guide',
  });
  items.push({
    name: 'Unicode / W vs A ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-unicode/'),
    search: 'unicode ansi wide utf-16 lpwstr beginner guide',
  });
  items.push({
    name: 'Error Code ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-an-error-code/'),
    search: 'error code getlasterror ntstatus access denied beginner guide',
  });
  items.push({
    name: 'Pointer / Buffer ဆိုတာ ဘာလဲ (guide)',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-pointer/'),
    search: 'pointer buffer null address lpvoid beginner guide',
  });
  items.push({
    name: 'Stack ဆိုတာ ဘာလဲ',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-stack/'),
    search: 'stack call stack frame return address overflow local variable rsp beginner guide',
  });
  items.push({
    name: 'Heap ဆိုတာ ဘာလဲ',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-heap/'),
    search: 'heap malloc free heapalloc virtualalloc leak fragmentation beginner guide',
  });
  items.push({
    name: 'Callback ဆိုတာ ဘာလဲ',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-callback/'),
    search: 'callback function pointer wndproc enumwindows hook beginner guide',
  });
  items.push({
    name: 'Message Queue ဆိုတာ ဘာလဲ',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-message-queue/'),
    search: 'message queue wm_ getmessage dispatch postmessage sendmessage beginner guide',
  });
  items.push({
    name: 'Mutex / Sync ဆိုတာ ဘာလဲ',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-mutex/'),
    search: 'mutex event semaphore critical section sync deadlock race condition beginner guide',
  });
  items.push({
    name: 'Driver / Kernel ဆိုတာ ဘာလဲ',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-a-driver/'),
    search: 'driver kernel ring0 ring3 syscall user mode bsod beginner guide',
  });
  items.push({
    name: 'PE File ဆိုတာ ဘာလဲ',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-pe-file/'),
    search: 'pe file exe dll section text data import export entry point mz beginner guide',
  });
  items.push({
    name: 'Address / ASLR ဆိုတာ ဘာလဲ',
    dll: 'guide',
    category: 'Guides',
    aliases: [],
    written: true,
    href: url('/guides/what-is-an-address/'),
    search: 'address va rva base aslr offset pointer beginner guide',
  });
  items.push({
    name: 'တိုက်ခိုက်သူတွေ API ဘယ်လိုသုံးလဲ (Malicious Techniques)',
    dll: 'guide',
    category: 'Guides',
    aliases: ['malicious', 'malware'],
    written: true,
    href: url('/guides/malicious-techniques/'),
    search: 'malicious malware injection hollowing credential dumping lsass persistence ransomware c2 keylogging mitre att&ck sysmon detection တိုက်ခိုက်',
  });
  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json' },
  });
}
