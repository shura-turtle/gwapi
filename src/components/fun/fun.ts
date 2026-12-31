// gwapi FUN lane — shared pure logic (server- and client-safe, no DOM,
// no catalog import so client bundles stay small; callers pass the pool).
//
// ── localStorage contract (all keys namespaced `gwapi-fun:`) ─────────────
//   gwapi-fun:v1:state       JSON FunState (canonical; see below)
//   gwapi-fun:v1:quiz-wins   decimal string — MIRROR counter. The quiz lane
//                            may simply increment this key on a win (or,
//                            preferred, dispatch `gwapi:quiz-win` / call
//                            window.gwapiFun.recordQuizWin()). On load we
//                            take max(state.quiz.wins, mirror) so neither
//                            path can lose a win.
//   gwapi-fun:v1:quiz-played decimal string — same mirror idea for plays.
//   gwapi-fun:v1:session     sessionStorage (not local): "1" once a tab
//                            session has counted as a visit.
// Pre-existing key we READ once for backfill (never write): gwapi-recent
//   ([{slug,name}] last-8 API pages, written by the API page template).
//
// FunState shape (v1):
//   { v:1, firstVisit:ISO, lastVisitDate:'YYYY-MM-DD', visitDays:[dates…],
//     visits:number (tab sessions), streak:{current,best,lastDate},
//     read:{ [slug]:{ts:number, cat?:categorySlug, undoc?:true} },
//     quiz:{wins,played,lastWinDate}, dailySeen:{ [date]:slug },
//     shares:number, randomClicks:number, konamiAt:number|null,
//     unlocked:{ [achievementId]:ts } }
//
// ── Events other lanes can dispatch (window.dispatchEvent) ──────────────
//   gwapi:quiz-win    detail?: {score?, total?}
//   gwapi:quiz-played detail?: {}
//   gwapi:api-read    detail:  {slug, category?}
//   gwapi:daily       detail:  {slug,name,dll,category,status,summary,date}
//                     (dispatched BY DailyApiCard; ShareCardButton follows)
// Or call window.gwapiFun.{recordQuizWin,recordQuizPlayed,recordRead,
// recordShare,recordRandom,getState,reset}() once any fun component (or
// FunTracker) is on the page.

export const FUN_KEYS = {
  state: 'gwapi-fun:v1:state',
  quizWins: 'gwapi-fun:v1:quiz-wins',
  quizPlayed: 'gwapi-fun:v1:quiz-played',
  session: 'gwapi-fun:v1:session',
  recent: 'gwapi-recent', // pre-existing, read-only backfill source
} as const;

export type FunLang = 'my' | 'en';

export interface ReadMark { ts: number; cat?: string; undoc?: boolean }

export interface FunState {
  v: 1;
  firstVisit: string;
  lastVisitDate: string;
  visitDays: string[];
  visits: number;
  streak: { current: number; best: number; lastDate: string };
  read: Record<string, ReadMark>;
  quiz: { wins: number; played: number; lastWinDate: string };
  dailySeen: Record<string, string>;
  shares: number;
  randomClicks: number;
  konamiAt: number | null;
  unlocked: Record<string, number>;
}

export function emptyState(): FunState {
  return {
    v: 1, firstVisit: new Date().toISOString(), lastVisitDate: '',
    visitDays: [], visits: 0,
    streak: { current: 0, best: 0, lastDate: '' },
    read: {}, quiz: { wins: 0, played: 0, lastWinDate: '' },
    dailySeen: {}, shares: 0, randomClicks: 0, konamiAt: null,
    unlocked: {},
  };
}

/** Local-calendar date key, e.g. "2026-12-31". Daily pick + streak both
 *  roll over at the VISITOR's local midnight (not UTC, not build time). */
