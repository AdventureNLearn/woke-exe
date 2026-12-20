import {test} from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {createServer} from 'node:http'
import {server,configure} from '../bridge.mjs'
import H from '../harness.js'
const record={subject:'Testing',a:'The frog wants receipts.',b:''}
const answer=JSON.stringify({A:{verdict:'NO SIGNAL',reading:'It requests evidence.',quote:'wants receipts',counter:'A joke about taxes?',unknown:'Broader statement.',headline:'Itemize this.',roast:'The IRS just hired a frog.'}})
async function listen(t,app){
 app.listen(0,'127.0.0.1')
 await once(app,'listening')
 t.after(()=>{app.closeAllConnections();app.close()})
 return 'http://127.0.0.1:'+app.address().port
}
function post(url,data=record,origin=url,marker='review-1'){
 return fetch(url+'/ai/report',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','X-Woke-Client':marker},body:JSON.stringify(data)})
}
test('real loopback HTTP round trip through a simulated custom provider',async t=>{
 let received
 const upstream=await listen(t,createServer(async(req,res)=>{
   let text='';for await(const piece of req)text+=piece
   received={path:req.url,header:req.headers.authorization,body:JSON.parse(text)}
   res.setHeader('Content-Type','application/json')
   res.end(JSON.stringify({choices:[{message:{content:answer}}]}))
 }))
 const cfg=configure({WOKE_PROVIDER:'custom',WOKE_MODEL:'demo/instruct',WOKE_BASE_URL:upstream+'/v1',WOKE_API_KEY:'local-test-only'})
 const address=await listen(t,server(cfg))
 const ui=await (await fetch(address+'/')).text()
 assert.ok(ui.includes('AI REPORT'))
 const info=await (await fetch(address+'/ai/status')).json()
 assert.equal(info.provider,'custom');assert.ok(!JSON.stringify(info).includes('local-test-only'))
 const response=await post(address,{...record,url:'https://elsewhere.example',model:'other',apiKey:'untrusted'})
 assert.equal(response.status,200)
 const data=await response.json()
 assert.equal(H.parse(data.answer,record).A.quote,'wants receipts')
 assert.deepEqual(received.body.messages,H.messages(record))
 assert.equal(received.body.model,cfg.model)
 assert.equal(received.path,'/v1/chat/completions')
 assert.equal(received.header,'Bearer local-test-only')
 assert.ok(!JSON.stringify(data).includes('local-test-only'))
})
test('local connector blocks cross-origin requests and arbitrary file reads',async t=>{
 const address=await listen(t,server(configure({WOKE_MODEL:'test'}),async()=>{assert.fail()}))
 for(const path of ['.env','bridge.mjs','.git/config','tests/000-self-audit.json','app.js/extra'])assert.equal((await fetch(address+'/'+path)).status,404)
 assert.equal((await post(address,record,'https://other.example')).status,403)
 assert.equal((await post(address,record,address,'')).status,403)
 assert.equal((await post(address,{...record,a:''})).status,400)
})
test('provider settings are restricted to server configuration',()=>{
 assert.throws(()=>configure({WOKE_PROVIDER:'other',WOKE_MODEL:'a'}))
 assert.throws(()=>configure({WOKE_PROVIDER:'gemini',WOKE_MODEL:'a'}))
 for(const x of ['http://external.example','https://example.org/?key=x','https://me:pass@example.org','file:///etc']){
   assert.throws(()=>configure({WOKE_PROVIDER:'custom',WOKE_BASE_URL:x,WOKE_API_KEY:'test',WOKE_MODEL:'a'}))
 }
})
test('all supported compatibility presets pass mocked HTTP contract checks',async t=>{
 for(const [id,key,host] of [
  ['openai','OPENAI_API_KEY','api.openai.com'],['gemini','GEMINI_API_KEY','generativelanguage.googleapis.com'],
  ['grok','XAI_API_KEY','api.grok.com'],['claude','ANTHROPIC_API_KEY','api.anthropic.com'],
  ['openrouter','OPENROUTER_API_KEY','openrouter.ai'],['ollama',null,'127.0.0.1:11434'],['lmstudio',null,'127.0.0.1:1234']
 ]){
   const cfg=configure({WOKE_PROVIDER:id,WOKE_MODEL:'test-model',...(key?{[key]:'test-preset'}:{})})
   const url=await listen(t,server(cfg,async(endpoint,options)=>{
     assert.equal(new URL(endpoint).host,host);assert.ok(endpoint.endsWith('/chat/completions'))
     assert.equal(options.headers.Authorization,key?'Bearer test-preset':undefined)
     assert.equal(options.redirect,'error')
     return Response.json({choices:[{message:{content:answer}}]})
   }))
   const response=await post(url)
   assert.equal(response.status,200)
   assert.equal((await response.json()).answer,answer)
 }
})
test('does not forward provider diagnostics or retry a rejected call',async t=>{
 let calls=0
 const url=await listen(t,server(configure({WOKE_MODEL:'test'}),async()=>{
   calls++;return new Response('internal diagnostics',{status:429})
 }))
 const response=await post(url)
 assert.equal(response.status,429);assert.equal(calls,1);assert.deepEqual(await response.json(),{})
})
