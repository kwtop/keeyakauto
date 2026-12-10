import withdrawal from './withdrawnBuyingGuides.json';

const paths = new Set(withdrawal.paths);
const hubAnchors = new Set(withdrawal.hubAnchors);
const hub = '/export-services/buying-guide/';

export function isWithdrawnGuideHref(href: string, base = 'https://keeyakauto.com/'): boolean {
  let url: URL;
  try { url = new URL(href, base); } catch { return false; }
  if (url.origin !== new URL(base).origin && url.origin !== 'https://keeyakauto.com') return false;
  const pathname = url.pathname.replace(/^\/es(?=\/)/, '').replace(/\/?$/, '/');
  return paths.has(pathname) || (pathname === hub && hubAnchors.has(url.hash.slice(1)));
}

export function publishedGuideLinks<T extends {href: string}>(links: T[]): T[] {
  return links.filter(link => !isWithdrawnGuideHref(link.href));
}
