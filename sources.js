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
 if(!response.ok)throw Error('The public lookup failed. Paste the original text instead.')
 const data=await response.json()
 const value=data?.[source.field]
 if(typeof value!=='string'||!value.trim())throw Error('No public description found. Paste an excerpt.')
 return value
}
const api={resolve,load}
if(typeof module!=='undefined'&&module.exports)module.exports=api
else root.Sources=api
})(globalThis)
