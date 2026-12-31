# gwapi FUN lane — daily / achievements

Standalone components; nothing here edits Base.astro, global.css,
catalog.ts or the homepage. Pages already live at `/daily/` and
`/en/daily/` (base `/gwapi` applied by Astro + `lurl()` as usual).

## Files

| File | What |
|---|---|
| `fun.ts` | Pure logic: local-date key, FNV-1a seeded daily pick, achievement defs (20), localStorage key contract. No DOM/catalog import. |
| `fun-client.ts` | Browser engine: state load/save, visit+streak, read/quiz/share/random/konami recording, unlock toasts, `window.gwapiFun`, event hooks. Singleton `initFun()`. |
| `DailyApiCard.astro` | API of the Day. `compact` = homepage strip variant. Full = badges, summary, shuffle preview, back-to-today, share button, yesterday/tomorrow (blurred). |
| `RandomApiButton.astro` | Navigates to a random written API (same language, never current page). |
| `AchievementsPanel.astro` | Streak/stats chips + 20-achievement grid with progress bars + reset. |
| `ProgressRing.astro` | Standalone SVG ring (`value/total/label/href/cat`). |
| `CategoryProgress.astro` | Ring per category: your reads / written in category, live from state. |
| `ShareCardButton.astro` | Canvas 1200×630 PNG share card → download + preview. `followDaily` or explicit props. |
| `KonamiDragon.astro` | ↑↑↓↓←→←→BA (or type `dragon`) → CSS dragon-fire overlay + 30 s `html.gwapi-dragon` nav glow. |
| `FunTracker.astro` | Invisible; makes visits/reads/quiz-hooks count site-wide. |

## How the daily pick works

Pool = written APIs in that language, sorted by slug. Index =
`hashSeed("gwapi-daily:" + localDate) % pool.length` (FNV-1a + scramble,
in `fun.ts` — don't change the algorithm or history reshuffles).
Server renders the build-date pick as no-JS fallback; the client
recomputes for the visitor's **local** date and only then fetches that
API page's `<meta name="description">` (already the plain summary) —
so the card is correct even if the site isn't rebuilt for weeks, and
the embedded pool stays summary-free tuples (~27 KB full / ~14 KB
compact raw, much less gzipped). Same local date + same pool ⇒ same
API for everyone; MY/EN match while their written pools match.

## localStorage keys

- `gwapi-fun:v1:state` — canonical JSON state (shape documented in `fun.ts`):
  visit days, streak `{current,best}`, `read{slug:{ts,cat,undoc}}`,
  quiz `{wins,played}`, `dailySeen{date:slug}`, shares, randomClicks,
  konamiAt, unlocked timestamps.
- `gwapi-fun:v1:quiz-wins` / `gwapi-fun:v1:quiz-played` — mirror counters
  (decimal strings). **Quiz lane hook:** increment these, OR dispatch
  `window.dispatchEvent(new CustomEvent('gwapi:quiz-win'))`, OR call
  `window.gwapiFun.recordQuizWin()` (preferred). We take
  `max(state, mirror)` on load/focus/storage, so no win is lost.
- `gwapi-fun:v1:session` — sessionStorage; visit counted once per tab session.
- `gwapi-recent` — pre-existing key, read once to backfill up to 8 reads
  (no category, so rings catch up on revisit; totals count immediately).

Other hooks: `gwapi:quiz-played`, `gwapi:api-read` `{slug,category}`,
`window.gwapiFun.{recordRead,recordShare,recordRandom,getState,reset}`,
and `gwapi:daily` (dispatched by DailyApiCard, consumed by share button).
API-page reads are auto-detected from the URL by `initFun()` — category
from the breadcrumb link, undocumented from `h1 .badge.undoc` — so no
API-template edit is needed. Streak = consecutive local visit days;
miss a day → back to 1, best kept. Unlocks toast once (retroactive
backfill unlocks are marked silently). All local; no network except the
same-origin summary fetch. Reset button clears state + mirrors (not
`gwapi-recent`).

## Parent wiring (merge checklist)

1. **Base.astro** (once, before `</body>`): streak/reads/quiz hooks and
   the easter egg on every page —
   ```astro
   import FunTracker from '../components/fun/FunTracker.astro';
   import KonamiDragon from '../components/fun/KonamiDragon.astro';
   <FunTracker lang={lang} totalWritten={written.size} />
   <KonamiDragon lang={lang} />
   ```
   Then delete the `<KonamiDragon …/>` lines from `src/pages/daily.astro`
   and `src/pages/en/daily.astro` (harmless duplicate hidden overlay if
   left, but cleaner removed). Without FunTracker, visits only count on
   pages that include a fun component.
2. **Homepage** (both languages), inside/after `.home-strip`:
   ```astro
   import DailyApiCard from '../components/fun/DailyApiCard.astro'; // en: ../../
   <DailyApiCard lang="my" compact />
   ```
   Optional entry-card alongside Playground/Structures:
   `{ href: url('/daily/'), title: 'Daily', desc: 'ဒီနေ့ API · streak · achievements', hot: true }`
   (EN: `lurl('en','/daily/')`, desc "API of the day · streak · achievements").
3. **Nav** (optional): `<a href={L('/daily/')} class:list={['navbtn', { on: current === 'daily' }]}>Daily</a>`
   — daily pages already pass `current="daily"`. Sidebar Guide list can
   take a matching `Daily` link.
4. **API pages** (optional): `<ShareCardButton lang="my" name={d.name}
   slug={entry.id} summary={d.summary.replace(/<[^>]+>/g,'')} dll={d.dll}
   category={cat?.title} status={d.status} url={Astro.url.href} />`
   near `.ux-actions`.
5. **Quiz lane**: call `window.gwapiFun?.recordQuizWin()` on a win
   (guard with `?.` — exists wherever FunTracker or any fun component is
   mounted), or bump `gwapi-fun:v1:quiz-wins`.

Notes: styles are scoped per component on the existing CSS vars (toast +
konami styles are injected/global-prefixed `gwapi-fun-*`/`gwapi-konami-*`);
reduced-motion respected; no new dependencies; `cats-all` achievement
target is hardcoded 18 = current category count — bump in `fun.ts` if a
19th category lands.
