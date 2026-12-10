import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {parseHTML} from 'linkedom';
const run=process.argv[2],origin='https://keeyakauto.com';
const selected=JSON.parse(await fs.readFile(path.join(run,'selection.json'),'utf8'));
const before=JSON.parse(await fs.readFile(path.join(run,'project-before.json'),'utf8'));
const manifest=JSON.parse(await fs.readFile('server/agent-markdown.generated.json','utf8'));
const profile=await fs.readFile('C:/Users/Administrator/.wrangler/config/keeyaktech.toml','utf8');
const token=profile.match(/^oauth_token\s*=\s*"([^"]+)"/m)[1];
const api=await(await fetch('https://api.cloudflare.com/client/v4/accounts/05d198374243a01e630885ea096ffdc2/pages/projects/keeyakauto',{headers:{Authorization:`Bearer ${token}`}})).json();
if(!api.success)throw new Error('Cloudflare read failed');
const project=api.result,config=project.deployment_configs.production;
const hash=text=>crypto.createHash('sha256').update(text).digest('hex');
if(hash(JSON.stringify(config))!==before.productionConfigSha256)throw new Error('Production runtime configuration changed');
if(project.canonical_deployment.id===before.previous.id||project.canonical_deployment.latest_stage.status!=='success')throw new Error('New successful production deployment not active');
const sitemapResponse=await fetch(origin+'/sitemap.xml'),sitemap=await sitemapResponse.text();
if(!sitemapResponse.ok||hash(sitemap)!==hash(await fs.readFile('dist/sitemap.xml','utf8')))throw new Error('Production sitemap differs');
const results=[];
const normalize=value=>value.replace(/\s+/g,' ').trim();
for(const item of selected)for(const prefix of['','/es']){
  const route=prefix+item.href,url=origin+route;
  const response=await fetch(url),html=await response.text();
  if(response.status!==200)throw new Error('Live page not200: '+url);
  const doc=parseHTML(html).document,local=parseHTML(await fs.readFile(path.join('dist',route,'index.html'),'utf8')).document;
  const actual=normalize(doc.querySelector('article.vehicle-buying-article')?.textContent??'');
  const expected=normalize(local.querySelector('article.vehicle-buying-article').textContent);
  if(!actual||hash(actual)!==hash(expected))throw new Error('Live full body differs: '+url);
  if(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')!==url)throw new Error('Live canonical differs');
  if([...doc.querySelectorAll('link[hreflang]')].map(e=>e.outerHTML).join('')!==[...local.querySelectorAll('link[hreflang]')].map(e=>e.outerHTML).join(''))throw new Error('Live hreflang differs');
  const schema=doc.querySelectorAll('script[type="application/ld+json"]');
  if([...schema].map(e=>e.textContent).join('')!==[...local.querySelectorAll('script[type="application/ld+json"]')].map(e=>e.textContent).join(''))throw new Error('Live schema differs');
  const entry=manifest[route],mdResponse=await fetch(url,{headers:{Accept:'text/markdown'}}),md=await mdResponse.text();
  if(!mdResponse.ok||!mdResponse.headers.get('content-type')?.includes('text/markdown')||hash(md)!==hash(await fs.readFile('dist'+entry.asset,'utf8')))throw new Error('Live Markdown differs: '+url);
  if(mdResponse.headers.get('etag')?.replace(/^W\//,'')!==entry.etag||!mdResponse.headers.get('vary')?.toLowerCase().includes('accept'))throw new Error('Live Markdown negotiation differs');
  const conditional=await fetch(url,{headers:{Accept:'text/markdown','If-None-Match':entry.etag}});if(conditional.status!==304)throw new Error('Markdown conditional response differs');
  const image=doc.querySelector('article img').getAttribute('src'),imageResponse=await fetch(origin+image);if(!imageResponse.ok)throw new Error('Live image unavailable');
  results.push({url,status:response.status,articleTextSha256:hash(actual),canonical:'pass',hreflang:'pass',schema:'pass',markdown:'full-body-sha256-match',markdownConditionalStatus:conditional.status,imageStatus:imageResponse.status});
}
for(const prefix of['','/es'])for(const hub of['/guides/comparisons/','/export-services/buying-guide/']){
  const response=await fetch(origin+prefix+hub),doc=parseHTML(await response.text()).document;
  const targets=selected.filter(a=>hub.includes('comparisons')?a.href.includes('/guides/comparisons/'):a.href.includes('/buying-guide/'));
  for(const item of targets)if(!doc.querySelector(`a[href="${prefix+item.href}"]`))throw new Error('Live discovery link missing: '+prefix+item.href);
}
const liveUrls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
const result={verifiedAt:new Date().toISOString(),deployment:{id:project.canonical_deployment.id,url:project.canonical_deployment.url,status:project.canonical_deployment.latest_stage.status,environment:project.canonical_deployment.environment,createdOn:project.canonical_deployment.created_on,previous:before.previous.id,productionConfigSha256:before.productionConfigSha256,unchangedRuntimeBindings:true},sitemap:{status:sitemapResponse.status,sha256:hash(sitemap),canonicalUrls:liveUrls.length,en:liveUrls.filter(u=>!new URL(u).pathname.startsWith('/es/')).length,es:liveUrls.filter(u=>new URL(u).pathname.startsWith('/es/')).length,removed:before.urls.filter(u=>!liveUrls.includes(u))},pages:results,collectionEntrances:'pass'};
await fs.writeFile(path.join(run,'live-verification.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
