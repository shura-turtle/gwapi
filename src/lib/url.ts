/** Prefix an internal path with the Astro base ("/gwapi"). */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}
/** Language-aware internal URL: Burmese at base, English under base/en. */
export function lurl(lang: string, path: string): string {
  return url((lang === 'en' ? '/en' : '') + (path.startsWith('/') ? path : '/' + path));
}
