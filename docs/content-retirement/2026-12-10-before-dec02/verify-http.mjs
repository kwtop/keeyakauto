import fs from 'node:fs/promises';
const run = 'docs/content-retirement/2026-12-10-before-dec02';
const selected = JSON.parse(await fs.readFile(run + '/selection.json', 'utf8'));
const results = [];
for (const [kind, urls, expected] of [
  ['withdrawn', selected.removedUrls, 404],
  ['retained', selected.keep.flatMap(item => ['https://keeyakauto.com' + item.href, 'https://keeyakauto.com/es' + item.href]), 200],
]) for (const url of urls) {
  const route = new URL(url).pathname;
  const response = await fetch('http://127.0.0.1:8791' + route);
  await response.arrayBuffer();
  if (response.status !== expected) throw new Error(kind + ' status ' + response.status + ': ' + route);
  results.push({kind, route, status: response.status});
}
await fs.writeFile(run + '/http-verification.json', JSON.stringify({verifiedAt: new Date().toISOString(), origin: 'http://127.0.0.1:8791', results}, null, 2) + '\n');
console.log(JSON.stringify({withdrawn404: results.filter(item => item.kind === 'withdrawn').length, retained200: results.filter(item => item.kind === 'retained').length}));
