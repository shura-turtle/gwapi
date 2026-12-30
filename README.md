# gwapi — Myanmar Windows API Reference

Myanmar-language Windows API documentation (documented + undocumented/NT Native),
human Burmese explanations, beginner-readable. Design B: dark compact manual
(#161616, small text, monospace API titles, amber #c9a227 only for UNDOCUMENTED).

Live target: https://yunisonepoint.com/gwapi/ (subpath — Astro `base: '/gwapi'`).

## Run / build

```sh
npm install
npm run dev      # local dev (served under /gwapi/)
npm run build    # astro build + Pagefind index -> dist/
npm run preview  # preview the production build
```

Deploy = copy `dist/` contents to the web server's `gwapi/` directory.
No server runtime needed (fully static).

## Structure

- `src/content/api/<slug>.md` — one file per written API. Frontmatter:
  `name, dll, header, category, status, min_windows, summary, why_use,
  related, pitfalls, keywords, last_updated`. Body: Prototype / Parameters /
  Return value / Example.
- `src/data/catalog.ts` — Batch 1 master list (163 APIs, 10 categories),
  generated from `../your_files/gwapi-batch1-catalog.md`. Drives sidebar,
  category pages, API list, and search. Written vs not-yet is derived from
  which content files exist — nothing to update by hand when adding a page.
- `src/pages/` — home, `api/[slug]`, `category/[slug]`, `api-list`,
  `guides/process-access`, `search-index.json` (Ctrl+K search index).
- `src/layouts/Base.astro` — top bar + Ctrl+K search UI, category sidebar, rail.
- `src/lib/url.ts` — `url()` helper; ALL internal links must go through it
  so the `/gwapi` subpath base is applied.

## Adding an API page

1. Confirm the API is in `src/data/catalog.ts` (add it there if a new batch).
2. Create `src/content/api/<lowercase-name>.md` with the frontmatter above.
3. `npm run build` — sidebar, category, list, and search update automatically.

## Search

Ctrl+K UI searches the static `/gwapi/search-index.json` (name, DLL, category,
Burmese summary/keywords — all 163 entries). Pagefind also indexes the built
HTML into `dist/pagefind/` during `npm run build` for full-text use later.