export function dateKey(d: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function shiftDateKey(key: string, days: number): string {
  const [y, m, dd] = key.split('-').map(Number);
  return dateKey(new Date(y, m - 1, dd + days));
}

/** FNV-1a 32-bit + xorshift scramble. Stable across browsers/builds —
 *  do not change, or everyone's "API of the day" history reshuffles. */
export function hashSeed(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 16; h = Math.imul(h, 0x7feb352d);
  h ^= h >>> 15; h = Math.imul(h, 0x846ca68b);
  h ^= h >>> 16;
  return h >>> 0;
}

/** Deterministic daily index into a pool sorted by slug ascending.
 *  Same local date + same pool ⇒ same API for every visitor, both
 *  languages (as long as MY/EN written pools match). */
export function dailyIndex(poolSize: number, key: string = dateKey()): number {
  if (poolSize <= 0) return -1;
  return hashSeed(`gwapi-daily:${key}`) % poolSize;
}

export interface PoolEntry {
  slug: string; name: string; dll: string;
  category: string; // category slug
  status: string;   // documented | semidocumented | undocumented
  summary?: string; // plain text, only known server-side for build-date pick
}

export function pickDaily<T extends { slug: string }>(pool: T[], key: string = dateKey()): T | null {
  if (!pool.length) return null;
  const sorted = [...pool].sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0));
  return sorted[dailyIndex(sorted.length, key)];
}

// ── Achievements ─────────────────────────────────────────────────────────
export interface FunMetrics {
  visitDays: number; streakBest: number; streakCurrent: number;
  readCount: number; categoriesRead: number; undocRead: number;
  quizWins: number; shares: number; randomClicks: number;
  dailyDays: number; konami: number; totalWritten: number;
}

export function metricsOf(s: FunState, totalWritten: number): FunMetrics {
  const cats = new Set<string>();
  let undoc = 0;
  for (const mark of Object.values(s.read)) {
    if (mark.cat) cats.add(mark.cat);
    if (mark.undoc) undoc++;
  }
  return {
    visitDays: s.visitDays.length,
    streakBest: s.streak.best, streakCurrent: s.streak.current,
    readCount: Object.keys(s.read).length,
    categoriesRead: cats.size, undocRead: undoc,
    quizWins: s.quiz.wins, shares: s.shares,
    randomClicks: s.randomClicks,
    dailyDays: Object.keys(s.dailySeen).length,
    konami: s.konamiAt ? 1 : 0,
    totalWritten,
  };
}

