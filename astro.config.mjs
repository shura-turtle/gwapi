import { defineConfig } from 'astro/config';

// Live site: https://yunisonepoint.com/gwapi/  (subpath deployment)
// `base` makes Astro emit asset URLs under /gwapi; internal links in
// templates go through the url() helper in src/lib/url.ts.
export default defineConfig({
  site: process.env.SITE_URL || 'https://yunisonepoint.com',
  base: '/gwapi',
  trailingSlash: 'ignore',
  markdown: { shikiConfig: { theme: 'github-dark-dimmed', wrap: false } },
});
