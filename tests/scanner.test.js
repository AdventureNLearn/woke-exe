const test=require('node:test')
const assert=require('node:assert/strict')
const s=require('../scanner')
const sources=require('../sources')
const audit=require('./000-self-audit.json')
test('case 000 only uses the original self-audit observations',()=>{
 assert.equal(s.demos[0].body,audit.observations.join('\n'))
 assert.equal(audit.findings.length,20)
 assert.ok(audit.findings.every(f=>f.score===null))
 assert.ok(s.self.jokes.includes(audit.satire))
})
test('bare handles, URLs and ordinary names are leads',()=>{
 for(const input of ['@test','https://example.org/woke','bsky.app/profile/demo.bsky.social','Ada Lovelace'])assert.notEqual(s.classify(input),'text')
 assert.equal(s.classify('    '),'empty')
})
test('matches preserve exact original offsets after Unicode and links',()=>{
 const body='🐸 https://example.org/never @always Experts Say we HEAR you.'
 const {hits}=s.inspect(body)
 assert.deepEqual(hits.map(h=>h.text),['Experts Say','we HEAR you'])
 for(const h of hits)assert.equal(h.text,body.slice(h.start,h.end))
})
test('coercive phrasing is treated symmetrically',()=>{
 const pair=['social justice','the anti-woke agenda'].map(value=>s.inspect('All must affirm '+value+'.'))
 assert.equal(pair[0].title,pair[1].title)
 assert.ok(pair.every(r=>r.hits.some(h=>h.id==='pledge')))
})
test('opposing vocabulary is visible together',()=>{
 const report=s.inspect('An anti-woke take on social justice.')
 assert.equal(report.theme,'Both phrase lists')
 assert.deepEqual(report.hits.map(h=>h.id),['backlash','justice'])
})
test('no accidental matches inside longer words',()=>{
 assert.deepEqual(s.scan('Neverland has an inclusionist cafe.'),[])
 assert.deepEqual(s.scan('https://example.org/never'),[])
})
test('an input without matches has no numeric verdict',()=>{
 const r=s.inspect('The train leaves at nine.')
 assert.equal(r.hits.length,0)
 assert.equal(r.score,undefined)
})
test('repeat scans are stable and count repetitions',()=>{
 const body='Experts say experts say experts say.'
 assert.deepEqual(s.inspect(body),s.inspect(body))
 assert.equal(s.inspect(body).matched[0].count,3)
})
test('every fictional example can show receipts and multiple jokes',()=>{
 for(const d of s.demos.slice(1)){
   const r=s.inspect(d.body)
   assert.ok(r.hits.length)
   assert.ok(r.jokes.length>=3)
 }
 assert.equal(new Set(s.rules.map(r=>r.id)).size,s.rules.length)
})
test('only allowlisted public services can receive explicit lookup requests',()=>{
 assert.equal(sources.resolve('https://github.com/demo').field,'bio')
 assert.equal(sources.resolve('github.com/demo/tool').url,'https://api.github.com/repos/demo/tool')
 assert.equal(sources.resolve('https://bsky.app/profile/test.bsky.social').provider,'Bluesky')
 for(const v of ['https://github.com.evil.com/user','https://github.com/u/..','https://github.com/u?secret=x','@user','javascript:alert(1)','http://localhost','https://x.com/demo'])assert.equal(sources.resolve(v),null)
})
test('a lookup extracts only the requested field and omits credentials',async t=>{
 t.mock.method(globalThis,'fetch',async(url,opts)=>{
   assert.equal(opts.credentials,'omit')
   assert.equal(opts.redirect,'error')
   return {ok:true,json:async()=>({bio:'Demo text',email:'excluded'})}
 })
 assert.equal(await sources.load('github.com/demo'),'Demo text')
})
test('remote errors never turn into evidence',async t=>{
 t.mock.method(globalThis,'fetch',async()=>({ok:false}))
 await assert.rejects(sources.load('github.com/demo'))
})

test('ordinary financial terms and vague values are not political cues',()=>{
 assert.deepEqual(s.scan('Home equity and private equity. Traditional values.'),[])
})
test('demo punchlines change no receipts',()=>{
 for(const d of s.demos.slice(1)){
   const report=s.inspect(d.body)
   assert.equal(report.jokes[0],d.punchline)
   assert.deepEqual(report.hits,s.scan(d.body))
 }
})

test('lookup failure messages distinguish a rate limit, empty bio and timeout',async t=>{
 const mock=t.mock.method(globalThis,'fetch',async()=>({ok:false,status:429}))
 assert.match(await sources.load('github.com/demo').catch(sources.explain),/limit reached/)
 mock.mock.mockImplementation(async()=>({ok:true,json:async()=>({bio:null})}))
 assert.match(await sources.load('github.com/demo').catch(sources.explain),/bio is empty/)
 assert.match(sources.explain({name:'AbortError'}),/timed out/)
})
