import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {parseHTML} from 'linkedom';

const run='docs/content-retirement/2026-12-10-before-dec02';
const release=run+'/release',origin='https://keeyakauto.com';
const before=JSON.parse(await fs.readFile(release+'/project-before.json','utf8'));
const selected=JSON.parse(await fs.readFile(run+'/selection.json','utf8'));
const markdown=JSON.parse(await fs.readFile('server/agent-markdown.generated.json','utf8'));
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
const profile=await fs.readFile('C:/Users/Administrator/.wrangler/config/keeyaktech.toml','utf8');
const token=profile.match(/^oauth_token\s*=\s*"([^"]+)"/m)?.[1];
if(!token)throw Error('Authorized Cloudflare profile missing');
const api=await(await fetch('https://api.cloudflare.com/client/v4/accounts/05d198374243a01e630885ea096ffdc2/pages/projects/keeyakauto',{headers:{Authorization:`Bearer ${token}`}})).json();
if(!api.success)throw Error('Cloudflare project read failed');
const project=api.result,deployment=project.canonical_deployment;
if(hash(JSON.stringify(project.deployment_configs.production))!==before.productionConfigSha256)throw Error('Production runtime configuration changed');
if(deployment.id===before.previous.id||deployment.latest_stage.status!=='success'||deployment.environment!=='production')throw Error('New successful production deployment not active');
const sitemapResponse=await fetch(origin+'/sitemap.xml'),sitemap=await sitemapResponse.text();
if(!sitemapResponse.ok||hash(sitemap)!==hash(await fs.readFile('dist/sitemap.xml','utf8')))throw Error('Live sitemap differs');
const liveUrls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const actualRemoved=before.urls.filter(url=>!liveUrls.includes(url));
if(liveUrls.length!==576||actualRemoved.length!==40||actualRemoved.some(url=>!selected.removedUrls.includes(url)))throw Error('Sitemap deletion boundary differs');
const robotsResponse=await fetch(origin+'/robots.txt'),robots=await robotsResponse.text();
if(!robotsResponse.ok||!robots.includes('Sitemap: '+origin+'/sitemap.xml'))throw Error('Sitemap declaration missing');
async function mapLimit(items,limit,fn){let next=0;const result=new Array(items.length);await Promise.all(Array.from({length:limit},async()=>{while(next<items.length){const i=next++;result[i]=await fn(items[i]);}}));return result;}
const removed=await mapLimit(selected.removedUrls,4,async url=>{
  const statuses=[];
  for(const accept of ['text/html','text/markdown']){const response=await fetch(url,{headers:{Accept:accept},redirect:'manual'});await response.arrayBuffer();if(response.status!==404)throw Error('Withdrawn URL still available: '+url+' '+accept+' '+response.status);statuses.push({accept,status:response.status});}
  return {url,responses:statuses};
});
console.log('Verified all 40 withdrawn URLs in HTML and Markdown');
const normalized=value=>value.replace(/\s+/g,' ').trim();
const imageCache=new Map();
async function verifyImage(src){const url=new URL(src,origin).href;if(!imageCache.has(url))imageCache.set(url,(async()=>{const response=await fetch(url);await response.arrayBuffer();if(!response.ok)throw Error('Image unavailable: '+url);return response.status;})());return imageCache.get(url);}
const retainedRoutes=selected.keep.flatMap(item=>[item.href,'/es'+item.href]);
const retained=await mapLimit(retainedRoutes,3,async route=>{
  const url=origin+route,response=await fetch(url),html=await response.text();
  if(response.status!==200)throw Error('Retained page unavailable: '+url);
  const doc=parseHTML(html).document,local=parseHTML(await fs.readFile(path.join('dist',route,'index.html'),'utf8')).document;
  const text=normalized(doc.querySelector('article')?.textContent??''),expected=normalized(local.querySelector('article')?.textContent??'');
  if(!text||hash(text)!==hash(expected))throw Error('Full article body differs: '+url);
  if(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')!==url)throw Error('Canonical differs: '+url);
  const alternates=d=>[...d.querySelectorAll('link[hreflang]')].map(e=>e.outerHTML).join('');
  if(alternates(doc)!==alternates(local))throw Error('Hreflang differs: '+url);
  const schema=d=>[...d.querySelectorAll('script[type="application/ld+json"]')].map(e=>e.textContent).join('');
  if(schema(doc)!==schema(local))throw Error('Schema differs: '+url);
  for(const anchor of doc.querySelectorAll('a[href]'))if(selected.removedUrls.includes(new URL(anchor.getAttribute('href'),url).href))throw Error('Stale link on retained page: '+url);
  const entry=markdown[route],mdResponse=await fetch(url,{headers:{Accept:'text/markdown'}}),md=await mdResponse.text();
  if(!mdResponse.ok||!mdResponse.headers.get('content-type')?.includes('text/markdown')||hash(md)!==hash(await fs.readFile('dist'+entry.asset,'utf8')))throw Error('Markdown body differs: '+url);
  if(mdResponse.headers.get('etag')?.replace(/^W\//,'')!==entry.etag||!mdResponse.headers.get('vary')?.toLowerCase().includes('accept'))throw Error('Markdown negotiation differs: '+url);
  const conditional=await fetch(url,{headers:{Accept:'text/markdown','If-None-Match':entry.etag}});await conditional.arrayBuffer();if(conditional.status!==304)throw Error('Markdown conditional differs: '+url);
  const images=[...doc.querySelectorAll('article img[src]')].map(e=>e.getAttribute('src'));
  const imageStatuses=await Promise.all(images.map(verifyImage));
  return {url,status:response.status,articleTextSha256:hash(text),canonical:'pass',hreflang:'pass',schema:'pass',markdown:'full-body-sha256-match',conditionalStatus:conditional.status,images:images.length,imageStatuses};
});
const hubs=[];
for(const prefix of ['','/es']){
  const url=origin+prefix+'/export-services/buying-guide/',response=await fetch(url),doc=parseHTML(await response.text()).document;
  if(!response.ok||doc.querySelector('#country-guides')||doc.querySelectorAll('.guide-featured-card').length!==3||doc.querySelectorAll('.guide-category').length!==6)throw Error('Live hub layout differs: '+url);
  for(const item of selected.keep)if(!doc.querySelector(`a[href="${prefix+item.href}"]`))throw Error('Retained article absent from hub: '+item.href);
  for(const a of doc.querySelectorAll('a[href]'))if(selected.removedUrls.includes(new URL(a.getAttribute('href'),url).href))throw Error('Stale hub link');
  hubs.push({url,status:response.status,articleLinks:17,featuredCards:3,groups:6,withdrawnLinks:0});
}
const result={verifiedAt:new Date().toISOString(),deployment:{id:deployment.id,url:deployment.url,status:deployment.latest_stage.status,environment:deployment.environment,createdOn:deployment.created_on,previous:before.previous.id,commitHash:deployment.deployment_trigger?.metadata?.commit_hash,productionConfigSha256:before.productionConfigSha256,unchangedRuntimeBindings:true},sitemap:{status:sitemapResponse.status,sha256:hash(sitemap),canonicalUrls:liveUrls.length,en:liveUrls.filter(u=>!new URL(u).pathname.startsWith('/es/')).length,es:liveUrls.filter(u=>new URL(u).pathname.startsWith('/es/')).length,removed:actualRemoved},removed,retained,hubs,checkedUniqueImages:imageCache.size,robotsSitemap:'pass'};
await fs.writeFile(release+'/live-verification.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({deployment:result.deployment,sitemap:{...result.sitemap,removed:result.sitemap.removed.length},withdrawnUrls:removed.length,retainedPages:retained.length,checkedUniqueImages:imageCache.size,hubs}));
