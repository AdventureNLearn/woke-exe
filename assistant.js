// AI paths share the same evidence and response check. Inference is always user-initiated.
'use strict'
if(window.Harness&&!window.AIReview)window.AIReview=(()=>{
 const H=Harness,modal=$('aiDialog')
 const sites={Gemini:'https://gemini.google.com/app',ChatGPT:'https://chatgpt.com/',Grok:'https://grok.com/',Claude:'https://claude.ai/new'}
 let pending,channel='chat',research=false,connection='',listener,timeout,controller,connector,serial=0,connecting=false
 const loopback=location.hostname==='127.0.0.1'&&location.protocol==='http:'
 function feedback(message='',ok=false){
   const n=$('aiFeedback')
   n.textContent=message;n.hidden=!message;n.className=ok?'ok':''
   if(message)n.scrollIntoView({block:'nearest'})
 }
 function safeError(error){
   if(error instanceof H.ReviewError)return error.message
   if(error?.name==='AbortError')return 'Request stopped or timed out. No automatic retry.'
   return 'The connection failed. Check the provider or use Any chat. Nothing was retried.'
 }
 function saveBlob(text,name,type){
   const href=URL.createObjectURL(new Blob([text],{type})),a=el('a')
   a.href=href;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(href),2000)
 }
 function chooseChat(){
   const which=$('chatChoice').value
   const open=$('openChat')
   open.hidden=!sites[which];open.textContent='Open '+which
   if(sites[which])open.href=sites[which]
   else open.removeAttribute('href')
 }
 $('chatChoice').onchange=chooseChat
 chooseChat()
 function connectionUI(){
   $('aiState').textContent=connection?'OpenRouter connected':connector?'Local connector · '+connector.provider:'Bring your own AI'
   $('authLabel').textContent=connection?'Connected in this tab':connecting?'Connecting…':'Connect your account'
   $('authLink').hidden=!!connection||connecting
   $('disconnect').hidden=!connection
   $('generate').disabled=channel==='router'?!connection:!connector
   $('generate').textContent=controller?'CANCEL REQUEST':'SEND CASE'
   $('sendInfo').textContent=channel==='router'?'Sending includes the subject and full exhibits. OpenRouter and the selected provider receive them. Review privacy and charges before sending.':'The connector forwards this case to the configured endpoint. A cloud provider may charge your account.'
 }
 function clearAuth(){
   clearTimeout(timeout);listener?.close();listener=null;connecting=false
   $('authLink').removeAttribute('href')
 }
 async function prepareAuth(){
   if(connection||listener||connecting)return
   const ticket=serial
   try{
     if(!window.BroadcastChannel||!window.crypto?.subtle)throw Error()
     const flow=await H.authorize(location.href)
     if(ticket!==serial||!modal.open||channel!=='router'||listener)return
     const link=$('authLink')
     const active=new BroadcastChannel('woke-auth-'+flow.state)
     listener=active;link.href=flow.url
     link.onclick=()=>feedback('Authorize in the new tab, then come back here. Do not paste a key.',true)
     timeout=setTimeout(()=>{if(listener===active){clearAuth();feedback('Connection expired. Choose OpenRouter again.')}},600000)
     active.onmessage=async event=>{
       if(listener!==active||event.data?.state!==flow.state||connecting)return
       connecting=true;connectionUI();active.postMessage('received')
       try{
         const token=await flow.exchange(event.data,AbortSignal.timeout(30000))
         if(listener!==active)return
         connection=token
         feedback('Connected. No case sent yet.',true)
       }catch(e){if(listener===active)feedback(safeError(e))}
       finally{
         if(listener===active){
           clearAuth();connectionUI()
           if(!connection)prepareAuth()
         }
       }
     }
   }catch{if(ticket===serial)feedback('A secure browser with tab support is needed for OpenRouter. Use Any chat instead.')}
 }
 $('disconnect').onclick=()=>{
   cancel();connection='';clearAuth();connectionUI();prepareAuth()
   feedback('Forgot the key in this tab. Revoke it on OpenRouter to end access.')
 }
 async function checkServer(){
   const info=$('localInfo')
   info.textContent='Start the optional connector on your own computer and open its local address. It supports Ollama, LM Studio, provider API keys and compatible servers. This hosted page never reads those keys.'
   if(!loopback)return
   const ticket=serial
   try{
     const r=await fetch('/ai/status',{cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(3500)})
     if(!r.ok)throw Error()
     const view=await r.json()
     if(ticket!==serial||!['provider','model','host'].every(k=>typeof view?.[k]==='string'&&view[k].length<=260))return
     connector=view
     info.textContent='Local connector ready • '+view.provider+' / '+view.model+' • '+view.host
   }catch{if(ticket===serial)connector=null}
   if(ticket===serial)connectionUI()
 }
 function cancel(){
   controller?.abort();controller=null
   $('generate').textContent='SEND CASE'
 }
 function select(next){
   serial++;cancel();clearAuth();feedback()
   channel=research?'chat':next
   document.querySelectorAll('[data-channel]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.channel===channel)))
   for(const name of ['chat','router','local'])$(name+'Panel').hidden=name!==channel
   $('autoPanel').hidden=channel==='chat'
   if(channel==='router')prepareAuth()
   if(channel==='local')checkServer()
   connectionUI()
 }
 document.querySelectorAll('[data-channel]').forEach(b=>b.onclick=()=>select(b.dataset.channel))
 function begin(record,find=false){
   let text
   try{text=find?H.research(record.subject):H.prompt(record)}
   catch(error){if(modal.open)feedback(safeError(error));else toast(safeError(error));return}
   pending=record;research=find
   if($('outgoing').value!==text)$('incoming').value=''
   $('fixPrompt').hidden=true
   $('outgoing').value=text;$('packet').textContent=find?'':JSON.stringify(H.messages(record),null,2)
   $('caseLabel').textContent=find?'Find public receipts for '+clip(record.subject,90):[record.subject&&clip(record.subject,75),record.b?'2 exhibits':'1 exhibit',(record.a.length+record.b.length).toLocaleString()+' characters'].filter(Boolean).join(' · ')
   $('chatExplain').textContent=find?'Use a chat with web search. Open and check the original sources yourself, then paste the verified public excerpt below.':'Copy the prompt, paste it in your chat, then bring the reply back. Any text AI works for this handoff. You control what you share.'
   $('channels').hidden=find;$('asNote').hidden=find
   $('stepTitle').textContent=find?'Ask your AI to find sources':'Give your AI the case'
   $('stepTwo').textContent=find?'Add a checked excerpt':'Paste the reply here'
   $('incoming').placeholder=find?'Paste the public excerpt you checked…':'Paste the full AI reply, including its receipts…'
   $('importReply').textContent=find?'USE EXCERPT':'CHECK REPORT'
   $('promptBox').open=false
   if(!modal.open)modal.showModal()
   select(find?'chat':connection?'router':connector?'local':'chat');modal.scrollTop=0
 }
 function fromInput(){
   cancelLookup()
   const a=material.value.trim(),b=mode==='compare'?other.value.trim():''
   const subject=mode==='subject'?target.value.trim():''
   if(!a&&!subject){
     reportMessage('Paste something to review, enter a public subject, or try a sample case below.')
     const tryCase=button('Try AI with our self-audit',()=>{demo(0);begin(current)})
     tryCase.classList.add('block');$('notice').append(tryCase)
     material.focus();return
   }
   if(mode==='compare'&&(!b||Scanner.locate(a)||Scanner.locate(b))){
     reportMessage('Compare needs two public excerpts. A link alone won’t cut it.');return
   }
   if(mode==='auto'&&['woke.exe','woke.exe #000'].includes(a.toLowerCase())){demo(0);begin(current);return}
   if(!a||Scanner.locate(a)||(mode==='auto'&&Scanner.classify(a)==='subject')){
     if((subject||a).length>500)return reportMessage('Use a shorter public subject or paste the relevant passage.')
     begin({subject:subject||a},true);return
   }
   try{begin({subject,a,b,example:null,origin:mode==='subject'?origin:null})}
   catch(e){reportMessage(e.message)}
 }
 $('useAI').onclick=fromInput
 $('addAI').onclick=()=>begin(current)
 $('aiClose').onclick=()=>modal.close()
 modal.onclose=()=>{serial++;clearAuth();cancel()}
 window.addEventListener('pagehide',()=>{connection='';serial++;cancel();clearAuth();connectionUI()})
 window.addEventListener('pageshow',e=>{if(e.persisted&&modal.open)select(channel)})
 $('sendClipboard').onclick=async()=>{
   try{await navigator.clipboard.writeText($('outgoing').value);feedback('Copied. Paste it into your AI, then return to this tab.',true)}
   catch{$('promptBox').open=true;$('outgoing').select();feedback('Copy the selected prompt manually or download the file.')}
 }
 $('downloadPrompt').onclick=()=>saveBlob($('outgoing').value,'woke-case.txt','text/plain')
 $('loadAnswer').onclick=()=>$('answerFile').click()
 $('answerFile').onchange=async()=>{
   const file=$('answerFile').files[0],ticket=serial
   $('answerFile').value=''
   if(!file)return
   try{
     if(file.size>128000)throw Error()
     const text=await file.text()
     if(text.length>32000||text.includes('\0'))throw Error()
     if(ticket===serial){$('incoming').value=text;feedback('Loaded. Review the reply before importing.',true)}
   }catch{feedback('Choose a text, Markdown or JSON response up to 32,000 characters.')}
 }
 function accept(answer,via,model){
   const review=H.pack(pending,answer,via,model)
   const prior=H.restore(pending)
   const record={...pending,review}
   if(prior)record.previous=prior
   $('incoming').value='';modal.close();run(record)
 }
 $('importReply').onclick=()=>{
   const answer=$('incoming').value.trim()
   if(research){
     if(!answer||answer.length>20000||Scanner.locate(answer))return feedback('Paste a checked excerpt, up to 20,000 characters.')
     target.value=pending.subject;material.value=answer;origin=null
     $('incoming').value='';setMode('subject')
     begin({subject:target.value,a:answer,b:'',example:null,origin:null})
     feedback('Excerpt added. Now send the review prompt to your AI.',true);return
   }
   try{accept(answer,$('chatChoice').value,'')}
   catch(error){$('fixPrompt').hidden=false;feedback(safeError(error)+' Ask the same AI to fix it or keep an unchecked note.')}
 }
 $('fixPrompt').onclick=async()=>{
   const request='Correct the previous response. Return only the JSON object in the exact requested shape. Each quote must be copied character for character from its own exhibit. Use only one allowed verdict, exactly seven non-empty fields per exhibit and no other keys.\n\n'+H.prompt(pending)
   try{await navigator.clipboard.writeText(request);feedback('Copied a repair prompt with the original case. Send it to your AI, then replace the reply.',true)}
   catch{$('outgoing').value=request;$('promptBox').open=true;$('outgoing').select();feedback('Copy the repair prompt above.')}
 }
 $('asNote').onclick=()=>{
   const note=$('incoming').value.trim()
   if(!note)return feedback('Paste the response first.')
   const record={...pending,note}
   $('incoming').value='';modal.close();run(record)
 }
 $('generate').onclick=async()=>{
   if(controller){cancel();feedback('Stopped waiting. Your provider may still process the request.');return}
   const task=controller=new AbortController(),timer=setTimeout(()=>task.abort(),95000)
   const remote=channel==='router'
   const via=remote?'OpenRouter':'Local connector'
   $('generate').textContent='CANCEL REQUEST';feedback('Waiting for your model…',true)
   try{
     const data=remote?await H.route(pending,$('model').value.trim(),connection,task.signal):
       await H.request('/ai/report',{subject:pending.subject,a:pending.a,b:pending.b},{'X-Woke-Client':'review-1'},task.signal)
     if(controller!==task)return
     try{accept(data.answer,via,data.model)}
     catch(error){
       select('chat');$('chatChoice').value='Other AI';chooseChat()
       $('incoming').value=typeof data.answer==='string'?data.answer.slice(0,32000):''
       $('fixPrompt').hidden=false
       feedback(safeError(error)+' The reply is below. Correct it or keep an unchecked note.')
     }
   }catch(e){if(task===controller)feedback(safeError(e))}
   finally{clearTimeout(timer);if(controller===task){controller=null;connectionUI()}}
 }
 function provenance(review){
   if(review.via==='OpenRouter'||review.via==='Local connector')return review.via+' / '+review.model
   return 'Pasted reply · '+review.via+' (user label)'
 }
 function build(review){
   const wrap=el('div',current.b?'pair':'')
   for(const [id,r] of Object.entries(review.items)){
     const box=el('article','report')
     box.append(el('div','meta',(current.b?'Exhibit '+id+' • ':'')+'AI draft / '+provenance(review)),
       el('span','tag','EDITORIAL READING · '+r.verdict))
     if(current.subject)box.append(el('p','context','Subject label • '+clip(current.subject,150)))
     box.append(el('h2','block',r.headline),el('div','roast',r.roast),el('span','tag','SATIRE'))
     const paper=el('div','paper')
     paper.append(el('h3','','Show your work'),el('p','readout block',r.reading),
       el('h4','','Exact match in exhibit '+id),el('div','quote',r.quote),
       el('p','small','Only the quoted text was matched. Check the source and interpretation yourself.'),
       el('h4','','Strongest counterargument'),p(r.counter),
       el('h4','','What could change the reading'),p(r.unknown))
     const ctx=el('details'),body=id==='A'?current.a:current.b,pos=body.indexOf(r.quote)
     const full=el('div','quote');full.append(body.slice(0,pos),el('mark','',r.quote),body.slice(pos+r.quote.length))
     ctx.append(el('summary','','Read the full exhibit'),full)
     paper.append(ctx);box.append(paper);wrap.append(box)
   }
   return wrap
 }
 function render(){
   const live=H.restore(current),previous=H.restore({...current,review:current.previous})
   const area=$('assessment'),note=typeof current.note==='string'&&current.note.trim()
   area.replaceChildren();area.hidden=!live&&!note
   $('report').hidden=!!live;$('reroll').hidden=!!live
   $('exportReview').hidden=!live&&!note
   $('addAI').lastChild.textContent=live?'Second opinion':'AI report'
   $('copy').lastChild.textContent=live?'Copy AI roast':'Copy roast'
   if(live){
     const pair=el('div',previous&&!current.b?'pair':'')
     pair.append(build(live))
     if(previous)pair.append(build(previous))
     area.append(pair,el('p','hint','AI opinion on supplied text only. No independent review. '+(previous?'First shown is the latest report used for sharing. A further review replaces the older one.':'')))
   }
   if(note){
     const aside=el('div','paper block')
     aside.append(el('span','tag','UNCHECKED NOTE · NO QUOTE CHECK'),el('p','note',note))
     area.append(aside)
   }
   if(live){
     const label=el('h3','block','Local phrase scan')
     $('evidence').before(label)
     label.id='localLabel'
   }
 }
 $('exportReview').onclick=()=>{
   const {subject,a,b,origin,example}=current
   const file={subject,a,b,origin,example,review:H.restore(current),previous:H.restore({...current,review:current.previous}),uncheckedNote:current.note||null}
   const download=button('DOWNLOAD CASE JSON',()=>{saveBlob(JSON.stringify(file,null,2),'woke-report.json','application/json');$('dialog').close()})
   download.className='primary'
   dialog('Export full case',p('Includes the original text, labels, AI replies and any unchecked note. Keep this file private unless you have reviewed it.'),download)
 }
 return {render:()=>{$('localLabel')?.remove();render()}}
})()
