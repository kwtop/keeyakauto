import fs from 'node:fs/promises';
import path from 'node:path';
const [run,url,status,evidence]=process.argv.slice(2);
if(!run||!url||!['requested','indexed','blocked','unknown','pending'].includes(status))throw new Error('Expected run,URL,status,evidence');
const file=path.join(run,'gsc-results.json'),data=JSON.parse(await fs.readFile(file,'utf8'));
const item=data.urls.find(x=>x.url===url);if(!item)throw new Error('URL not in current batch');
const event={at:new Date().toISOString(),status,evidence};item.status=status;item.events=[...(item.events??[]),event];
if(status==='requested'&&!data.confirmedRequests.includes(url))data.confirmedRequests.push(url);
if(data.confirmedRequests.length>10)throw new Error('Daily site limit exceeded');
await fs.writeFile(file,JSON.stringify(data,null,2)+'\n');
const shared='C:/Users/Administrator/Documents/ChatGPT/New project/gsc-keeyakauto-'+data.date;
await fs.writeFile(shared+'.json',JSON.stringify(data,null,2)+'\n');
await fs.writeFile(shared+'.md',`# KEEYAK Auto GSC — ${data.date}\n\n账号 ${data.account}，资源 ${data.property}，Wang Chrome 现场核对。\n\n本站当日确认索引请求 ${data.confirmedRequests.length}/10。Request indexing 回执不代表实际收录。\n\n## Sitemap\n\n${JSON.stringify(data.sitemap,null,2)}\n\n## URL 记录\n\n`+data.urls.map(x=>`- ${x.url} — ${x.status}`+(x.events?.length?` — ${x.events.at(-1).at}: ${x.events.at(-1).evidence}`:'')).join('\n')+'\n');
const stateFile='docs/daily-articles/publication-state.json',state=JSON.parse(await fs.readFile(stateFile,'utf8'));
const states=new Map(data.urls.map(x=>[x.url,x]));
state.pendingGsc=[...state.pendingGsc.filter(x=>!states.has(x.url)),...data.urls.filter(x=>!['requested','indexed'].includes(x.status))];
const batch=state.batches.find(x=>x.date===data.date);
if(batch){batch.gsc={confirmedRequests:data.confirmedRequests.length,sitemap:data.sitemap,remaining:state.pendingGsc.length};if(state.pendingGsc.length===0&&batch.deployment)batch.status='complete';}
for(const previous of state.batches.filter(x=>x.date!==data.date)){
  const pending=state.pendingGsc.filter(x=>(x.priorDate??x.date)===previous.date);
  if(previous.gsc){previous.gsc.remaining=pending.length;if(!pending.length&&previous.status==='published_gsc_partial'){previous.status='complete';previous.gsc.resolvedOn=data.date;}}
}
await fs.writeFile(stateFile,JSON.stringify(state,null,2)+'\n');
console.log(JSON.stringify({url,status,confirmedRequests:data.confirmedRequests.length,remaining:state.pendingGsc.length}));
