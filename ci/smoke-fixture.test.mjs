import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
const pages=new Map([
 ['/', '<h1>Nearli 48 小時交友</h1>示範、展示'],
 ['/lab','<h1>QA Lab</h1><script>nearli_staff_status();let nearliStaffSession={};</script>'],
 ['/staff','<h1>Nearli staff</h1> email rate limit exceeded'],
 ['/docs/CHAT_WINDOW_BDD.feature','@db_passed Scenario: safe accepted invite'],
 ['/docs/BDD_RESULTS.md','10/10 PASS ROLLBACK']
]);
function api(p,open){
 if(p==='/api/health')return{ok:true,betaEnabled:open,realMode:open};
 if(p==='/api/config')return{ready:open,gate:open?'open':'closed-for-safety',key:'',url:''};
 if(p==='/api/db-check')return{anonymousAccessDenied:true,anonymousProfileHttp:401,anonymousStaffHttp:401};
 return null;
}
async function run(open){
 const server=createServer((req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname;
  const data=api(path,open),body=data?JSON.stringify(data):pages.get(path);
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  if(body===undefined){res.writeHead(404);res.end('Not found');return}
  res.writeHead(200);res.end(body);
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port;
 try{
  const env={...process.env,NEARLI_BASE_URL:base};delete env.NODE_TEST_CONTEXT;
  const child=spawn(process.execPath,['--test','ci/smoke.test.mjs'],{cwd:new URL('..',import.meta.url).pathname,env});
  let stdout='',stderr='';child.stdout.on('data',x=>stdout+=x);child.stderr.on('data',x=>stderr+=x);
  const exitCode=await new Promise((resolve,reject)=>{child.on('close',resolve);child.on('error',reject)});
  return{exitCode,stdout,stderr};
 }finally{await new Promise(resolve=>server.close(resolve))}
}
test('eight smoke assertions pass on a closed-beta HTTP fixture',async()=>{
 const t=await run(false);assert.equal(t.exitCode,0,t.stdout+t.stderr);assert.match(t.stdout,/# pass 8/);
});
test('smoke fails when public beta is opened unexpectedly',async()=>{
 const t=await run(true);assert.notEqual(t.exitCode,0);assert.match(t.stdout,/not ok/);
});
