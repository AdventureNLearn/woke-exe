'use strict'
const $=id=>document.getElementById(id)
const icons={
 spark:'M9 3 11 10 18 12 11 14 9 21 7 14 1 12 7 10ZM19 2v6M16 5h6M19 17v5M16.5 19.5h5',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3c-1 .6-1 1-1 2M12 17v.1',
 folder:'M2 6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20',
 mute:'M11 4 5.8 9H2v6h3.8l5.2 5zM16 9l6 6m0-6-6 6',
 volume:'M11 4 5.8 9H2v6h3.8l5.2 5zM15 8q4 4 0 8M18 5q7 7 0 14',
 scan:'M3 8V4q0-1 1-1h4m8 0h4q1 0 1 1v4M3 16v4q0 1 1 1h4m8 0h4q1 0 1-1v-4M3 12h18',
 at:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0v2c0 4 6 3 6-2a10 10 0 1 0-4 8M16 8v4',
 split:'M9 3H4Q2 3 2 5v14q0 2 2 2h5zM15 3h5q2 0 2 2v14q0 2-2 2h-5z',
 clip:'M21 10 11 20A6 6 0 1 1 2.5 11.5L12 2a4 4 0 0 1 5.7 5.7l-9.5 9.5a2 2 0 0 1-2.8-2.8L14 6',
 flame:'M12 2c1 6-9 8-9 13a9 8 0 0 0 18 0q0-5-3-8 0 4-2 4C17 6 15 4 12 2ZM12 13c0 2-4 3-4 6a4 3 0 0 0 8 0q0-3-4-6Z',
 bag:'M2 7h20v13H2zM8 7V4h8v3M2 12q10 5 20 0M12 13v3',
 dice:'M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M7 7v.5m10 0V7M12 12v.5M7 17v.5m10 0V17',
 warning:'M11 4q1-2 2 0l9 16H2zM12 9v5m0 3v.1',
 git:'M9 22v-3c-5 1.5-4-2-6-2.5M15 22v-4q0-1.5-1.1-2.1C18 15.5 21 14 21 9a6 6 0 0 0-1.6-4.2A5 5 0 0 0 19 1.5q-2 0-4.2 1.6a14 14 0 0 0-5.6 0Q7 1.5 5 1.5a5 5 0 0 0-.4 3.3A6 6 0 0 0 3 9q0 6.5 7.1 6.9Q9 16.8 9 18v1',
 close:'M5 5l14 14M5 19 19 5',plus:'M4 12h16M12 4v16',
 edit:'M15 5 19 1l4 4-4 4L7 21l-5 1 1-5zM15 5l4 4',save:'M5 3h14v19l-7-5-7 5z',
 copy:'M9 9h12v13H9zM5 15H3V2h12v3',download:'M12 2v13M6 10l6 6 6-6M3 16v5h18v-5'
}
function icon(key){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[key]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(n=>n.outerHTML=icon(n.dataset.icon))
function el(tag,cls,text){
 const node=document.createElement(tag)
 if(cls)node.className=cls
 if(text!==undefined)node.textContent=text
 return node
}
function button(label,fn){
 const b=el('button','minor',label)
 b.type='button'; b.onclick=fn
 return b
}
// The help button is a block-character terminal glyph built from CSS, no image assets.
function inspector(){
 const stage=document.querySelector('.pixels')
 const colors={k:'#08100e',l:'#b4fb5a',g:'#86d441',d:'#529333',s:'#2b5c2b',w:'#f2f3d9',a:'#b9c8b9',e:'#3e5050',b:'#223030',t:'#ffbf47',h:'#deff9a',r:'#738582'}
 const block=(c,x,y,w,h=1)=>{
   const p=el('span')
   p.style.cssText='background:'+colors[c]+';left:'+x*100/64+'%;top:'+y*2+'%;width:'+(w*100/64+.12)+'%;height:'+(h*2+.13)+'%'
   stage.append(p)
 }
 // stepped surfaces, from the jacket up to the eyelids
 const rows=(c,lines)=>lines.forEach(a=>block(c,...a))
 rows('k',[[17,30,29,9],[12,34,39,9],[9,37,45,8],[7,41,49,7],[5,47,53,2]])
 rows('b',[[13,36,37,10],[10,39,42,8],[9,43,45,4]])
 rows('e',[[10,40,3,5],[13,37,5,3],[15,36,5,2],[17,38,4,5],[20,42,4,3],[23,45,3,2],[40,36,5,4],[38,40,4,4],[35,44,4,3],[48,37,3,3],[51,40,2,3]])
 rows('w',[[21,34,18,5],[23,39,14,3],[25,42,10,3],[27,45,6,2]])
 rows('k',[[27,38,7,3],[29,41,3,3],[28,44,5,3]])
 rows('t',[[28,39,5],[30,40,1,4],[29,44,3,3]])
 rows('k',[[14,14,32,19],[10,17,40,13],[8,20,44,8],[12,29,36,3],[17,32,27,3],[22,35,17,2]])
 rows('l',[[16,15,28,15],[12,18,36,11],[10,21,40,6],[14,27,32,4],[18,30,24,3]])
 rows('d',[[46,18,2,11],[48,21,2,6],[43,28,3,3],[40,30,3,2],[38,32,4],[10,25,3,2],[12,27,3,2]])
 rows('g',[[38,23,8,5],[35,28,9,2],[26,18,8,3],[16,21,7,2]])
 rows('h',[[14,23,4],[18,22,2],[12,24,2],[17,30,22,2],[20,32,20,2],[23,34,15]])
 for(const x of [12,31]){
   rows('k',[[x,9,17,11],[x+2,6,13,3],[x+5,4,7,2],[x+2,20,13,2]])
   rows('g',[[x+2,10,13,9],[x+4,7,9,3],[x+6,6,5]])
   rows('l',[[x+3,10,10,3],[x+4,8,8,2],[x+6,7,5]])
   rows('h',[[x+5,8,3],[x+3,10,2]])
   rows('k',[[x+1,13,15,2],[x+2,18,12,2]])
   rows('w',[[x+2,15,12,3],[x+4,18,8]])
   rows('k',[[x+4,15,4,4]])
   block('w',x+5,15,1)
   rows('s',[[x+4,22,8],[x+8,23,2]])
 }
 rows('s',[[23,23,1,2],[29,23,1,2]])
 rows('k',[[12,26,5],[16,27,22],[38,26,5],[43,25,2],[42,24,2]])
 rows('d',[[34,29,4],[38,28,3],[43,21,2],[46,23,1],[14,24,1]])
 // office mug, handle, fingers, and three wisps
 rows('k',[[40,32,16,15],[54,35,6,9],[43,46,11,2]])
 rows('a',[[54,37,4,5],[42,34,12,12]])
 rows('b',[[55,38,2,3]])
 rows('w',[[42,34,10,10],[42,34,12],[53,35,1,8]])
 rows('k',[[43,34,10],[36,38,9,7],[38,36,5,10]])
 rows('l',[[38,39,5,2],[39,37,3,2],[38,42,5,2]])
 rows('g',[[40,40,3],[40,43,3]])
 rows('b',[[46,37,2,3],[50,37,2,3],[48,39,2,3],[46,41,2,3],[50,41,2,3]])
 rows('r',[[52,27,1,3],[53,25,1,2],[56,28,1,3],[57,26,1,2],[56,23,1,3]])
 rows('l',[[4,12,5],[6,10,1,5],[54,15,5],[56,13,1,5]])
}
inspector()
let quip=0,timeout,noticeTimer
$('frog').onclick=()=>{
 $('quip').textContent=['I’m paid per footnote.','A URL is a place, Carl.','No, I did not read the terms.','My other job is a CAPTCHA.','This could’ve been a pond.'][quip++%5]
 $('quip').hidden=false;clearTimeout(timeout);timeout=setTimeout(()=>$('quip').hidden=true,3400)
 beep(310)
}
let audio,sound=false
function beep(freq){
 if(!sound)return
 try{
   audio??=new AudioContext()
   const tone=audio.createOscillator(),gain=audio.createGain()
   tone.type='square';tone.frequency.value=freq
   gain.gain.setValueAtTime(.025,audio.currentTime)
   gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.15)
   tone.connect(gain).connect(audio.destination);tone.start();tone.stop(audio.currentTime+.18)
 }catch{sound=false}
}
$('sound').onclick=()=>{
 sound=!sound;beep(520)
 $('sound').innerHTML=icon(sound?'volume':'mute')
 $('sound').setAttribute('aria-label',sound?'Sound on':'Sound off')
 $('sound').setAttribute('aria-pressed',String(sound))
}
function toast(s){
 $('toast').textContent=s;$('toast').hidden=false
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('toast').hidden=true,2900)
}
function dialog(title,...children){
 $('title').textContent=title;$('content').replaceChildren(...children)
 if(!$('dialog').open)$('dialog').showModal()
}
$('close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{if(e.target===$('dialog') && (e.clientX<$('dialog').getBoundingClientRect().left || e.clientX>$('dialog').getBoundingClientRect().right))$('dialog').close()}
const p=text=>el('p','',text)
$('how').onclick=()=>dialog('Show your fucking work.',
 p('Paste a public statement, speech, product pitch, article or game dialogue. For a person or account, name the subject and supply their actual words. Compare runs the same checks on two texts.'),
 p('AI Report works with any text chat by copy and paste or file. OpenRouter and a separately launched local connector can run a model directly. Exact quotes are checked against your sample. Interpretations remain unverified.'),
 p('Local scan highlights exact matches from eight English phrase lists. It counts social justice language and anti-woke slogans separately. Repetition counts. A quote, denial or parody can match. Context is yours to judge.'),
 p('The loud headline and the roast are satire. A hit says nothing conclusive about a person’s politics, intent or character. No hits can mean we missed it. No scientific score, diagnosis or fact-check.'),
 p('Case #000 shows our actual draft self-audit. Other examples are fictional. Public canonical assessments require three independent reviewers. No scan here is canonical.'),
 p('Do not submit private details or use this to harass anyone. Explicit satire. Legal review is pending.'),
 button('Read the phrase lists',()=>dialog('Inspection manual',...Scanner.rules.flatMap(rule=>[el('h3','block',rule.label),p(rule.ask),el('div','quote block',rule.match.source)]))))
$('privacy').onclick=()=>dialog('Privacy',p('Local scan runs here. AI Report sends text only when you send the case or share a prompt yourself. Your subject, public excerpts and instructions can reach the chosen model and provider. Their policies apply. Model responses may repeat your input. Review them before sharing.'),
 p('“Load public text” sends a lookup to GitHub or Bluesky. Their service sees the requested account or repository and your connection. Other links are labels only.'),
 p('OpenRouter authorization creates a key for your account. It is held in memory. Disconnect to forget it here and revoke it in OpenRouter to stop access. The optional local connector reads provider keys outside the browser.'),
 p('Save case stores a copy in this browser on this device. Others with access to this browser or site origin might see it. Remove a saved case in Case files. Exports are yours to share. Never include private material.'))
let mode='auto',current=null,variation=0,active=$('material'),lookup=null,origin=null,lastDemo=-1
const material=$('material'),other=$('other'),target=$('target')
const initialPlaceholder=material.placeholder
const clip=(s,n=58)=>s.length>n?s.slice(0,n-1)+'…':s
function reportMessage(s=''){
 $('notice').textContent=s;$('notice').hidden=!s
}
function update(){
 const source=Sources.resolve(target.value)
 $('fetch').hidden=!source
 $('guidance').textContent=source?'Load only the public '+source.field+' from '+source.provider+' or paste your own excerpt.':'Use a public excerpt below. GitHub and Bluesky profile links also support loading a bio.'
 const count=material.value.length+(mode==='compare'?other.value.length:0)
 $('count').textContent=count.toLocaleString('en-US')+' / '+(mode==='compare'?'40,000':'20,000')
 $('clear').hidden=!count&&!(mode==='subject'&&target.value)
}
function cancelLookup(){
 lookup?.abort();lookup=null;$('fetch').disabled=false;$('fetch').textContent='Load public text'
}
function setMode(value){
 cancelLookup()
 mode=value
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)))
 $('profile').hidden=mode!=='subject';$('side').hidden=mode!=='compare'
 $('fieldlabel').className=mode==='auto'?'sr':''
 $('fieldlabel').textContent=mode==='subject'?'Public excerpt':mode==='compare'?'Exhibit A':'What are we investigating?'
 material.placeholder=mode==='auto'?initialPlaceholder:mode==='subject'?'Paste the bio, post, quote, transcript or other receipts…':'Paste the first text…'
 $('run').querySelector('span').textContent=mode==='compare'?'Compare':'Local scan'
 active=material;reportMessage();update()
}
function clearAll(){
 cancelLookup();origin=null
 for(const field of [material,target,other])field.value=''
 reportMessage();update()
}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
 if(b.dataset.mode==='subject'&&mode==='auto'&&!target.value&&material.value.length<=500&&['subject','link','handle'].includes(Scanner.classify(material.value))){
   target.value=material.value.trim();material.value=''
 }
 setMode(b.dataset.mode)
})
for(const field of [material,target,other]){
 field.oninput=()=>{cancelLookup();origin=null;reportMessage();update()}
 field.onfocus=()=>{if(field!==target)active=field}
 field.onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){$('scanner').requestSubmit();e.preventDefault()}}
}
$('clear').onclick=()=>{clearAll();material.focus()}
$('fetch').onclick=async()=>{
 if(material.value.trim())return reportMessage('Clear the excerpt before loading a bio, or scan the existing text.')
 const control=lookup=new AbortController(),raw=target.value
 const t=setTimeout(()=>control.abort(),8000)
 $('fetch').disabled=true;$('fetch').textContent='Loading…'
 try{
  const body=await Sources.load(raw,control.signal)
  if(lookup!==control)return
  if(body.length>20000)return reportMessage('That description is too long. Paste an excerpt.')
  material.value=body;origin={provider:Sources.resolve(raw).provider,at:new Date().toISOString()}
  reportMessage('Loaded the public description. Check it before scanning.');update()
 }catch(error){if(lookup===control)reportMessage(Sources.explain(error))}
 finally{clearTimeout(t);if(lookup===control)cancelLookup()}
}
$('attach').onclick=()=>$('file').click()
$('file').onchange=async()=>{
 const file=$('file').files[0],field=active
 $('file').value=''
 if(!file)return
 if(!/\.(txt|md)$/i.test(file.name)||file.size>80000)return reportMessage('Choose a .txt or .md file up to 20,000 characters.')
 try{
  const value=(await file.text()).trim()
  if(!value||value.includes('\0'))throw Error()
  const joined=field.value?field.value+'\n\n'+value:value
  if(joined.length>20000)return reportMessage('That would exceed 20,000 characters. Paste a shorter excerpt.')
  field.value=joined;field.oninput();field.focus()
 }catch{reportMessage('Could not read that text file. Paste an excerpt instead.')}
}
function openInput(reset=false){
 if(location.hash==='#000'&&location.protocol!=='file:')history.replaceState(null,'',location.pathname+location.search)
 if(reset){clearAll();setMode('auto')}
 $('start').hidden=false;$('result').hidden=true
 window.scrollTo(0,0)
}
$('home').onclick=()=>openInput()
$('fresh').onclick=()=>{openInput(true);material.focus()}
$('edit').onclick=()=>{
 openInput(true)
 setMode(current.b?'compare':current.subject?'subject':'auto')
 target.value=current.subject;material.value=current.a;other.value=current.b
 origin=current.origin;update();material.focus()
}
function run(record){
 cancelLookup();current=record;variation=0
 $('start').hidden=true;$('result').hidden=false
 render();if(window.AIReview)AIReview.render();beep(480)
 window.scrollTo(0,0);$('edit').focus({preventScroll:true})
}
function demo(id){
 if(id==='random'){
   const options=[3,4,5,6].filter(i=>i!==lastDemo)
   id=lastDemo=options[Math.floor(Math.random()*options.length)]
 }
 const d=Scanner.demos[Number(id)]
 run({subject:d.title,a:d.body,b:'',example:Number(id),origin:null})
}
document.querySelectorAll('[data-demo]').forEach(b=>b.onclick=()=>demo(b.dataset.demo))
$('scanner').onsubmit=e=>{
 e.preventDefault()
 const a=material.value.trim(),b=mode==='compare'?other.value.trim():''
 if(mode==='auto'&&['woke.exe','woke.exe #000'].includes(a.toLowerCase()))return demo(0)
 if(!a){
   reportMessage(mode==='subject'?'Name on file. Evidence apparently out for lunch. Add a public excerpt.':'The frog is staring at an empty box. Give him something to work with.')
   material.focus();return
 }
 if(mode==='auto'&&Scanner.classify(a)!=='text'){
   if(a.length>500)return reportMessage('Shorten that label or paste a public excerpt.')
   if(target.value&&target.value.trim()!==a)origin=null
   target.value=a;material.value='';setMode('subject')
   reportMessage('Case opened. A name or link alone tells us precisely fuck-all. Add the actual words.')
   if(!Scanner.locate(a)){
     const direct=button('Scan those words as text',()=>{material.value=a;target.value='';setMode('auto');run({subject:'',a,b:'',example:null,origin:null})})
     direct.classList.add('block');$('notice').append(direct)
   }
   material.focus();return
 }
 if(mode==='compare'&&!b){reportMessage('The other side would like a word. Paste Exhibit B.');other.focus();return}
 if(Scanner.locate(a)||Scanner.locate(b)){reportMessage('A link or handle alone cannot be checked. Paste public text.');return}
 run({subject:mode==='subject'?target.value.trim():'',a,b,example:null,origin:mode==='subject'?origin:null})
}
function describe(){
 const fixture=Number.isInteger(current.example)?Scanner.demos[current.example]:null
 const demo=!!fixture&&fixture.body===current.a&&fixture.title===current.subject&&!current.b
 const self=demo&&fixture===Scanner.self
 const reports=[current.a,current.b].filter(Boolean).map(body=>({...Scanner.inspect(body),body}))
 const type=self?'Case #000 • Internal self-audit':demo?'Fictional example • '+fixture.label:current.b?'Side by side • Unreviewed':current.origin?current.origin.provider+' description • Unreviewed':'User supplied • Unreviewed'
 return {reports,self,type,demo}
}
function excerpt(r){
 const box=el('div','quote')
 let pos=0
 for(const hit of r.hits){
   const m=el('mark','',hit.text)
   m.title=Scanner.rules.find(rule=>rule.id===hit.id).label
   m.dataset.group=hit.id
   box.append(r.body.slice(pos,hit.start),m);pos=hit.end
 }
 box.append(r.body.slice(pos))
 return box
}
function receipts(r,label,self){
 const panel=el('div','paper')
 panel.append(el('h3','',label+'Receipts'),el('div','block',undefined))
 if(self){
  panel.append(p('The v0.1 self-audit left all 20 scores unknown. These are the two recorded observations.'))
  const a=el('a','','Read the original assessment')
  a.href='https://github.com/AdventureNLearn/woke-exe/blob/main/tests/000-self-audit.json';a.target='_blank';a.rel='noopener noreferrer'
  panel.append(el('div','block'));panel.lastChild.append(excerpt(r));panel.append(el('div','block'));panel.lastChild.append(a)
  return panel
 }
 panel.append(el('div','small','Only this text was checked. Quoted, critical and sarcastic uses can all match.'))
 if(current.origin)panel.append(el('p','small','Public description retrieved '+current.origin.at))
 const text=excerpt(r)
 text.classList.add('block');panel.append(text)
 if(!r.hits.length)panel.append(el('p','block','No listed phrases in this sample. That leaves the wider question open.'))
 for(const group of r.matched){
   const item=Scanner.rules.find(v=>v.id===group.id)
   const details=el('details'),hits=r.hits.filter(h=>h.id===item.id)
   details.append(el('summary','',item.label+' × '+group.count),el('p','block',item.ask))
   let index=0
   const jump=button('Locate match',()=>{
     text.querySelectorAll('mark').forEach(m=>m.classList.remove('chosen'))
     const mark=text.querySelectorAll('[data-group="'+group.id+'"]')[index]
     mark.classList.add('chosen');text.scrollTop=mark.getBoundingClientRect().top-text.getBoundingClientRect().top+text.scrollTop-55
     text.scrollIntoView({block:'nearest'})
     index=(index+1)%hits.length
     jump.textContent=hits.length>1?'Next match ('+(index+1)+'/'+hits.length+')':'Locate match'
   })
   details.append(jump);panel.append(details)
 }
 return panel
}
function joke(r,self){return (self?Scanner.self.jokes:r.jokes)[variation%3]}
function render(){
 const {reports,type,self}=describe()
 const top=$('report'),bottom=$('evidence')
 top.replaceChildren();bottom.replaceChildren()
 top.className=bottom.className=current.b?'pair':''
 reports.forEach((r,i)=>{
  const label=current.b?(i?'B / ':'A / '):''
  const pane=el('div','report')
  pane.append(el('div','meta',label+type),el('span','tag',self?'20 unknown · no score':r.theme+' · '+r.hits.length+' match'+(r.hits.length===1?'':'es')))
  if(current.subject)pane.append(el('p','small','SUBJECT / '+clip(current.subject,130)))
  pane.append(el('h2','',self?'Diagnostic complete. We are the bug.':r.title),el('div','roast',joke(r,self)))
  const labels=el('div','badges')
  labels.append(el('span','','SATIRE'))
  if(self)labels.append(el('span','','0% coverage'),el('span','','0–100 possible'))
  else{
   for(const group of r.matched)labels.append(el('span','',Scanner.rules.find(x=>x.id===group.id).label+' × '+group.count))
  }
  pane.append(labels);top.append(pane)
  bottom.append(receipts(r,label,self))
 })
}
$('reroll').onclick=()=>{
 variation=(variation+1)%3;const {reports,self}=describe()
 document.querySelectorAll('.roast').forEach((n,i)=>n.textContent=joke(reports[i],self));beep(710)
}
const key='woke-exe.cases.1'
function getCases(){
 try{
   const data=JSON.parse(localStorage.getItem(key)||'[]')
   return data.filter(c=>c&&['subject','a','b'].every(k=>typeof c[k]==='string'&&c[k].length<=20000)&&c.a.trim()&&(!c.origin||['GitHub','Bluesky'].includes(c.origin.provider)&&typeof c.origin.at==='string')).slice(0,20)
 }catch{return []}
}
function tally(){
 const length=getCases().length
 $('tally').hidden=!length;$('tally').textContent=length
}
function storeCases(items){
 try{localStorage.setItem(key,JSON.stringify(items));tally();return true}
 catch{toast('Browser storage unavailable. Copy your roast instead.');return false}
}
$('save').onclick=()=>{
 const list=getCases()
 if(list.some(c=>JSON.stringify(c)===JSON.stringify(current)))return toast('Already saved in this browser.')
 if(list.length>=20)return toast('20 cases saved. Remove one to make room.')
 if(storeCases([current,...list]))toast('Case saved in this browser.')
}
function caseFiles(){
 const rows=getCases().map(c=>{
   const row=el('div','saved')
   const open=button((c.review?'AI • ':c.note?'Note • ':'')+clip(c.subject||c.a,40),()=>{$('dialog').close();run(c)})
   const remove=button('Remove',()=>{
     if(remove.textContent==='Confirm'){
       storeCases(getCases().filter(x=>JSON.stringify(x)!==JSON.stringify(c)));caseFiles()
     }else remove.textContent='Confirm'
   })
   row.append(open,remove);return row
 })
 const launch=button('Open #000 · WOKE.EXE',()=>{$('dialog').close();demo(0)})
 launch.classList.add('block')
 dialog('Case files',p('Saved locally on this browser. '+(rows.length?rows.length+' of 20 saved.':'Your filing cabinet is empty. Suspicious.')),launch,el('div','block'),...rows)
}
$('cases').onclick=caseFiles
function selectedAI(){
 const review=Harness.restore(current)
 if(!review)return null
 return {reports:Object.values(review.items).map(item=>({title:item.headline,theme:item.verdict,body:item.quote,jokes:[item.roast]})),self:false,demo:false,type:'AI DRAFT • '+review.via,ai:true}
}
function shareText(){
 const {reports,self,type,demo,ai}=selectedAI()||describe()
 const header='WOKE.EXE // SATIRE • '+type
 const lines=reports.map((r,i)=>(current.b?(i?'B — ':'A — '):'')+(demo?current.subject+' • ':'')+(ai?r.theme:self?'20 unscored dimensions':r.theme+' • '+r.hits.length+' phrase matches')+'\n'+(ai?r.jokes[0]:joke(r,self)))
 return [header,...lines,'Scope limited to this sample. No personal rating.','https://adventurenlearn.github.io/woke-exe/'].join('\n\n')
}
$('copy').onclick=async()=>{
 const text=shareText()
 try{await navigator.clipboard.writeText(text);toast(current.review?'AI satire copied. Review before sharing.':'Roast copied. Private input omitted.')}
 catch{
  const out=el('textarea')
  out.value=text;out.readOnly=true;out.rows=8;out.setAttribute('aria-label','Roast to copy')
  dialog('Copy roast',out);out.select()
 }
}
function card(){
 const {reports,self,demo,ai}=selectedAI()||describe()
 const c=el('canvas')
 c.width=1080;c.height=reports.length===1?1080:1350
 const ctx=c.getContext('2d')
 ctx.fillStyle='#0c1212';ctx.fillRect(0,0,c.width,c.height)
 ctx.strokeStyle='#1d2825';ctx.lineWidth=2
 for(let x=0;x<c.width;x+=48)ctx.strokeRect(x,0,48,c.height)
 for(let y=0;y<c.height;y+=48)ctx.strokeRect(0,y,c.width,48)
 function draw(s,font,color,x,y){ctx.font=font;ctx.fillStyle=color;ctx.fillText(s,x,y,1000-x)}
 const green='#adfb55',white='#eef2e9',mono='27px Term,monospace'
 ctx.strokeStyle=green;ctx.lineWidth=3;ctx.strokeRect(33,33,1014,c.height-66)
 draw('>_ WOKE.EXE','700 58px Grotesk, sans-serif',green,80,135)
 draw('SATIRE // '+(ai?'AI DRAFT':self?'#000':demo?'FICTION':'DRAFT'),mono,'#ffc364',697,125)
 reports.forEach((r,i)=>{
   const base=reports.length===1?260:225+i*485
   draw((current.b?(i?'B  /  ':'A  /  '):'')+(self?'WE ARE THE BUG.':r.title.toUpperCase()),'700 50px Display, sans-serif',white,80,base)
   const words=(ai?r.jokes[0]:joke(r,self)).split(/\s+/)
   let lines,size=reports.length===1?76:57
   while(size>20){
     ctx.font='700 '+size+'px Grotesk,sans-serif';lines=['']
     for(const word of words){
       const ix=lines.length-1,line=(lines[ix]+' '+word).trim()
       if(ctx.measureText(line).width>900)lines.push(word)
       else lines[ix]=line
     }
     if(lines.length*size*1.16<(reports.length===1?485:300))break
     size-=2
   }
   lines.forEach((line,j)=>draw(line,'700 '+size+'px Grotesk,sans-serif',green,80,base+45+size*(1+j*1.16)))
   draw(ai?'AI READING  /  '+r.theme:self?'20 UNKNOWN  /  0% COVERAGE':r.theme.toUpperCase()+'  /  '+r.hits.length+' HITS',mono,white,80,base+(reports.length===1?602:410))
 })
 draw('TEXT SAMPLE ONLY  //  NO PERSONAL RATING',mono,'#b1c1b9',80,c.height-126)
 draw('adventurenlearn.github.io/woke-exe/',mono,green,80,c.height-78)
 c.setAttribute('aria-label',shareText())
 const download=button('DOWNLOAD PNG',()=>{
   const a=el('a')
   a.download='woke-exe-satire.png';a.href=c.toDataURL('image/png');a.click()
 })
 download.className='primary'
 dialog('Meme card',c,p(ai?'AI draft. The joke may repeat details from your input. Check before sharing.':'Your pasted text and custom subject stay off the card.'),download)
}
$('card').onclick=()=>document.fonts.ready.then(card)
update();tally()
if(location.hash==='#000')demo(0)
window.addEventListener('hashchange',()=>{
 if(location.hash==='#000')demo(0)
 else if(!location.hash)openInput()
})

// If a separate AI file missed a deploy or network request, keep the local
// scanner available and retry only the missing modules on the next user click.
addEventListener('DOMContentLoaded',()=>{
 if(window.AIReview)return
 function retry(file){
   return new Promise((resolve,reject)=>{
     const script=document.createElement('script')
     script.onload=resolve;script.onerror=reject
     script.src=file+'?retry='+Date.now()
     document.head.append(script)
   })
 }
 const buttons=[$('useAI'),$('addAI')]
 async function reconnect(event){
   const target=event.currentTarget
   buttons.forEach(b=>b.disabled=true)
   $('aiState').textContent='Reconnecting…'
   try{
     if(!window.Harness)await retry('harness.js')
     if(!window.AIReview)await retry('assistant.js')
     if(!window.AIReview)throw Error()
     $('aiState').textContent='Bring your own AI'
   }catch{
     $('aiState').textContent='AI tools unavailable'
     toast('AI tools did not load. Check your network and tap again.')
     return
   }finally{buttons.forEach(b=>b.disabled=false)}
   if(target.onclick!==reconnect)target.click()
 }
 $('aiState').textContent='Tap AI report to reconnect'
 buttons.forEach(b=>b.onclick=reconnect)
})
