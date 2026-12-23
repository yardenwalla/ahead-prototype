// Newborn feeding subpages in the Feeding card kit (Dec 18): copy from Yarden's zip, same pattern as "A feed, start to finish".
// Nursing day · Cluster feeding · Waking to feed · Getting enough · Vitamin D. Write with he/his/him; build.py makes pronoun tokens.
window.FDX_SUBS = (function(){
const N='assets/feeding_new/';
const card=(c)=>window.FDX_card(c);
const ico=k=>{const h=card({h:'x',combo:[k,'a','b']});const m=h.match(/<svg[\s\S]*?<\/svg>/);return m?m[0]:''};
const num=n=>`<span class="num">${n}</span>`;
const strip=(l,cls)=>`<div class="strip ${cls}">${l.map(([src,t,pos])=>`<figure><img src="${src}" alt="" style="${pos?'object-position:'+pos:''}"><figcaption>${t}</figcaption></figure>`).join('')}</div>`;
const lnk=(t,k)=>window.FDX_link([t,k]);
const sec=(inner,cls='')=>`<section class="card fwc ${cls}">${inner}</section>`;
const hero=(eb,h,lead,viz,cap)=>`<section class="hero"><div class="herocopy"><div class="eyebrow">${eb}</div><h1>${h}</h1><p>${lead}</p></div>${viz?`<div class="viz">${viz}</div>`:''}${cap?`<p class="cap">${cap}</p>`:''}${window.FDX_SPARK}</section>`;
const S='viewBox="0 0 24 24" fill="none" stroke="#883b5e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
const I={
  drop:`<svg ${S}><path d="M12 3.5c3 4 5 6.8 5 9.5a5 5 0 0 1-10 0c0-2.7 2-5.5 5-9.5Z" fill="#f6e2ea"/><path d="M9.6 13.5a2.4 2.4 0 0 0 2.4 2.4"/></svg>`,
  clock:`<svg ${S}><circle cx="12" cy="12" r="8" fill="#fbeedd"/><path d="M12 8v4l3 2"/></svg>`,
  moon:`<svg ${S}><path d="M18 14.5A7 7 0 0 1 9.5 6a7 7 0 1 0 8.5 8.5Z" fill="#ece6f5"/></svg>`,
  up:`<svg ${S}><rect x="4" y="4" width="16" height="16" rx="4" fill="#e6f0ea"/><path d="M8 15l3-3 2 2 3-4M13 10h3v3"/></svg>`,
  diaper:`<svg ${S}><path d="M4 7h16v3a8 8 0 0 1-16 0Z" fill="#fbeedd"/><path d="M4 10c3 0 4 2 4 5M20 10c-3 0-4 2-4 5"/></svg>`,
  cup:`<svg ${S}><path d="M6 6h11l-1.2 12a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8Z" fill="#f6e2ea"/><path d="M17 9h1.5a2 2 0 0 1 0 4H16.6"/></svg>`,
  sofa:`<svg ${S}><path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" fill="#fbeedd"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3Z" fill="#fbeedd"/><path d="M5 17v2M19 17v2"/></svg>`,
  phones:`<svg ${S}><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4.5" height="7" rx="1.8" fill="#ece6f5"/><rect x="16.5" y="13" width="4.5" height="7" rx="1.8" fill="#ece6f5"/></svg>`,
  tv:`<svg ${S}><rect x="3" y="5" width="18" height="12" rx="2.5" fill="#ece6f5"/><path d="M10.5 9v4l3.5-2Z" fill="#883b5e"/><path d="M9 20h6"/></svg>`,
  scale:`<svg ${S}><rect x="4" y="9" width="16" height="10" rx="3" fill="#ece6f5"/><path d="M9 9a3 3 0 0 1 6 0M12 12v2"/></svg>`,
  spot:`<svg ${S}><path d="M12 20s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10Z" fill="#f6e2ea"/><circle cx="12" cy="10" r="2"/></svg>`,
  sun:`<svg ${S}><circle cx="12" cy="12" r="4" fill="#fbeedd"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>`,
  redo:`<svg ${S}><path d="M5 12a7 7 0 1 0 2-5" /><path d="M5 4v4h4"/></svg>`,
  pause:`<svg ${S}><circle cx="12" cy="12" r="8"/><path d="M10 9v6M14 9v6"/></svg>`,
  cloth:`<svg ${S}><path d="M5 6h14v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1Z"/><path d="M5 10h14M9 6v4M15 6v4"/></svg>`,
  heart:`<svg ${S}><path d="M12 19s-7-4.4-7-9.5A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 2.5C19 14.6 12 19 12 19Z" fill="#f6e2ea"/></svg>`,
};
const GOA=k=>(k&&window.FV3&&window.FV3.goAttr?window.FV3.goAttr(k):'');
// Rows: icon in a 42px rounded square, a different soft tint on each row; title on its own line, the answer under it.
const rows=l=>`<div class="irows2">${l.map(([k,t,s,g],n)=>`<${g?'a':'div'} class="ir2"${GOA(g)}><span class="sq t${n%5}">${I[k]}</span><div><b>${t}</b>${s?`<span>${s}</span>`:''}</div>${g?'<i>›</i>':''}</${g?'a':'div'}>`).join('')}</div>`;
const tiles3=l=>`<div class="itiles">${l.map(([k,t,s])=>`<div>${I[k]}<b>${t}</b>${s?`<span>${s}</span>`:''}</div>`).join('')}</div>`;
const dots=(xs)=>xs.map(x=>`<circle cx="${x}" cy="10" r="4.5" fill="#883b5e"/>`).join('');
const lane=(label,xs)=>`<div class="lane"><span>${label}</span><svg viewBox="0 0 220 20" preserveAspectRatio="none"><line x1="4" y1="10" x2="216" y2="10" stroke="#ead0dc" stroke-width="2"/>${dots(xs)}</svg></div>`;
const timeline=(a,mid,b)=>`<div class="tl3"><div><b>${a[0]}</b><small>${a[1]}</small></div><div class="mid"><span>${mid}</span><svg viewBox="0 0 60 10"><path d="M2 5h54M50 1l6 4-6 4" fill="none" stroke="#883b5e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div><b>${b[0]}</b><small>${b[1]}</small></div></div>`;
const urgent=(a,b)=>`<p class="urgent2"><span>${a}</span><span>${b}</span></p>`;
const dayNight=()=>{const xs=[14,40,66,92,116,138,160,184,208,232,262,290];return `<svg viewBox="0 0 304 64" class="dn" aria-hidden="true"><rect x="2" y="14" width="150" height="20" rx="10" fill="#fbeedd"/><rect x="152" y="14" width="150" height="20" rx="10" fill="#ece6f5"/>${xs.map(x=>`<circle cx="${x}" cy="24" r="4.5" fill="#883b5e"/>`).join('')}<g font-family="Inter,sans-serif" font-size="11" fill="#6b5a60"><text x="2" y="52">6 am</text><text x="76" y="52" text-anchor="middle">Noon</text><text x="152" y="52" text-anchor="middle">6 pm</text><text x="228" y="52" text-anchor="middle">Midnight</text><text x="302" y="52" text-anchor="end">6 am</text></g><g font-family="Inter,sans-serif" font-size="10.5" font-weight="650" fill="#883b5e"><text x="8" y="9">Day</text><text x="296" y="9" text-anchor="end">Night</text></g></svg>`};
const page=x=>`<div class="fdx fw">${x}</div>`;

// 1 · Nursing day ("Didn't we just do this?")
const dayn=()=>page(
 hero('NURSING','Didn’t we just do this?','It can feel like you’re nursing all day. You’re not imagining it.',
  `<p class="vh">Milk, around the clock.</p>${dayNight()}<div class="bigline"><strong>8–12 feeds a day</strong><span>About every 2–3 hours, sometimes closer.</span></div>`,
  'An example, not a schedule.')
 +sec(`<h2>So, when’s his next feed?</h2><p class="lead">Count from the start of the last feed, not the end.</p>${timeline(['9 am','Starts nursing'],'~2 hours',['11 am','Next feed, maybe'])}`)
 +sec(`<h2>But he might not wait that long.</h2><p class="lead">Follow his hunger cues, even if he only just ate.</p>${rows([['redo','Hungry again already?','Some feeds come in little clusters.'],['moon','Fell asleep, then wants more?','He might not have finished his feed.'],['up','Hungrier than usual?','Growth spurts can mean extra-hungry days.']])}`)
 +sec(`<h2>In the meantime, get comfy.</h2><p class="lead">You might be here a while.</p>${tiles3([['cup','Snacks & water',''],['sofa','A comfy spot',''],['phones','An audiobook','']])}<p class="tip">Tender at first is common, but feeds shouldn’t make you wince.</p>${lnk('Make nursing more comfortable','hurts')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'It won’t always take this long.',p:'As he gets better at nursing, feeds often get shorter.'})
 +sec(`<h2>Can we actually leave the house?</h2><div class="side"><img src="assets/outings/town.jpg" alt="" style="object-position:45% 50%"><p>Yes! Head out after a feed. If he gets hungry, nurse him wherever you go.</p></div>`)
 +`<div class="callout">${I.heart}<div><b>You don’t have to do it all.</b><span>You might be in charge of the milk, but someone else can take the diapers, burps and dinner.</span></div></div>`);

// 2 · Cluster feeding
const cluster=()=>page(
 hero('CLUSTER FEEDING','And… he’s hungry again.','Some evenings, one feed rolls straight into the next.',
  `<p class="vh">Little feeds, close together.</p>${lane('Day',[20,110,200])}${lane('Evening',[20,48,76,104,132,160,200])}`,
  '<b>That’s cluster feeding.</b> It’s common in the early weeks, especially in the evening.')
 +sec(`<h2>But am I making enough?</h2><p class="lead">Frequent feeds don’t necessarily mean low supply. They also tell your body to make more milk.</p>${tiles3([['drop','Swallowing milk',''],['diaper','Wet diapers',''],['up','Steady growth','']])}${lnk('How to tell he’s getting enough','enough')}`)
 +sec(`<h2>So, I just keep feeding him?</h2><p class="lead">Yes. Offer milk when he’s hungry and let him stop when he’s full.</p>${rows([['heart','Give yourself little breaks.','Hand him over for a cuddle or diaper change.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'moon',h:'Will every evening be like this?',p:'Usually not. These stretches come and go, often around growth spurts.'})
 +sec(`<h2>When to get help</h2>${urgent('Feeding nonstop all day, fewer wet diapers or poor weight gain?','Call his pediatrician.')}`));

// 3 · Waking to feed (nights stay at 4 hours, to match the Newborn page)
const wake=()=>page(
 hero('WAKING TO FEED','Never wake a sleeping baby? Well, sometimes.','Newborns can sleep right through hunger. Those early feeds help him regain his birth weight.',
  `<p class="vh">So, when do I set my alarm?</p><p class="rule">Every 2–3 hours by day, up to 4 at night.</p>${timeline(['11 pm','Feed starts'],'3 hours',['2 am','Wake to feed'])}<p class="vnote">Count from the start of the feed. Hungry sooner? Feed him sooner.</p>`)
 +sec(`<h2>And when can I turn it off?</h2>${rows([['up','Back to birth weight and gaining?','Ask his pediatrician if he can wake on his own.'],['heart','Born early or gaining slowly?','He may need waking for longer.']])}`)
 +sec(`<h2>Too sleepy to eat?</h2><p class="lead">If he won’t wake for a feed or keeps dozing off, try these.</p>${strip([[N+'wk-diaper.png','Change his diaper'],[N+'wk-undress.png','Undress him a little'],[N+'wk-feet.png','Stroke his foot']],'three')}`)
 +sec(`<div class="eyebrow">A LITTLE TRICK</div><h2>Keep nights boring.</h2><p class="lead">Keep the lights low and voices quiet. Then lay him on his back in his own firm, flat sleep space.</p>`,'yellow')
 +sec(`<h2>When to get help</h2>${urgent('Unusually hard to wake or too sleepy to feed? Get urgent medical care.','Can’t wake him? Call 911.')}`));

// 4 · Getting enough (diaper numbers by day of life, from feed-v3's sourced table)
const D=[{l:'Day 1',wet:'1+',poop:'1+',c:['#3b3430','Black, sticky']},{l:'Day 3',wet:'3+',poop:'3+',c:['#6b7335','Greenish']},{l:'Day 5',wet:'5+',poop:'3+',c:['#d6a235','Yellow']},{l:'Day 6+',wet:'6+',poop:'3+',c:['#e2b43c','Yellow, seedy']}];
const dayIx=()=>{const d=window.FV3&&window.FV3.days?window.FV3.days():6;return d<=1?0:d<=3?1:d<=5?2:3};
const diapers=()=>{window.FDX_DD=D;const i=dayIx();return `<div class="ddays" data-ddays>${D.map((x,j)=>`<a role="button" tabindex="0" data-dd="${j}" class="${j===i?'on':''}">${x.l}</a>`).join('')}</div>
<div class="dnums"><div><strong data-dw>${D[i].wet}</strong><span>Wet diapers a day</span></div><div><strong data-dp>${D[i].poop}</strong><span>Poops a day</span><small data-dc><i style="background:${D[i].c[0]}"></i>${D[i].c[1]}</small></div></div>`};
window.FDX_DD=D;
const w1='<svg viewBox="0 0 120 30" class="mw"><path d="M3 15 q5 -12 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0" fill="none" stroke="#883b5e" stroke-width="2.4" stroke-linecap="round"/></svg>';
const w2='<svg viewBox="0 0 120 30" class="mw"><path d="M3 8 Q10 28 20 22 L30 22 Q40 28 48 6 Q56 28 66 22 L76 22 Q86 28 94 6 Q102 28 112 22" fill="none" stroke="#883b5e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const growth=`<svg viewBox="0 0 300 110" class="growth" aria-hidden="true"><line x1="10" y1="40" x2="290" y2="40" stroke="#c9a8b6" stroke-width="1.5" stroke-dasharray="5 5"/><text x="14" y="32" font-family="Inter,sans-serif" font-size="12" fill="#6b5a60">Birth weight</text><path d="M14 40 Q50 80 90 70 Q170 52 290 12" fill="none" stroke="#883b5e" stroke-width="3" stroke-linecap="round"/><text x="78" y="96" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#883b5e">Normal dip</text><text x="14" y="108" font-family="Inter,sans-serif" font-size="11" fill="#8a7a80">Birth</text><text x="290" y="60" text-anchor="end" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#883b5e">then ~1 oz a day</text><text x="236" y="108" font-family="Inter,sans-serif" font-size="11" fill="#8a7a80">~2 weeks</text></svg>`;
const sucks=`<div class="duo"><div class="db">${w1}<b>Quick, light sucks</b><span>Getting milk flowing.</span></div><div class="db">${w2}<b>Deep sucks &amp; swallows</b><span>He’s drinking milk.</span></div></div>`;
const enough=()=>page(
 hero('GETTING ENOUGH','If only you could see the ounces.','You can’t see how much he’s drinking, but there are other clues.',
  `<div class="prog">${[['drop','Swallows','During a feed'],['diaper','Diapers','Over a day'],['up','Growth','Over the weeks']].map(([k,t,s2],n)=>`${n?'<i>›</i>':''}<div>${I[k]}<b>${t}</b><span>${s2}</span></div>`).join('')}</div>`)
 +sec(`<h2>${num(1)}While he’s feeding, listen for swallows.</h2>${sucks}<p class="tip">Watch for a little pause in his jaw.</p>
${rows([['scale','Want to know how much he drank?','A lactation consultant can weigh him before and after a feed.']])}`)
 +sec(`<h2>${num(2)}Between feeds, check his diapers.</h2>${diapers()}<p class="tip">Not sure what a wet diaper feels like? Pour a little water into a clean one.</p>`)
 +sec(`<h2>${num(3)}Over time, his weight tells the bigger story.</h2>${growth}<p class="lead2"><b>A little dip, then up we go.</b> Most full-term babies are back to birth weight by two weeks.</p>`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'moon',h:'Sleepy doesn’t always mean full.',p:'Babies born early may stop before they’ve had enough. Follow his feeding plan.'})
 +sec(`<h2>Something not adding up?</h2><p class="urgent2"><span>Fewer wet diapers or weight worries?</span><span>Call his pediatrician.</span><span>Can’t wake him? Call 911.</span></p>`));

// 5 · Vitamin D (nursing families, first months)
const vitd=()=>page(
 hero('VITAMIN D','Tiny drops, big job.','Breast milk is low in vitamin D. A little extra helps his bones grow strong.',
  `<div class="vd"><div><small class="for">For Maya</small><strong>400 IU</strong><b>Every day, starting now.</b></div><img src="${N}vd-hero.jpg" alt=""></div><p class="vh2">How much is 400 IU?</p><div class="vmini"><div><b>1 drop</b><span>Some brands</span></div><div><b>½ or 1 mL</b><span>Other brands</span></div></div><p class="vnote">Check your bottle for the exact dose.</p>`)
 +sec(`<h2>So, how do you give it to him?</h2><p class="lead">Follow your bottle’s instructions and pick a method that works for you.</p>${strip([[N+'vd-cheek.jpg','Inside his cheek, slowly'],[N+'vd-milk.jpg','In a little milk']],'two')}<p class="tip"><b>In milk?</b> Use about 1&nbsp;oz before his feed, so he gets the full dose.</p>`)
 +sec(`<div class="eyebrow">A LITTLE TRICK</div><h2>One less thing to remember.</h2><p class="lead">Pair his drops with something you already do every day.</p>${tiles3([['spot','Same spot','Where you feed him'],['sun','Same time','His first morning feed'],['redo','Forgot one?','Next dose as usual']])}`,'yellow')
 +`<div class="callout">${I.clock}<div><b>How long do we keep going?</b><span>Until he drinks about 32 oz of formula or vitamin D milk a day. His pediatrician will tell you when to stop.</span></div></div>`);

return {dayn, cluster, wake, enough, vitd, _h:{I,rows,strip,lnk,sec,hero,card,num,urgent,page,tiles3,timeline,GOA,growth,sucks}};
})();
