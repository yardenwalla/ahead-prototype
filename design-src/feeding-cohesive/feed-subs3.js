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
   ${tip('Hard pellets can mean constipation. Suddenly much more watery poop could mean diarrhea. Call his pediatrician about either.')}`)
 +sec(`<h2>And how often should he be pooping?</h2>
   <div class="stopt"><span class="sq">${I.poop}</span><div><strong>3+ a day</strong><small>For breastfed newborns, once milk is in. Formula-fed babies may go less.</small></div></div>
   ${tip('As he gets older, he may go less frequently.')}${lnk('Is he getting enough milk?','enough')}`)
 +sec(`<h2>All that grunting doesn’t mean he’s constipated.</h2>${side(F+'poop-strain.jpg','He’s still learning to push and relax at the same time. If his poop is soft, he’s usually just figuring it out.')}${tip('<b>Thinking about water or juice?</b> Not unless his pediatrician recommends it. Same goes for laxatives.')}`)
 +sec(`<h2>A few colors worth a call.</h2>${sw([['#e5e0ce','White or chalky',''],['#a43c3c','Bloody',''],['#292929','Black after the first days','']])}
   <p class="urgent2"><span>A photo of the diaper can help. Call his pediatrician promptly.</span><span>Diarrhea with fewer wet diapers? Get medical care now.</span></p>`));

// ---------- Milk allergy ----------
const allergy=()=>page(
 hero('MILK ALLERGY','Could it be his milk?','Between the gas, spit-up and crying, it’s easy to wonder.',
  pair2(['Common newborn stuff','Gas, spit-up and fussy evenings.'],['Worth a closer look','Blood in poop, vomiting, persistent eczema or poor weight gain.']),
  'Gas or fussiness alone usually isn’t a sign of allergy.')
 +sec(`<h2>How does cow’s milk get into his milk?</h2>
   ${tiles3([['heart','Breast milk','Tiny amounts can pass into your milk.'],['bottle','Formula','It’s in most standard formulas.']]).replace('class="itiles"','class="itiles two"')}`)
 +sec(`<h2>Before you change his milk…</h2>${side(N+'tu-nurse.jpg','Talk to his pediatrician before cutting out dairy or switching formulas.')}
   ${rows([['cam','Snap a diaper photo','Especially if you see blood or mucus.'],['call','Share what you’ve noticed','His feeds, skin, diapers and growth.']]])}${tip('Until you have a plan with his pediatrician, keep feeding him as usual unless he’s having an immediate allergic reaction.')}`)
 +sec(`<h2>And if it is a milk allergy?</h2>${tiles3([['heart','Keep nursing','Cut dairy for a while.'],['bottle','Switch formula','To a special one.']]).replace('class="itiles"','class="itiles two"')}
   ${tip('His doctor will guide you, whether that’s a break from dairy or a formula with broken-down milk proteins.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'cup',h:'It may not be forever.',p:'Many babies outgrow it. His doctor will tell you when to try dairy again.'})
 +help('Blood in his poop or ongoing feeding problems? Call his pediatrician.','Trouble breathing or sudden swelling? Call 911.'));

// ---------- Pulling away ----------
const pullaway=()=>page(
 hero('PULLING AWAY','Wait, weren’t you hungry?','He’s asking for milk one minute and pulling away the next.',
  `<div class="heroimg"><img src="${N}pa-hero.jpg" alt="" style="object-position:60% 40%"></div>`)
 +sec(`<h2>Watch what he does next.</h2>${pair2(['Pulls away, settles','He might be finished.'],['Pulls away, roots again','He may still want milk.'])}`)
 +sec(`<h2>Still hungry? Let’s follow the clues.</h2><p class="lead">When he gets frustrated can tell you a lot.</p>
   ${tabs('pa',[['Before',rows([['heart','Can’t seem to get started?','He may be too upset to latch. Settle him first.']])],['Milk starts',rows([['drop','Gulping or coughing?','The milk may be coming too fast.']])],['Mid-feed',rows([['pause','Squirming a few minutes in?','Try a pause and a burp.']])]])}
   ${lnk('Check his latch','latch')}${lnk('Check his bottle flow','nipples')}`)
 +sec(`<h2>Could something else be bothering him?</h2>${rows([['nose','A stuffy little nose','Try saline drops and gentle suction before his feed.'],['moon','Getting sleepy?','Try gently waking him so he can finish his feed.']])}`)
 +yellow('It’s okay to take a little break.','Try again once he’s calm and rooting. No need to keep offering in between.')
 +help('Often refusing feeds or fewer wet diapers? Call his pediatrician.','Too sleepy to feed? Get urgent medical care.','Can’t wake him? Call 911.'));

// ---------- Bottle refusal ----------
const bottlerefuse=()=>page(
 hero('BOTTLE REFUSAL','Not quite sold on the bottle?','If he’s used to nursing, even his usual milk can feel unfamiliar.',
  `<div class="heroimg"><img src="${N}br-hero.jpg" alt="" style="object-position:50% 45%"></div>`)
 +sec(`<h2>Let’s help him get to know it.</h2><p class="lead">Try when he’s calm and a little hungry, before he’s crying for milk.</p>
   ${strip3([[F+'nobottle-other.jpg','Let someone else try','He won’t smell the breast.'],[N+'br-taste.jpg','Brush his lips','Gently, with the nipple.'],[N+'br-open.jpg','Let him take it','Wait for a wide mouth.']])}
   ${tip('<b>Keep the bottle nearly flat,</b> so milk doesn’t rush in.')}
   ${lnk('A bottle feed, start to finish','bottledeck')}`)
 +sec(`<h2>Before you buy another bottle…</h2><p class="lead">Try changing one thing at a time.</p>
   ${tiles3([['sun','Temperature','A little warmer or cooler.'],['drop','Nipple flow','Too fast or too slow?'],['people','Position','A more upright hold.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'A few sucks count as progress.',p:'He doesn’t have to finish a bottle today. Short, relaxed tries help. Stop if he’s upset.'})
 +sec(`<h2>Still not taking it?</h2><p class="lead">A feeding specialist can help you figure out what’s getting in the way.</p><p class="urgent2"><span>Can’t get enough milk into him? Call his pediatrician promptly.</span><span>Refusing all milk or having fewer wet diapers? Get medical care now.</span></p>`));

// ---------- Weight gain ----------
const curves2=`<svg viewBox="0 0 300 126" class="wcurve" aria-hidden="true"><g stroke="#efe8e2"><path d="M10 30H290M10 60H290M10 90H290"/></g><g font-family="Inter,sans-serif" font-size="10.5" font-weight="600" fill="#8a7c80"><text x="4" y="10">Weight</text><text x="296" y="122" text-anchor="end">Time</text></g><path d="M8 14V116H292" fill="none" stroke="#d6cdc5" stroke-width="1.4"/><path d="M14 80Q130 32 286 14" stroke="#883b5e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M14 112Q130 76 286 54" stroke="#883b5e" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="286" cy="14" r="5" fill="#883b5e"/><circle cx="286" cy="54" r="4" fill="#883b5e"/></svg>`;
const curveSlow=`<svg viewBox="0 0 300 126" class="wcurve" aria-hidden="true"><g stroke="#efe8e2"><path d="M10 30H290M10 60H290M10 90H290"/></g><g font-family="Inter,sans-serif" font-size="10.5" font-weight="600" fill="#8a7c80"><text x="4" y="10">Weight</text><text x="296" y="122" text-anchor="end">Time</text></g><path d="M8 14V116H292" fill="none" stroke="#d6cdc5" stroke-width="1.4"/><path d="M12 110Q100 60 288 8" stroke="#d6cdc5" stroke-width="2.5" stroke-dasharray="4 4" fill="none"/><path d="M12 110Q65 80 115 60Q170 50 288 48" stroke="#883b5e" stroke-width="3" fill="none" stroke-linecap="round"/><g font-family="Inter,sans-serif" font-size="11" font-weight="600" text-anchor="end"><text x="286" y="24" fill="#8a7c80">Expected</text><text x="286" y="40" fill="#883b5e">Slowing down</text></g></svg>`;
const weight=()=>page(
 hero('WEIGHT GAIN','Every little ounce.','Being small and not growing enough are two different things.',
  `${curves2}<p class="vh2">Different sizes. Both growing steadily.</p>`,
  'Example growth curves. Every baby follows his own.')
 +sec(`<h2>So what is his doctor looking for?</h2><div class="cycw">${curveSlow}<p class="vnote ctr">An example, not his chart.</p></div><p class="lead2">The trend over time. A slowdown means it’s worth a closer look at his feeds.</p>`)
 +sec(`<h2>But he’s eating all the time.</h2><p class="lead">Frequent feeds don’t always mean he’s getting enough milk.</p>
   ${side(N+'en-weigh.jpg','Watching a feed, or weighing him before and after, shows his care team what’s happening.')}${lnk('How to tell he’s getting enough','enough')}`)
 +sec(`<h2>A little help getting back on track.</h2><p class="lead">His pediatrician may suggest:</p>
   ${tiles3([['clock','More frequent feeds',''],['bottle','Extra milk',''],['scale2','Another weight check','']])}
   ${tip('Only change how his milk is mixed if his care team tells you to.')}${tip('<b>Not finishing his feeds?</b> Let his care team know rather than pushing him to finish.')}${lnk('Topping up with extra milk','topup')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Born a little early?',p:'His care team may use a different growth chart or his adjusted age to understand his progress.'})
 +helpH('Worried about his weight?','Call his pediatrician rather than waiting for the next scheduled checkup.','Fewer wet diapers or too sleepy to eat? Get urgent medical care.'));

// ---------- Topping up ----------
const feedbar=`<svg viewBox="0 0 300 80" class="fbar" aria-hidden="true"><rect x="6" y="8" width="288" height="40" rx="12" fill="#fff3dc"/><path d="M18 8H196V48H18Q6 48 6 36V20Q6 8 18 8z" fill="#f6d9e3"/><g font-family="Inter,sans-serif" font-size="12" font-weight="650" fill="#883b5e" text-anchor="middle"><text x="101" y="32">Milk from nursing</text><text x="245" y="32">Top-up</text></g><path d="M6 56v6h288v-6" fill="none" stroke="#883b5e" stroke-width="1.6"/><text x="150" y="76" font-family="Inter,sans-serif" font-size="11.5" font-weight="600" fill="#6b5a60" text-anchor="middle">One feed</text></svg>`;
const topup=()=>page(
 hero('TOPPING UP','A little extra milk.','Sometimes he needs a little more than he’s getting at the breast.',
  feedbar,'Extra milk can be expressed breast milk or formula. How much depends on him.')
 +sec(`<h2>Here’s how a feed might go.</h2>${strip3([[N+'tu-nurse.jpg','Nurse','Start at the breast.'],[N+'tu-bottle.jpg','Top up','Offer extra milk.'],[N+'tu-full.jpg','All done','Watch his fullness cues.']])}${tip('A slow-flow nipple and little pauses help him drink at his own pace.')}
   <p class="sooner">But how much extra?</p><p class="lead2">Since you can’t see how much he’s had at the breast, his pediatrician can help you work out an amount.</p>`)
 +sec(`<h2>Want to build up your milk supply?</h2>${side(N+'pump-hero2.jpg','Pumping after feeds can tell your body to make more milk.')}${lnk('A pump session, start to finish','pumpdeck')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'Will he always need a top-up?',p:'Some babies need less extra milk as nursing picks up. Others continue with both. Check with his pediatrician before cutting back.'})
 +helpH('Still worried he’s not getting enough?','Struggling to take his top-ups or not gaining weight? Call his pediatrician.','Fewer wet diapers or unusual sleepiness? Get urgent medical care.'));

// ---------- Clogged duct ----------
const duct2=`<svg viewBox="0 0 300 112" class="duct" aria-hidden="true"><rect x="4" y="4" width="140" height="80" rx="14" fill="#faf6f2"/><rect x="156" y="4" width="140" height="80" rx="14" fill="#fdeef2"/><ellipse cx="226" cy="44" rx="34" ry="30" fill="#f6d9e3"/><g fill="none" stroke="#883b5e" stroke-width="2" stroke-linecap="round"><path d="M18 30Q74 26 130 30M18 58Q74 62 130 58"/><path d="M170 30Q200 28 214 38Q226 44 238 38Q252 28 282 30M170 58Q200 60 214 50Q226 44 238 50Q252 60 282 58"/></g><g fill="#883b5e"><circle cx="34" cy="44" r="2.6"/><circle cx="58" cy="44" r="2.6"/><circle cx="82" cy="44" r="2.6"/><circle cx="106" cy="44" r="2.6"/><circle cx="184" cy="44" r="2.6"/><circle cx="198" cy="44" r="2.6"/><circle cx="208" cy="44" r="2.6"/></g><g fill="none" stroke="#883b5e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M114 44h12M121 39l5 5-5 5"/></g><g font-family="Inter,sans-serif" font-size="11.5" font-weight="650" fill="#883b5e" text-anchor="middle"><text x="74" y="104">Normal milk flow</text><text x="226" y="104">Swollen tissue</text></g></svg>`;
const clog=()=>page(
 hero('CLOGGED DUCT','That tender little lump.','It feels like something needs to come out. But squeezing it isn’t the answer.',
  duct2,'Swelling can narrow the milk duct, making it harder for milk to flow.')
 +sec(`<h2>So let’s calm things down.</h2>${fig2([[N+'cold-pack.jpg','Something cold','A cold pack for 10–20 minutes.'],[N+'gentle-touch.jpg','A gentle touch','Very light strokes over the skin. No deep massage.']])}
   ${tip('Ibuprofen may also help with inflammation, if it’s safe for you.')}`)
 +sec(`<h2>And when he’s ready to eat?</h2>${side(N+'tu-nurse.jpg','Feed or pump as you normally would. You don’t need extra sessions to try to empty that breast.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bra',h:'Keep getting them?',p:'Too much milk, poor pump fit or a tight bra can play a part. Sunflower lecithin may help prevent recurring clogs. Ask your lactation consultant about it.'})
 +helpH('When to get help','Lump not improving? Get it checked.','Fever, chills, worsening redness or pain could be signs of mastitis. Get medical advice today.'));

// ---------- Oversupply ----------
const loop=`<svg viewBox="0 0 300 122" class="cyc" aria-hidden="true"><rect x="6" y="10" width="118" height="44" rx="12" fill="#fff"/><rect x="176" y="10" width="118" height="44" rx="12" fill="#fff"/><rect x="91" y="76" width="118" height="38" rx="12" fill="#fff3dc"/><g font-family="Inter,sans-serif" font-size="12" font-weight="650" fill="#883b5e" text-anchor="middle"><text x="65" y="29">Remove more</text><text x="65" y="44">milk</text><text x="235" y="29">Body makes</text><text x="235" y="44">more milk</text><text x="150" y="99">Feeling full again</text></g><path d="M130 32H170M164 27l6 5-6 5M235 60Q235 86 215 95M218 88l-3 7 8 0M85 95Q65 86 65 60M60 66l5-6 5 6" fill="none" stroke="#883b5e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const toomuch=()=>page(
 hero('OVERSUPPLY','More milk than he needs?','Sounds like a good problem to have. It doesn’t always feel that way.',
  `${tiles3([['drop','For you','Full and leaking.'],['redo','For him','Gulping or pulling off.']]).replace('class="itiles"','class="itiles two"')}`)
 +sec(`<h2>Let’s slow things down for him.</h2>
   ${fig2([[F+'hold-laidback2.jpg','Lean back a little','Gravity slows a fast flow.'],[N+'sp-cloth.png','Milk spraying?','Catch the first spray in a cloth.']])}
   ${rows([['heart','One breast might be enough.','Satisfied after one side? No need to offer the other. Still hungry? Go ahead.']])}`)
 +sec(`<h2>But you’re still feeling full.</h2><p class="lead">It’s tempting to pump out all that extra milk. Here’s the catch.</p><div class="cycw">${loop}</div><p class="lead2 ctr"><b>The more milk you remove, the more your body is encouraged to make.</b></p>`)
 +sec(`<h2>So, how do you get some relief?</h2>${side(N+'cold-pack.jpg','Try a cold pack, or express just enough milk to feel comfortable between feeds.')}${tip('<b>Exclusively pumping?</b> Shortening sessions or dropping one, slowly and with a lactation consultant’s help, can bring supply down. Cutting back too fast can cause painful swelling and clogs.')}${lnk('How to gradually pump less','wean')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'drop',h:'Your supply is still finding its rhythm.',p:'Fullness is common early on. If it keeps up, a lactation consultant can help you bring it down gradually.'})
 +help('A painful breast with fever or flu-like symptoms? Get medical advice today.'));

return {poop, allergy, pullaway, bottlerefuse, weight, topup, clog, toomuch};
})();
