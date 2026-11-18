import {test} from 'node:test';
import assert from 'node:assert/strict';
const base=(process.env.NEARLI_BASE_URL||'https://nearli-social.vercel.app').replace(/\/$/,'');
async function get(path){
 const response=await fetch(base+path,{signal:AbortSignal.timeout(12000),redirect:'manual'});
 const body=await response.text();assert.equal(response.status,200,path+' responded '+response.status);
 return{response,body,json:path.startsWith('/api/')?JSON.parse(body):null};
}
test('activity-first homepage is explicitly a demo',async()=>{
 const x=await get('/');assert.match(x.body,/48 小時/);assert.match(x.body,/示範|展示/);
});
test('QA Lab checks staff authentication',async()=>{
 const x=await get('/lab');assert.match(x.body,/nearliStaffSession/);assert.match(x.body,/nearli_staff_status/);
});
test('health reports closed public beta',async()=>{
 const x=await get('/api/health');assert.equal(x.json.ok,true);assert.equal(x.json.betaEnabled,false);assert.equal(x.json.realMode,false);
});
test('public API does not release an open beta key',async()=>{
 const x=await get('/api/config');assert.equal(x.json.ready,false);assert.equal(x.json.gate,'closed-for-safety');assert.equal(x.json.url,'');assert.equal(x.json.key,'');
});
test('anonymous users cannot access profiles or moderation queue',async()=>{
 const x=await get('/api/db-check');assert.equal(x.json.anonymousAccessDenied,true);assert.equal(x.json.anonymousProfileHttp,401);assert.equal(x.json.anonymousStaffHttp,401);
});
test('staff portal explains email-rate-limit errors',async()=>{
 const x=await get('/staff');assert.match(x.body,/email rate limit exceeded/);
});
test('verified BDD document and results remain available',async()=>{
 const a=await get('/docs/CHAT_WINDOW_BDD.feature'),b=await get('/docs/BDD_RESULTS.md');assert.match(a.body,/@db_passed/);assert.match(b.body,/10\/10/);
});
test('security headers are enforced',async()=>{
 const x=await get('/');assert.equal(x.response.headers.get('x-content-type-options'),'nosniff');assert.equal(x.response.headers.get('referrer-policy'),'strict-origin-when-cross-origin');
});
