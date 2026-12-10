import {parseHTML} from 'linkedom';
import {englishPath, isPublicPagePath, languageHref, SPANISH} from './locale';
import {translate, type SpanishMessages} from './translate';
import siteText from './es.json';
import interfaceText from './es-interface.json';

const messages: SpanishMessages = {...siteText, ...interfaceText};
const t = (source: string) => translate(messages, source);
const textAttributes = ['alt', 'title', 'placeholder', 'aria-label', 'aria-description', 'data-empty-label', 'data-document-title', 'data-document-description', 'data-view-all-label'];
const untranslatedTags = new Set(['script', 'style', 'svg', 'template', 'astro-island']);
const schemaText = new Set(['name', 'description', 'text', 'headline', 'alternativeHeadline', 'caption', 'serviceType', 'category', 'articleSection', 'areaServed', 'addressRegion', 'addressCountry', 'addressLocality', 'streetAddress']);
const schemaUrls = new Set(['url', 'item', 'mainEntityOfPage']);

function localizeUrl(source: string, origin: string): string {
  if (source.startsWith('/') && !source.startsWith('//')) return languageHref(source, SPANISH);
  if (!source.startsWith(origin + '/')) return source;
  return origin + languageHref(source.slice(origin.length), SPANISH);
}

function updateBody(node: Node, origin: string, translateText = true) {
  if (node.nodeType === 3) {
    if (translateText) node.nodeValue = t(node.nodeValue ?? '');
    return;
  }
  if (node.nodeType !== 1) return;
  const element = node as Element;
  if (untranslatedTags.has(element.localName) || element.hasAttribute('data-language-link')) return;
  const translateChildren = translateText && element.getAttribute('lang') !== SPANISH;
  if (translateChildren) {
    for (const attribute of textAttributes) {
      const text = element.getAttribute(attribute);
      if (text) element.setAttribute(attribute, t(text));
    }
  }
  for (const attribute of ['href', 'action']) {
    const value = element.getAttribute(attribute);
    if (value) element.setAttribute(attribute, localizeUrl(value, origin));
  }
  // Entity decoding can split a sentence into several adjacent text nodes.
  if (translateChildren && !element.childElementCount && element.childNodes.length > 1) {
    const source = element.textContent ?? '';
    const localized = t(source);
    if (localized !== source) {
      element.textContent = localized;
      return;
    }
  }
  for (const child of Array.from(element.childNodes)) updateBody(child, origin, translateChildren);
}

function localizeSchema(value: unknown, origin: string): unknown {
  if (Array.isArray(value)) return value.map(item => localizeSchema(item, origin));
  if (!value || typeof value !== 'object') return value;
  const entity = value as Record<string, unknown>;
  const sharedEntity = ['Organization', 'WebSite', 'Person'].includes(String(entity['@type']));
  return Object.fromEntries(Object.entries(entity).map(([key, field]) => {
    if (typeof field !== 'string') return [key, localizeSchema(field, origin)];
    if (key === 'inLanguage') return [key, sharedEntity ? field : SPANISH];
    if (schemaUrls.has(key) && !sharedEntity) return [key, localizeUrl(field, origin)];
    if (key === '@id' && field.startsWith(origin + '/') && !sharedEntity) {
      const url = new URL(field);
      if (url.pathname !== '/' || !['#organization', '#website', '#brand'].includes(url.hash)) {
        if (isPublicPagePath(englishPath(url.pathname))) return [key, localizeUrl(field, origin)];
      }
    }
    return [key, schemaText.has(key) ? t(field) : field];
  }));
}

export function localizeHtml(html: string, origin: string): string {
  const {document} = parseHTML(html);
  if (!document.documentElement || !document.head) return html;
  document.documentElement.setAttribute('lang', SPANISH);
  const refresh = document.head.querySelector('meta[http-equiv="refresh"]');
  if (refresh) {
    const content = refresh.getAttribute('content') ?? '';
    refresh.setAttribute('content', content.replace(/(url=)(.+)$/i, (_whole, prefix, url) => prefix + localizeUrl(url, origin)));
    return document.toString();
  }
  for (const node of document.head.querySelectorAll('title, meta[name="description"], meta[property="og:title"], meta[property="og:description"]')) {
    if (node.localName === 'title') node.textContent = t(node.textContent ?? '');
    else node.setAttribute('content', t(node.getAttribute('content') ?? ''));
  }
  updateBody(document.body, origin);
  for (const node of document.querySelectorAll('script[type="application/ld+json"]')) {
    const data = localizeSchema(JSON.parse(node.textContent ?? ''), origin);
    node.textContent = JSON.stringify(data).replaceAll('<', '\\u003c');
  }
  return document.toString();
}
