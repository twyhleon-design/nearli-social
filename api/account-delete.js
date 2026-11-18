const pub={"url":"https://ctxswcmhpnbfovudnbsi.supabase.co","key":"sb_publishable_ZAdF9cCUiVZ0b3vYPciNqA_9x-IGU-p"};
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(req.headers.origin){try{
   if(new URL(req.headers.origin).host!==req.headers.host)return res.status(403).json({error:'Invalid origin'});
 }catch{return res.status(403).json({error:'Invalid origin'})}}
 const token=(req.headers.authorization||'').match(/^Bearer ([\w.-]+)$/)?.[1];
 if(!token||req.body?.confirm!=='DELETE')return res.status(400).json({error:'User session and DELETE confirmation required'});
 try{
   const r=await fetch(pub.url+'/rest/v1/rpc/nearli_delete_own_account',{
     method:'POST',headers:{apikey:pub.key,Authorization:'Bearer '+token,'Content-Type':'application/json'},
     body:JSON.stringify({confirmation:'DELETE'})
   });
   if(!r.ok)return res.status(r.status===401?401:502).json({error:'Deletion not authorized or failed'});
   const value=await r.json();
   return value===true?res.status(200).json({deleted:true}):res.status(502).json({error:'Deletion incomplete'});
 }catch{return res.status(502).json({error:'Deletion service unavailable'})}
}