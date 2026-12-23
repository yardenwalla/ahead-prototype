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

const foot=(...l)=>`<p class="foot fl">${l.join('<br>')}</p>`;
/* ================= Newborn: bottles ================= */
// Another bottle already?! (formula day)
const exday=()=>page(
 hero('A DAY OF BOTTLES','Another bottle already?!','His tummy is still tiny, so it empties fast.',
  tabsOn(days()>=28?1:0,[['These first weeks',`${day24([['',[1,3,5.4,8,10.4,12.6,15,18,21]]])}${nums([['2–3 hrs','Between bottles, 8–12 a day'],['1–2 oz','A bottle in the first days']])}`],
   ['As he grows',`${day24([['',[1,4.4,8,11.4,14.6,18.4,22]]])}${nums([['3–4 hrs','Between bottles'],['3–4 oz','A bottle, by 1 month']])}`]]),
  'An example, not a schedule. Follow his cues.')
 +sec(`<h2>So how much should you make?</h2><p class="lead">What he hands back will tell you.</p>
  <div class="tex2 b2"><figure>${btl(0)}<b>Still hungry</b><small>Offer a little more.</small></figure><figure>${btl(.4)}<b>Often some left</b><small>Make a little less.</small></figure></div>${lnk('How much milk at his age?','amount')}`)
 +sec(`<h2>Some left? The clock’s already ticking.</h2>${side(F+'pace-level.jpg','His mouth adds germs to the milk. Toss what’s left an hour after he started.')}${lnk('Can I still use this bottle?','bottlekeep')}`)
 +sec(`<h2>He hasn’t seen your schedule.</h2>${rows([['redo','Hungry sooner than expected?','Feed him. The clock is only a guess.'],['moon','Dozing off mid-bottle?','He may not be full. Try a burp or a diaper change.']])}`)
 +yellow('Be kind to 3am you.','Set up before bed, so night bottles are easier.',tiles3([['spot','One spot','Everything within reach.'],['sun','No warmer','Room temp works.'],['bag','No mixing','Use ready-to-feed.']]))
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Hand over the next one.',p:'You get some rest, and he gets a cuddle with someone else who loves him.'}));

// Feed. Pump. Wash. Repeat. (pumping day)
const exdayPump=()=>page(
 hero('A DAY OF PUMPING','Feed. Pump. Wash. Repeat.','No wonder feeding feels like a full-time job.',
  tabsOn(days()>=42?1:0,[['These first weeks',`${key([['#883b5e','He eats'],['#b98aa0','You pump']])}${day24([['',[.8,3,5.2,7.6,9.4,11,12.6,15.6,18.6,21.4]],['',[1.6,4,6.2,8.6,11.4,13.4,16.4,20]]])}<div class="bigline"><strong>8–12 pumps a day</strong><span>About as often as he eats.</span></div>`],
   ['As he grows',`${key([['#883b5e','He eats'],['#b98aa0','You pump']])}${day24([['',[1,4.2,7.6,11,13.6,19.4,22.6]],['',[1.8,4.8,7,9.6,12,14.6,17.6,21]]])}<div class="bigline"><strong>Fewer, bigger bottles</strong><span>He may go longer between feeds, even if you pump just as often.</span></div>`]]),
  'An example, not a schedule.')
 +sec(`<h2>Feed him first, then pump.</h2><p class="lead">A full, sleepy baby buys you some time.</p>${strip3([[G+'bottle-paced.jpg','Feed him','Until he’s full.'],['assets/sleep/bassinetnap.jpg','Settle him','Awake or asleep.'],[F+'pump-3.jpg','Pump','Then wash up.']])}`)
 +sec(`<h2>Then he wakes up mid-pump.</h2>${rows([['play','Nearly done?','Talk or sing to him while you finish.'],['pause','Really upset?','Pause and settle him. You can finish after.'],['clock','Running behind now?','A late pump is better than a skipped one.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'It’s the whole day that counts.',p:'Your body makes milk based on how often you empty it, not the exact times.'})
 +sec(`<h2>Pour less than you think.</h2>${side(F+'bm-bottle2.jpg','Start small and top up, so less of your hard work goes to waste.')}${lnk('How much to put in his bottle','amount')}`)
 +yellow('Win back a few minutes.','',tiles3([['parts','Spare parts','One set to wash, one to use.'],['sofa','A pump spot','Water, snacks, charger.'],['people','Split it','They feed, you pump.']])));

// A bottle feed, start to finish (one page for every way it's opened)
const bottleWalk=()=>page(
 hero('A BOTTLE FEED, START TO FINISH','He’s hungry. Now what?','Let’s go through a feed together.',photo(F+'pace-photo.jpg','50% 30%'))
 +sec(`<h2>${num(1)}Catch him before the cry.</h2><p class="lead">He’ll give you little clues.</p>
  ${strip([[G+'hungry-root.jpg','Turning to look'],[G+'cue-hands.jpg?v=2','Sucking hands'],[G+'cue-lips.jpg?v=2','Smacking lips']],'three')}
  ${tip('If he’s already crying, cuddle him calm first.')}`)
 +sec(`<h2>${num(2)}Now, get yourselves comfy.</h2><p class="lead">Hold him close and slightly upright.</p>
  <div class="wide"><img src="${G}bottle-paced.jpg" alt="">${pin('Body slightly upright',49,84,'l')}${pin('Head supported',79,49,'t')}</div>
  ${tip('Always hold him and his bottle for the whole feed. Never prop it.')}`)
 +sec(`<h2>${num(3)}Let him take the lead.</h2><p class="lead">Going at his own pace helps him notice when he’s full.</p>
  ${strip3([[G+'real-offer.jpg','Offer','Brush his top lip.'],[G+'real-wait.jpg','Wait','Let him open wide.'],[G+'bottle-tilt2.jpg?v=2','Tilt','Nearly flat.']])}
  <div class="cmp2"><figure><img src="${G}flow-right.jpg" alt=""><b class="ok">Nice and level</b><small>He drinks at his own pace.</small></figure><figure><img src="${G}flow-steep2.jpg" alt=""><b class="no">Too steep</b><small>Milk rushes in.</small></figure></div>`)
 +sec(`<h2>${num(4)}Sip, pause, repeat.</h2><p class="lead">Give him time to suck, swallow and breathe.</p>
  <div class="dur"><div><small>No rush</small><strong>15–20 min</strong></div><p>A bottle with little breaks often takes this long.</p></div>
  ${rows([['drop','Gulping or spilling milk?','Lower the bottle. He may need a slower nipple.'],['nipple','Working hard, barely drinking?','The nipple may be blocked or too slow.']])}
  ${lnk('How long should a bottle take?','flbottle')}`)
 +sec(`<h2>Time for a little burp?</h2><p class="lead">Try one when he takes a break or starts squirming.</p>
  ${strip([[G+'nb-burp.jpg','On your shoulder'],[G+'burp-sitting.jpg','Sitting up'],[G+'burp-tummy.jpg','Across your lap']],'three')}
  ${tip('Support his head and neck, then pat gently.')}<p class="tip2">No burp after a few minutes? That’s okay.</p>`,'yellow')
 +sec(`<h2>${num(5)}Hello, milk-drunk baby.</h2>
  <div class="wide"><img src="${G}full-relax2.jpg?v=2" alt="" style="object-position:50% 35%"><span class="pin" style="left:5%;bottom:32%">Relaxed body</span><span class="pin" style="right:5%;bottom:10%">Open hands</span></div>
  <p class="lead2">He may let go or turn away. He doesn’t have to finish.</p>
  ${rows([['moon','Dozing off before he’s finished?','He may still be hungry. Try a burp or a diaper change.']])}${lnk('Is he getting enough?','enough')}`)
 +callout('clock','A little milk left over?',fm()?'Toss formula an hour after he started.':feed()==='Both'?'Use leftover breast milk within 2 hours after he finishes. Toss formula an hour after he started.':'Use leftover breast milk within 2 hours after he finishes.')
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
 +card({tint:'gtk',eyebrow:'Good to know',spot:'moon',h:'Is every evening like this?',p:'Usually not. These stretches come and go, often around growth spurts.'})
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
 +card({tint:'gtk',eyebrow:'Good to know',spot:'moon',h:'Sleepy isn’t always full.',p:'Babies born early can tire before they’ve had enough. Follow his feeding plan.'})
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
 +sec(`<h2>All that grunting doesn’t mean he’s constipated.</h2>${side(F+'poop-strain.jpg','He’s still learning to push and relax together. Soft poop means it’s working.')}`)
 +sec(`<h2>A few colors worth a call.</h2>${K.sw([['#e5e0ce','White or pale',''],['#a43c3c','Red or bloody',''],['#292929','Black after the first days','']])}
  <p class="urgent2"><span>A photo of the diaper can help. Call his pediatrician promptly.</span><span>Diarrhea with fewer wet diapers? Get medical care now.</span></p>`));

const vitdF=()=>page(
 hero('VITAMIN D','Tiny drops, big job.','They help build strong bones, and they only take a second.',
  `<div class="vd"><div><small class="for">For Maya</small><strong>400 IU</strong><b>Every day, for now.</b></div><img src="${N}vd-hero.jpg" alt=""></div><p class="vh2">How much is 400 IU?</p><div class="vmini"><div><b>1 drop</b><span>Some brands</span></div><div><b>½ or 1 mL</b><span>Other brands</span></div></div><p class="vnote">Check your bottle for the exact dose.</p>`)
 +sec(`<h2>One tiny squeeze, two easy ways.</h2><p class="lead">Pick whichever he takes best.</p>${strip([[N+'vd-cheek.jpg','Inside his cheek, slowly'],[N+'vd-milk.jpg','In a little formula']],'two')}${tip('If you mix it in, use about 1 oz of formula, so he gets the full dose.')}`)
 +yellow('One less thing to remember.','Pair his drops with something you do every day.',tiles3([['spot','Same spot','Where you feed him'],['sun','Same time','His first morning feed'],['redo','Forgot one?','Next dose as usual']]))
 +callout('clock','How long do we keep going?','Until he drinks about 32 oz of formula a day. Then that’s enough.'));

// Vitamin D & iron (from about 3½ months)
const vitdIron=()=>{const f=fm(),both=feed()==='Both';return page(
 hero('VITAMIN D & IRON','A little extra as he grows.',f?'His formula already covers iron. Vitamin D drops fill the one gap.':'Around 4 months, it’s time to ask about a little iron, too.',
  `<div class="pairn vi"><div><small>Vitamin D</small><b>400 IU a day</b><span>For strong bones. ${f||both?'Until he drinks about 32 oz of formula a day.':'Through his first birthday.'}</span></div><div><small>Iron</small><b>${f?'Covered':'Ask about drops'}</b><span>For his growing brain. ${f?'Iron-fortified formula has plenty.':both?'If most feeds are breast milk.':'His dose depends on his weight.'}</span></div></div>`)
 +(f?'':sec(`<h2>He needs more iron now.</h2><p class="lead">The iron he was born with gets used up as he grows.</p><div class="bt3 plain">${[['At birth',.95],['2 months',.55],['4–6 months',.15]].map(([t,v])=>`<div><svg viewBox="0 0 34 54" class="batt" aria-hidden="true"><rect x="12" y="1" width="10" height="5" rx="2" fill="#e3bccb"/><rect x="3" y="6" width="28" height="46" rx="7" fill="#fff" stroke="#883b5e" stroke-width="1.8"/><rect x="7" y="${48-38*v}" width="20" height="${38*v}" rx="3.5" fill="#c98ba7"/></svg><b>${t}</b></div>`).join('')}</div>
  ${rows([['scoop','Eventually, food takes over.','Once he eats plenty of iron-rich food, ask when to stop.']])}`))
 +sec(`<h2>Now, to get it past his lips.</h2><p class="lead">Pick whichever he takes best.</p>${strip([[N+'vd-cheek.jpg','Inside his cheek, slowly'],[N+'vd-milk.jpg',f?'In a little formula':'In a little milk']],'two')}${tip('If you mix it in, use about 1 oz of '+(f?'formula':'milk')+', so he gets the full dose.')}${f?'':rows([['sparkle','Give iron between feeds.','Milk can block some of it, but a little is fine if it helps.']])}`)
 +yellow('Make it part of your day.','Pair the drops with something you already do.',tiles3([['sun','Vitamin D','With his first morning feed.'],f?['spot','Same spot','Where you feed him.']:['cal','Iron','Same time every day.'],['redo','Forgot one?','Next dose as usual.']]))
 +(f?'':card({tint:'peach',eyebrow:'A little heads up',spot:'diaper',h:'Darker poop is coming.',p:'That’s the iron, and it’s expected. It may be a little firmer, too.'}))
 +`<p class="foot fl">${f?'':'Born early? Follow his care team’s iron plan. '}Keep all supplements out of reach.</p>`)};

const hurtsP=()=>page(
 hero('PUMPING HURTS','Pumping shouldn’t pinch.','It’s often the fit or the settings, and both can be fixed.',
  pair2(['A gentle pull','Rhythmic and comfy.'],['Pinching or rubbing','Worth fixing.']))
 +sec(`<h2>Start with the size.</h2><p class="lead">Too small, and your nipple rubs. Too big, and it pulls in more than it should.</p><div class="wide"><img src="${N}fl-sizes.png" alt=""></div>${lnk('Find your flange size','size')}`)
 +sec(`<h2>Then turn it down.</h2>${side(F+'pump-3.jpg','Stronger isn’t better. You want a gentle pull and nothing more.')}`)
 +yellow('Still rubbing? Help it glide.','Put a dab of nipple-safe oil inside the flange, so it doesn’t rub.')
 +sec(`<h2>Want a second pair of eyes?</h2>${rows([['people','See a lactation consultant.','They can check your fit while you pump.']])}<p class="urgent2"><span>Pain that won’t ease, or a hot, painful breast with fever?</span><span>Get medical advice today.</span></p>`));

/* ================= Bottle know-how ================= */
const ans=(l)=>`<div class="keep">${l.map(([k,w,a,s])=>`<div><span class="sq">${I[k]}</span><div><small>${w}</small><b>${a}</b><span>${s}</span></div></div>`).join('')}</div>`;
const store=()=>page(
 hero('STORING BREAST MILK','Can I still use this milk?','You worked hard for every ounce.',
  tabsOn(0,[['Fresh',ans([['counter','On the counter','Up to 4 hours','At 77°F or cooler.'],['fridge','In the fridge','Up to 4 days','At the back, not the door.'],['snow','In the freezer','6 months is best','Up to 12 is okay.']])],
   ['Thawed',ans([['fridge','In the fridge','Up to 1 day','From when it’s fully thawed.'],['counter','On the counter','1–2 hours','Once it’s at room temperature.'],['snow','Back in the freezer?','Don’t refreeze it','Even if it’s still cold.']])],
   ['Warmed',ans([['sun','Warmed up','2 hours','From when you warmed it.'],['bottle','Left from a feed','2 hours','From when he finished.']])]]),
  'Born early or in the NICU? Follow your care team’s storage plan.')
 +sec(`<h2>Trust the clock, not your nose.</h2>${side(F+'bm-swirl2.jpg','Old milk can still smell fine. And a creamy layer on top is only fat.')}${lnk('Getting milk ready for a feed','ready')}`)
 +sec(`<h2>Label it for future you.</h2><p class="lead">Every bag looks the same by next week.</p>${fig2([[F+'bm-oldest.jpg','Date every one','Use the oldest first.'],[F+'pump-4.jpg','Freeze a little','2–4 oz means less waste.']])}`));

const storeF=()=>page(
 hero('STORING FORMULA','Can I still use this bottle?','Mixed formula doesn’t keep for long.',
  tabsOn(0,[['Freshly mixed',ans([['counter','On the counter','2 hours','From when you mixed it.'],['fridge','In the fridge','24 hours','At the back, not the door.']])],
   ['Left from a feed',ans([['bottle','Once he’s had a sip','1 hour','From when he started. Then toss it.']])]]),
  'Born early or in the NICU? Follow your care team’s storage plan.')
 +sec(`<h2>One sip changes everything.</h2>${side(F+'pace-level.jpg','Germs from his mouth get into the milk. Chilling it won’t undo that.')}`)
 +sec(`<h2>So start with less.</h2><p class="lead">You can always make him more.</p>${rows([['fridge','Not feeding him yet?','Put it in the fridge as soon as it’s mixed.']])}${lnk('Mix a bottle safely','formuladeck')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'The tin has a clock, too.',p:'Most powder lasts a month once it’s open. Write the date on the lid.'}));

// Making formula: the kind of formula switches the steps under it.
const fsteps=(l)=>`<div class="prows">${l.map(([src,b,s],i)=>`<div><img src="${src}" alt=""><div><b>${num(i+1)}${b}</b><span>${s}</span></div></div>`).join('')}</div>`;
const wash=[F+'formula-1.jpg','Get set up.','Wash your hands, wipe the counter and grab a sanitized bottle.'];
const formula=()=>{const yg=days()<61, never=rows([['drop','Never stretch it with extra water.','Running low? His pediatrician can help you find resources.']]);
 const save=w=>sec(`<h2>Saving the rest?</h2>${rows([['fridge',`Cover the opened ${w}.`,'Pop it in the fridge and follow the label.']])}`);
 const PW=sec(`<h2>Water first. Scoops second.</h2>${fsteps([wash,yg?[F+'formula-2.jpg','Boil the water.','Let it sit for 5 minutes, tops. It should still be hot when you mix.']:[F+'formula-2.jpg','Use safe water.','Tap water is fine if it’s safe to drink. Not sure? Boil it for 1 minute, then let it cool.'],[F+'formula-water.jpg','Pour the water.','Check the label for how much, with the line at eye level.'],[F+'formula-scoop.jpg','Add level scoops.','Use the scoop that came with your formula.'],[F+'formula-4.jpg','Mix, cool and test.','Cool the closed bottle under cold water, then try a drop on your wrist.']])}`)
  +(yg?card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'Why the hot water?',p:'Powder isn’t sterile. Hot water helps kill germs, which matters most in the first 2 months.'}):card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'Born early?',p:'Keep boiling the water, even after 2 months. Let it sit for 5 minutes, then mix. Do the same if he has a weakened immune system.'}))
  +sec(`<h2>This isn’t a recipe to eyeball.</h2><div class="cmp2"><figure><img src="${N}fm-level.png" alt=""><b class="ok">Level</b><small>Scraped flat across the top.</small></figure><figure><img src="${N}fm-heap.png" alt=""><b class="no">Heaped</b><small>Too much powder for the water.</small></figure></div>
   ${tip('The line rises once the powder goes in. Leave the water as it is.')}${never}`);
 const CO=sec(`<h2>Half and half.</h2><div class="sumrow"><div><b>2 oz</b><span>concentrate</span></div><i>+</i><div><b>2 oz</b><span>water</span></div><i>=</i><div class="on"><b>4 oz</b><span>formula</span></div></div>${tip('An example. The label has the exact amounts for yours.')}${fsteps([wash,[F+'conc-swirl.jpg','Shake, wipe, open.','Wiping the top keeps germs out of his milk.'],[F+'formula-conc.jpg','Measure both, every time.','Use safe water, and the amounts on the label.'],[F+'formula-4.jpg','Warm or cold? His call.','Skip the microwave, it makes hot spots. Test a drop on your wrist.']])}${never}`)+save('can');
 const RT=sec(`<h2>Open, pour, done.</h2><p class="lead">No mixing and no measuring. Never add water.</p>${fsteps([wash,[F+'rtf-shake.jpg','Shake, wipe, open.','Wiping the top keeps germs out of his milk.'],[F+'formula-rtf.jpg','Pour one feed’s worth.','Only what he’ll drink now, so nothing goes to waste.'],[F+'formula-4.jpg','Warm or cold? His call.','Skip the microwave, it makes hot spots. Test a drop on your wrist.']])}`)+save('container');
 return page(
 hero('MAKING FORMULA','Which one’s on your counter?','The steps depend on the kind you have.',
  `<div class="kinds">${[['ft-powder.jpg','Powder'],['ft-concentrate.jpg','Concentrate'],['ft-ready.jpg','Ready-to-feed']].map(([s,t],j)=>`<a role="button" tabindex="0" data-pt="${j}" class="${j?'':'on'}"><img src="${F+s}" alt=""><b>${t}</b></a>`).join('')}</div>`)
 +[PW,CO,RT].map((x,j)=>`<div data-pp="${j}"${j?' hidden':''}>${x}</div>`).join('')
 +sec(`<h2>One last thing about that can.</h2>${rows([['note','Which formula should I buy?','For most babies, standard iron-fortified is a good start.','whichformula'],['clock','Can I still use this bottle?','The clock changes once he {have|has} had a sip.','bottlekeep']])}`))};

