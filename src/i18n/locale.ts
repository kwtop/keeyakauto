export const SPANISH = 'es-419';
export type SiteLocale = 'en' | typeof SPANISH;

export function localeFromPath(path: string): SiteLocale {
  return /^\/es(?:\/|$)/.test(path) ? SPANISH : 'en';
}

export function englishPath(path: string): string {
  return localeFromPath(path) === SPANISH ? path.slice(3) || '/' : path;
}

export function isPublicPagePath(path: string): boolean {
  const plain = englishPath(path);
  return plain === '/' || /^\/(?:new-cars|used-cars|export-services|export|guides|about|contact|quote|privacy|terms)(?:\/|$)/.test(plain);
}

export function languageHref(href: string, locale: SiteLocale): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const [path] = href.split(/[?#]/, 1);
  if (!isPublicPagePath(path)) return href;
  const english = englishPath(path) + href.slice(path.length);
  return locale === SPANISH ? '/es' + english : english;
}
