const pub={"url":"https://ctxswcmhpnbfovudnbsi.supabase.co","key":"sb_publishable_ZAdF9cCUiVZ0b3vYPciNqA_9x-IGU-p"};
export default function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
 const enabled=process.env.NEARLI_BETA_ENABLED==='true'&&process.env.NEARLI_MODERATION_READY==='true';
 return res.status(200).json({connected:true,ready:enabled,url:enabled?pub.url:'',key:enabled?pub.key:'',mode:enabled?'private-beta':'setup',gate:enabled?'open':'closed-for-safety'});
}