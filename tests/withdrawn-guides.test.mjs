import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {build} from 'esbuild';

const {outputFiles}=await build({entryPoints:['functions/_middleware.ts'],bundle:true,write:false,platform:'node',format:'esm'});
const {onRequest}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'));
const withdrawn=JSON.parse(await fs.readFile('src/data/withdrawnBuyingGuides.json','utf8'));

test('withdrawn English and Spanish URLs reject stale static HTML and Markdown',async()=>{
  for(const route of withdrawn.paths)for(const prefix of ['', '/es'])for(const method of ['GET','HEAD'])for(const accept of ['text/html','text/markdown']){
    let fallbackCalls=0;
    const response=await onRequest({request:new Request('https://keeyakauto.com'+prefix+route,{method,headers:{Accept:accept}}),next:async()=>{fallbackCalls++;return new Response('STALE WITHDRAWN ARTICLE');},env:{ASSETS:{fetch:async request=>{assert.equal(new URL(request.url).pathname,'/404.html');return new Response('<h1>Page not found</h1>');}}}});
    assert.equal(response.status,404,prefix+route);
    assert.equal(fallbackCalls,0);
    assert.equal(response.headers.get('Cache-Control'),'no-store');
    assert.equal(response.headers.get('X-Robots-Tag'),'noindex');
    assert.equal(await response.text(),method==='HEAD'?'':'<h1>Page not found</h1>');
  }
});

test('encoded or slashless retired URLs stay withdrawn and active pages still pass through',async()=>{
  const base='https://keeyakauto.com';
  for(const route of ['/export-services/buying-guide/%63ar-warranty-and-after-sales','/es/export-services/buying-guide/car-warranty-and-after-sales?source=old-link']){
    const response=await onRequest({request:new Request(base+route),next:()=>{throw Error('Old cache must not run');},env:{ASSETS:{fetch:async()=>new Response('Not found')}}});
    assert.equal(response.status,404);
  }
  for(const route of ['/export-services/buying-guide/','/es/export-services/buying-guide/','/api/health','/new-cars/']){
    const response=await onRequest({request:new Request(base+route),next:async()=>new Response('ACTIVE PAGE'),env:{ASSETS:{fetch:()=>{throw Error('Active pages must not fetch 404');}}}});
    assert.equal(response.status,200);
    assert.equal(await response.text(),'ACTIVE PAGE');
  }
});
