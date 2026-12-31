// gwapi FUN lane — browser state engine. Imported by every fun component;
// initFun() is a singleton, so any combination of components on a page is
// safe. Everything is localStorage-only; the only network call anywhere in
// this lane is DailyApiCard fetching a same-origin API page for its summary.
import {
  ACHIEVEMENTS, FUN_KEYS, achievementDone, dateKey, emptyState, metricsOf,
  shiftDateKey, type FunLang, type FunState,
} from './fun';

declare global {
  interface Window {
    gwapiFun?: GwapiFunApi;
    __gwapiFunInit?: boolean;
  }
}

export interface GwapiFunApi {
  getState(): FunState;
  recordQuizWin(): void;
  recordQuizPlayed(): void;
  recordRead(slug: string, category?: string, undoc?: boolean): void;
  recordDailySeen(date: string, slug: string): void;
  recordShare(): void;
  recordRandom(): void;
  recordKonami(): void;
  reset(): void;
}

let state: FunState | null = null;
let lang: FunLang = 'my';
let totalWritten = 0;
const listeners = new Set<(s: FunState) => void>();

function storageGet(k: string): string | null {
  try { return localStorage.getItem(k); } catch { return null; }
}
function storageSet(k: string, v: string) {
  try { localStorage.setItem(k, v); } catch { /* private mode / quota */ }
}

function load(): FunState {
  let s: FunState | null = null;
  try {
    const raw = storageGet(FUN_KEYS.state);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.v === 1) s = { ...emptyState(), ...parsed };
    }
  } catch { s = null; }
  const fresh = !s;
  if (!s) s = emptyState();
  // Backfill reads from the pre-existing gwapi-recent (last 8 API pages)
  // the first time we ever run, so returning readers don't start at zero.
  if (fresh) {
    try {
      const recent = JSON.parse(storageGet(FUN_KEYS.recent) || '[]');
      if (Array.isArray(recent)) {
        for (const r of recent) {
          if (r && typeof r.slug === 'string') s.read[r.slug] = { ts: Date.now() };
        }
      }
    } catch { /* ignore */ }
  }
  syncQuizMirrors(s);
  return s;
}

/** Quiz mirror keys: take the max so a quiz lane that only bumps the
 *  mirror counter (or only calls recordQuizWin) can never lose a win. */
function syncQuizMirrors(s: FunState) {
  const wins = parseInt(storageGet(FUN_KEYS.quizWins) || '0', 10);
  const played = parseInt(storageGet(FUN_KEYS.quizPlayed) || '0', 10);
  if (Number.isFinite(wins)) s.quiz.wins = Math.max(s.quiz.wins, wins);
  if (Number.isFinite(played)) s.quiz.played = Math.max(s.quiz.played, played);
  s.quiz.played = Math.max(s.quiz.played, s.quiz.wins);
}

function save() {
  if (!state) return;
  storageSet(FUN_KEYS.state, JSON.stringify(state));
  storageSet(FUN_KEYS.quizWins, String(state.quiz.wins));
  storageSet(FUN_KEYS.quizPlayed, String(state.quiz.played));
}

function notify() {
  if (!state) return;
  for (const fn of listeners) { try { fn(state); } catch { /* listener bug */ } }
  window.dispatchEvent(new CustomEvent('gwapi:fun-state', { detail: state }));
}

/** Subscribe to state changes (used by panels/rings). Returns unsubscribe. */
export function onFunState(fn: (s: FunState) => void): () => void {
  listeners.add(fn);
  if (state) fn(state);
  return () => listeners.delete(fn);
}

function evaluateUnlocks(announce: boolean) {
  if (!state) return;
  const m = metricsOf(state, totalWritten);
  const newly: string[] = [];
  for (const a of ACHIEVEMENTS) {
    if (!state.unlocked[a.id] && achievementDone(a, m)) {
      state.unlocked[a.id] = Date.now();
      newly.push(a.id);
    }
  }
  if (newly.length && announce) toast(newly);
}

