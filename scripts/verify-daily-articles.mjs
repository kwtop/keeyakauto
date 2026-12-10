import fs from 'node:fs/promises';
import path from 'node:path';
import {parseHTML} from 'linkedom';
const run=process.argv[2];
const runDate=path.basename(run);
const selected=JSON.parse(await fs.readFile(path.join(run,'selection.json'),'utf8'));
const english=JSON.parse(await fs.readFile('src/data/vehicleBuyingArticles.json','utf8'));
const spanish=JSON.parse(await fs.readFile('src/data/vehicleBuyingArticles.es.json','utf8'));
const sitemap=await fs.readFile('dist/sitemap.xml','utf8');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
const before=JSON.parse(await fs.readFile(path.join(run,'project-before.json'),'utf8'));
const removed=before.urls.filter(url=>!urls.includes(url));
const withdrawn=JSON.parse(await fs.readFile('src/data/withdrawnBuyingGuides.json','utf8'));
const approvedWithdrawals=new Set(withdrawn.paths.flatMap(href=>['https://keeyakauto.com'+href,'https://keeyakauto.com/es'+href]));
const unexpectedRemoved=removed.filter(url=>!approvedWithdrawals.has(url));
if(unexpectedRemoved.length)throw new Error('Unexpected removed canonical URLs: '+unexpectedRemoved.join(', '));
const normalize=text=>text.replace(/\s+/g,' ').trim();
const plain=parts=>normalize(parts.map(part=>typeof part==='string'?part:part.text).join(''));
const results=[];
for(const item of selected){
  const source=english.find(a=>a.slug===item.slug),translation=spanish[item.slug];
  for(const [locale,article]of [['en',source],['es',translation]]){
    const href=(locale==='es'?'/es':'')+item.href,canonical='https://keeyakauto.com'+href;
    const {document}=parseHTML(await fs.readFile(path.join('dist',href,'index.html'),'utf8'));
    const root=document.querySelector('article.vehicle-buying-article');
    if(!root||root.querySelector('h1')?.textContent!==article.title)throw new Error('Wrong body: '+href);
    const text=normalize(root.textContent);
    const expected=[...article.intro,...article.sections.flatMap(section=>section.blocks.flatMap(block=>block.type==='paragraph'||block.type==='heading'?[block.text]:block.type==='list'?block.items:block.type==='quote'?block.paragraphs:[...block.headings,...block.rows.flat()]))];
    for(const parts of expected)if(!text.includes(plain(parts)))throw new Error('Missing full text on '+href+': '+plain(parts).slice(0,100));
    if(document.querySelector('link[rel="canonical"]')?.getAttribute('href')!==canonical)throw new Error('Wrong canonical: '+href);
    for(const [lang,target]of [['en',item.href],['es','/es'+item.href],['x-default',item.href]]){
      const link=document.querySelector(`link[hreflang="${lang}"]`);
      if(link?.getAttribute('href')!=='https://keeyakauto.com'+target)throw new Error('Wrong hreflang '+lang+': '+href);
    }
    if(!urls.includes(canonical))throw new Error('Missing sitemap URL: '+canonical);
    if(!sitemap.includes(`<loc>${canonical}</loc><lastmod>${runDate}</lastmod>`))throw new Error('Missing actual article lastmod: '+href);
    const graph=JSON.parse([...document.querySelectorAll('script[type="application/ld+json"]')].find(el=>el.textContent.includes('"@graph"')&&el.textContent.includes('"Article"')).textContent)['@graph'];
    const schema=graph.find(node=>node['@type']==='Article');
    if(schema.inLanguage!==(locale==='es'?'es-419':'en')||schema.headline!==article.title||schema.dateModified!==runDate)throw new Error('Wrong localized article schema: '+href);
    if(item.action==='new'&&schema.datePublished!==runDate)throw new Error('Missing publication date: '+href);
    const bad=[];
    for(const link of root.querySelectorAll('a[href]')){
      const url=new URL(link.getAttribute('href'),canonical);
      if(url.origin!=='https://keeyakauto.com')continue;
      if(locale==='es'&&!url.pathname.startsWith('/es/')&&!url.pathname.startsWith('/downloads/'))bad.push('Nonlocalized '+url.href);
      const file=path.join('dist',decodeURIComponent(url.pathname),url.pathname.endsWith('/')?'index.html':'');
      try{await fs.access(file);}catch{bad.push('Missing '+url.href);continue;}
      if(url.hash){const dest=parseHTML(await fs.readFile(file,'utf8')).document;if(!dest.getElementById(decodeURIComponent(url.hash.slice(1))))bad.push('Missing anchor '+url.href);}
    }
    if(bad.length)throw new Error(bad.join('\n'));
    for(const image of root.querySelectorAll('img'))await fs.access(path.join('dist',image.getAttribute('src')));
    const enBlocks=source.sections.map(s=>s.blocks.map(b=>b.type));
    if(JSON.stringify(enBlocks)!==JSON.stringify(article.sections.map(s=>s.blocks.map(b=>b.type))))throw new Error('Structural translation gap: '+href);
    if(JSON.stringify(source.sources.map(s=>s.href).sort())!==JSON.stringify(article.sources.map(s=>s.href).sort()))throw new Error('Citation translation gap: '+href);
    results.push({href,title:article.title,words:text.split(' ').length,sections:article.sections.length,tables:root.querySelectorAll('table').length,sources:article.sources.length,internalLinks:'pass',fullText:'pass',schema:'pass'});
  }
}
const result={verifiedAt:new Date().toISOString(),pages:results,canonicalCount:urls.length,en:urls.filter(u=>!new URL(u).pathname.startsWith('/es/')).length,es:urls.filter(u=>new URL(u).pathname.startsWith('/es/')).length,removed};
await fs.writeFile(path.join(run,'content-verification.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
