'use strict'
;(()=>{
 const params=new URLSearchParams(location.search)
 history.replaceState(null,'',location.pathname)
 const state=params.get('state'),code=params.get('code'),status=document.getElementById('state')
 if(!code||!state||!/^[A-Za-z0-9_-]{43}$/.test(state)||!window.BroadcastChannel){
   status.textContent='No active authorization. Return to WOKE.EXE and try again or use a chat.'
   return
 }
 const channel=new BroadcastChannel('woke-auth-'+state)
 const timer=setTimeout(()=>{
   channel.close()
   status.textContent='No response from the original tab. Reopen the connection there.'
 },15000)
 channel.onmessage=e=>{
   if(e.data!=='received')return
   clearTimeout(timer);channel.close()
   status.textContent='Code delivered. Return to the original WOKE.EXE tab to check the connection.'
 }
 channel.postMessage({state,code})
})()
