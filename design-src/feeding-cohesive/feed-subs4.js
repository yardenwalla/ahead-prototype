// Feeding subpages, fourth set (Dec 22): bottle and pumping versions of the Newborn pages, and all of Milk feeds.
// Same pieces as feed-subs.js / feed-subs3.js. Write with he/his/him; build.py makes pronoun tokens
// (verbs it doesn't know are written as {plural|singular} right here).
window.FDX_SUBS4 = (function(){
const H=window.FDX_SUBS._h, K=window.FDX_SUBS3._k, {I,rows,strip,lnk,sec,hero,card,num,page,tiles3,GOA}=H, {vh,tip,callout,yellow,help,helpH,steps,side,pair2,pairn,fig2,strip3,tabs}=K;
const F='assets/feeding/', G='assets/feeding/fw/g/', N='assets/feeding_new/';
const S='viewBox="0 0 24 24" fill="none" stroke="#883b5e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
Object.assign(I,{
  tag:`<svg ${S}><path d="M4 12V5a1 1 0 0 1 1-1h7l8 8-8 8Z"/><circle cx="8.5" cy="8.5" r="1.4"/></svg>`,
  eye:`<svg ${S}><path d="M3 12s3.3-6 9-6 9 6 9 6-3.3 6-9 6-9-6-9-6Z"/><circle cx="12" cy="12" r="2.6"/></svg>`,
  fast:`<svg ${S}><path d="M13 3 6 13h5l-1 8 8-11h-5Z"/></svg>`,
  scoop:`<svg ${S}><path d="M3 11h9a4.5 4.5 0 0 1-9 0ZM12 12.5 21 8"/></svg>`,
  basin:`<svg ${S}><path d="M3 10h18l-2 8a2 2 0 0 1-2 1.5H7A2 2 0 0 1 5 18Z"/><path d="M8 10V6a2 2 0 0 1 4 0"/></svg>`,
  bag:`<svg ${S}><path d="M5 9h14l-1 11H6Z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/></svg>`,
  parts:`<svg ${S}><rect x="4" y="8" width="7" height="11" rx="2"/><rect x="13" y="8" width="7" height="11" rx="2"/><path d="M6 5h3M15 5h3"/></svg>`,
  mouth:`<svg ${S}><path d="M4 12c3-4 5-3 8-1.5C15 9 17 8 20 12c-3 4-5 5-8 5s-5-1-8-5Z"/><path d="M4 12h16"/></svg>`,
  door:`<svg ${S}><path d="M7 20V4h10v16M4 20h16"/><path d="M14 12h.01"/></svg>`,
  play:`<svg ${S}><circle cx="12" cy="12" r="8"/><path d="M9.5 10h.01M14.5 10h.01M9 14q3 2.4 6 0"/></svg>`,
  dial:`<svg ${S}><path d="M5 17a8 8 0 1 1 14 0"/><path d="M12 13l3.5-4"/></svg>`,
  gap:`<svg ${S}><path d="M4 12h16M7 9l-3 3 3 3M17 9l3 3-3 3"/></svg>`,
  note:`<svg ${S}><rect x="5" y="4" width="14" height="16" rx="2.5"/><path d="M9 9h6M9 13h6M9 17h3"/></svg>`,
  fridge:`<svg ${S}><rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M6 10h12M9 6v1.5M9 13v3"/></svg>`,
  counter:`<svg ${S}><path d="M3 9h18M5 9v11M19 9v11"/><path d="M10 9V6h4v3"/></svg>`,
  sum:`<svg ${S}><rect x="8" y="7" width="8" height="13" rx="2.5"/><path d="M10 7V4h4v3M8 13h8"/></svg>`
});
const feed=()=>(typeof profile!=='undefined'&&profile.feed)||'Both';
const days=()=>window.FV3&&window.FV3.days?window.FV3.days():60;
const nurse=()=>!window.FV3||!window.FV3.nurse||window.FV3.nurse();
const fm=()=>feed()==='Formula', pumps=()=>feed()==='Breast milk'&&!nurse();

/* ---- small visuals ---- */
// A 24-hour bar, 6 am to 6 am, with one lane per routine. xs are hours after 6 am.
const day24=(lanes,opt={})=>{const X=h=>8+h*288/24, top=opt.top||0, y=i=>top+18+i*30, H0=top+18+lanes.length*30-4;
 return `<svg viewBox="0 0 304 ${H0+14}" class="dn" aria-hidden="true">${lanes.map((l,i)=>`${l[2]===false?'':`<rect x="2" y="${y(i)-10}" width="150" height="20" rx="10" fill="#fbeedd"/><rect x="142" y="${y(i)-10}" width="160" height="20" rx="10" fill="#ece6f5"/>`}${l[1].map(h=>`<circle cx="${X(h)}" cy="${y(i)}" r="4.5" fill="${i?'#b98aa0':'#883b5e'}"/>`).join('')}`).join('')}${opt.long?`<path d="M${X(opt.long[0])+7} ${y(0)}H${X(opt.long[1])-7}" stroke="#883b5e" stroke-width="2.4" stroke-dasharray="1 6" stroke-linecap="round"/><text x="${(X(opt.long[0])+X(opt.long[1]))/2}" y="9" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="650" fill="#883b5e">${opt.longT}</text>`:''}<g font-family="Inter,sans-serif" font-size="13" fill="#6b5a60"><text x="2" y="${H0+8}">6 am</text><text x="80" y="${H0+8}" text-anchor="middle">Noon</text><text x="152" y="${H0+8}" text-anchor="middle">6 pm</text><text x="226" y="${H0+8}" text-anchor="middle">Midnight</text><text x="302" y="${H0+8}" text-anchor="end">6 am</text></g></svg>`};
const key=l=>`<p class="key">${l.map(([c,t])=>`<span><i style="background:${c}"></i>${t}</span>`).join('')}</p>`;
const nums=l=>`<div class="stat2">${l.map(([a,b])=>`<div><strong>${a}</strong><span>${b}</span></div>`).join('')}</div>`;
// A bottle drawn at a fill level (0–1).
const btl=(v)=>`<svg viewBox="0 0 40 74" class="btl" aria-hidden="true"><path d="M16 3h8v7h-8z" fill="#f6e2ea" stroke="#883b5e" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 14a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v52a5 5 0 0 1-5 5H14a5 5 0 0 1-5-5Z" fill="#fff" stroke="#883b5e" stroke-width="1.8"/><path d="M11 ${69-v*50}H29V66a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3Z" fill="#f3ddb0"/><path d="M24 26h5M24 38h5M24 50h5" stroke="#c9a8b6" stroke-width="1.4" stroke-linecap="round"/></svg>`;
// Three (or two) taps across the top of a card, each with its own answer under it.
const trio=(on,l)=>`<div class="trio">${l.map((x,j)=>`<a role="button" tabindex="0" data-tab="${j}" class="${j===on?'on':''}"><small>${x[0]}</small><b>${x[1]}</b>${x[2]?`<span>${x[2]}</span>`:''}</a>`).join('')}</div>${l.map((x,j)=>`<div class="tpanel" data-pn="${j}"${j===on?'':' hidden'}>${x[3]}</div>`).join('')}`;
const tabsOn=(on,l)=>`<div class="ddays">${l.map((x,j)=>`<a role="button" tabindex="0" data-tab="${j}" class="${j===on?'on':''}">${x[0]}</a>`).join('')}</div>${l.map((x,j)=>`<div class="tpanel" data-pn="${j}"${j===on?'':' hidden'}>${x[1]}</div>`).join('')}`;
// A photo label: the ring sits on the spot (x%, y%), the words run r(ight), l(eft), t(op) or b(ottom) into empty space.
const pin=(t,x,y,d)=>`<span class="pin at ${d}" style="--x:${x}%;--y:${y}%">${t}</span>`;
const say=(h,p)=>`<p class="vh">${h}</p><p class="vsub">${p}</p>`;
const photo=(src,pos)=>`<div class="heroimg"><img src="${src}" alt="" style="object-position:${pos||'50% 50%'}"></div>`;
const chain=(l)=>`<div class="chain">${l.map(([k,a,b],n)=>`${n?'<i>›</i>':''}<div>${k?I[k]:''}<b>${a}</b>${b?`<span>${b}</span>`:''}</div>`).join('')}</div>`;
const bars=(l,now)=>`<div class="bars">${l.map(([a,b,v],i)=>`<div class="${i===now?'on':''}"><b>${b}</b><i style="height:${Math.round(v*9)+4}px"></i><span>${i===now?'Now':a}</span></div>`).join('')}</div>`;
const asleep=()=>rows([['moon','And when he falls asleep?','Flat on his back, even with reflux. No wedges or inclined sleepers.']]);

const mini=(h,p,art,x='')=>`<section class="card fwc mini"><h2>${h}</h2><div class="mtop"><div><p class="lead">${p}</p></div><span class="mart">${window.FDX_ART[art]()}</span></div>${x}</section>`;

/* ================= Newborn: bottles ================= */
// Another bottle already?! (formula day)
const exday=()=>page(
 hero('A DAY OF BOTTLES','Another bottle already?!','His tummy is still tiny, so it empties fast.',
  tabsOn(days()>=28?1:0,[['These first weeks',`${day24([['',[1,3,5.4,8,10.4,12.6,15,18,21]]])}${nums([['2–3 hrs','Between bottles, 8–12 a day'],['1–2 oz','A bottle in the first days']])}`],
   ['As he grows',`${day24([['',[1,4.4,8,11.4,14.6,18.4,22]]])}${nums([['3–4 hrs','Between bottles'],['3–4 oz','A bottle, by 1 month']])}`]]),
  'An example, not a schedule. Follow his cues.')
 +sec(`<h2>The empties will tell you a lot.</h2><p class="lead">Not sure you’re making enough? Look at what he hands back.</p>
  <div class="tex2 b2"><figure>${btl(0)}<b>Drained, still hungry</b><small>Offer a little more, and make bigger bottles if it keeps up.</small></figure><figure>${btl(.4)}<b>Often some left</b><small>Make a little less. You can always add more.</small></figure></div>${lnk('How much milk at his age?','amount')}`)
 +mini('One sip starts the clock.','His mouth adds germs to the milk as he drinks. Toss what’s left an hour after he started.','clock',lnk('Can I still use this bottle?','bottlekeep'))
 +sec(`<h2>He hasn’t seen your schedule.</h2>${rows([['redo','Hungry sooner than expected?','Feed him. The clock is only a guess.'],['moon','Dozing off mid-bottle?','Sleepy isn’t always full. Try a burp or a diaper change, then offer again.']])}`)
 +yellow('Be kind to 3am you.','A few minutes before bed makes the night bottles easier.',tiles3([['spot','One spot','Everything within reach.'],['sun','No warmer','Room temp works.'],['bag','Ready-to-feed','No mixing half asleep.']]))
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Hand over the next one.',p:'Someone else can feed him while you rest. He gets a cuddle with someone else who loves him.'}));

// Feed. Pump. Wash. Repeat. (pumping day)
const exdayPump=()=>page(
 hero('A DAY OF PUMPING','Feed. Pump. Wash. Repeat.','No wonder feeding feels like a full-time job.',
  tabsOn(days()>=42?1:0,[['These first weeks',`${key([['#883b5e','He eats'],['#b98aa0','You pump']])}${day24([['',[.8,3,5.2,7.6,9.4,11,12.6,15.6,18.6,21.4]],['',[1.6,4,6.2,8.6,11.4,13.4,16.4,20]]])}<div class="bigline"><strong>8–12 pumps a day</strong><span>About as often as he drinks, even if the times don’t match.</span></div>`],
   ['As he grows',`${key([['#883b5e','He eats'],['#b98aa0','You pump']])}${day24([['',[1,4.2,7.6,11,13.6,19.4,22.6]],['',[1.8,4.8,7,9.6,12,14.6,17.6,21]]])}<div class="bigline"><strong>Fewer, bigger bottles</strong><span>He may go longer between feeds, even if you pump just as often.</span></div>`]]),
  'An example, not a schedule.')
 +sec(`<h2>Him first. Then you.</h2><p class="lead">On your own? Once he’s fed and settled, you’ve got time to pump.</p>${strip3([[G+'bottle-paced.jpg','Feed him','He eats first.'],['assets/sleep/bassinetnap.jpg','Settle him','Awake or asleep.'],[F+'pump-3.jpg','Pump','Then wash up.']])}`)
 +sec(`<h2>And then he wakes up mid-pump.</h2>${rows([['play','Nearly done?','Talk or sing to him. Once he’s bigger, he can play on a mat beside you.'],['pause','Really upset?','Pause, settle him, then finish. The milk will still be there.'],['clock','Running behind now?','Pump late rather than skip it, then space today’s others a little closer.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'Count pumps, not minutes.',p:'Your body goes by how often milk leaves over the whole day, so the times can shift.'})
 +sec(`<h2>Pour less than you think.</h2>${side(F+'bm-bottle2.jpg','You worked hard for that milk. Start small, then top up if he’s still hungry.')}${lnk('How much to put in his bottle','amount')}`)
 +yellow('Win back a few minutes.','',tiles3([['parts','Spare parts','One set to wash, one to use.'],['sofa','A pump spot','Water, snacks, charger.'],['people','Split it','They feed, you pump.']])));

// A bottle feed, start to finish (one page for every way it's opened)
const bottleWalk=()=>page(
 hero('A BOTTLE FEED, START TO FINISH','He’s hungry. Now what?','Let’s go through a feed together.',photo(F+'pace-photo.jpg','50% 30%'))
 +sec(`<h2>${num(1)}Catch him before the cry.</h2><p class="lead">He’ll give you little clues before he starts crying.</p>
  ${strip([[G+'hungry-root.jpg','Turning to look'],[G+'cue-hands.jpg?v=2','Sucking hands'],[G+'cue-lips.jpg?v=2','Smacking lips']],'three')}
  ${tip('Already crying? Hold him close first. Feeding is easier once he’s settled.')}`)
 +sec(`<h2>${num(2)}Now, get yourselves comfy.</h2><p class="lead">Hold him close and slightly upright.</p>
  <div class="wide"><img src="${G}bottle-paced.jpg" alt="">${pin('Body slightly upright',49,84,'l')}${pin('Head supported',79,49,'t')}</div>
  ${tip('Always hold him and his bottle for the whole feed. Never prop it.')}`)
 +sec(`<h2>${num(3)}Let him take the lead.</h2><p class="lead">Going at his own pace helps him notice when he’s full.</p>
  ${strip3([[G+'real-offer.jpg','Offer','Brush his top lip.'],[G+'real-wait.jpg','Wait','Let him open wide.'],[G+'bottle-tilt2.jpg?v=2','Tilt','Nearly flat.']])}
  <p class="sooner">A little tilt is all you need.</p>
  <div class="cmp2"><figure><img src="${G}flow-right.jpg" alt=""><b class="ok">Nice and level</b><small>He drinks at his own pace.</small></figure><figure><img src="${G}flow-steep2.jpg" alt=""><b class="no">Too steep</b><small>Milk rushes in.</small></figure></div>`)
 +sec(`<h2>${num(4)}Sip, pause, repeat.</h2><p class="lead">Give him time to suck, swallow and breathe.</p>
  <div class="dur"><div><small>No rush</small><strong>15–20 min</strong></div><p>A bottle with little breaks often takes this long.</p></div>
  ${rows([['drop','Gulping or spilling milk?','Lower the bottle to pause the flow. He may need a slower nipple.'],['nipple','Working hard, barely drinking?','Check for a blocked nipple. He may need a faster flow.']])}
  ${lnk('How long should a bottle take?','flbottle')}`)
 +sec(`<h2>Time for a little burp?</h2><p class="lead">Try one when he takes a break or starts squirming.</p>
  ${strip([[G+'nb-burp.jpg','On your shoulder'],[G+'burp-sitting.jpg','Sitting up'],[G+'burp-tummy.jpg','Across your lap']],'three')}
  ${tip('Support his head and neck, then pat gently.')}<p class="tip2">No burp after a few minutes? That’s okay.</p>`,'yellow')
 +sec(`<h2>${num(5)}Hello, milk-drunk baby.</h2>
  <div class="wide"><img src="${G}full-relax2.jpg?v=2" alt="" style="object-position:50% 35%"><span class="pin" style="left:5%;bottom:32%">Relaxed body</span><span class="pin" style="right:5%;bottom:10%">Open hands</span></div>
  <p class="lead2">When he’s full, he may let go, turn away or close his mouth. No need to coax him to finish.</p>
  ${rows([['moon','Dozing off before he’s finished?','Sleepy doesn’t always mean full. Try a burp or a diaper change.']])}${lnk('Is he getting enough?','enough')}`)
 +callout('clock','A little milk left over?',fm()?'Toss leftover formula an hour after he started. Don’t save it for the next feed.':feed()==='Both'?'Use leftover breast milk within 2 hours after he finishes. Toss formula an hour after he started.':'You can use leftover breast milk within 2 hours after he finishes. Then toss it.')
 +sec(`<h2>Feeding not going smoothly?</h2><p class="lead">Gulping, fussing or taking forever to finish?</p>${lnk('Here’s what helps','challenges')}<p class="urgent2"><span>Too sleepy to feed or unusually hard to wake? Get urgent medical care.</span><span>Can’t wake him? Call 911.</span></p>`));

// Bottles & formula (the hub)
const bottlesF=()=>{const d=days(),oz=d<=4?'1–2':d<30?'2–3':d<183?'4':'6–8';return page(
 hero('BOTTLES & FORMULA','There’s a little more to a bottle than milk.','You’ll be doing it half asleep in no time.',photo(F+'bottles-hero.jpg'))
 +sec(`<h2>First, let’s make a bottle.</h2>${rows([['bottle','How much should I make?',`About ${oz} oz a feed for now.`,'amount'],['scoop','Mix it safely','Water first, scoops second.','formuladeck'],['nipple','Find the right nipple flow','One he can comfortably keep up with.','nipples']])}`)
 +sec(`<h2>Now, let him set the pace.</h2>${side(G+'bottle-paced.jpg','Little pauses, a chance to burp and no pressure to finish.')}${lnk('A bottle feed, start to finish','bottledeck')}`)
 +sec(`<h2>And when he’s done?</h2>${rows([['clock','Can we save the rest?','Toss it an hour after his first sip.','bottlekeep'],['basin','Wash up','What to wash, and what to sanitize.','clean']])}`))};

// Feeding challenges, for bottle and pumping families
const challengesB=()=>page(
 hero('FEEDING CHALLENGES','Something not quite right?','What are you noticing? Let’s start there.')
 +sec(`<h2>Is it his little tummy?</h2>${rows([['drop','He’s spitting up','','spitup'],['air','He’s gassy or uncomfortable','','gas'],['poop','His poop looks different','','poop'],['allergy','Could it be a milk allergy?','','allergy']])}`)
 +sec(`<h2>Or are feeds getting tricky?</h2>${rows([['refuse','He’s pulling away or refusing milk','','pullaway'],['clock','His bottles take forever','','flbottle'],['scale2','Is he gaining enough weight?','','weight']].concat(pumps()?[['plus','Does he need formula too?','','topup']]:[]))}`)
 +(pumps()?sec(`<h2>And how are you doing?</h2>${rows([['heart','It hurts to pump','','hurts'],['lump','I’ve got a tender lump in my breast','','clog'],['sum','Am I making enough milk?','','enough'],['wave','I’m making too much milk','','toomuch']])}`):'')
 +sec(`<h2>Some things shouldn’t wait.</h2><div class="urgent3"><p>Get urgent medical care if:</p><ul><li>He’s unusually hard to wake or too sleepy to feed.</li><li>His vomit is green or forceful.</li><li>He has a fever of 100.4°F or higher and is under 3 months.</li></ul><p class="u911">Trouble breathing or can’t wake him? Call 911.</p></div>`));

const lane=(label,xs)=>`<div class="lane"><span>${label}</span><svg viewBox="0 0 220 20" preserveAspectRatio="none"><line x1="4" y1="10" x2="216" y2="10" stroke="#ead0dc" stroke-width="2"/>${xs.map(x=>`<circle cx="${x}" cy="10" r="4.5" fill="#883b5e"/>`).join('')}</svg></div>`;
const clusterB=()=>page(
 hero('CLUSTER FEEDING','And… he’s hungry again.','Some evenings, one feed rolls straight into the next.',
  `${vh('Little feeds, close together.')}${lane('Day',[20,110,200])}${lane('Evening',[20,48,76,104,132,160,200])}`,
  'That’s cluster feeding. It’s common in the early months, especially in the evening.')
 +sec(`<h2>But is he getting enough?</h2><p class="lead">Frequent feeds don’t mean something’s wrong. These tell you he’s doing well.</p>${tiles3([['drop','Swallowing milk',''],['diaper','Wet diapers',''],['up','Steady growth','']])}${lnk('How to tell he’s getting enough','enough')}`)
 +sec(`<h2>So, I just keep feeding him?</h2><p class="lead">Yes. Offer milk when he’s hungry and let him stop when he’s full.</p>${rows([['bottle','It doesn’t have to be a full bottle.','Sometimes he only wants a little more to tide him over.'],['heart','Give yourself little breaks.','Hand him over for a cuddle or a diaper change.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'moon',h:'Will every evening be like this?',p:'Usually not. These stretches come and go, often around growth spurts.'})
 +help('Feeding nonstop all day, fewer wet diapers or poor weight gain?','Call his pediatrician.'));

// Getting enough, by bottle
const DF=()=>fm()?[{l:'Day 1',wet:'1+',poop:'1+',c:['#3b3430','Black, sticky']},{l:'Day 3',wet:'3+',poop:'3+',c:['#6b7335','Greenish']},{l:'Day 5',wet:'5+',poop:'1+',c:['#c9a25a','Tan to yellow']},{l:'Day 6+',wet:'6+',poop:'1+',c:['#b8955a','Yellow to tan']}]
 :[{l:'Day 1',wet:'1+',poop:'1+',c:['#3b3430','Black, sticky']},{l:'Day 3',wet:'3+',poop:'3+',c:['#6b7335','Greenish']},{l:'Day 5',wet:'5+',poop:'3+',c:['#d6a235','Yellow']},{l:'Day 6+',wet:'6+',poop:'3+',c:['#e2b43c','Yellow, seedy']}];
const enoughB=()=>{const D=window.FDX_DD=DF(),d=days(),i=d<=1?0:d<=3?1:d<=5?2:3, a=fm()?(d<21?0:d<50?1:2):(d<8?0:d<28?1:2);
 const B=fm()?[['1–2 oz','First week',.2],['3–4 oz','By 1 month',.5],['4–5 oz','By 2 months',.65]]:[['1–2 oz','First week',.2],['2–3 oz','Weeks 2–3',.38],['3–4 oz','1–6 months',.5]];
 return page(
 hero('GETTING ENOUGH','Every little ounce adds up.','Some bottles will be bigger than others. Look at the whole day.',
  `${vh('About how much he’d drink in a feed.')}<div class="bt3">${B.map(([o,t,v],j)=>`<div class="${j===a?'on':''}">${btl(v)}<b>${o}</b><span>${j===a?'Now':t}</span></div>`).join('')}</div>`,
  fm()?'Typical formula amounts. Follow his cues, not the line on the bottle.':'Typical breast milk amounts. Follow his cues, not the line on the bottle.')
 +sec(`<h2>${num(1)}So, how much is that in a day?</h2>${fm()?`<div class="sumrow"><div><b>8 lb</b><span>his weight</span></div><i>×</i><div><b>2½ oz</b><span>per pound</span></div><i>=</i><div class="on"><b>~20 oz</b><span>a day</span></div></div>${tip('Try it with his weight. It’s a guide for after the early weeks, not a target.')}`
   :`<div class="stopt"><span class="sq">${I.bottle}</span><div><strong>19–30 oz a day</strong><small>From 1 to 6 months. After that first month, it stays about the same.</small></div></div>${tip('A guide, not a target.')}`}`)
 +sec(`<h2>${num(2)}Between feeds, check his diapers.</h2><div class="ddays" data-ddays>${D.map((x,j)=>`<a role="button" tabindex="0" data-dd="${j}" class="${j===i?'on':''}">${x.l}</a>`).join('')}</div>
  <div class="dnums"><div><strong data-dw>${D[i].wet}</strong><span>Wet diapers a day</span></div><div><strong data-dp>${D[i].poop}</strong><span>Poops a day</span><small data-dc><i style="background:${D[i].c[0]}"></i>${D[i].c[1]}</small></div></div>${tip('Not sure what a wet diaper feels like? Pour a little water into a clean one.')}`)
 +sec(`<h2>${num(3)}Over time, his weight tells the bigger story.</h2>${K.growth}<p class="lead2">A little dip, then up we go. Most full-term babies are back to birth weight by two weeks.</p>`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'moon',h:'Sleepy doesn’t always mean full.',p:'Babies who tire easily, like those born early, may stop before they’ve had enough. Follow his feeding plan.'})
 +helpH('Something not adding up?','Fewer wet diapers or weight worries? Call his pediatrician.','Can’t wake him? Call 911.'))};

const gasB=()=>page(
 hero('GAS OR REFLUX','Oh, that little tummy.','Squirming after a feed? It could be gas or reflux.',K.tummies,'Not sure which it is? Some of the same things can help.')
 +sec(`<h2>Let’s start with his next bottle.</h2>${rows([['air','Help him swallow less air.','Check that the nipple flow isn’t too fast or too slow for him.'],['pause','Give him a little breather.','Getting fussy? Pause for a burp before more milk.']])}${lnk('Find the right nipple flow','nipples')}`)
 +sec(`<h2>Finished eating? Stay for a cuddle.</h2><div class="wide"><img src="${F}gas-hero.jpg" alt="" style="object-position:50% 40%"></div><p class="lead2">Try 10–15 minutes upright against your chest while he’s awake.</p>${asleep()}`)
 +sec(`<h2>Still a little gassy?</h2><p class="lead">Try these between feeds.</p>${strip([[F+'gas-bicycle.jpg','Bicycle legs'],[N+'gas-rub.jpg','Gentle tummy rubs']],'two')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'drop',h:'Gas drops or gripe water?',p:'They’re popular, but there’s little proof they work. Ask his pediatrician first.'})
 +help('Often in pain, refusing milk or not gaining well? Call his pediatrician.','Forceful or green vomit, or a fever of 100.4°F or higher under 3 months? Get urgent medical care.'));

const poopF=()=>page(
 hero('NEWBORN POOP','Well, that’s a new color.','Who knew you’d study poop this closely?',
  K.sw([['#d6aa42','Yellow',''],['#68734b','Green',''],['#a9794d','Tan or brown','']]),'All usually fine. Formula tends to make it tan or brown.')
 +sec(`<h2>And it’s supposed to be that runny?</h2><p class="lead">He’s on an all-liquid diet, after all. Soft, loose or pasty is what you’re looking for.</p>
  ${rows([['tummy','Hard little pellets?','Could be constipation. Call his pediatrician before trying water, juice or laxatives.'],['drop','Suddenly much more watery?','Going more often, too? It could be diarrhea. Call his pediatrician.']])}`)
 +sec(`<h2>And how often should he be pooping?</h2>${nums([['1+ a day','In the first weeks'],['Every few days','Can be fine after 6 weeks']])}
  ${tip('Some babies slow down and some don’t. Soft is what counts.')}${rows([['clock','Not much poop early on?','He may need more milk. Call his pediatrician.']])}${lnk('Is he getting enough milk?','enough')}`)
 +sec(`<h2>All that grunting doesn’t mean he’s constipated.</h2>${side(F+'poop-strain.jpg','He’s still learning to push and relax at the same time. If his poop is soft, it’s working.')}`)
 +sec(`<h2>A few colors worth a call.</h2>${K.sw([['#e5e0ce','White or pale',''],['#a43c3c','Red or bloody',''],['#292929','Black after the first days','']])}
  <p class="urgent2"><span>A photo of the diaper can help. Call his pediatrician promptly.</span><span>Diarrhea with fewer wet diapers? Get medical care now.</span></p>`));

const vitdF=()=>page(
 hero('VITAMIN D','Tiny drops, big job.','Formula has some vitamin D, but not enough until he’s drinking more of it.',
  `<div class="vd"><div><small class="for">For Maya</small><strong>400 IU</strong><b>Every day, for now.</b></div><img src="${N}vd-hero.jpg" alt=""></div><p class="vh2">How much is 400 IU?</p><div class="vmini"><div><b>1 drop</b><span>Some brands</span></div><div><b>½ or 1 mL</b><span>Other brands</span></div></div><p class="vnote">Check your bottle for the exact dose.</p>`)
 +sec(`<h2>One tiny squeeze, two easy ways.</h2><p class="lead">Follow your bottle’s instructions and pick a method that works for you.</p>${strip([[N+'vd-cheek.jpg','Inside his cheek, slowly'],[N+'vd-milk.jpg','In a little formula']],'two')}${tip('In formula? Use about 1 oz in its own bottle before his feed, so he gets the full dose.')}`)
 +yellow('One less thing to remember.','Pair his drops with something you already do every day.',tiles3([['spot','Same spot','Where you feed him'],['sun','Same time','His first morning feed'],['redo','Forgot one?','Next dose as usual']]))
 +callout('clock','How long do we keep going?','Until he’s regularly drinking about 32 oz of formula a day. Then his formula has it covered.'));

// Vitamin D & iron (from about 3½ months)
const vitdIron=()=>{const f=fm(),both=feed()==='Both';return page(
 hero('VITAMIN D & IRON','A little extra as he grows.',f?'His formula already covers iron. Vitamin D drops fill the one gap.':'Around 4 months, it’s time to ask about a little iron, too.',
  `<div class="pairn vi"><div><small>Vitamin D</small><b>400 IU a day</b><span>For strong bones. ${f||both?'Until he drinks about 32 oz of formula a day.':'Through his first birthday.'}</span></div><div><small>Iron</small><b>${f?'Covered':'Ask about drops'}</b><span>For his growing brain. ${f?'Iron-fortified formula has plenty.':both?'If most feeds are breast milk.':'His dose depends on his weight.'}</span></div></div>`)
 +(f?'':sec(`<h2>His built-in supply is running low.</h2><p class="lead">He {were|was} born with a little iron saved up, and all that growing is using it up.</p><div class="bt3 plain">${[['At birth',.95],['2 months',.55],['4–6 months',.15]].map(([t,v])=>`<div><svg viewBox="0 0 34 54" class="batt" aria-hidden="true"><rect x="12" y="1" width="10" height="5" rx="2" fill="#e3bccb"/><rect x="3" y="6" width="28" height="46" rx="7" fill="#fff" stroke="#883b5e" stroke-width="1.8"/><rect x="7" y="${48-38*v}" width="20" height="${38*v}" rx="3.5" fill="#c98ba7"/></svg><b>${t}</b></div>`).join('')}</div>
  ${rows([['scoop','Eventually, food takes over.','Once he’s eating enough iron-rich foods, ask his pediatrician when to stop.']])}`))
 +sec(`<h2>Now, to get it past his lips.</h2><p class="lead">Pick whichever he takes best.</p>${strip([[N+'vd-cheek.jpg','Inside his cheek, slowly'],[N+'vd-milk.jpg',f?'In a little formula':'In a little milk']],'two')}${tip((f?'In formula?':'In milk?')+' Use about 1 oz in its own bottle before his feed, so he gets the full dose.')}${f?'':rows([['sparkle','Iron can be a tougher sell.','Milk can block some of it, so try between feeds. If he {refuse|refuses}, a little milk is fine.']])}`)
 +yellow('Make it part of your day.','Pair the drops with something you already do.',tiles3([['sun','Vitamin D','With his first morning feed.'],f?['spot','Same spot','Where you feed him.']:['cal','Iron too?','Between feeds works best.'],['redo','Forgot one?','Next dose as usual.']]))
 +(f?'':mini('Darker poop? That’s the iron.','It looks alarming the first time. It can make things a little firmer, too.','diaper'))
 +`<p class="foot fl">${f?'':'Born early? Follow his care team’s iron plan. '}Keep all supplements out of reach.</p>`)};

const hurtsP=()=>page(
 hero('PUMPING HURTS','Pumping shouldn’t pinch.','You don’t have to tough it out. It’s often the fit or the settings.',
  pair2(['A gentle pull','Rhythmic and comfy.'],['Pinching or rubbing','Worth fixing.']))
 +sec(`<h2>Start with the size.</h2><p class="lead">Too snug rubs, too roomy pulls. Nipples swell as you pump, so check the fit partway through.</p><div class="wide"><img src="${N}fl-sizes.png" alt=""></div>${lnk('Find your flange size','size')}`)
 +mini('Stronger isn’t better.','Turn the suction down until it’s only a gentle pull. Comfortable is the setting you want.','heart')
 +yellow('It’s the first minute that stings.','Before milk flows, the flange can drag. A dab of nipple-safe oil inside helps it glide.')
 +sec(`<h2>You don’t have to guess.</h2>${rows([['people','Get a second pair of eyes.','A lactation consultant can check your fit while you pump.']])}<p class="urgent2"><span>Pain that won’t ease, or a hot, painful breast with fever?</span><span>Get medical advice today.</span></p>`));

/* ================= Bottle know-how ================= */
const ans=(l)=>`<div class="keep">${l.map(([k,w,a,s])=>`<div><span class="sq">${I[k]}</span><div><small>${w}</small><b>${a}</b><span>${s}</span></div></div>`).join('')}</div>`;
const store=()=>page(
 hero('STORING BREAST MILK','Can I still use this milk?','You worked hard for those ounces. Let’s see how long they’ll keep.',
  tabsOn(0,[['Fresh',ans([['counter','On the counter','Up to 4 hours','At 77°F or cooler.'],['fridge','In the fridge','Up to 4 days','At the back, not the door.'],['snow','In the freezer','6 months is best','Up to 12 is okay.']])],
   ['Thawed',ans([['fridge','In the fridge','Up to 1 day','From when it’s fully thawed.'],['counter','On the counter','1–2 hours','Once it’s at room temperature.'],['snow','Back in the freezer?','Don’t refreeze it','Even if it’s still cold.']])],
   ['Warmed',ans([['sun','Warmed up','2 hours','From when you warmed it.'],['bottle','Left from a feed','2 hours','From when he finished.']])]]),
  'Born early or in the NICU? Follow your care team’s storage plan.')
 +sec(`<h2>Trust the clock, not your nose.</h2>${side(F+'bm-swirl2.jpg','Old milk can smell fine, and fresh milk can look odd. That creamy layer is only fat rising to the top.')}${lnk('Getting milk ready for a feed','ready')}`)
 +sec(`<h2>Future you will want labels.</h2><p class="lead">Every bag looks the same by next week.</p>${fig2([[F+'bm-oldest.jpg','Date every one','Use the oldest first.'],[F+'pump-4.jpg','Freeze them small','2–4 oz each, so you never thaw too much.']])}`));

const storeF=()=>page(
 hero('STORING FORMULA','Can I still use this bottle?','Mixed formula doesn’t keep for long. Here’s how long you’ve got.',
  tabsOn(0,[['Freshly mixed',ans([['counter','On the counter','2 hours','From when you mixed it.'],['fridge','In the fridge','24 hours','At the back, not the door.']])],
   ['Left from a feed',ans([['bottle','Once he’s had a sip','1 hour','From when he started. Then toss it.']])]]),
  'Born early or in the NICU? Follow your care team’s storage plan.')
 +sec(`<h2>One sip changes everything.</h2>${side(F+'pace-level.jpg','As he drinks, germs from his mouth get into the milk and start to grow. Chilling it again won’t undo that.')}`)
 +sec(`<h2>It hurts to pour it out.</h2><p class="lead">A couple of habits save the most.</p>${rows([['sum','Start with a smaller bottle.','He can always have more, but leftovers can’t be saved.'],['fridge','Not feeding him yet?','Put it in the fridge as soon as it’s mixed.']])}${lnk('Mix a bottle safely','formuladeck')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'The tin has a clock, too.',p:'Most powder is good for a month once it’s open. Write the date on the lid.'}));

// Making formula: the kind of formula switches the steps under it.
const fsteps=(l)=>`<div class="prows">${l.map(([src,b,s],i)=>`<div><img src="${src}" alt=""><div><b>${num(i+1)}${b}</b><span>${s}</span></div></div>`).join('')}</div>`;
const wash=[F+'formula-1.jpg','Get set up.','Wash your hands, wipe the counter and grab a sanitized bottle.'];
const formula=()=>{const yg=days()<61, never=rows([['drop','Never stretch it with extra water.','Running low? His pediatrician can help you find resources.']]);
 const save=w=>sec(`<h2>Saving the rest?</h2>${rows([['fridge',`Cover the opened ${w}.`,'Pop it in the fridge and follow the label.']])}`);
 const PW=sec(`<h2>Water first. Scoops second.</h2>${fsteps([wash,yg?[F+'formula-2.jpg','Boil the water.','Let it sit for 5 minutes, tops. It should still be hot when you mix.']:[F+'formula-2.jpg','Use safe water.','Tap water is fine if it’s safe to drink. Not sure? Boil it for 1 minute, then let it cool.'],[F+'formula-water.jpg','Pour the water.','Check the label for how much, with the line at eye level.'],[F+'formula-scoop.jpg','Add level scoops.','Use the scoop that came with your formula.'],[F+'formula-4.jpg','Mix, cool and test.','Cool the closed bottle under cold water, then try a drop on your wrist.']])}`)
  +(yg?card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'Why the hot water?',p:'Powdered formula isn’t sterile. Hot water helps kill harmful bacteria, which matters most in these first 2 months.'}):card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'Born early?',p:'Keep boiling the water first, even after 2 months. Let it sit for 5 minutes, then mix. The same goes if he has a weakened immune system.'}))
  +sec(`<h2>This isn’t a recipe to eyeball.</h2><div class="cmp2"><figure><img src="${N}fm-level.png" alt=""><b class="ok">Level</b><small>Scraped flat across the top.</small></figure><figure><img src="${N}fm-heap.png" alt=""><b class="no">Heaped</b><small>Too much powder for the water.</small></figure></div>
   ${tip('A little more in the bottle than you measured? That’s the powder. Don’t add or take away water.')}${never}`);
 const CO=sec(`<h2>Half and half.</h2><div class="sumrow"><div><b>2 oz</b><span>concentrate</span></div><i>+</i><div><b>2 oz</b><span>water</span></div><i>=</i><div class="on"><b>4 oz</b><span>formula</span></div></div>${tip('An example. The label has the exact amounts for yours.')}${fsteps([wash,[F+'conc-swirl.jpg','Shake, wipe, open.','Wiping the top keeps germs out of his milk.'],[F+'formula-conc.jpg','Measure both, every time.','Use safe water, and the amounts on the label.'],[F+'formula-4.jpg','Warm or cold? His call.','Skip the microwave, it makes hot spots. Test a drop on your wrist.']])}${never}`)+save('can');
 const RT=sec(`<h2>Open, pour, done.</h2><p class="lead">No mixing and no measuring. Never add water.</p>${fsteps([wash,[F+'rtf-shake.jpg','Shake, wipe, open.','Wiping the top keeps germs out of his milk.'],[F+'formula-rtf.jpg','Pour one feed’s worth.','Only what he’ll drink now, so nothing goes to waste.'],[F+'formula-4.jpg','Warm or cold? His call.','Skip the microwave, it makes hot spots. Test a drop on your wrist.']])}`)+save('container');
 return page(
 hero('MAKING FORMULA','Which one’s on your counter?','The steps depend on the kind you have.',
  `<div class="kinds">${[['ft-powder.jpg','Powder'],['ft-concentrate.jpg','Concentrate'],['ft-ready.jpg','Ready-to-feed']].map(([s,t],j)=>`<a role="button" tabindex="0" data-pt="${j}" class="${j?'':'on'}"><img src="${F+s}" alt=""><b>${t}</b></a>`).join('')}</div>`)
 +[PW,CO,RT].map((x,j)=>`<div data-pp="${j}"${j?' hidden':''}>${x}</div>`).join('')
 +sec(`<h2>One last thing about that can.</h2>${rows([['note','Which formula should I buy?','For most babies, standard iron-fortified is a good start.','whichformula'],['clock','Can I still use this bottle?','The clock changes once he {have|has} had a sip.','bottlekeep']])}`))};

const which=()=>page(
 hero('CHOOSING A FORMULA','So many cans. Which one?','For most babies, any standard, iron-fortified one is a good start. The real choice is the form.',
  strip3([[F+'ft-powder.jpg','Powder','Costs the least.'],[F+'ft-concentrate.jpg','Concentrate','Mix with water.'],[F+'ft-ready.jpg','Ready-to-feed','Costs the most.']]))
 +mini('They’re more alike than the labels let on.','Every standard formula sold in the US has to meet the same nutrition rules. That’s why most babies can switch standard brands without trouble.','bottle')
 +sec(`<h2>When the form does matter.</h2>${rows([['shield2','Under 2 months or born early?','Liquid formula is sterile until you open it. Powder isn’t, so ask his pediatrician which to use.'],['drop','Not sure about your tap water?','Ask if it’s safe to mix with, and whether to boil it first.']])}${lnk('Mix it safely','formuladeck')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'It’s probably not the formula.',p:'Gas, fussing and spit-up happen on any of them. Check with his pediatrician before buying a special one.'})
 +help('Blood in his poop, a rash, vomiting after most feeds or slow weight gain?','Call his pediatrician.'));

const clean=()=>page(
 hero('CLEANING','So tiny. So many dishes.','The good news? You don’t need to sanitize everything after every feed.',
  strip3([[F+'clean-wash.jpg','Wash','After every use.'],[F+'clean-sanitize.jpg','Sanitize','Once a day, for now.'],[F+'clean-dry.jpg','Air-dry','No dish towels.']]))
 +sec(`<h2>First, a proper wash.</h2>${side(F+'clean-apart.jpg','Take it all apart, even the teeny-tiny pieces. Then wash every part in warm, soapy water.')}`)
 +yellow('His dishes get their own little bathtub.','Keep a separate basin and brush for his things. The sink is germier than you’d think.')
 +sec(`<h2>And when do I sanitize?</h2><p class="lead">Once a day while he’s under 2 months, was born early or gets sick easily.</p>${rows([['basin','On the stove','Boil the clean parts for 5 minutes.'],['wave','In a steamer','Follow the instructions that came with it.']])}`)
 +sec(`<h2>Can the dishwasher do it?</h2>${side(N+'cl-dw.png','Yes, if the parts are dishwasher-safe. A hot cycle with heated dry washes and sanitizes.')}`));

const nipples=()=>page(
 hero('NIPPLES & BOTTLES','Which bottle? Which nipple?','You don’t need a fancy one. Just a flow he can keep up with.',
  tiles3([['clock','Too slow','Sucks hard, gets frustrated.'],['heart','Just right','Calm, steady sips.'],['fast','Too fast','Gulps, coughs or spills.']]),
  'Watch how he drinks. The age on the box is only a guess.')
 +sec(`<h2>One size up, or one size down.</h2><p class="lead">Drinking happily? Leave it alone, even if he’s older than the box says.</p>${rows([['up','Too slow? Go up a size.','More milk for less work.'],['pause','Too fast? Go down a size.','He gets time to breathe between sips.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'A level 1 isn’t always a level 1.',p:'Every brand numbers its own way, so watch him closely after any switch.'})
 +sec(`<h2>Still fussing? Notice when it starts.</h2>${tiles3([['mouth','Before milk','Try a new nipple shape or hold.'],['drop','Once it flows','Too fast or too slow.'],['refuse','Won’t take it','He may need practice.']])}${lnk('Help him get used to a bottle','bottlerefuse')}`)
 +mini('The best bottle is the one you can wash.',fm()?'Wide or narrow, either works. Pick one he takes well and you can get right inside to clean.':'Wide or narrow, either works. If he nurses too, start with a slow flow, so the bottle isn’t the easier option.','bottle')
 +help('Often coughing, choking or struggling to drink?','Call his pediatrician.'));

const flbottle=()=>page(
 hero('HOW LONG A BOTTLE TAKES','Fast isn’t always finished.','It takes a little time for his tummy to notice it’s full.',
  trio(1,[['Under','10 min','',say('A little too fast.','He may cough, dribble or spit up more. Try a slower nipple.')],['About','15–20 min','',say('Right where he should be.','Slow enough to notice he’s full, quick enough not to tire him out.')],['Over','30 min','',say('A little too slow.','Long bottles can wear him out. Start by checking the nipple.')]]))
 +sec(`<h2>If he drinks like it’s a race.</h2>${side(G+'real-offer.jpg','Every few sips, tip the bottle down. Milk stops, he breathes, and then you carry on.')}`)
 +mini('If it takes forever, turn it upside down.','Milk should drip about a drop a second. Much slower, and he’s working too hard for it.','drop',lnk('Find the right nipple flow','nipples'))
 +sec(`<h2>Flow looks fine?</h2>${rows([['tummy','It might be his tummy.','Gas or reflux can make him stop and squirm.','gas']])}`)
 +help('Often over 30 minutes, or tiring out before he’s full?','Call his pediatrician.'));

const readyMilk=()=>page(
 hero('GETTING PUMPED MILK READY','From the fridge to his little tummy.','Good news: it can be pretty simple.',
  strip3([[N+'rd-thaw.png','Thaw','If it’s frozen.'],[N+'rd-warm.png','Warm','If he likes it warm.'],[N+'rd-swirl.png','Swirl','Before you serve.']]))
 +mini('Tomorrow’s bottle starts tonight.','Move a bag to the fridge before bed and use it within a day. Forgot? Sit it, sealed, in lukewarm water.','moon')
 +sec(`<h2>Warm is a preference, not a rule.</h2><p class="lead">Plenty of babies drink it cold. If yours has opinions, a bowl of warm water does the job.</p><div class="wide"><img src="${F}bm-warm.jpg" alt="" style="object-position:50% 70%"></div>${tip('Skip the microwave. It leaves hot spots that can burn his mouth.')}`)
 +sec(`<h2>It separated. That’s fine.</h2>${side(F+'bm-swirl.jpg','The fat floats to the top as it sits. A gentle swirl mixes it back in.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'drop',h:'Smells a little like soap?',p:'Fats in the milk can change as it’s stored. It doesn’t necessarily mean it’s spoiled.'})
 +sec(`<h2>Once it’s warm, the clock’s on.</h2>${rows([['clock','Use it within 2 hours.','Don’t put it back in the fridge or freezer.','store']])}`));

const size=()=>page(
 hero('FLANGE SIZE','Let’s find your fit.','A few millimeters can make a surprisingly big difference.',
  `${vh('Measure across the base of each nipple, before pumping.')}<div class="mmr"><button type="button" data-mm="-1" aria-label="Smaller">–</button><div><small>My nipple</small><strong data-mmv>17 mm</strong></div><button type="button" data-mm="1" aria-label="Bigger">+</button><i>›</i><div class="on"><small>Try a flange of</small><strong data-mmf>19 mm</strong></div></div>`,
  'A starting point. Each side can differ, and so can brands, so check your pump’s guide.')
 +sec(`<h2>The real test? How it feels.</h2><p class="lead">Peek into the tunnel while you pump.</p>${tiles3([['pad','Too snug','Your nipple rubs the sides.'],['heart','Just right','It moves freely.'],['lump','Too roomy','Darker skin gets pulled in.']])}${tip('No pain, just a gentle pull, and milk flowing well? That’s your size.')}`)
 +sec(`<h2>Right size, but something’s off?</h2><p class="lead">Try one change at a time, and check it fits your pump.</p>${rows([['balm','Rubbing or sore?','Try a softer flange.'],['pad','Rim pressing in?','Try a wider one.'],['gap','Between sizes?','Try an insert.']])}`)
 +helpH('Still not comfy?','A lactation consultant can help you find your fit.'));

/* ================= Nursing know-how ================= */
const latch=()=>page(
 hero('THE LATCH, UP CLOSE','What does a good latch look like?','It takes a few tries. Most of it is good timing.',
  `<div class="wide"><img src="${G}latch-good.jpg" alt="">${pin('Nose clear',68,20,'r')}${pin('Chin in close',60,66,'r')}</div>`)
 +sec(`<h2>Let’s try it together.</h2><p class="lead">Make a C with your hand to support your breast, fingers well back from the darker area.</p>
  ${strip3([[G+'latch-line.jpg?v=2','Line up','Nose to nipple.'],[G+'latch-wide.jpg?v=2','Wait','For a big yawn.'],[G+'latch-in.jpg?v=2','Bring him in','Quick, chin first.']])}
  ${rows([['hand','Hold behind his shoulders, not his head.','He needs room to tip back a little.'],['mouth','Only a small opening?','Brush his top lip with your nipple and wait for more.']])}`)
 +sec(`<h2>On, but is it a good one?</h2><div class="cmp2"><figure><img src="${G}latch-good.jpg" alt=""><b class="ok">Keep going</b><small>Lips flipped out, round cheeks, soft swallows.</small></figure><figure><img src="${G}latch-pinch.jpg" alt=""><b class="no">Try again</b><small>Lips tucked in, dimpled cheeks, clicking.</small></figure></div>
  ${rows([['redo','Need to start over?','Slip a clean finger into the corner of his mouth to break the seal.']])}`)
 +sec(`<h2>Still pinching or not latching?</h2><p class="lead">A lactation consultant can watch a feed and may suggest a nipple shield.</p>${lnk('When feeding hurts','hurts')}`));

const holds=()=>page(
 hero('NURSING POSITIONS','Find the hold that fits.','There’s no right one. If he’s close and nothing hurts, it’s working.',
  fig2([[F+'hold-cradle2.jpg','Cradle','His head rests in the bend of your arm.'],[F+'hold-crosscradle.jpg','Cross-cradle','Your other hand guides his head. Handy while learning.'],[F+'hold-laidback2.jpg','Laid-back','Lean back and let him lie tummy-down on you.'],[F+'hold-sidelying.jpg','Side-lying','Lie on your sides, facing each other.']]))
 +sec(`<h2>What they all have in common.</h2><p class="lead">Try drinking with your head turned sideways. That’s why he needs to face you.</p>${tiles3([['tummy','Tummy to you','No twisting.'],['gap','One line','Head and body.'],['up','Held up','Behind his shoulders.']])}${lnk('See what a good latch looks like','latchdeck')}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'moon',h:'Lying down makes you both sleepy.',p:'Clear away pillows and blankets before you start, then move him to his own bed after.'}));

const flnurse=()=>{const d=days(),on=d<42?0:d<112?1:2;return page(
 hero('HOW LONG FEEDS TAKE','Will this feed ever end?','Feeds get quicker as he gets better at nursing.',
  trio(on,[['First weeks','20–45 min','a feed',say('Long feeds are normal early on.','He’s still learning, and your milk is still settling in.')],['2–3 months','10–20 min','a feed',say('Feeds start to speed up.','He’s getting stronger and better at nursing.')],['4 months+','5–10 min','a side',say('Quick feeds can be full feeds.','Wet diapers and steady growth tell you he’s getting enough.')]]))
 +sec(`<h2>Is he drinking or just hanging out?</h2>${K.sucks}`)
 +sec(`<h2>Slowing down? Get milk moving again.</h2>${rows([['hand','Try a gentle squeeze.','Pressing on your breast while he feeds helps milk flow.'],['redo','Then switch sides.','The other breast gives him a fresh flow.']])}`)
 +help('Most feeds over 45 minutes, or still hungry after?','Ask a lactation consultant or his pediatrician.'))};

/* ================= Milk feeds ================= */
const amount=()=>{const f=fm(),d=days(),b=d<=4?0:d<30?1:d<183?2:3;
 const big=f?['1–2 oz','2–3 oz','About 4 oz','6–8 oz'][b]:['1–2 oz','2–3 oz','3–5 oz','3–5 oz'][b];
 const ln=f?['Every 2–3 hours. Tiny tummy, tiny amounts.','Every 2–3 hours. That tummy is growing fast.','Every 3–4 hours or so.','About 4–5 times a day.'][b]:['Every 2–3 hours. Tiny tummy, tiny amounts.','Every 2–3 hours. That tummy is growing fast.','Most take about the same for months.','Most take about the same for months.'][b];
 return page(
 hero('HOW MUCH MILK','How much goes in the bottle?',f?'A little more each month, then it levels off.':'Here’s the surprise: after the first month, it barely changes.',
  `<div class="amt"><strong>${big}</strong><span>a feed. ${ln}</span></div>${bars(f?[['First days','1–2',1.5],['First weeks','2–3',2.5],['1 month','4',4],['6 months','6–8',7]]:[['First days','1–2',1.5],['First weeks','2–3',2.5],['1 month','3–5',4],['6 months','3–5',4]],b)}`,
  f?'Ounces a feed, as he grows.':'Ounces a feed. Breast milk changes as he grows, so the amount doesn’t have to.')
 +sec(`<h2>He knows better than the bottle does.</h2><p class="lead">The lines can’t tell you when he’s full. He can, even with milk left.</p>${strip([[G+'real-turn.jpg','Turns away'],[G+'full-relax2.jpg?v=2','Relaxes his hands','50% 40%']],'two')}`)
 +sec(`<h2>All gone, and he’s still looking at you.</h2>${rows(f?[['plus','Offer a little more.','Most babies add about an ounce a month.'],['sum','Then check the daily total.','After the first month, most take 24–32 oz a day. More is rarely needed.']]:[['plus','Offer another small bottle.','Breastfed babies often drink a little less at a time, more often.'],['sum','Then check the daily total.','From 1 to 6 months, most take 19–30 oz a day. About 25 is average.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'diaper',h:'Below average can be plenty.',p:'Lots of wet diapers and steady gains at checkups mean he’s getting enough.'})
 +help('Fewer wet diapers, or refusing most feeds?','Call his pediatrician.'))};

const mfday=()=>page(
 hero('A DAY OF FEEDS','A day with a little shape.','Feeds are spreading out, and you can almost see a pattern.',
  day24([['',[1,3.6,5.6,8.4,10.8,13,15.6,21]]],{top:8,long:[15.6,21],longT:'A longer stretch'}),'An example, not a schedule. Some days will look nothing like this.')
 +sec(`<h2>Wake, feed, play. Then do it all again.</h2><p class="lead">That little loop is what fills the gaps. One morning might go:</p>${chain([['sun','Wake','7:00'],['drop','Feed','7:05'],['play','Play','7:30'],['moon','Sleep','8:15']])}${tip('At night, skip the play. Feed him, then straight back to bed.')}`)
 +sec(`<h2>Why milk comes before playtime.</h2>${side(F+'gas-tummy.jpg','He drinks best when he’s wide awake, and he plays best with a full tummy.')}<p class="lead2">There’s a bonus, too. He gets to practice falling asleep without a feed.</p>`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'He fell asleep drinking. Again.',p:'That’s okay. And if he’s hungry before a nap, feed him. It’s a rhythm, not a rule.'}));

const nlane=(t,n,xs,long)=>`<div class="nl"><p><b>${t}</b><span>${n}</span></p><svg viewBox="0 0 300 24" aria-hidden="true"><rect x="0" y="2" width="300" height="20" rx="10" fill="#ece6f5"/>${long?`<rect x="${long[0]}" y="4" width="${long[1]-long[0]}" height="16" rx="8" fill="#f8e6bd"/><text x="${(long[0]+long[1])/2}" y="16.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="650" fill="#6b4a1f">${long[2]}</text>`:''}${xs.map(x=>`<circle cx="${x}" cy="12" r="5" fill="#883b5e"/>`).join('')}</svg></div>`;
const ends=(a,b)=>`<p class="ends"><span>${a}</span><span>${b}</span></p>`;
const nights=()=>page(
 hero('FEEDING AT NIGHT','Still on the night shift?',nurse()?'Some babies sleep longer now. Others are still regulars at the midnight milk bar.':'Some babies sleep longer now. Others still want a midnight snack.',
  `${nlane('One night','3 feeds',[36,150,262])}${nlane('Another night','2 feeds',[36,268],[52,252,'Longer stretch'])}${ends('Bedtime','Morning')}`,
  'Longer stretches come and go. Night feeds are still normal.')
 +sec(`<h2>He’s asleep. You’re staring at the monitor.</h2><p class="lead">Do you wake him? It depends on how he’s growing.</p>${rows([['moon','Growing well?','With his pediatrician’s okay, let him sleep until he wakes hungry.'],['scale2','Gaining slowly or born early?','Ask how long he can go between night feeds.']])}`)
 +yellow('Be the most boring person he knows.','Low lights, a soft voice, a diaper only if he needs it. Nights stay for sleeping, and the fun stuff waits for morning.')
 +sec(`<h2>And if he nods off mid-feed?</h2>${side('assets/sleep/down.jpg','No need to wake him to finish. Lay him on his back in his own bed, then get back to yours.')}${lnk('See how his sleep is changing','sleep')}`)
 +help('Very sleepy and feeding poorly? Get urgent medical care.','Can’t wake him? Call 911.'));

const nightsP=()=>page(
 hero('FEEDING AT NIGHT','He’s asleep. So why aren’t you?','He’s stretching out his nights, but your supply may not be ready to.',
  `${nlane('Maya','Asleep',[150],[8,136,'5 hours']).replace('</svg>','<rect x="164" y="4" width="128" height="16" rx="8" fill="#f8e6bd"/></svg>')}${nlane('You','2 pumps',[80,226])}${ends('8 pm','6 am')}`,
  'An example, not a schedule.')
 +sec(`<h2>You will get that sleep back.</h2><p class="lead">Usually around 3–4 months, once your daily total holds steady. Then drop the night pump slowly.</p>${steps([['Stretch it little by little.','Move or shorten that pump every few days.'],['Too full? Pump for comfort.','Only enough to take the edge off.'],['Supply dipping? Add one back.','You can always try again later.']])}`)
 +yellow('Until then, pump right before bed.','You’ll get more out of his first long stretch. Spare parts and a cooler by the bed save you a trip.')
 +mini('Let him keep sleeping.','If he’s growing well and his pediatrician agrees, he can sleep until he wakes hungry. Gaining slowly or born early? Ask how long he can go.','moon')
 +help('Very sleepy and feeding poorly? Get urgent medical care.','Can’t wake him? Call 911.'));

const pullMf=()=>page(
 hero('PULLING AWAY','Hungry, but pulling away?','It doesn’t mean he’s done with your milk. Something’s usually getting in the way.',photo(nurse()?F+'distracted.jpg':F+'distracted-bottle.jpg','50% 25%'))
 +sec(`<h2>Rewind a few seconds.</h2><p class="lead">What happened right before he pulled off?</p>${rows([['eye','He heard something.','Everything’s interesting now. Feed him somewhere quiet and dim.'],['drop','He gulped or coughed.',nurse()?'Milk may be coming too fast. Lean back, and let him take breaks.':'Milk may be coming too fast. Lower the bottle and let him take breaks.'],['nose','He couldn’t breathe through his nose.','Try saline drops and gentle suction before his feed.']])}`)
 +sec(`<h2>Then wait for the second face.</h2><p class="lead">Upset babies can’t settle in to drink. Cuddle first, and never force it.</p><div class="cmp2"><figure><img src="${F}pa-upset.jpg" alt=""><b class="no">Not yet</b><small>Turning, tense or crying.</small></figure><figure><img src="${F}pa-calm.jpg" alt=""><b class="ok">Now try</b><small>Calm and loose.</small></figure></div>${lnk('Read his little signals','ryb')}`)
 +help('Suddenly feeding poorly, or fewer wet diapers?','Get medical care now.'));

const ryb=()=>{const n=nurse(),im=k=>`<div class="wide tight"><img src="${N}ryb-${k}${n?'-n.jpg':'.png'}" alt=""></div>`;return page(
 hero('READ YOUR BABY','Apparently, everything is now fascinating.','The door, the dog, your voice. What have you noticed?',
  tabsOn(days()>=91?0:1,[['Looks away',im('away')+say('Wait, what was that noise?','He might be distracted, not done. Try a quiet spot, then offer again.')],['Speeds up',im('fast')+say('He’s getting good at this.','Shorter feeds are normal now. Diapers and growth tell you more than the clock.')],['Slows down',im('slow')+say('Taking a little breather?','Give him a moment. If he still seems hungry, offer more.')]]))
 +sec(`<h2>Distracted looks a lot like done.</h2><p class="lead">When he’s really finished, it’s his whole body, not only his eyes.</p>${tiles3([['refuse','Turns away','And stays there.'],['hand','Hands relax','No more fists.'],['mouth','Mouth closes','Even if you offer.']])}${tip(n?'Then let him be done. He doesn’t have to take the other side.':'Then let him be done. No need to finish the bottle.')}`)
 +yellow('Save the chat for after the feed.','A quiet, dim spot gives him less to look at. Your voice is the most interesting thing in the room.')
 +sec(`<h2>Fussing is a different story.</h2>${rows([['refuse','He keeps pulling away.','The clue is what happens right before.','pullaway']])}<p class="urgent2"><span>Most feeds a struggle, or feeding much less?</span><span>Call his pediatrician.</span></p>`))};

const firstBottle=()=>page(
 hero('HIS FIRST BOTTLE','Someone else’s turn.','Around 3–4 weeks is a good time to start, once nursing feels settled. Past that? Today’s fine, too.',photo(F+'nobottle-other.jpg','50% 30%'))
 +sec(`<h2>Set them up for a win.</h2><p class="lead">Too hungry, and he’ll have no patience for something new.</p>${strip3([[G+'cue-hands.jpg?v=2','A little hungry','Not crying yet.'],[N+'br-open.jpg','Wide open','Let him take it.'],[G+'bottle-tilt2.jpg?v=2','Nearly flat','So milk is slow.']])}${lnk('A bottle feed, start to finish','bottledeck')}`)
 +yellow('Now, go hide.','He knows when you’re close, and he’d rather have you. Step out of sight while they try.')
 +mini('Three sucks and a funny face?','That counts. Lots of babies need a few tries, so stop while he’s happy and offer again another day.','face',lnk('If he won’t take it','bottlerefuse'))
 +sec(`<h2>Your body won’t know you got the day off.</h2>${rows([['pump','Pump around his bottle time.','It keeps your supply in step with him.','pumpdeck']])}`));

const hrs=l=>tabsOn(1,l);
const packM=()=>page(
 hero('TIME APART','No big stash needed.','How long are you heading out for?',
  hrs([2,4,6,8].map(h=>[`${h} hrs`,`<div class="amt row"><div><strong>${h}–${h*1.5} oz</strong><span>of breast milk to leave him.</span></div><div class="bts">${btl(.45).repeat(h/2)}</div></div>`])),
  'About 1–1½ oz for each hour apart, plus a little extra just in case.')
 +sec(`<h2>Milk travels better than you’d think.</h2><p class="lead">Up to 24 hours in a cooler, as long as the ice packs are frozen.</p><div class="wide"><img src="${N}pk-cooler.png" alt="">${pin('Small portions',61,48,'r')}${pin('Name + date',47,64,'b')}${pin('Ice packs',32,45,'l')}</div>${lnk('How long milk keeps','store')}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'bra',h:'Your body’s still on his schedule.',p:'Bring your pump and use it around his usual feeds. Back at work? You have a right to breaks and a private space that isn’t a bathroom.'})
 +sec(`<h2>Save yourself twelve texts.</h2>${rows([['note','Leave a cheat sheet.','How much, how often and how he likes it.','cheat']])}`));

const packF=()=>page(
 hero('TIME APART','Formula to go.','Let’s work out how many bottles to bring.',
  `<div data-pkf><p class="qlab">I’ll be out for</p><div class="ddays">${[2,4,6,8].map(h=>`<a role="button" tabindex="0" data-out="${h}" class="${h===4?'on':''}">${h} hrs</a>`).join('')}</div><p class="qlab">and he usually drinks every</p><div class="ddays">${[2,3,4].map(h=>`<a role="button" tabindex="0" data-ev="${h}" class="${h===3?'on':''}">${h} hrs</a>`).join('')}</div><div class="amt row"><div><strong data-nb>3 bottles</strong><span data-nbs>2 for the outing + 1 spare</span></div><div class="bts" data-bts>${btl(.7).repeat(2)}<i>+</i>${btl(.7)}</div></div></div>`,
  'His usual amount in each. The spare is for a hungry day or a spill.')
 +sec(`<h2>Mix it there, or mix it now?</h2><p class="lead">Powder and water don’t need a cooler until they meet.</p>${strip3([[F+'ft-powder.jpg','Mix it there','No cooler needed.'],[F+'g-cooler.jpg','Mix it now','Keep it cold.'],[F+'ft-ready.jpg','Ready-to-feed','Open and pour.']])}
  ${rows([['scoop','Mixing it there?','Measure the powder and safe water at home. Pack them separately.'],['snow','Mixing it now?','Chill it right away, then pack with frozen ice packs. Use within 24 hours.']])}${lnk('Making formula safely','formuladeck')}`)
 +callout('clock','The clock starts at his first sip.','Use that bottle within an hour, then toss what’s left.')
 +sec(`<h2>Save yourself twelve texts.</h2>${rows([['note','Leave a cheat sheet.','How much, how often and how he likes it.','cheat']])}`));

// Caregiver cheat sheet: the parent sets it, then shares it as text. Same saved choices as before.
const OZ=['2 oz','3 oz','4 oz','5 oz','6 oz','7 oz','8 oz'],EV=['2 hrs','2½ hrs','3 hrs','3½ hrs','4 hrs'],TP=['warm','room temp','cold'],CGK='ahead-fv3-cheat';
const cheat=()=>{const f=fm();let sv={};try{sv=JSON.parse(localStorage.getItem(CGK)||'{}')}catch(e){}
 const v={oz:sv.oz==null?2:sv.oz,ev:sv.ev==null?2:sv.ev,tp:sv.tp==null?(f?1:0):sv.tp};
 const sel=(k,o)=>`<label class="csel"><select data-cg="${k}" aria-label="Change">${o.map((x,i)=>`<option value="${i}"${i===v[k]?' selected':''}>${x}</option>`).join('')}</select></label>`;
 return page(
 hero('FOR HIS CAREGIVER','How Maya likes to eat.','A cheat sheet for whoever’s taking the next shift.',
  `<div data-cheat><p class="csl">Usually ${sel('oz',OZ)} every ${sel('ev',EV)}</p><p class="csl">He likes it ${sel('tp',TP)}</p></div>`,'Tap to change. We’ll remember it.')
 +sec(`<h2>First, get his bottle ready.</h2><div data-share-rows>${rows((f?[['drop','Water first, then powder.','Use the exact amounts on the tin.'],['clock','Use a fresh bottle within 2 hours.','Or put it straight in the fridge.'],['redo','Toss leftovers after 1 hour.','Counting from his first sip.']]
   :[['clock','Use it within 2 hours of warming.','Toss leftovers 2 hours after the feed.'],['fridge','Thawed milk keeps for 24 hours.','In the fridge, from when it’s fully thawed. Never refreeze it.']]))}<div data-warm${v.tp===0?'':' hidden'}>${rows([['sun','Warm it, but never in the microwave.','Use a bottle warmer or warm water. Microwaves can make hot spots.']])}</div></div>`)
 +sec(`<h2>Then, follow his lead.</h2><div data-share-rows>${rows([['pause','Go by him, not the line on the bottle.','Give him breaks. When he’s done, he’s done.'],['heart','Hold him close for every feed.','Never prop his bottle.']])}</div><button type="button" class="fbtn" data-cshare>Share feeding instructions</button>`))};

/* Weaning (never nudges anyone to keep going) */
const wk=(l)=>`<div class="wgrid"><span></span><small>Morning</small><small>Midday</small><small>Afternoon</small><small>Bedtime</small>${l.map(([t,...c])=>`<b>${t}</b>${c.map(x=>`<i class="${x}">${x==='b'?I.bottle:x==='h'?'<u></u>':''}</i>`).join('')}`).join('')}</div><p class="key"><span><i style="background:#f3d3e0"></i>Nursing</span><span><i style="background:#883b5e"></i>Bottle</span></p>`;
const wean=()=>page(
 hero('WEANING FROM NURSING','Ready to stop nursing?','Take it one feed at a time. You’ll both adjust.',
  tabsOn(0,[['Replace a feed',`${wk([['Week 1','n','n','n','n'],['Week 2','n','b','n','n'],['Week 3','n','b','b','n']])}${say('Swap one feed for a bottle.','Start with the daytime feeds, about a week apart. Wake-up and bedtime usually go last.')}`],
   ['Shorten a feed',`${wk([['Week 1','n','n','n','n'],['Week 2','n','h','n','n'],['Week 3','n','b','n','n']])}${say('Ease in with a shorter feed.','Nurse less, then top up with a bottle. Gradually let the bottle take over.')}`]]))
 +sec(`<h2>His milk, from somewhere new.</h2>${fig2([[F+'milk-bottle.jpg','Under 1','Formula or your stored breast milk.'],[N+'cup-open.jpg','After 1','Whole milk, in a cup.']])}${tip('He may take it more easily from someone who isn’t you.')}`)
 +sec(`<h2>Your body is a few days behind.</h2>${side(N+'cold-pack.jpg','It’s still making milk for a feed that isn’t coming. Express only enough to feel better, then try a cold pack.')}<p class="lead2">Emptying all the way tells it to make more.</p>`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'The cuddles can stay.',p:'When to stop is up to you. He’ll still be well fed, and still want to snuggle at bedtime.'})
 +help('Fever, a painful red breast, or mood changes?','Call your doctor.'));

const wchain=(l)=>chain([['',l[0],'Now'],['',l[1],'In 3–4 days'],['',l[2],'Then']]);
const weanP=()=>page(
 hero('WEANING FROM THE PUMP','Ready to stop pumping?','Go slowly, and your body gets the message without the ouch.',
  tabsOn(0,[['Fewer pumps',`${wchain(['5 pumps','4 pumps','3 pumps'])}${say('Want more time back?','Drop your smallest pump first, then one every 3–4 days. Too full? Halve it first.')}`],['Shorter',`${wchain(['20 min','15 min','10 min'])}${say('Prefer to keep your routine?','Trim a few minutes every 3–4 days. Once a pump is down to about 5 minutes, drop it.')}`],['Longer gaps',`${wchain(['3 hrs','4 hrs','5 hrs'])}${say('Want a more flexible day?','Stretch the time between pumps every 3–4 days.')}`]]))
 +sec(`<h2>Relief, not empty.</h2>${side(N+'cold-pack.jpg','Too full? Pump only until you feel better. A cold pack can ease the swelling.')}<p class="lead2">Emptying all the way tells your body to make more.</p>`)
 +mini('He won’t run out of milk.','Under 1, use your stored breast milk or formula. After 1, he can have whole milk in a cup.','bottle')
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'It’s weeks, not days.',p:'Go by how you feel, not the calendar. You can pause at any step.'})
 +help('Fever, a painful red breast, or mood changes?','Call your doctor.'));

I.shield2=`<svg ${S}><path d="M12 3.5 19 6v5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6Z"/><path d="M9 12l2.2 2.2L15 10.4"/></svg>`;
return {exday,exdayPump,bottleWalk,bottlesF,challengesB,clusterB,enoughB,gasB,poopF,vitdF,vitdIron,hurtsP,store,storeF,formula,which,clean,nipples,flbottle,readyMilk,size,latch,holds,flnurse,amount,mfday,nights,nightsP,pullMf,ryb,firstBottle,packM,packF,cheat,wean,weanP,
 _k:{mini,btl,trio,tabsOn,say,photo,chain,nums,OZ,EV,TP,CGK,feed,days,nurse,fm,pumps}};
})();
