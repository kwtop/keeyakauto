import {parseHTML} from 'linkedom';
import {isWithdrawnGuideHref} from '../data/guidePublication';

// Keep prose intact when its supporting article has been withdrawn. Navigation
// items disappear; inline anchors become ordinary text rather than dead links.
export function removeWithdrawnGuideLinks(html: string, base: string): string {
  if (!html.includes('buying-guide')) return html;
  const {document} = parseHTML(html);
  let changed = false;
  for (const link of document.querySelectorAll('a[href]')) {
    if (!isWithdrawnGuideHref(link.getAttribute('href') ?? '', base)) continue;
    const parent = link.parentElement;
    if (parent?.localName === 'li' && parent.textContent?.trim() === link.textContent?.trim()) parent.remove();
    else if (link.closest('nav, footer') || link.classList.contains('tc-button')) link.remove();
    else link.replaceWith(...Array.from(link.childNodes));
    changed = true;
  }
  function clean(value: unknown): unknown {
    if (typeof value === 'string') return isWithdrawnGuideHref(value, base) ? undefined : value;
    if (Array.isArray(value)) return value.map(clean).filter(item => item !== undefined);
    if (!value || typeof value !== 'object') return value;
    const item = value as Record<string, unknown>;
    if (['url', 'item'].some(key => typeof item[key] === 'string' && isWithdrawnGuideHref(item[key] as string, base))) return undefined;
    return Object.fromEntries(Object.entries(item).flatMap(([key, field]) => {
      const next = clean(field);
      return next === undefined ? [] : [[key, next]];
    }));
  }
  for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
    const before = script.textContent ?? '';
    if (!before.includes('buying-guide')) continue;
    const after = JSON.stringify(clean(JSON.parse(before))).replaceAll('<', '\\u003c');
    if (after !== before) { script.textContent = after; changed = true; }
  }
  return changed ? document.toString() : html;
}
