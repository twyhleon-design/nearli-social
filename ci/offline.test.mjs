import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const scenarios={'CHAT_WINDOW_BDD.feature':12,'LIFECYCLE_BDD.feature':7,'LIVE_QA_BDD.feature':5,'MODERATION_BDD.feature':5};
for(const [file,count] of Object.entries(scenarios)){
 test('BDD: '+file,()=>assert.equal([...read('docs/'+file).matchAll(/^\s*Scenario:\s*.+$/gm)].length,count));
}
test('BDD distinguishes 10 verified database scenarios from 2 pending',()=>{
 const text=read('docs/CHAT_WINDOW_BDD.feature');
 assert.equal([...text.matchAll(/@db_passed/g)].length,10);
 assert.equal([...text.matchAll(/@pending/g)].length,2);
});
test('public beta requires both safety flags',()=>{
 const src=read('api/config.js');
 assert.match(src,/NEARLI_BETA_ENABLED/);
 assert.match(src,/NEARLI_MODERATION_READY/);
 assert.match(src,/closed-for-safety/);
});
test('API source does not contain restricted service-role secrets',()=>{
 for(const f of ['config','staff-config','db-check','account-delete']){
 const src=read('api/'+f+'.js');
 assert.doesNotMatch(src,/sb_secret_|NEARLI_SUPABASE_SERVICE_ROLE_KEY|postgresql:\/\/\S+/);
 }
});
test('QA Lab remains moderator-only and retains event lifecycle actions',()=>{
 const src=read('lab.html');
 for(const word of ['nearliStaffSession','nearli_staff_status','nearli_withdraw_interest','nearli_close_own_plan'])assert.ok(src.includes(word),word);
});
test('Homepage remains activity-first and clearly a demo',()=>{
 const src=read('index.html');assert.match(src,/48 小時/);assert.match(src,/示範|展示/);
});
test('Frontend inline JavaScript syntax is valid',()=>{
 for(const f of ['index.html','staff.html','lab.html','qa.html','beta.html','ci.html']){
  const html=read(f);const js=html.split('<script>')[1]?.split('</script>')[0];
  if(js)assert.doesNotThrow(()=>new Function(js),f);
 }
});
test('Vercel API handlers are syntactically valid',()=>{
 for(const f of ['config','health','staff-config','db-check','account-delete']){
  const src=read('api/'+f+'.js');assert.doesNotThrow(()=>new Function(src.replace('export default ','const handler = ')),f);
 }
});
test('workflow has no database credentials or deploy side effects',()=>{
 const yml=read('.github/workflows/nearli-qa.yml');
 assert.match(yml,/permissions:\s*\n\s*contents: read/);
 assert.doesNotMatch(yml,/NEARLI_TEST_DATABASE_URL|vercel --prod|supabase db reset|secrets\./);
});
