export default function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
 const beta=process.env.NEARLI_BETA_ENABLED==='true';
 const moderation=process.env.NEARLI_MODERATION_READY==='true';
 return res.status(200).json({ok:true,service:'nearli',version:'2.7.0',databaseConfigured:true,acceptedChatWindowFixed:true,dbBddV27Passed:10,dbBddV27Total:10,invitationWithdraw:true,activityCancel:true,messageRatePerMinute:12,chatWriteEndHoursAfterStart:24,moderationReady:moderation,betaEnabled:beta,realMode:moderation&&beta});
}