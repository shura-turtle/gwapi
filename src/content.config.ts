import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per API in src/content/api/<slug>.md
// Frontmatter follows the Batch 1 catalog schema; body holds
// Prototype / Parameters / Return value / Example sections.
const api = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/api' }),
  schema: z.object({
    name: z.string(),
    dll: z.string(),
    header: z.string(),
    category: z.string(), // category slug from src/data/catalog.ts
    status: z.enum(['documented', 'semidocumented', 'undocumented']),
    min_windows: z.string(),
    // Burmese "လူလိုပြောရင်" summary, shown under the title.
    summary: z.string(),
    // Burmese "ဘာလို့သုံးလဲ" box text (may contain inline HTML).
    why_use: z.string(),
    related: z.array(z.string()).default([]), // API names or guide slugs
    pitfalls: z.array(z.string()).default([]),
    // Extra search terms: Burmese keywords, A-variant alias, concepts.
    keywords: z.array(z.string()).default([]),
    last_updated: z.string().default('2026-12-30'),
  }),
});

const values = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/values' }),
  schema: z.object({ title: z.string(), api: z.string(), slug_ref: z.string() }),
});


const apiEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/api-en' }),
  schema: api.schema,
});
const valuesEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/values-en' }),
  schema: values.schema,
});
const guidesEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides-en' }),
  schema: z.object({ title: z.string(), description: z.string().default('') }),
});
// One Markdown file per struct in src/content/structures/<slug>.md
// Body holds Definition / Fields / Pitfalls; `related` lists API names
// that use the struct (template links the ones already written).
const structures = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/structures' }),
  schema: z.object({
    name: z.string(),
    header: z.string(),
    summary: z.string(),
    related: z.array(z.string()).default([]),
    last_updated: z.string().default('2026-12-31'),
  }),
});
const structuresEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/structures-en' }),
  schema: structures.schema,
});
// One Markdown file per enum/constant set in src/content/enums/<slug>.md
// Same frontmatter shape as structures; body holds value tables.
const enums = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/enums' }),
  schema: structures.schema,
});
const enumsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/enums-en' }),
  schema: structures.schema,
});
export const collections = { api, values, apiEn, valuesEn, guidesEn, structures, structuresEn, enums, enumsEn };
