import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const run=path.resolve(process.argv[2]);
const account='05d198374243a01e630885ea096ffdc2';
const profile=await fs.readFile('C:/Users/Administrator/.wrangler/config/keeyaktech.toml','utf8');
const token=profile.match(/^oauth_token\s*=\s*"([^"]+)"/m)?.[1];
if(!token)throw new Error('Missing authorized Cloudflare profile');
const response=await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/pages/projects/keeyakauto`,{headers:{Authorization:`Bearer ${token}`}});
const api=await response.json();
if(!api.success)throw new Error('Cloudflare project read failed: '+JSON.stringify(api.errors));
const project=api.result,config=project.deployment_configs.production;
if(project.name!=='keeyakauto'||project.production_branch!=='main'||!project.domains.includes('keeyakauto.com'))throw new Error('Wrong project or domain');
if(!config.d1_databases?.DB?.id||config.d1_databases.DB.id.startsWith('00000000'))throw new Error('Production database binding missing');
const sitemapResponse=await fetch('https://keeyakauto.com/sitemap.xml');
if(!sitemapResponse.ok)throw new Error('Live sitemap unavailable');
const sitemap=await sitemapResponse.text();
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
const info={checkedAt:new Date().toISOString(),project:project.name,branch:project.production_branch,domains:project.domains,previous:{id:project.canonical_deployment.id,url:project.canonical_deployment.url,status:project.canonical_deployment.latest_stage.status},productionConfigSha256:crypto.createHash('sha256').update(JSON.stringify(config)).digest('hex'),compatibilityDate:config.compatibility_date,flags:config.compatibility_flags,bindings:Object.keys(config.d1_databases),urls,localeCounts:{en:urls.filter(x=>!new URL(x).pathname.startsWith('/es/')).length,es:urls.filter(x=>new URL(x).pathname.startsWith('/es/')).length}};
const before=path.join(run,'project-before.json');
try{await fs.access(before);throw new Error('Existing preflight record must not be overwritten');}catch(e){if(e.code!=='ENOENT')throw e;}
await fs.writeFile(before,JSON.stringify(info,null,2)+'\n');
await fs.writeFile(path.join(run,'sitemap-before.xml'),sitemap);
console.log(JSON.stringify({previous:info.previous,counts:info.localeCounts,config:info.productionConfigSha256,bindings:info.bindings}));
