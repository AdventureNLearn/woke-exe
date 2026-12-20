// The submit button never fetches. All remote reading is opt-in and host-specific.
(function(root){
'use strict'
const github=/^https:\/\/github\.com\/([a-z\d](?:[a-z\d-]{0,38}))(?:\/([\w.-]{1,100}))?\/?$/i
const bluesky=/^(?:https:\/\/bsky\.app\/profile\/|@)([a-z\d-]+(?:\.[a-z\d-]+)+)\/?$/i
function resolve(raw){
 const text=raw.trim().replace(/^(github\.com|bsky\.app)\//i,'https://$1/')
 const g=text.match(github),b=text.match(bluesky)
 if(g&&g[2]!=='.'&&g[2]!=='..')return {
  provider:'GitHub',field:g[2]?'description':'bio',url:'https://api.github.com/'+(g[2]?'repos/'+g[1]+'/'+g[2]:'users/'+g[1])}
 if(b&&(!text.startsWith('@')||/\.bsky\.social$/i.test(text)))return {
  provider:'Bluesky',field:'description',url:'https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor='+encodeURIComponent(b[1])}
 return null
}
async function load(raw,signal){
 const source=resolve(raw)
 if(!source)throw Error('Paste the public text for this source.')
 const response=await fetch(source.url,{signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'})
 if(!response.ok){
  const code=response.status
  const cause=code===429||response.headers?.get('x-ratelimit-remaining')==='0'?'Public request limit reached':
   code===403?'Request refused':code===404?'No public record found':'Public lookup failed'
  throw new LookupError(source.provider+' · '+cause+' ('+code+'). Paste an excerpt.')
 }
 const data=await response.json()
 const value=data?.[source.field]
 if(typeof value!=='string'||!value.trim())throw new LookupError('The public '+source.field+' is empty. Paste an excerpt.')
 return value
}
class LookupError extends Error {}
function explain(error){
 if(error instanceof LookupError)return error.message
 if(error?.name==='AbortError')return 'The lookup timed out. Paste a public excerpt or try again later.'
 return 'Could not reach the public API. Paste a public excerpt instead.'
}
const api={resolve,load,explain}
if(typeof module!=='undefined'&&module.exports)module.exports=api
else root.Sources=api
})(globalThis)
