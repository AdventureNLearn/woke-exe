// Optional single-user server. Start it locally. Never expose it on a network.
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import harness from './harness.js'
const routes={
 openai:['https://api.openai.com/v1','OPENAI_API_KEY'],
 gemini:['https://generativelanguage.googleapis.com/v1beta/openai','GEMINI_API_KEY'],
 grok:['https://api.grok.com/v1','XAI_API_KEY'],
 claude:['https://api.anthropic.com/v1','ANTHROPIC_API_KEY'],
 openrouter:['https://openrouter.ai/api/v1','OPENROUTER_API_KEY'],
 ollama:['http://127.0.0.1:11434/v1',null],
 lmstudio:['http://127.0.0.1:1234/v1',null]
}
export function configure(env){
 const provider=env.WOKE_PROVIDER||'ollama'
 if(provider!=='custom'&&!Object.hasOwn(routes,provider))throw Error('Choose a supported WOKE_PROVIDER. See AI.md.')
 if(!env.WOKE_MODEL)throw Error('Set WOKE_MODEL to your exact model ID. See AI.md.')
 const model=harness.modelName(env.WOKE_MODEL)
 const [base,variable]=provider==='custom'?[env.WOKE_BASE_URL,'WOKE_API_KEY']:routes[provider]
 if(!base)throw Error('Set WOKE_BASE_URL to the API root including /v1.')
 let dest
 try{dest=new URL(base)}catch{throw Error('Invalid provider API root.')}
 const loop=['127.0.0.1','localhost','[::1]'].includes(dest.hostname)
 if((dest.protocol!=='https:'&&!(loop&&dest.protocol==='http:'))||dest.username||dest.password||dest.search||dest.hash)throw Error('Use HTTPS or loopback with no credentials or query string in the URL.')
 const token=variable?env[variable]:env.WOKE_API_KEY
 if(!token&&!loop)throw Error('Set '+variable+' in the local environment.')
 return {provider,model,url:dest.href.replace(/\/$/,'')+'/chat/completions',token}
}
const pages=['index.html','app.js','style.css','scanner.js','sources.js','harness.js','assistant.js','authorize.html','authorize.js']
const types={js:'text/javascript',css:'text/css',html:'text/html',woff:'font/woff',txt:'text/plain'}
export function server(config,fetcher=fetch){
 let busy=false
 return createServer(async(req,res)=>{
   const host='127.0.0.1:'+req.socket.localPort
   const reply=(status,value,type='application/json')=>{
     if(res.destroyed||res.writableEnded)return
     res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer'})
     res.end(Buffer.isBuffer(value)?value:JSON.stringify(value))
   }
   if(req.headers.host!==host)return reply(403,{})
   const file=req.url.split('?')[0].slice(1)||'index.html'
   if(req.method==='GET'){
     if(file==='ai/status')return reply(200,{provider:config.provider,model:config.model,host:new URL(config.url).host})
     if(!pages.includes(file)&&!/^fonts\/(barlow-condensed|dm-mono|space-grotesk)(\.woff|-OFL\.txt)$/.test(file))return reply(404,{})
     try{return reply(200,await readFile(new URL(file,import.meta.url)),types[file.split('.').pop()])}
     catch{return reply(404,{})}
   }
   if(req.method!=='POST'||req.url!=='/ai/report'||req.headers.origin!=='http://'+host||
      req.headers['x-woke-client']!=='review-1'||req.headers['content-type']!=='application/json')return reply(403,{})
   if(busy)return reply(429,{})
   busy=true
   const abort=new AbortController()
   res.once('close',()=>abort.abort())
   const timer=setTimeout(()=>abort.abort(),90000)
   try{
     let body='',messages
     req.setEncoding('utf8')
     for await(const part of req){
       if(body.length+part.length>160000)return reply(413,{})
       body+=part
     }
     try{messages=harness.messages(JSON.parse(body))}catch{return reply(400,{})}
     const headers={'Content-Type':'application/json'}
     if(config.token)headers.Authorization='Bearer '+config.token
     const api=await fetcher(config.url,{method:'POST',headers,redirect:'error',signal:abort.signal,
       body:JSON.stringify({model:config.model,messages,stream:false})})
     if(!api.ok)return reply([400,401,402,403,404,408,413,429,503].includes(api.status)?api.status:502,{})
     const answer=harness.reply(await api.json())
     if(config.token&&answer.includes(config.token))return reply(502,{})
     reply(200,{answer,model:config.model,provider:config.provider})
   }catch{reply(abort.signal.aborted?408:502,{})}
   finally{busy=false;clearTimeout(timer)}
 })
}
if(fileURLToPath(import.meta.url)===process.argv[1]){
 try{
   const config=configure(process.env)
   const port=Number(process.env.WOKE_PORT||8787)
   if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Set a port between 1024 and 65535.')
   const app=server(config)
   app.on('error',()=>{console.error('Cannot start the local connector. Check WOKE_PORT.');process.exitCode=1})
   app.listen(port,'127.0.0.1',()=>console.log('WOKE.EXE • '+config.provider+' • '+config.model+' • http://127.0.0.1:'+port+'/'))
 }catch(error){console.error(error.message);process.exitCode=1}
}
