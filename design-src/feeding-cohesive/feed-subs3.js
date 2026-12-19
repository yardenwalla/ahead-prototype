// Newborn subpages, third set (Dec 18): the Feeding challenges pages. Poop · Milk allergy · Pulling away · Bottle refusal ·
// Weight gain · Topping up · Clogged duct · Too much milk. Copy from Yarden's "conversational subpages" preview, built with the
// same pieces as feed-subs.js / feed-subs2.js / feed-pump.js. Write with he/his/him; build.py makes pronoun tokens.
window.FDX_SUBS3 = (function(){
const H=window.FDX_SUBS._h, {I,rows,lnk,sec,hero,card,urgent,page,tiles3}=H, F='assets/feeding/', N='assets/feeding_new/';
const S='viewBox="0 0 24 24" fill="none" stroke="#883b5e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
Object.assign(I,{
  hand:`<svg ${S}><path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V5a1.5 1.5 0 0 1 3 0v6M14 11V6.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-.5a5.5 5.5 0 0 1-4.6-2.5L4 14.6a1.5 1.5 0 0 1 2.4-1.8L8 14.5"/></svg>`,
  cam:`<svg ${S}><path d="M4 8h3l1.5-2h7L17 8h3v11H4z" fill="#e7effc"/><circle cx="12" cy="13.5" r="3.2"/></svg>`,
  call:`<svg ${S}><path d="M6 4h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-2z" fill="#fdeef2"/></svg>`,
  nose:`<svg ${S}><path d="M12 4c-1 4-4 7-4 10a4 4 0 0 0 8 0c0-3-3-6-4-10z" fill="#e6f5ec"/><path d="M10 15.5h.01M14 15.5h.01"/></svg>`,
  people:`<svg ${S}><circle cx="9" cy="8" r="3" fill="#fff3dc"/><circle cx="16.5" cy="9.5" r="2.4"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M14 19a4 4 0 0 1 7 0"/></svg>`,
  chart:`<svg ${S}><path d="M4 4v16h16"/><path d="M7 15c3-1 4-6 7-7s4-1 5-1" stroke-width="1.9"/></svg>`,
  cal:`<svg ${S}><rect x="4" y="5" width="16" height="15" rx="2.5" fill="#e6f5ec"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>`
});
const vh=t=>`<p class="vh">${t}</p>`;
const tip=t=>`<p class="tip">${t}</p>`;
const callout=(ic,b,s,x='')=>`<div class="callout">${I[ic]}<div><b>${b}</b><span>${s}</span>${x}</div></div>`;
const yellow=(h,p,x='')=>sec(`<div class="eyebrow">A LITTLE TRICK</div><h2>${h}</h2><p class="lead">${p}</p>${x}`,'yellow');
const helpH=(h,...l)=>sec(`<h2>${h}</h2><p class="urgent2">${l.map(x=>`<span>${x}</span>`).join('')}</p>`);
const help=(...l)=>helpH('When to get help',...l);
const steps=l=>`<div class="irows2">${l.map(([t,s],n)=>`<div class="ir2"><span class="sq t${n%5} n">${n+1}</span><div><b>${t}</b>${s?`<span>${s}</span>`:''}</div></div>`).join('')}</div>`;
const side=(src,t)=>`<div class="side"><img src="${src}" alt=""><p>${t}</p></div>`;
const pair2=(a,b)=>`<div class="pair2"><div class="ok"><b>${a[0]}</b><span>${a[1]}</span></div><div class="no"><b>${b[0]}</b><span>${b[1]}</span></div></div>`;
const pairn=(a,b)=>`<div class="pairn">${[a,b].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`;
const fig2=l=>`<div class="cmp2">${l.map(([src,b,s])=>`<figure><img src="${src}" alt=""><b>${b}</b><small>${s}</small></figure>`).join('')}</div>`;
const strip3=l=>`<div class="strip three">${l.map(([src,t,sub])=>`<figure><img src="${src}" alt=""><figcaption>${t}<small>${sub}</small></figcaption></figure>`).join('')}</div>`;
const prows=l=>`<div class="prows">${l.map(([src,b,s])=>`<div><img src="${src}" alt=""><div><b>${b}</b><span>${s}</span></div></div>`).join('')}</div>`;
const tabs=(id,l)=>`<div class="ddays tabs3">${l.map((x,j)=>`<a role="button" tabindex="0" data-tab="${j}" class="${j?'':'on'}">${x[0]}</a>`).join('')}</div>${l.map((x,j)=>`<div class="tpanel" data-pn="${j}"${j?' hidden':''}>${x[1]}</div>`).join('')}`;

// ---------- Newborn poop ----------
const diaperSvg=(c)=>`<svg viewBox="0 0 64 46" aria-hidden="true"><path d="M6 6h52l-6 30q-20 9-40 0z" fill="#fff" stroke="#d9d2c6" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="32" cy="21" rx="19" ry="10" fill="${c}"/></svg>`;
const sw=l=>`<div class="swatch3">${l.map(([c,t,s])=>`<div>${diaperSvg(c)}<b>${t}</b>${s?`<small>${s}</small>`:''}</div>`).join('')}</div>`;
const texture=(seedy)=>`<svg viewBox="0 0 130 74" aria-hidden="true"><path d="M16 8h98l-11 52q-38 16-76 0z" fill="#fff" stroke="#d9d2c6" stroke-width="1.6" stroke-linejoin="round"/>${seedy?'<path d="M36 38q6-14 29-14t30 12q-4 13-29 14t-30-12z" fill="#d1ab45"/><g fill="#f1dc96"><circle cx="48" cy="34" r="2"/><circle cx="58" cy="41" r="2"/><circle cx="70" cy="31" r="2"/><circle cx="79" cy="40" r="2"/><circle cx="88" cy="34" r="2"/></g>':'<ellipse cx="65" cy="36" rx="27" ry="13" fill="#b3884f"/><ellipse cx="60" cy="32" rx="10" ry="4" fill="#c49a5f"/>'}</svg>`;
const poop=()=>page(
 hero('NEWBORN POOP','Well, that’s a new color.','His diapers are going to look quite different over the next few days.',
  `${sw([['#30332b','First days','Dark and sticky'],['#68734b','Next few days','Turning green'],['#d6aa42','Once milk is in','Yellow or brown']])}`,
  'Green, yellow and brown can all be normal after those first few days.')
 +sec(`<h2>And it’s supposed to be that runny?</h2>
   <div class="tex2"><figure>${texture(true)}<b>Breast milk</b><small>Loose, sometimes seedy.</small></figure><figure>${texture(false)}<b>Formula</b><small>Usually a little thicker and pastier.</small></figure></div>
   ${tip('<b>Hard little pellets or suddenly much more watery?</b> Check with his pediatrician.')}`)
 +sec(`<h2>How many diapers are we talking?</h2>
   <div class="stopt"><span class="sq">${I.poop}</span><div><strong>3+ a day</strong><small>Common for breastfed newborns once milk is in. Formula-fed babies may go less often.</small></div></div>
   ${tip('As he gets older, he may go less often.')}${lnk('Is he getting enough milk?','enough')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'All that grunting doesn’t mean he’s constipated.',p:'He’s still figuring out how to push and relax at the same time. If the poop is soft, that’s usually what’s happening.'})
 +sec(`<h2>A few colors worth a call.</h2>${sw([['#e5e0ce','White or chalky',''],['#a43c3c','Bloody',''],['#292929','Black after the first days','']])}
   <p class="urgent2"><span>A photo of the diaper can help.</span><span>Call his pediatrician promptly.</span></p>`));

// ---------- Milk allergy ----------
const allergy=()=>page(
 hero('MILK ALLERGY','Could it be his milk?','It’s natural to wonder when his little tummy seems unhappy.',
  pair2(['Common newborn stuff','Gas, spit-up, fussy evenings.'],['Worth looking into','Blood in poop, ongoing vomiting, poor weight gain.']),
  'Gas or fussiness alone usually isn’t enough to suspect an allergy.')
 +sec(`<h2>But he’s only had milk. How?</h2><p class="lead">It’s a reaction to cow’s milk protein, which can reach him two ways.</p>${rows([['heart','Through breast milk','Tiny amounts from dairy you eat can pass into it.'],['bottle','Through formula','Most standard formulas are made from cow’s milk.']])}`)
 +sec(`<h2>So, does his milk need to change?</h2><p class="lead">Start with his pediatrician. If they suspect an allergy, they may suggest:</p>
   ${rows([['heart','If you’re nursing','A temporary change to your diet.'],['bottle','If you’re using formula','A specially made formula.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'It doesn’t have to mean goodbye to dairy forever.',p:'Many babies outgrow a milk protein allergy. His care team can tell you when to try it again.'})
 +help('Blood in poop or ongoing feeding problems? Call his pediatrician.','Trouble breathing or sudden swelling? Call 911.'));

// ---------- Pulling away ----------
const pullaway=()=>page(
 hero('PULLING AWAY','Hungry. Just not eating.','He wants milk, then pulls away when you offer it. What’s going on?',
  pair2(['Calm and turning away?','He might just be full.'],['Upset and pulling off?','Something may be bothering him.']))
 +sec(`<h2>When does he pull away?</h2><p class="lead">The timing can give you a clue.</p>
   ${tabs('pa',[['Before he starts',rows([['heart','Too upset to settle?','Calm him first, then try again.']])],['As milk flows',rows([['drop','Gulping or coughing?','The milk may be coming too fast. Try leaning back.']])],['Mid-feed',rows([['pause','Squirming or arching?','Try a pause and a burp.']])]])}
   ${lnk('Check his latch','latch')}`)
 +sec(`<h2>Still not interested?</h2>${side(F+'pa-calm.jpg','Give him a little break. Offer milk again when he’s calm and showing hunger cues.')}
   ${tip('There’s no need to keep putting the nipple back in his mouth.')}`)
 +help('Often refusing feeds or fewer wet diapers? Call his pediatrician.','Too sleepy to feed? Get urgent medical care.'));

// ---------- Bottle refusal ----------
const bottlerefuse=()=>page(
 hero('BOTTLE REFUSAL','That’s not what I ordered.','If he’s used to nursing, a bottle is a whole new experience.',
  `<div class="heroimg"><img src="${N}br-hero.jpg" alt="" style="object-position:50% 45%"></div>`,'<b>It’s a new skill, not a rejection.</b> A new nipple and a new flow take practice.')
 +sec(`<h2>Let’s give it another go.</h2><p class="lead">Try when he’s calm and just starting to get hungry.</p>
   ${strip3([[F+'nobottle-other.jpg','Someone else','Let them offer it.'],[N+'br-taste.jpg','A little taste','Brush his lips.'],[N+'br-open.jpg','His turn','Wait for him to open.']])}
   ${tip('Even a few sucks is a good start.')}`)
 +sec(`<h2>Before you buy another bottle…</h2>${rows([['bottle','Check the flow','Is he struggling to get milk or getting too much?'],['people','Try a different hold','He might like a more upright position.']])}${lnk('A bottle feed, start to finish','bottledeck')}`)
 +yellow('Practice before you need the bottle.','Short, relaxed tries help him get used to it. If he’s upset, try another time.')
 +helpH('Still not taking it?','A feeding specialist can help.','Can’t get enough milk into him? Call his pediatrician promptly.'));

// ---------- Weight gain ----------
const curves2=`<svg viewBox="0 0 300 120" class="wcurve" aria-hidden="true"><g stroke="#efe8e2"><path d="M10 30H290M10 60H290M10 90H290"/></g><path d="M14 80Q130 32 286 14" stroke="#883b5e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M14 112Q130 76 286 54" stroke="#883b5e" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="286" cy="14" r="5" fill="#883b5e"/><circle cx="286" cy="54" r="4" fill="#883b5e"/></svg>`;
const curveSlow=`<svg viewBox="0 0 300 120" class="wcurve" aria-hidden="true"><g stroke="#efe8e2"><path d="M10 30H290M10 60H290M10 90H290"/></g><path d="M12 110Q100 60 288 8" stroke="#d6cdc5" stroke-width="2.5" stroke-dasharray="4 4" fill="none"/><path d="M12 110Q65 80 115 60Q170 50 288 48" stroke="#883b5e" stroke-width="3" fill="none" stroke-linecap="round"/><g font-family="Inter,sans-serif" font-size="11" font-weight="600" text-anchor="end"><text x="286" y="24" fill="#8a7c80">Expected</text><text x="286" y="40" fill="#883b5e">Slowing down</text></g></svg>`;
const weight=()=>page(
 hero('WEIGHT GAIN','Every little ounce.','It’s easy to get caught up in the numbers. But being small and not growing enough are two different things.',
  `${curves2}<p class="vh2">Different sizes. Both growing steadily.</p>`)
 +sec(`<h2>So what is his doctor looking for?</h2><div class="cycw">${curveSlow}</div><p class="lead2">How his weight changes over time. A slowdown may mean it’s worth a closer look at his feeds.</p>`)
 +sec(`<h2>But he’s eating all the time.</h2><p class="lead">Frequent feeds don’t always mean he’s getting enough milk.</p>
   ${side(N+'en-weigh.jpg','Watching a feed or weighing him before and after nursing can help his care team see what’s happening.')}${lnk('How to tell he’s getting enough','enough')}`)
 +sec(`<h2>A little help getting back on track.</h2><p class="lead">His pediatrician may suggest:</p>
   ${tiles3([['clock','More frequent feeds',''],['bottle','Extra milk',''],['scale2','Another weight check','']])}${lnk('Topping up with extra milk','topup')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Born a little early?',p:'His care team may use a different growth chart or his adjusted age to track his progress.'})
 +helpH('Worried about his weight?','Call his pediatrician rather than waiting for his next checkup.'));

// ---------- Topping up ----------
const feedbar=`<svg viewBox="0 0 300 80" class="fbar" aria-hidden="true"><rect x="6" y="8" width="288" height="40" rx="12" fill="#fff3dc"/><path d="M18 8H196V48H18Q6 48 6 36V20Q6 8 18 8z" fill="#f6d9e3"/><g font-family="Inter,sans-serif" font-size="12" font-weight="650" fill="#883b5e" text-anchor="middle"><text x="101" y="32">Milk from nursing</text><text x="245" y="32">Top-up</text></g><path d="M6 56v6h288v-6" fill="none" stroke="#883b5e" stroke-width="1.6"/><text x="150" y="76" font-family="Inter,sans-serif" font-size="11.5" font-weight="600" fill="#6b5a60" text-anchor="middle">One feed</text></svg>`;
const topup=()=>page(
 hero('TOPPING UP','A little extra milk.','Sometimes he needs a little more than he’s getting at the breast.',
  feedbar,'Extra milk can be pumped breast milk or formula. How much depends on him.')
 +sec(`<h2>Here’s how a feed might go.</h2>${strip3([[N+'tu-nurse.jpg','Nurse','Start at the breast.'],[N+'tu-bottle.jpg','Top up','Offer extra milk.'],[N+'tu-full.jpg','All done','Watch his fullness cues.']])}
   <p class="sooner">But how much extra?</p><p class="lead2">Since you can’t see how much he’s had at the breast, his pediatrician can help you work out an amount.</p>`)
 +sec(`<h2>Want more of that milk to come from you?</h2>${side(N+'pump-hero2.jpg','Pumping after feeds can tell your body to make more milk.')}${lnk('A pump session, start to finish','pumpdeck')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'This doesn’t have to be forever.',p:'Some babies need less extra milk as nursing gets going. Others happily grow up on both.'})
 +sec(`<h2>Ready to offer a little less?</h2><p class="lead">If he’s topping up for weight gain, check with his pediatrician before cutting back.</p>`));

// ---------- Clogged duct ----------
const duct2=`<svg viewBox="0 0 300 116" class="duct" aria-hidden="true"><rect x="6" y="6" width="137" height="84" rx="12" fill="#faf6f2"/><rect x="157" y="6" width="137" height="84" rx="12" fill="#faf6f2"/><path d="M20 31Q75 20 129 31M20 67Q75 78 129 67M171 31Q197 24 225 44Q253 24 280 31M171 67Q197 74 225 54Q253 74 280 67" stroke="#e3aab6" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#d8b16a"><circle cx="32" cy="49" r="3"/><circle cx="54" cy="49" r="3"/><circle cx="76" cy="49" r="3"/><circle cx="98" cy="49" r="3"/><circle cx="120" cy="49" r="3"/><circle cx="183" cy="49" r="3"/><circle cx="199" cy="49" r="3"/><circle cx="214" cy="49" r="3"/><circle cx="252" cy="49" r="3"/><circle cx="270" cy="49" r="3"/></g><g font-family="Inter,sans-serif" font-size="11.5" font-weight="650" fill="#883b5e" text-anchor="middle"><text x="75" y="108">Milk flowing</text><text x="225" y="108">Swollen, narrowed</text></g></svg>`;
const clog=()=>page(
 hero('CLOGGED DUCT','That tender little lump.','It feels like something needs to come out. But squeezing it isn’t the answer.',
  duct2,'Swelling can narrow the milk duct, making it harder for milk to flow.')
 +sec(`<h2>So let’s calm things down.</h2>${fig2([[N+'cold-pack.jpg','Something cold','A cold pack for 10–20 minutes.'],[N+'gentle-touch.jpg','A gentle touch','Light strokes, not deep massage.']])}
   ${tip('Ibuprofen may also help with swelling, if it’s safe for you.')}`)
 +sec(`<h2>And when he’s ready to eat?</h2>${side(N+'tu-nurse.jpg','Feed or pump as you normally would. You don’t need extra sessions to empty that breast.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Keep getting them?',p:'Too much milk, pump fit or pressure on your breast could be part of it. A lactation consultant can help you find out why.'})
 +helpH('Feeling a little flu-ish?','Lump not getting better? Get it checked.','Fever, chills, or redness or pain getting worse? It could be mastitis. Get medical advice today.'));

// ---------- Oversupply ----------
const loop=`<svg viewBox="0 0 300 122" class="cyc" aria-hidden="true"><rect x="6" y="10" width="118" height="44" rx="12" fill="#fff"/><rect x="176" y="10" width="118" height="44" rx="12" fill="#fff"/><rect x="91" y="76" width="118" height="38" rx="12" fill="#fff3dc"/><g font-family="Inter,sans-serif" font-size="12" font-weight="650" fill="#883b5e" text-anchor="middle"><text x="65" y="29">Remove more</text><text x="65" y="44">milk</text><text x="235" y="29">Body makes</text><text x="235" y="44">more milk</text><text x="150" y="99">Feeling full again</text></g><path d="M130 32H170M164 27l6 5-6 5M235 60Q235 86 215 95M218 88l-3 7 8 0M85 95Q65 86 65 60M60 66l5-6 5 6" fill="none" stroke="#883b5e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const toomuch=()=>page(
 hero('OVERSUPPLY','More milk than he needs?','Sounds like a good problem to have. It doesn’t always feel that way.',
  pairn(['For you','Full, uncomfortable breasts and lots of leaking.'],['For him','Gulping, coughing or pulling away.']))
 +sec(`<h2>Let’s slow things down for him.</h2>
   ${prows([[F+'hold-laidback2.jpg','Lean back a little.','Gravity can help him manage a fast flow.'],[N+'sp-cloth.png','Milk spraying?','Let the first spray run into a cloth if he pulls off.']])}`)
 +sec(`<h2>But you’re still feeling full.</h2><p class="lead">It’s tempting to pump out all that extra milk. Here’s the catch.</p><div class="cycw">${loop}</div><p class="lead2 ctr"><b>More milk out tells your body to make more.</b></p>`)
 +sec(`<h2>A little relief, without asking for more.</h2>${side(N+'cold-pack.jpg','Try a cold pack, or express just enough milk to feel comfortable between feeds.')}${lnk('How to gradually pump less','wean')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Your supply is still finding its rhythm.',p:'Fullness is common in the early weeks. If it keeps up, a lactation consultant can help you bring it down gradually.'})
 +help('A painful breast with fever or flu-like symptoms? Get medical advice today.'));

return {poop, allergy, pullaway, bottlerefuse, weight, topup, clog, toomuch};
})();