function mutate(fn: (s: FunState) => void, announce = true) {
  if (!state) initFun();
  if (!state) return;
  fn(state);
  evaluateUnlocks(announce);
  save();
  notify();
}

// ── Toast (styles injected once; no global.css edit needed) ─────────────
let toastBox: HTMLElement | null = null;
function toast(ids: string[]) {
  const first = ACHIEVEMENTS.find((a) => a.id === ids[0]);
  if (!first) return;
  if (!document.getElementById('gwapi-fun-toast-style')) {
    const st = document.createElement('style');
    st.id = 'gwapi-fun-toast-style';
    st.textContent = `
      .gwapi-fun-toasts{position:fixed;right:14px;bottom:14px;z-index:9999;display:flex;flex-direction:column;gap:8px;pointer-events:none}
      .gwapi-fun-toast{pointer-events:auto;cursor:pointer;max-width:min(320px,86vw);background:var(--panel,#121218);color:var(--text,#d8d8e0);
        border:1px solid rgba(224,170,62,.6);border-left:3px solid var(--gold,#e0aa3e);padding:10px 13px;font-size:13px;line-height:1.45;
        box-shadow:0 8px 28px rgba(0,0,0,.55),0 0 14px rgba(224,170,62,.18);animation:gwapi-fun-in .35s ease}
      .gwapi-fun-toast b{color:var(--gold,#e0aa3e)}
      .gwapi-fun-toast .t{display:block;color:#fff;font-weight:700}
      @keyframes gwapi-fun-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
      @media (prefers-reduced-motion:reduce){.gwapi-fun-toast{animation:none}}`;
    document.head.appendChild(st);
  }
  if (!toastBox) {
    toastBox = document.createElement('div');
    toastBox.className = 'gwapi-fun-toasts';
    toastBox.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastBox);
  }
  const el = document.createElement('div');
  el.className = 'gwapi-fun-toast';
  el.setAttribute('role', 'status');
  const head = lang === 'en' ? 'Achievement unlocked' : 'Achievement ရပြီ';
  const more = ids.length > 1
    ? (lang === 'en' ? ` (+${ids.length - 1} more on the Daily page)` : ` (နောက်ထပ် ${ids.length - 1} ခု Daily page မှာ ကြည့်)`)
    : '';
  el.innerHTML = `<b>${head}</b><span class="t"></span><span class="d"></span>`;
  el.querySelector('.t')!.textContent = `${first.icon} ${first.title[lang]}`;
  el.querySelector('.d')!.textContent = first.desc[lang] + more;
  el.addEventListener('click', () => el.remove());
  toastBox.appendChild(el);
  setTimeout(() => el.remove(), 6000);
}

// ── Visit / streak ───────────────────────────────────────────────────────
function recordVisit() {
  const today = dateKey();
  mutate((s) => {
    // One "visit" per tab session, not per page load.
    let counted = false;
    try {
      counted = sessionStorage.getItem(FUN_KEYS.session) === '1';
      if (!counted) sessionStorage.setItem(FUN_KEYS.session, '1');
    } catch { counted = false; }
    if (!counted) s.visits++;
    if (!s.visitDays.includes(today)) {
      s.visitDays.push(today);
      if (s.visitDays.length > 400) s.visitDays = s.visitDays.slice(-400);
    }
    if (s.streak.lastDate !== today) {
      s.streak.current = s.streak.lastDate === shiftDateKey(today, -1)
        ? s.streak.current + 1
        : 1;
      s.streak.lastDate = today;
      s.streak.best = Math.max(s.streak.best, s.streak.current);
    }
    s.lastVisitDate = today;
  });
}

/** Auto-detect an API page from the URL (works under /gwapi and /gwapi/en)
 *  and record the read. Category/undocumented come from the page's own
 *  breadcrumb/badge when present, so no slug→category map is embedded. */
