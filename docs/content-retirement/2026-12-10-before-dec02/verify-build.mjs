import fs from 'node:fs/promises';
import path from 'node:path';
import {parseHTML} from 'linkedom';

const run = 'docs/content-retirement/2026-12-10-before-dec02';
const selected = JSON.parse(await fs.readFile(run + '/selection.json', 'utf8'));
const withdrawal = JSON.parse(await fs.readFile('src/data/withdrawnBuyingGuides.json', 'utf8'));
const removed = new Set(selected.removedUrls);
const normalizePath = pathname => pathname.replace(/^\/es(?=\/)/, '').replace(/\/?$/, '/');
const isWithdrawn = url => removed.has(url.origin + url.pathname.replace(/\/?$/, '/')) ||
  (normalizePath(url.pathname) === '/export-services/buying-guide/' && withdrawal.hubAnchors.includes(url.hash.slice(1)));
const sitemap = await fs.readFile('dist/sitemap.xml', 'utf8');
const canonical = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const markdown = JSON.parse(await fs.readFile('server/agent-markdown.generated.json', 'utf8'));
const actualRemoved = selected.baselineCanonicalUrls.filter(url => !canonical.includes(url));
if (actualRemoved.length !== 40 || actualRemoved.some(url => !removed.has(url))) throw new Error('Unexpected canonical deletion scope');
if (canonical.length !== selected.baselineCanonicalUrls.length - 40) throw new Error('Unexpected canonical count');
for (const url of removed) {
  if (canonical.includes(url) || markdown[new URL(url).pathname]) throw new Error('Withdrawn page remains discoverable: ' + url);
  try { await fs.access(path.join('dist', new URL(url).pathname, 'index.html')); throw new Error('Withdrawn HTML remains: ' + url); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
}
const retained = [];
for (const article of selected.keep) for (const prefix of ['', '/es']) {
  const href = prefix + article.href, url = 'https://keeyakauto.com' + href;
  const {document} = parseHTML(await fs.readFile(path.join('dist', href, 'index.html'), 'utf8'));
  if (!canonical.includes(url) || !markdown[href] || !document.querySelector('h1')) throw new Error('Retained article missing: ' + url);
  if (document.querySelector('link[rel="canonical"]')?.getAttribute('href') !== url) throw new Error('Retained canonical differs: ' + url);
  for (const lang of ['en', 'es', 'x-default']) if (!document.querySelector(`link[hreflang="${lang}"]`)) throw new Error('Lost alternate: ' + url);
  const baselineRoot = '../checkpoints/cloudflare-keeyakauto-20261210-daily-articles/assets';
  const baseline = parseHTML(await fs.readFile(path.join(baselineRoot, href, 'index.html'), 'utf8')).document;
  const paragraphs = doc => [...doc.querySelectorAll('article p')].map(p => p.textContent.replace(/\s+/g, ' ').trim());
  if (JSON.stringify(paragraphs(baseline)) !== JSON.stringify(paragraphs(document))) throw new Error('Retained article prose changed: ' + url);
  retained.push(url);
}
const broken = [], schemaReferences = [];
let linkCount = 0;
for (const url of canonical) {
  const {document} = parseHTML(await fs.readFile(path.join('dist', new URL(url).pathname, 'index.html'), 'utf8'));
  for (const link of document.querySelectorAll('a[href]')) {
    const target = new URL(link.getAttribute('href'), url);
    if (target.origin !== 'https://keeyakauto.com') continue;
    linkCount++;
    if (isWithdrawn(target)) broken.push({from: url, target: target.href});
  }
  for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
    const data = JSON.stringify(JSON.parse(script.textContent));
    for (const target of removed) if (data.includes(target)) schemaReferences.push({from: url, target});
  }
}
if (broken.length || schemaReferences.length) throw new Error(JSON.stringify({broken, schemaReferences}));
for (const prefix of ['', '/es']) {
  const {document} = parseHTML(await fs.readFile('dist' + prefix + '/export-services/buying-guide/index.html', 'utf8'));
  if (document.querySelector('#country-guides')) throw new Error('Empty country section remains');
  if (document.querySelectorAll('.guide-featured-card').length !== 3) throw new Error('Featured card layout incomplete');
  if (document.querySelectorAll('.guide-category').length !== 6) throw new Error('Unexpected topic layout');
}
const result = {verifiedAt: new Date().toISOString(), removedArticles: 20, removedLocaleUrls: 40,
  retainedArticles: 17, retainedLocaleUrls: retained.length, canonicalUrls: canonical.length,
  en: canonical.filter(url => !new URL(url).pathname.startsWith('/es/')).length,
  es: canonical.filter(url => new URL(url).pathname.startsWith('/es/')).length,
  checkedInternalLinks: linkCount, withdrawnLinkReferences: broken.length,
  withdrawnSchemaReferences: schemaReferences.length, htmlAndMarkdownRemoval: 'pass',
  retainedCanonicalAndHreflang: 'pass', retainedArticleParagraphs: 'unchanged', hubLayout: 'pass', deployment: 'not-performed'};
await fs.writeFile(run + '/build-verification.json', JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
