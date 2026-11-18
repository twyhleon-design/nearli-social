const pub={"url":"https://ctxswcmhpnbfovudnbsi.supabase.co","key":"sb_publishable_ZAdF9cCUiVZ0b3vYPciNqA_9x-IGU-p"};
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
 try{
   const ctrl=new AbortController(),deadline=setTimeout(()=>ctrl.abort(),8000);
   let auth,profile,staff;
   try{
    [auth,profile,staff]=await Promise.all([
      fetch(pub.url+'/auth/v1/settings',{headers:{apikey:pub.key},signal:ctrl.signal}),
      fetch(pub.url+'/rest/v1/nearli_profiles?select=id&limit=1',{headers:{apikey:pub.key},signal:ctrl.signal}),
      fetch(pub.url+'/rest/v1/rpc/nearli_staff_queue',{method:'POST',headers:{apikey:pub.key,'Content-Type':'application/json'},body:'{}',signal:ctrl.signal})
    ]);
   }finally{clearTimeout(deadline)}
   const denied=[401,403].includes(profile.status)&&[401,403].includes(staff.status);
   return res.status(auth.ok&&denied?200:503).json({authHttp:auth.status,anonymousProfileHttp:profile.status,anonymousStaffHttp:staff.status,anonymousAccessDenied:denied,version:'2.7.0'});
 }catch{return res.status(503).json({anonymousAccessDenied:false,error:'Database unavailable'})}
}