function recordCurrentPageRead() {
  const m = location.pathname.match(/\/api\/([a-z0-9_-]+)\/?$/i);
  if (!m) return;
  const slug = m[1].toLowerCase();
  const crumb = document.querySelector<HTMLAnchorElement>('.crumb a[href*="/category/"]');
  const cat = crumb?.getAttribute('href')?.match(/\/category\/([a-z0-9-]+)/)?.[1];
  const undoc = Boolean(document.querySelector('h1 .badge.undoc'));
  api.recordRead(slug, cat, undoc);
}

const api: GwapiFunApi = {
  getState: () => {
    if (!state) initFun();
    return state as FunState;
  },
  recordQuizWin: () => mutate((s) => {
    s.quiz.wins++; s.quiz.played = Math.max(s.quiz.played, s.quiz.wins);
    s.quiz.lastWinDate = dateKey();
  }),
  recordQuizPlayed: () => mutate((s) => { s.quiz.played++; }),
  recordRead: (slug, category, undoc) => {
    if (!slug) return;
    mutate((s) => {
      const prev = s.read[slug];
      s.read[slug] = {
        ts: prev?.ts ?? Date.now(),
        cat: category ?? prev?.cat,
        undoc: undoc ?? prev?.undoc,
      };
    });
  },
  recordDailySeen: (date, slug) => mutate((s) => { s.dailySeen[date] = slug; }),
  recordShare: () => mutate((s) => { s.shares++; }),
  recordRandom: () => mutate((s) => { s.randomClicks++; }),
  recordKonami: () => mutate((s) => { if (!s.konamiAt) s.konamiAt = Date.now(); }),
  reset: () => {
    state = emptyState();
    save();
    recordVisit();
    notify();
  },
};

export interface InitOpts { lang?: FunLang; totalWritten?: number }

/** Idempotent. First caller wins for lang/total; later callers may still
 *  supply totalWritten if the first didn't know it. */
export function initFun(opts: InitOpts = {}): GwapiFunApi {
  if (opts.lang) lang = opts.lang;
  else if (document.documentElement.lang === 'en') lang = 'en';
  if (opts.totalWritten) totalWritten = opts.totalWritten;
  if (!totalWritten) {
    const el = document.querySelector<HTMLElement>('[data-fun-total]');
    const n = el ? parseInt(el.dataset.funTotal || '0', 10) : 0;
    if (n > 0) totalWritten = n;
  }
  if (window.__gwapiFunInit) {
    if (state) { evaluateUnlocks(false); save(); notify(); }
    return api;
  }
  window.__gwapiFunInit = true;
  window.gwapiFun = api;
  state = load();
  // Retroactive unlocks (backfilled reads, quiz mirrors) are marked
  // silently on first load — no toast flood; new ones toast via mutate().
  evaluateUnlocks(false);
  save();
  window.addEventListener('gwapi:quiz-win', () => api.recordQuizWin());
  window.addEventListener('gwapi:quiz-played', () => api.recordQuizPlayed());
  window.addEventListener('gwapi:api-read', (e) => {
    const d = (e as CustomEvent).detail || {};
    if (d.slug) api.recordRead(String(d.slug), d.category, d.undoc);
  });
  // Another tab bumped a quiz mirror / state: re-sync.
  window.addEventListener('storage', (e) => {
    if (!state || !e.key || !e.key.startsWith('gwapi-fun:')) return;
    const before = state.quiz.wins;
    syncQuizMirrors(state);
    if (state.quiz.wins !== before) { evaluateUnlocks(true); save(); notify(); }
  });
  // Same-tab quiz lane that only bumps the mirror key: catch it when the
  // reader comes back to this tab / panel.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || !state) return;
    const before = state.quiz.wins;
    syncQuizMirrors(state);
    if (state.quiz.wins !== before) { evaluateUnlocks(true); save(); notify(); }
  });
  recordVisit();
  recordCurrentPageRead();
  notify();
  return api;
}

export function funLang(): FunLang { return lang; }
export function funTotalWritten(): number { return totalWritten; }