const which=()=>page(
 hero('CHOOSING A FORMULA','So many cans. Which one?','Most babies do well on any standard one with iron.',
  strip3([[F+'ft-powder.jpg','Powder','Costs the least.'],[F+'ft-concentrate.jpg','Concentrate','Mix with water.'],[F+'ft-ready.jpg','Ready-to-feed','Costs the most.']]))
 +sec(`<h2>They’re more alike than the labels let on.</h2>${side(N+'fm-shake.png','Standard formulas in the US follow the same nutrition rules, so you can usually switch.')}`)
 +sec(`<h2>Two times to ask first.</h2>${rows([['shield2','Under 2 months or born early?','Ask his pediatrician about ready-to-feed. It’s sterile, and powder isn’t.'],['drop','Not sure about your tap water?','Ask if it’s safe, and whether to boil it.']])}${lnk('Mix it safely','formuladeck')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'It’s probably not the formula.',p:'Gas and spit-up happen on all of them. Ask before buying a special one.'})
 +help('Blood in his poop, a rash, vomiting after most feeds or slow weight gain?','Call his pediatrician.'));

const clean=()=>page(
 hero('CLEANING','So tiny. So many dishes.','At least you don’t have to sanitize after every feed.',
  strip3([[F+'clean-wash.jpg','Wash','After every use.'],[F+'clean-sanitize.jpg','Sanitize','Once a day, for now.'],[F+'clean-dry.jpg','Air-dry','No dish towels.']]))
 +sec(`<h2>First, a proper wash.</h2>${side(F+'clean-apart.jpg','Take it apart, even the teeny-tiny pieces. Use warm, soapy water.')}`)
 +yellow('His dishes get their own little bathtub.','Keep a basin and brush just for his things. Sinks are full of germs.')
 +sec(`<h2>When do I sanitize?</h2><p class="lead">Once a day while he’s under 2 months, was born early or gets sick easily.</p>${rows([['basin','On the stove','Boil the clean parts for 5 minutes.'],['wave','In a steamer','Follow the instructions that came with it.']])}`)
 +sec(`<h2>Can the dishwasher do it?</h2>${side(N+'cl-dw.png','Yes, if they’re dishwasher-safe. Hot water and a heated dry sanitize, too.')}`));

const nipples=()=>page(
 hero('NIPPLES & BOTTLES','It’s all about the flow.','You want a nipple he can comfortably keep up with.',
  tiles3([['clock','Too slow','Sucks hard, gets frustrated.'],['heart','Just right','Calm, steady sips.'],['fast','Too fast','Gulps, coughs or spills.']]),
  '')
 +sec(`<h2>The age on the box is only a guess.</h2><p class="lead">If he’s drinking happily, stay where you are.</p>${rows([['up','Too slow? Go up a size.','He won’t have to work so hard.'],['pause','Too fast? Go down a size.','He’ll have time to breathe between sips.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'New brand? Start over.',p:'One brand’s level 1 can be faster than another’s. Watch his first few feeds.'})
 +sec(`<h2>Still fussy? Notice when it starts.</h2>${tiles3([['mouth','Right away','Try another nipple shape.'],['drop','Mid-feed','Check the flow.'],['refuse','Won’t take it','He may need practice.']])}${lnk('Help him get used to a bottle','bottlerefuse')}`)
 +sec(`<h2>Pick one you don’t mind washing.</h2>${side(F+'clean-wash.jpg',fm()?'Wide or narrow both work, as long as you can reach inside.':'Wide or narrow both work. If he nurses too, start with a slow flow.')}`)
 +foot('Often coughing, choking or struggling to drink? Call his pediatrician.'));

const flbottle=()=>page(
 hero('HOW LONG A BOTTLE TAKES','Fast isn’t always finished.','His tummy needs time to notice it’s full.',
  trio(1,[['Under','10 min','',say('A little too fast.','He may cough, dribble or spit up more. Try a slower nipple.')],['About','15–20 min','',say('Right where he should be.','Slow enough to notice he’s full, quick enough not to tire him out.')],['Over','30 min','',say('A little too slow.','Long bottles can wear him out. Start by checking the nipple.')]]))
 +sec(`<h2>Drinking like it’s a race?</h2>${side(G+'real-offer.jpg','Tip the bottle down every few sips, so he can catch his breath.')}`)
 +sec(`<h2>If it takes forever, check the flow.</h2><p class="lead">Turn the bottle over. It should drip about a drop a second.</p><div class="wide"><img src="${F}formula-4.jpg" alt="" style="object-position:50% 45%"></div>${lnk('Find the right nipple flow','nipples')}`)
 +sec(`<h2>If the flow looks fine, it may be gas.</h2>${rows([['tummy','Help his tummy settle.','Gas or reflux can make him stop and squirm.','gas']])}`)
 +foot('Often over 30 minutes, or tiring out before he’s full? Call his pediatrician.'));

const readyMilk=()=>page(
 hero('GETTING PUMPED MILK READY','From the fridge to his little tummy.','It’s simpler than it sounds.',
  strip3([[N+'rd-thaw.png','Thaw','If it’s frozen.'],[N+'rd-warm.png','Warm','If he likes it.'],[N+'rd-swirl.png','Swirl','To mix it.']]))
 +mini('Tomorrow’s bottle starts tonight.','Thaw a bag in the fridge and use it within a day. In a rush? Use lukewarm water.','moon')
 +sec(`<h2>He might like it cold.</h2><p class="lead">If he wants it warm, sit the bottle in a bowl of warm water.</p><div class="wide"><img src="${F}bm-warm.jpg" alt="" style="object-position:50% 70%"></div>${tip('Skip the microwave. Hot spots can burn his mouth.')}`)
 +sec(`<h2>Wait, did it go bad?</h2>${side(F+'bm-swirl.jpg','It only separated. The fat floats to the top, and a gentle swirl mixes it back in.')}${tip('Smells a little soapy? That can happen in storage, too. It doesn’t always mean it’s spoiled.')}`)
 +sec(`<h2>Once it’s warm, the clock’s on.</h2>${rows([['clock','Use it within 2 hours.','Don’t put it back in the fridge or freezer.','store']])}`));

const size=()=>page(
 hero('FLANGE SIZE','Let’s find your fit.','A few millimeters can make a surprisingly big difference.',
  `${vh('Measure across the base of each nipple, before pumping.')}<div class="mmr"><button type="button" data-mm="-1" aria-label="Smaller">–</button><div><small>My nipple</small><strong data-mmv>17 mm</strong></div><button type="button" data-mm="1" aria-label="Bigger">+</button><i>›</i><div class="on"><small>Try a flange of</small><strong data-mmf>19 mm</strong></div></div>`,
  'A starting point. Each side can differ, so check your pump’s guide.')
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
 hero('NURSING POSITIONS','Find the hold that fits.','If he’s close and nothing hurts, it’s working.',
  fig2([[F+'hold-cradle2.jpg','Cradle','His head rests in the bend of your arm.'],[F+'hold-crosscradle.jpg','Cross-cradle','Your other hand guides his head.'],[F+'hold-laidback2.jpg','Laid-back','Lean back and let him lie tummy-down on you.'],[F+'hold-sidelying.jpg','Side-lying','Lie on your sides, facing each other.']]))
 +sec(`<h2>What they all have in common.</h2><p class="lead">It’s hard to swallow with your head turned, so he needs to face you.</p>${tiles3([['tummy','Facing you','Tummy to tummy.'],['gap','Straight','Head in line with his body.'],['up','Supported','Behind his shoulders.']])}${lnk('See what a good latch looks like','latchdeck')}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'moon',h:'It’s easy to doze off.',p:'Clear away pillows and blankets first. Move him to his own bed after.'}));

const flnurse=()=>{const d=days(),on=d<42?0:d<112?1:2;return page(
 hero('HOW LONG FEEDS TAKE','Will this feed ever end?','Feeds get quicker as he gets better at nursing.',
  trio(on,[['First weeks','20–45 min','a feed',say('Long feeds are normal early on.','He’s still learning, and your milk is still settling in.')],['2–3 months','10–20 min','a feed',say('Feeds start to speed up.','He’s getting stronger and better at nursing.')],['4 months+','5–10 min','a side',say('Quick feeds can be full feeds.','Wet diapers and steady growth tell you he’s getting enough.')]]))
 +sec(`<h2>Is he drinking or just hanging out?</h2>${K.sucks}`)
 +sec(`<h2>Slowing down? Get milk moving again.</h2>${rows([['hand','Try a gentle squeeze.','Pressing on your breast while he feeds helps milk flow.'],['redo','Then switch sides.','The other breast gives him a fresh flow.']])}`)
 +help('Most feeds over 45 minutes, or still hungry after?','Ask a lactation consultant or his pediatrician.'))};

/* ================= Milk feeds ================= */
const amountN=()=>page(
 hero('HOW MUCH MILK','He grows. His milk barely changes.','Most breastfed babies drink about 25 oz a day, from 1 month all the way to 6.',
  `<div class="grow"><b></b>${['1 month','3 months','6 months'].map(t=>`<small>${t}</small>`).join('')}<b>His weight</b>${[[10,26],[14,37],[17,46]].map(([v,h])=>`<div><i style="height:${h}px"></i><span>${v} lb</span></div>`).join('')}<b>His milk</b>${[25,25,25].map(v=>`<div class="m"><i style="height:30px"></i><span>${v} oz</span></div>`).join('')}</div>`,'Averages. Anywhere from 19 to 30 oz is typical.')
 +sec(`<h2>Then why are feeds so short?</h2>${side(F+'th-feedsnow.jpg','He’s better at this now. He can get the same milk in much less time.')}${lnk('How long feeds take','flnurse')}`)
 +sec(`<h2>You can’t see the ounces. But you can check this.</h2>${side(F+'wet-diaper.jpg','6 or more wet diapers a day, and steady growth, mean he’s getting enough.')}`)
 +sec(`<h2>Giving him a bottle?</h2>${side(F+'milk-bottle.jpg','Start with 3–5 oz. That stays about the same, even as he gets bigger.')}`)
 +foot('Fewer wet diapers, or refusing most feeds? Call his pediatrician.'));
const amount=()=>{if(nurse()&&feed()==='Breast milk'&&days()>=30&&days()<183)return amountN();const f=fm(),d=days(),b=d<=4?0:d<30?1:d<183?2:3;
 const big=f?['1–2 oz','2–3 oz','About 4 oz','6–8 oz'][b]:['1–2 oz','2–3 oz','3–5 oz','3–5 oz'][b];
 const ln=f?['Every 2–3 hours. Tiny tummy, tiny amounts.','Every 2–3 hours. That tummy is growing fast.','Every 3–4 hours or so.','About 4–5 times a day.'][b]:['Every 2–3 hours. Tiny tummy, tiny amounts.','Every 2–3 hours. That tummy is growing fast.','',''][b];
 return page(
 hero('HOW MUCH MILK',f?'How much goes in the bottle?':'He keeps growing. The bottle doesn’t.',f?'A little more each month, then it levels off.':'After the first month, he drinks about the same amount.',
  `<div class="amt"><strong>${big}</strong><span>a feed${ln?'. '+ln:'.'}</span></div>${bars(f?[['First days','1–2',1.5],['First weeks','2–3',2.5],['1 month','4',4],['6 months','6–8',7]]:[['First days','1–2',1.5],['First weeks','2–3',2.5],['1 month','3–5',4],['6 months','3–5',4]],b)}`,
  f?'Ounces a feed, as he grows.':'Ounces a feed, as he grows.')
 +(f?'':mini('How can that be enough?','His growth slows down after those first weeks, so the same amount keeps up.','bottle'))
 +sec(`<h2>He’ll show you when he’s full.</h2><p class="lead">Watch him, not the lines on the bottle.</p>${strip([[G+'real-turn.jpg','Turns away'],[G+'full-relax2.jpg?v=2','Relaxes his hands','50% 40%']],'two')}`)
 +sec(`<h2>All gone, and he’s still looking at you.</h2>${rows(f?[['plus','Offer a little more.','Most babies add about an ounce a month.'],['sum','Then check the daily total.','After the first month, most take 24–32 oz.']]:[['plus','Offer another small bottle.','Small, frequent feeds are normal.'],['sum','Then check the daily total.','Most take 19–30 oz from 1 to 6 months.']])}`)
 +sec(`<h2>Not sure? Check the diaper.</h2>${side(F+'wet-diaper.jpg','Plenty of wet ones and steady growth mean he’s getting enough.')}`)
 +foot('Fewer wet diapers, or refusing most feeds? Call his pediatrician.'))};

const mfday=()=>page(
 hero('A DAY OF FEEDS','You can almost see a pattern.','He eats, then there’s time for something else.',
  day24([['',[1,3.6,5.6,8.4,10.8,13,15.6,21]]],{top:8,long:[15.6,21],longT:'A longer stretch'}),'An example, not a schedule.')
 +sec(`<h2>So what fills the gaps?</h2><p class="lead">A little loop that repeats all day. One morning:</p>${chain([['sun','Wake','7:00'],['drop','Feed','7:05'],['play','Play','7:30'],['moon','Sleep','8:15']])}${tip('At night, skip the play and go straight back to bed.')}`)
 +sec(`<h2>Why feed him right when he wakes?</h2>${side(F+'gas-tummy.jpg','He drinks best wide awake, and plays best with a full tummy.')}<p class="lead2">It also helps him practice falling asleep without a feed.</p>`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'He fell asleep drinking. Again.',p:'That’s okay. If he’s hungry before a nap, feed him.'}));

const nlane=(t,n,xs,long)=>`<div class="nl"><p><b>${t}</b><span>${n}</span></p><svg viewBox="0 0 300 24" aria-hidden="true"><rect x="0" y="2" width="300" height="20" rx="10" fill="#ece6f5"/>${long?`<rect x="${long[0]}" y="4" width="${long[1]-long[0]}" height="16" rx="8" fill="#f8e6bd"/><text x="${(long[0]+long[1])/2}" y="16.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="650" fill="#6b4a1f">${long[2]}</text>`:''}${xs.map(x=>`<circle cx="${x}" cy="12" r="5" fill="#883b5e"/>`).join('')}</svg></div>`;
const ends=(a,b)=>`<p class="ends"><span>${a}</span><span>${b}</span></p>`;
const nights=()=>page(
 hero('FEEDING AT NIGHT','Still on the night shift?','Night feeds drop off little by little, as he drinks more by day.',
  `${nlane('Early on','3 feeds',[36,150,262])}${nlane('Later','2 feeds',[36,268],[52,252,'Longer stretch'])}${ends('Bedtime','Morning')}`,
  'It isn’t a straight line. Some nights, he’ll still want more.')
 +sec(`<h2>Should you wake him to eat?</h2>${rows([['moon','Growing well?','With his pediatrician’s okay, let him sleep.'],['scale2','Gaining slowly or born early?','Ask how long he can go between night feeds.']])}`)
 +sec(`<h2>Too busy to eat by day?</h2>${side(F+'th-feedstep.jpg','He may make up for it at night. Try a quiet, dim room for daytime feeds.')}`)
 +yellow('Be the most boring person he knows.','Low lights and a soft voice help him learn that night is for sleeping.')
 +sec(`<h2>If he nods off mid-feed, let him.</h2>${side('assets/sleep/down.jpg','No need to wake him to finish. Lay him on his back in his own bed.')}${lnk('See how his sleep is changing','sleep')}`)
 +help('Very sleepy and feeding poorly? Get urgent medical care.','Can’t wake him? Call 911.'));

const nightsP=()=>page(
 hero('FEEDING AT NIGHT','He’s asleep. So why aren’t you?','He’s sleeping longer, but your supply may still need a night pump.',
  `${nlane('Maya','Asleep',[150],[8,136,'5 hours']).replace('</svg>','<rect x="164" y="4" width="128" height="16" rx="8" fill="#f8e6bd"/></svg>')}${nlane('You','2 pumps',[80,226])}${ends('8 pm','6 am')}`,
  'An example, not a schedule.')
 +sec(`<h2>You will get that sleep back.</h2><p class="lead">Once your supply is steady, often by 3–4 months, you can drop the night pump.</p>${steps([['Go slowly.','Move or shorten that pump every few days.'],['Too full? Pump a little.','Stop once you feel better.'],['Making less? Add it back.','You can try again later.']])}`)
 +yellow('Until then, pump right before bed.','You’ll get a longer stretch of sleep. Keep spare parts and a cooler nearby.')
 +mini('And him? Let him sleep.','If he’s growing well, ask his pediatrician if he can sleep until he’s hungry.','moon')
 +help('Very sleepy and feeding poorly? Get urgent medical care.','Can’t wake him? Call 911.'));

const pullMf=()=>page(
 hero('PULLING AWAY','Hungry, but pulling away?','He still wants his milk. Something’s getting in the way.',photo(nurse()?F+'distracted.jpg':F+'distracted-bottle.jpg','50% 25%'))
 +sec(`<h2>Rewind a few seconds.</h2><p class="lead">What happened right before he pulled off?</p>${rows([['eye','He heard something.','Try feeding him somewhere quiet and dim.'],['drop','He gulped or coughed.',nurse()?'Milk may be too fast. Lean back and give him breaks.':'Milk may be too fast. Lower the bottle and give him breaks.'],['nose','His nose sounded stuffy.','Try saline drops and gentle suction first.']])}`)
 +sec(`<h2>Calm him first, then try again.</h2><p class="lead">It’s hard to drink while he’s upset, so never force it.</p><div class="cmp2"><figure><img src="${F}pa-upset.jpg" alt=""><b class="no">Not yet</b><small>Turning, tense or crying.</small></figure><figure><img src="${F}pa-calm.jpg" alt=""><b class="ok">Now try</b><small>Calm and loose.</small></figure></div>${lnk('Read his little signals','ryb')}`)
 +help('Suddenly feeding poorly, or fewer wet diapers?','Get medical care now.'));

const wide2=(s,p)=>`<div class="wide tight"><img src="${s}" alt="" style="object-position:${p}"></div>`;
const ryb=()=>{const n=nurse(),im=k=>`<div class="wide tight"><img src="${N}ryb-${k}${n?'-n.jpg':'.png'}" alt=""></div>`;return page(
 hero('READ YOUR BABY','Apparently, everything is now fascinating.','Except his milk. Then an hour later, he’s starving.',
  tabsOn(0,[['Distracted',im('away')+say('Wait, what was that noise?','He may not be done. Try a quiet spot, then offer again.')],['Hungry again',wide2(N+'mf-hungry-again.jpg','50% 30%')+say('Didn’t he just eat?','Some days he needs more. Feed him whenever he asks.')],['Fussy',wide2(F+'pa-upset.jpg','50% 30%')+say('He wants it. Then he doesn’t.','Something’s usually getting in the way.')+lnk('Why he pulls away','pullaway')]]))
 +sec(`<h2>Distracted looks a lot like done.</h2><p class="lead">When he’s full, it shows in his whole body.</p>${tiles3([['refuse','Turns away','And stays there.'],['hand','Hands relax','No more fists.'],['mouth','Mouth closes','Even if you offer.']])}${tip(n?'Then he’s done, even if it’s only one side.':'Then he’s done, even with milk left.')}`)
 +yellow('Save the chat for after the feed.','Your voice is the most interesting thing in the room.')
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'Hungrier days come and go.',p:'He may be growing, or making up for a distracted feed. It usually settles within a few days.'})
 +foot('Most feeds a struggle, or feeding much less? Call his pediatrician.'))};

const firstBottle=()=>page(
 hero('HIS FIRST BOTTLE','Someone else’s turn.','Start around 3–4 weeks, once nursing is going well. Later is fine, too.',photo(F+'nobottle-other.jpg','50% 30%'))
 +sec(`<h2>Start before he’s too hungry.</h2><p class="lead">He’ll have more patience for something new.</p>${strip3([[G+'cue-hands.jpg?v=2','A little hungry','Not crying yet.'],[N+'br-open.jpg','Wide open','Let him take it.'],[G+'bottle-tilt2.jpg?v=2','Nearly flat','Slows the milk.']])}${lnk('A bottle feed, start to finish','bottledeck')}`)
 +yellow('Now, go hide.','If he knows you’re close, he may hold out for you.')
 +sec(`<h2>Three sucks and a funny face?</h2>${side(N+'br-taste.jpg','That counts. It can take a few tries, so stop while he’s happy.')}${lnk('If he won’t take it','bottlerefuse')}`)
 +sec(`<h2>Your body still expects a feed.</h2>${rows([['pump','Pump around his bottle time.','It helps keep up your supply.','pumpdeck']])}`));

const hrs=l=>tabsOn(1,l);
const packM=()=>page(
 hero('TIME APART','No big stash needed.','How long will you be out?',
  hrs([2,4,6,8].map(h=>[`${h} hrs`,`<div class="amt row"><div><strong>${h}–${h*1.5} oz</strong><span>of breast milk to leave him.</span></div><div class="bts">${btl(.45).repeat(h/2)}</div></div>`])),
  'About 1–1½ oz for each hour, plus a little extra.')
 +sec(`<h2>Milk travels better than you’d think.</h2><p class="lead">It keeps for 24 hours in a cooler with frozen ice packs.</p><div class="wide"><img src="${N}pk-cooler.png" alt="">${pin('Small portions',61,48,'r')}${pin('Name + date',47,64,'b')}${pin('Ice packs',32,45,'l')}</div>${lnk('How long milk keeps','store')}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'bra',h:'Pack your pump, too.',p:'Your body still expects his usual feeds. Most jobs have to give you time and a private space.'})
 +sec(`<h2>Save yourself twelve texts.</h2>${rows([['note','Leave a cheat sheet.','How much, how often and how he likes it.','cheat']])}`));

const packF=()=>page(
 hero('TIME APART','Formula to go.','How many bottles should you bring?',
  `<div data-pkf><p class="qlab">I’ll be out for</p><div class="ddays">${[2,4,6,8].map(h=>`<a role="button" tabindex="0" data-out="${h}" class="${h===4?'on':''}">${h} hrs</a>`).join('')}</div><p class="qlab">and he usually drinks every</p><div class="ddays">${[2,3,4].map(h=>`<a role="button" tabindex="0" data-ev="${h}" class="${h===3?'on':''}">${h} hrs</a>`).join('')}</div><div class="amt row"><div><strong data-nb>3 bottles</strong><span data-nbs>2 for the outing + 1 spare</span></div><div class="bts" data-bts>${btl(.7).repeat(2)}<i>+</i>${btl(.7)}</div></div></div>`,
  'The spare is for a hungry day or a spill.')
 +sec(`<h2>Mix it there, or mix it now?</h2><p class="lead">Until you mix it, there’s nothing to keep cold.</p>${strip3([[F+'ft-powder.jpg','Mix it there','Pack water and powder.'],[F+'g-cooler.jpg','Mix it now','Pack ice packs.'],[F+'ft-ready.jpg','Ready-to-feed','Open and pour.']])}
  ${tip('Mixed it already? Keep it cold, and use it within 24 hours.')}${lnk('Making formula safely','formuladeck')}`)
 +callout('clock','The clock starts at his first sip.','Toss what’s left after an hour.')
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
  tabsOn(0,[['Replace a feed',`${wk([['Week 1','n','n','n','n'],['Week 2','n','b','n','n'],['Week 3','n','b','b','n']])}${say('Swap one feed for a bottle.','Start in the daytime, and swap one more about every week.')}`],
   ['Shorten a feed',`${wk([['Week 1','n','n','n','n'],['Week 2','n','h','n','n'],['Week 3','n','b','n','n']])}${say('Ease in with a shorter feed.','Nurse for less time, then top up with a bottle.')}`]]))
 +sec(`<h2>What he’ll drink instead.</h2>${fig2([[F+'milk-bottle.jpg','Under 1','Formula or stored breast milk.'],[N+'cup-open.jpg','After 1','Whole milk, in a cup.']])}${tip('He may take it better from someone else.')}`)
 +sec(`<h2>Your body needs time to catch up.</h2>${side(N+'cold-pack.jpg','It’s still making milk for that feed. Express just enough to feel better.')}<p class="lead2">Emptying all the way tells it to make more. A cold pack can help with the swelling.</p>`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'The cuddles can stay.',p:'Stop whenever it feels right to you. He’ll still want to snuggle.'})
 +help('Fever, a painful red breast, or mood changes?','Call your doctor.'));

const wchain=(l)=>chain([['',l[0],'Now'],['',l[1],'In 3–4 days'],['',l[2],'Then']]);
const weanP=()=>page(
 hero('WEANING FROM THE PUMP','Ready to stop pumping?','Go slowly, so it’s more comfortable.',
  tabsOn(0,[['Fewer pumps',`${wchain(['5 pumps','4 pumps','3 pumps'])}${say('Want more time back?','Drop your smallest pump first, then another every 3–4 days.')}`],['Shorter',`${wchain(['20 min','15 min','10 min'])}${say('Prefer to keep your routine?','Trim a few minutes every 3–4 days. At about 5 minutes, drop it.')}`],['Longer gaps',`${wchain(['3 hrs','4 hrs','5 hrs'])}${say('Want a more flexible day?','Stretch the time between pumps every 3–4 days.')}`]]))
 +sec(`<h2>Feeling too full? Pump a little.</h2>${side(N+'cold-pack.jpg','Stop once you feel better. A cold pack can ease the swelling.')}<p class="lead2">Emptying all the way tells your body to make more.</p>`)
 +sec(`<h2>What he’ll drink instead.</h2>${fig2([[F+'milk-bottle.jpg','Under 1','Stored milk or formula.'],[N+'cup-open.jpg','After 1','Whole milk, in a cup.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'There’s no deadline.',p:'It can take a few weeks. Go by how you feel, and pause whenever you like.'})
 +help('Fever, a painful red breast, or mood changes?','Call your doctor.'));

I.shield2=`<svg ${S}><path d="M12 3.5 19 6v5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6Z"/><path d="M9 12l2.2 2.2L15 10.4"/></svg>`;
return {exday,exdayPump,bottleWalk,bottlesF,challengesB,clusterB,enoughB,gasB,poopF,vitdF,vitdIron,hurtsP,store,storeF,formula,which,clean,nipples,flbottle,readyMilk,size,latch,holds,flnurse,amount,mfday,nights,nightsP,pullMf,ryb,firstBottle,packM,packF,cheat,wean,weanP,
 _k:{foot,mini,btl,trio,tabsOn,say,photo,chain,nums,OZ,EV,TP,CGK,feed,days,nurse,fm,pumps}};
})();
