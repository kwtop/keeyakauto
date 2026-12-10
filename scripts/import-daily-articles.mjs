import {readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';

const runDirectory = process.argv[2];
const mode = process.argv[3] ?? 'english';
if (!runDirectory || !['english', 'bilingual'].includes(mode)) {
  throw new Error('Usage: node scripts/import-daily-articles.mjs <run-directory> [english|bilingual]');
}
const readJson = async file => JSON.parse(await readFile(file, 'utf8'));
const selected = await readJson(path.join(runDirectory, 'selection.json'));
const withdrawn = await readJson('src/data/withdrawnBuyingGuides.json');
for (const item of selected) {
  if (withdrawn.paths.includes(item.href)) throw new Error('User-withdrawn guide: select another article instead of restoring ' + item.href);
}
const articles = await readJson('src/data/vehicleBuyingArticles.json');
const translations = await readJson('src/data/vehicleBuyingArticles.es.json');
const spanishMetadata = mode === 'bilingual' ? await readJson(path.join(runDirectory, 'spanish-metadata.json')) : {};
const runDate = path.basename(runDirectory);
if (!/^\d{4}-\d{2}-\d{2}$/.test(runDate)) throw new Error('Expected a dated run directory');

function inline(text) {
  const result = [];
  const tokens = /\[([^\]]+)\]\(([^\s)]+)\)|\*\*([^*]+)\*\*/g;
  let offset = 0;
  for (const match of text.matchAll(tokens)) {
    if (match.index > offset) result.push(text.slice(offset, match.index));
    if (match[1]) {
      const href = match[2].replace(/^https:\/\/keeyakauto\.com(?=\/)/, '');
      result.push({text: match[1], href});
    } else result.push({text: match[3], bold: true});
    offset = match.index + match[0].length;
  }
  if (offset < text.length) result.push(text.slice(offset));
  return result;
}

function parseArticle(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').trim().split('\n');
  if (!lines[0].startsWith('# ')) throw new Error('Article must start with its H1');
  const title = lines.shift().slice(2).trim();
  const intro = [];
  const sections = [];
  const sourceMap = new Map();
  let blocks;
  let index = 0;
  const listPattern = /^(?:[-*] |\d+\. )(.+)/;
  const tableRow = line => line.trim().replace(/^\||\|$/g, '').split('|').map(cell => inline(cell.trim()));
  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) { index++; continue; }
    if (/^## (?:Quick Answer|Respuesta breve)$/.test(line)) { index++; continue; }
    if (line.startsWith('## ')) {
      blocks = [];
      sections.push({heading: line.slice(3), blocks});
      index++;
      continue;
    }
    if (!blocks) {
      const paragraph = [];
      while (index < lines.length && lines[index].trim() && !lines[index].startsWith('## ')) paragraph.push(lines[index++].trim());
      intro.push(inline(paragraph.join(' ')));
      continue;
    }
    if (line.startsWith('### ')) {
      blocks.push({type: 'heading', text: inline(line.slice(4))});
      index++;
      continue;
    }
    if (line.startsWith('>')) {
      const paragraphs=[];
      let paragraph=[];
      while(index<lines.length&&lines[index].trim().startsWith('>')){
        const text=lines[index++].trim().replace(/^>\s?/, '');
        if(text)paragraph.push(text);
        else if(paragraph.length){paragraphs.push(inline(paragraph.join(' ')));paragraph=[];}
      }
      if(paragraph.length)paragraphs.push(inline(paragraph.join(' ')));
      blocks.push({type:'quote',paragraphs});
      continue;
    }
    if (line.startsWith('|')) {
      const headings = tableRow(line);
      index++;
      if (!/^\|[\s:|\-]+\|$/.test(lines[index]?.trim() ?? '')) throw new Error('Missing table separator');
      index++;
      const rows = [];
      while (index < lines.length && lines[index].trim().startsWith('|')) {
        const cells = tableRow(lines[index++]);
        if (cells.length !== headings.length) throw new Error('Unequal table column count');
        rows.push(cells);
      }
      blocks.push({type: 'table', headings, rows});
      continue;
    }
    if (listPattern.test(line)) {
      const ordered = /^\d+\./.test(line);
      const items = [];
      while (index < lines.length && listPattern.test(lines[index].trim())) items.push(inline(lines[index++].trim().replace(listPattern, '$1')));
      blocks.push({type: 'list', items, ...(ordered ? {ordered: true} : {})});
      continue;
    }
    const paragraph = [];
    while (index < lines.length && lines[index].trim() && !/^(?:##|\||[-*] |\d+\. )/.test(lines[index].trim())) paragraph.push(lines[index++].trim());
    if (!paragraph.length) throw new Error('Unsupported Markdown line: ' + lines[index]);
    blocks.push({type: 'paragraph', text: inline(paragraph.join(' '))});
  }
  for (const match of markdown.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g)) {
    if (!new URL(match[2]).hostname.endsWith('keeyakauto.com')) sourceMap.set(match[2], {label: match[1], href: match[2]});
  }
  if (!intro.length || !sections.length || !sourceMap.size) throw new Error('Article is missing its introduction, sections or references');
  return {title, intro, sections, sources: [...sourceMap.values()]};
}

for (const item of selected) {
  const parsed = parseArticle(await readFile(path.join(runDirectory, item.slug + '.en.md'), 'utf8'));
  const previousIndex = articles.findIndex(article => article.href === item.href);
  const previous = previousIndex >= 0 ? articles[previousIndex] : undefined;
  const article = {
    slug: item.slug, href: item.href, topic: item.topic, title: parsed.title,
    seoTitle: item.seoTitle, description: item.description, reviewed: runDate,
    ...(previous?.published ? {published: previous.published} : item.action === 'new' ? {published: runDate} : {}),
    image: item.image, intro: parsed.intro, sections: parsed.sections, sources: parsed.sources,
  };
  if (previousIndex >= 0) articles[previousIndex] = article;
  else articles.push(article);
  if (mode === 'bilingual') {
    const spanish = parseArticle(await readFile(path.join(runDirectory, item.slug + '.es.md'), 'utf8'));
    const metadata = spanishMetadata[item.slug];
    if (!metadata?.seoTitle || !metadata?.description || !metadata?.topic) throw new Error('Missing Spanish metadata: ' + item.slug);
    if (parsed.sections.length !== spanish.sections.length) throw new Error('Translation section count differs: ' + item.slug);
    translations[item.slug] = {...metadata, ...spanish};
  }
}
await writeFile('src/data/vehicleBuyingArticles.json', JSON.stringify(articles, null, 2) + '\n');
if (mode === 'bilingual') await writeFile('src/data/vehicleBuyingArticles.es.json', JSON.stringify(translations, null, 2) + '\n');
console.log(JSON.stringify({imported: selected.length, mode}));
