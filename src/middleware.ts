import {defineMiddleware} from 'astro:middleware';
import {isPublicPagePath, languageHref, localeFromPath, SPANISH} from './i18n/locale';
import {localizeHtml} from './i18n/localize-html';
import {removeWithdrawnGuideLinks} from './lib/withdrawn-guide-links';

export const onRequest = defineMiddleware(async ({url, site}, next) => {
  if (!isPublicPagePath(url.pathname)) return next();
  const spanish = localeFromPath(url.pathname) === SPANISH;
  const response = await next();
  const headers = new Headers(response.headers);
  const location = headers.get('location');
  if (location) {
    if (spanish) headers.set('location', languageHref(location, SPANISH));
    return new Response(response.body, {status: response.status, statusText: response.statusText, headers});
  }
  if (!headers.get('content-type')?.includes('text/html') || !response.body) return response;
  headers.delete('content-length');
  headers.delete('etag');
  if (spanish) headers.set('content-language', SPANISH);
  const origin = site?.origin ?? url.origin;
  const html = await response.text();
  const localized = spanish ? localizeHtml(html, origin) : html;
  return new Response(removeWithdrawnGuideLinks(localized, new URL(url.pathname, origin).href), {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
