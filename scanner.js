// This is an inspectable phrase matcher. No ranking model or remote inference.
(function (root) {
'use strict'
const rules = [
  {
    id:'pledge', label:'Compulsory agreement', title:'Agree or get in the van.',
    match:/\b(?:must (?:publicly |explicitly )?(?:affirm|endorse|pledge|denounce|condemn|declare|sign|support)|required to (?:affirm|endorse|pledge|denounce|sign)|silence is (?:violence|complicity|consent)|with us or against us|no room for (?:debate|dissent)|mandatory (?:pledge|affirmation)|disagreement is (?:harm|violence))\b/gi,
    ask:'Is agreement actually required? Look for a rule, a consequence and any exceptions.',
    jokes:['Participation is voluntary. Please explain your absence to the Committee for Voluntary Participation.','You’re free to think whatever the fuck you want. Use the approved thoughts on page six.','Good news. The anonymous survey has your name on it so they can thank you personally.']
  },
  {
    id:'backlash',label:'Anti-woke slogans',title:'Culture war. Now in decaf.',
    match:/\b(?:anti[- ]?woke|go woke[ ,]+go broke|woke (?:mind virus|agenda|mob|nonsense|ideology|propaganda)|war on woke|virtue signall?ing|cancel culture|radical left|political correctness gone mad|dei (?:hire|agenda|mafia)|gender ideology|(?:defend|restore) traditional values)\b/gi,
    ask:'Which specific decision is being criticized? What changed, compared with what?',
    jokes:['Thank God somebody put a political opinion on this bag of coffee. I almost had to taste it.','We removed the agenda. Our replacement agenda comes with a flag and a 15% off code.','The free market has spoken. It would like you to subscribe to the monthly outrage box.']
  },
  {
    id:'justice',label:'Social justice language',title:'A statement has been issued.',
    match:/\b(?:diversity,? equity,? and inclusion|diversity and inclusion|dismantl(?:e|ing) (?:systemic|structural) \w+|equity|inclusi(?:on|ve|vity)|social justice|anti-?racis[mt]|systemic (?:racism|oppression)|lived experience|center(?:ing)? (?:marginalized|diverse) voices|marginalized (?:voices|communities)|allyship|do the work|check your privilege|safe space|intersectional(?:ity)?|DEI[B]?)\b/gi,
    ask:'Is this a description, a criticism or a commitment? Find any action tied to it. Vocabulary alone proves no interference.',
    jokes:['The logo has completed its training. Payroll has declined to comment.','We made room at the table. It’s a folding chair in a fucking breakout room.','After a long period of listening, the microphone has promoted itself to Director of Listening.']
  },
  {
    id:'certainty',label:'Absolute certainty',title:'Doubt has been laid off.',
    match:/\b(?:everyone knows|nobody can deny|no one can deny|undeniab(?:le|ly)|without (?:a |any )?doubt|guaranteed|irrefutable|always|never|objectively (?:true|correct|better|the best)|the only (?:way|answer|solution)|the science is settled|zero bias)\b|\b100\s*%(?!\d)/gi,
    ask:'What would make this wrong? Check the original scope, conditions and possible exceptions.',
    jokes:['Confidence arrived in a helicopter. Evidence is still looking for street parking.','Our margin of error is zero because we fired the guy who kept calculating it.','The conclusion was so good they held the experiment in its honor.']
  },
  {
    id:'authority',label:'Borrowed authority',title:'Source? The group chat.',
    match:/\b(?:(?:experts|scientists|researchers|doctors|people|many|critics) (?:all )?(?:say|agree|believe|are saying|warn|confirm)|(?:studies|research|the data|science|the facts) (?:show|shows|prove|proves|suggests?|confirm)|widely believed|according to sources|trust me(?:,? bro)?|do your own research)\b/gi,
    ask:'Are the experts named or studies linked nearby? Read them before deciding if they support the claim.',
    jokes:['A peer-reviewed claim. A peer walked past the desk, looked at it and went “huh.”','We asked nine out of ten dentists. The tenth asked why the fuck we were interviewing dentists.','Sources close to the matter have confirmed that the matter is close to the sources.']
  },
  {
    id:'spin',label:'Corporate fog',title:'The fog machine has a pension.',
    match:/\b(?:we (?:hear you|are listening|remain committed|take (?:this|these concerns) seriously)|moving forward|circle back|deeply committed|unwavering commitment|stakeholders?|thought leadership|synerg(?:y|ize|ies)|leverag(?:e|ing)|best[- ]in[- ]class|transformative|game[- ]chang(?:er|ing)|paradigm shift|world[- ]class|at the end of the day|reimagin(?:e|ing)|mistakes were made|in these challenging times|(?:right|down)sizing|workforce (?:realignment|optimization))\b/gi,
    ask:'Underline the actor, the action and the deadline. Can you tell what anybody actually did?',
    jokes:['They circled back so many times the meeting is legally a roundabout.','That sentence could have been a verb. Instead it got a corner office and two direct reports.','Somewhere in this paragraph a decision died of natural causes. The family has requested fewer emails.']
  },
  {
    id:'rage',label:'Outrage bait',title:'Outrage sold separately.',
    match:/\b(?:destroy(?:s|ed)|obliterate[sd]|eviscerate[sd]|outrageous|you won[’']t believe|share (?:this )?before|wake up sheeple|brainwashed|traitors?|snowflakes?|unhinged|they don[’']t want you to know|common sense|enemies of the people|anyone who disagrees|real patriots?)\b/gi,
    ask:'What happened in the source material before the headline got hold of it?',
    jokes:['The headline has called a press conference to announce that it is very upset with the article.','The caps lock key has asked to be left out of the divorce.','The algorithm has found your last nerve. It would like to enable notifications.']
  },
  {
    id:'money',label:'Sales pitch',title:'Add to cart for justice.',
    match:/\b(?:use (?:my |the |promo )?code|buy now|limited time|shop now|subscribe now|buy our|exclusive offer|while supplies last|link in (?:my )?bio|order today|act now|free trial|ends tonight|sign up today)\b/gi,
    ask:'Who benefits from a click or purchase? Look for pricing, disclosures and alternative explanations.',
    jokes:['History will remember which side you were on. Mostly because you accepted all cookies.','The revolution will be billed annually unless canceled at least 48 hours before the revolution.','Good news. Your deeply held convictions qualify for free shipping.']
  }
]
const self = {
  title:'WOKE.EXE', label:'Self-audit #000', source:'tests/000-self-audit.json · v0.1',
  body:'Equal weights and severity thresholds proposed without calibration.\nInter-rater reliability not demonstrated.',
  jokes:['WE BUILT A BULLSHIT DETECTOR. IT ASKED FOR OUR SOURCE CODE. FUCK.','Local frog invents objectivity. Forgets control group.','We wrote twenty ways to judge everyone else and gave ourselves twenty little boxes marked “I don’t know.”']
}
const demos = [
 self,
 {title:'@ChairmanOfLinkedIn',label:'LinkedIn guru',punchline:'Yesterday I fired 12 people. Today 11 of them liked my post about resilience. The twelfth is still logged into the company account.',body:'Yesterday I fired my entire team. Today I hired them back as stakeholders.\n\nHere’s what that taught me about inclusive leadership.\n\nExperts agree this is a game changer. Link in bio.'},
 {title:'Frogwater Industries',label:'Corporate apology',punchline:'“Mistakes were made.” Incredible. The layoffs have a passive voice and the loyalty oath has a fucking deadline.',body:'We hear you. Mistakes were made.\n\nOur unwavering commitment to equity remains at the heart of our workforce optimization. Moving forward, all remaining employees must publicly affirm our values.\n\nThe suggestion box is now a shredder.'},
 {title:'Liberty Roast™',label:'Anti-woke coffee',punchline:'Finally, a coffee that keeps politics out of my morning by making me read the fucking Constitution before I can cancel.',body:'The only anti-woke coffee for real patriots. We keep politics out of coffee. Every bag includes a 32-page manifesto.\n\nFight the woke agenda. Use code FREEDOM for 10% off your first mandatory subscription.'},
 {title:'The Last Beige Wizard',label:'Video game',punchline:'You unlocked free will. Equip it in Settings after the mandatory cutscene about the importance of choice.',body:'Introducing the first inclusive dungeon crawler where you must sign a mandatory pledge to unlock the skip dialogue button.\n\nNo room for dissent. Plenty of room for downloadable content.'},
 {title:'City Council of Lower Bog',label:'Public figure',punchline:'Technically the bridge is still connecting two towns. Just different towns now.',body:'Mayor Toadsworthy said, “Everyone knows the bridge is 100% safe. The data proves it.”\n\nAt the time of the announcement, the bridge was being retrieved downstream.'},
 {title:'The Department of Outrage',label:'News alert',punchline:'Researchers have traced all 46 independent sources back to the same aunt with a printer.',body:'EXCLUSIVE. Local aunt DESTROYS cancel culture by forwarding the same email again. Scientists say her printer is still warming up.'}
]
function locate(value) {
  const raw=value.trim()
  if (/^@[\w.-]+$/u.test(raw)) return 'handle'
  if (/^(?:(?:https?:\/\/|www\.)\S+|[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}(?:[/?#]\S*)?)$/i.test(raw)) return 'link'
  return ''
}
function scan(body) {
  if (!body.trim() || locate(body)) return []
  // Mask links before matching, preserving original UTF-16 locations.
  const visible=body.replace(/(?:https?:\/\/|www\.)\S+|@[\w.-]+/gi,m=>' '.repeat(m.length))
  const found=[]
  for (const rule of rules) {
    for (const m of visible.matchAll(rule.match)) {
      if(/^equity$/i.test(m[0])&&/\b(?:home|private|brand|shareholder) $/i.test(visible.slice(Math.max(0,m.index-15),m.index)))continue
      found.push({id:rule.id,start:m.index,end:m.index+m[0].length,text:body.slice(m.index,m.index+m[0].length)})
    }
  }
  return found.sort((a,b)=>a.start-b.start || b.end-a.end)
    .filter((x,i,a)=>i===0||x.start>=a[i-1].end)
}
function classify(input, mode='auto') {
  const text=input.trim()
  if (!text) return 'empty'
  const kind=locate(text)
  if (kind) return kind
  if (mode==='subject') return 'subject'
  if (mode==='text'||text.split(/\s+/).length>5||/[\n!?“”"]|[.。]$/u.test(text)||scan(text).length) return 'text'
  return 'subject'
}
function inspect(body) {
  const hits=scan(body)
  const matched=rules.filter(rule=>hits.some(x=>x.id===rule.id))
    .map(r=>({id:r.id,count:hits.filter(x=>x.id===r.id).length}))
    .sort((a,b)=>b.count-a.count)
  const ids=new Set(matched.map(x=>x.id))
  const both=ids.has('justice')&&ids.has('backlash')
  const theme=both?'Both phrase lists':ids.has('justice')?'Social justice terms':ids.has('backlash')?'Anti-woke terms':'No culture-war terms'
  let feature=rules.find(r=>r.id===matched[0]?.id)
  if (ids.has('pledge')) feature=rules[0]
  else if (both) feature={title:'The horseshoe is on fire.',jokes:['Both sides have agreed to stop politicizing everything as soon as the other side shuts the fuck up.','Two slogans enter. One podcast leaves.','We found the discourse. It was in the parking lot trying to fight its own reflection.']}
  else if (ids.has('money')&&(ids.has('justice')||ids.has('backlash'))) feature=rules.find(r=>r.id==='money')
  if (!feature) feature={title:'The frog has nothing.',jokes:['No phrases on our list. The intern has suggested expanding the list to include “the.”','This got past our entire security team. He’s out back eating a moth.','No hits. Could be clean. Could be the fact we built this thing out of a word list and a frog.']}
  const special=demos.slice(1).find(d=>d.body===body)
 return {hits,matched,theme,title:feature.title,jokes:special?[special.punchline,...feature.jokes.slice(0,2)]:feature.jokes}
}
const api={rules,demos,self,scan,inspect,classify,locate}
if(typeof module!=='undefined'&&module.exports) module.exports=api
else root.Scanner=api
})(globalThis)
