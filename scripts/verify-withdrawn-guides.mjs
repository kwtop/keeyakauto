import fs from 'node:fs/promises';
import path from 'node:path';
import {parseHTML} from 'linkedom';

const run=process.argv[2];
if(!run)throw new Error('Usage: node scripts/verify-withdrawn-guides.mjs <run-directory>');
const withdrawn=JSON.parse(await fs.readFile('src/data/withdrawnBuyingGuides.json','utf8'));
const retired=new Set(withdrawn.paths.flatMap(route=>[route,'/es'+route]));
const sitemap=await fs.readFile('dist/sitemap.xml','utf8');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
const markdown=JSON.parse(await fs.readFile('server/agent-markdown.generated.json','utf8'));
const violations=[];
for(const route of retired){
  if(urls.some(url=>new URL(url).pathname===route))violations.push({route,kind:'sitemap'});
  if(markdown[route])violations.push({route,kind:'markdown'});
  try{await fs.access(path.join('dist',route,'index.html'));violations.push({route,kind:'html'});}
  catch(error){if(error.code!=='ENOENT')throw error;}
}
let internalLinks=0;
for(const url of urls){
  const {document}=parseHTML(await fs.readFile(path.join('dist',new URL(url).pathname,'index.html'),'utf8'));
  for(const link of document.querySelectorAll('a[href]')){
    const target=new URL(link.getAttribute('href'),url);
    if(target.origin!=='https://keeyakauto.com')continue;
    internalLinks++;
    if(retired.has(target.pathname.replace(/\/?$/,'/')))violations.push({from:url,target:target.href,kind:'internal-link'});
  }
  for(const script of document.querySelectorAll('script[type="application/ld+json"]')){
    const data=JSON.stringify(JSON.parse(script.textContent));
    for(const route of retired)if(data.includes('https://keeyakauto.com'+route))violations.push({from:url,target:route,kind:'schema'});
  }
}
const result={verifiedAt:new Date().toISOString(),withdrawnArticles:withdrawn.paths.length,withdrawnLocaleUrls:retired.size,canonicalUrls:urls.length,checkedInternalLinks:internalLinks,violations};
await fs.writeFile(path.join(run,'withdrawal-verification.json'),JSON.stringify(result,null,2)+'\n');
if(violations.length)throw new Error('Withdrawn content remains discoverable: '+JSON.stringify(violations.slice(0,10)));
console.log(JSON.stringify(result));
