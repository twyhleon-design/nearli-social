const pub={"url":"https://ctxswcmhpnbfovudnbsi.supabase.co","key":"sb_publishable_ZAdF9cCUiVZ0b3vYPciNqA_9x-IGU-p"};
export default function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
 return res.status(200).json({ready:true,url:pub.url,key:pub.key,note:'Publishable Supabase key, RLS controls data'});
}