export interface Achievement {
  id: string;
  icon: string; // single glyph, drawn in a ring — no image assets
  metric: keyof FunMetrics;
  target: number | ((m: FunMetrics) => number);
  title: Record<FunLang, string>;
  desc: Record<FunLang, string>;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-visit', icon: '◉', metric: 'visitDays', target: 1,
    title: { my: 'အစပြုသူ', en: 'First Steps' },
    desc: { my: 'gwapi ကို ပထမဆုံးအကြိမ် လာလည်တယ်', en: 'Visit gwapi for the first time' } },
  { id: 'streak-3', icon: '▲', metric: 'streakBest', target: 3,
    title: { my: '၃ ရက် ဆက်တိုက်', en: 'Three in a Row' },
    desc: { my: '၃ ရက် ဆက်တိုက် လာလည်တယ်', en: 'Visit 3 days in a row' } },
  { id: 'streak-7', icon: '◆', metric: 'streakBest', target: 7,
    title: { my: 'တစ်ပတ်လုံး', en: 'Full Week' },
    desc: { my: '၇ ရက် ဆက်တိုက် လာလည်တယ်', en: 'Visit 7 days in a row' } },
  { id: 'streak-30', icon: '★', metric: 'streakBest', target: 30,
    title: { my: 'ရက် ၃၀ မပျက်', en: '30-Day Dragon' },
    desc: { my: 'ရက် ၃၀ ဆက်တိုက် လာလည်တယ်', en: 'Visit 30 days in a row' } },
  { id: 'read-1', icon: '▣', metric: 'readCount', target: 1,
    title: { my: 'ပထမဆုံး API', en: 'First API' },
    desc: { my: 'API page တစ်ခု ဖတ်တယ်', en: 'Read your first API page' } },
  { id: 'read-10', icon: '▦', metric: 'readCount', target: 10,
    title: { my: 'စာဖတ်သူ', en: 'Bookworm' },
    desc: { my: 'API page ၁၀ ခု ဖတ်တယ်', en: 'Read 10 API pages' } },
  { id: 'read-50', icon: '▩', metric: 'readCount', target: 50,
    title: { my: 'အလေးအနက်', en: 'Deep Diver' },
    desc: { my: 'API page ၅၀ ဖတ်တယ်', en: 'Read 50 API pages' } },
  { id: 'read-100', icon: '⬢', metric: 'readCount', target: 100,
    title: { my: 'ရာပြည့်', en: 'Centurion' },
    desc: { my: 'API page ၁၀၀ ဖတ်တယ်', en: 'Read 100 API pages' } },
  { id: 'read-250', icon: '⬣', metric: 'readCount', target: 250,
    title: { my: 'နှစ်ရာ့ငါးဆယ်', en: 'Quarter Thousand' },
    desc: { my: 'API page ၂၅၀ ဖတ်တယ်', en: 'Read 250 API pages' } },
  { id: 'read-all', icon: '♛', metric: 'readCount', target: (m) => m.totalWritten || Infinity,
    title: { my: 'အကုန်ဖတ်ပြီးသူ', en: 'Completionist' },
    desc: { my: 'ရေးပြီးသား API page အကုန် ဖတ်တယ်', en: 'Read every written API page' } },
  { id: 'cats-5', icon: '✦', metric: 'categoriesRead', target: 5,
    title: { my: 'နေရာစုံ', en: 'Explorer' },
    desc: { my: 'Category ၅ ခုက API တွေ ဖတ်တယ်', en: 'Read APIs from 5 categories' } },
  { id: 'cats-all', icon: '✧', metric: 'categoriesRead', target: 18,
    title: { my: 'Category အကုန်', en: 'Every Corner' },
    desc: { my: 'Category ၁၈ ခုလုံးက API တွေ ဖတ်တယ်', en: 'Read APIs from all 18 categories' } },
  { id: 'undoc-1', icon: '◐', metric: 'undocRead', target: 1,
    title: { my: 'လျှို့ဝှက်ချက်', en: 'Off the Map' },
    desc: { my: 'Undocumented API တစ်ခု ဖတ်တယ်', en: 'Read an undocumented API page' } },
  { id: 'daily-7', icon: '☀', metric: 'dailyDays', target: 7,
    title: { my: 'နေ့တိုင်း API', en: 'Daily Devotee' },
    desc: { my: 'API of the Day ကို ၇ ရက် မတူတဲ့နေ့တွေမှာ ကြည့်တယ်', en: 'See the API of the Day on 7 different days' } },
  { id: 'quiz-1', icon: '✓', metric: 'quizWins', target: 1,
    title: { my: 'Quiz အနိုင်ရ', en: 'Quiz Winner' },
    desc: { my: 'Quiz တစ်ခု အနိုင်ရတယ်', en: 'Win a quiz' } },
  { id: 'quiz-5', icon: '✔', metric: 'quizWins', target: 5,
    title: { my: 'Quiz ကျွမ်းကျင်', en: 'Quiz Sharp' },
    desc: { my: 'Quiz ၅ ခု အနိုင်ရတယ်', en: 'Win 5 quizzes' } },
  { id: 'quiz-25', icon: '♞', metric: 'quizWins', target: 25,
    title: { my: 'Quiz ဘုရင်', en: 'Quiz Royalty' },
    desc: { my: 'Quiz ၂၅ ခု အနိုင်ရတယ်', en: 'Win 25 quizzes' } },
  { id: 'share-1', icon: '➤', metric: 'shares', target: 1,
    title: { my: 'Share လုပ်သူ', en: 'Show-off' },
    desc: { my: 'Share card တစ်ခု ထုတ်တယ်', en: 'Generate a share card' } },
  { id: 'random-10', icon: '⚄', metric: 'randomClicks', target: 10,
    title: { my: 'ကံကောင်းသူ', en: 'Dice Roller' },
    desc: { my: 'Random API ကို ၁၀ ကြိမ် နှိပ်တယ်', en: 'Hit Random API 10 times' } },
  { id: 'konami', icon: '龍', metric: 'konami', target: 1,
    title: { my: 'နဂါးနိုးထခြင်း', en: 'Dragon Awakened' },
    desc: { my: 'Konami code နဲ့ နဂါးကို နှိုးတယ်', en: 'Wake the dragon with the Konami code' } },
];

export function achievementTarget(a: Achievement, m: FunMetrics): number {
  return typeof a.target === 'function' ? a.target(m) : a.target;
}
export function achievementDone(a: Achievement, m: FunMetrics): boolean {
  return m[a.metric] >= achievementTarget(a, m);
}
