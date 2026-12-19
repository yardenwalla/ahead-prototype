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
const help=(...l)=>sec(`<h2>When to get help</h2><p class="urgent2">${l.map(x=>`<span>${x}</span>`).join('')}</p>`);
const pair2=(a,b)=>`<div class="pair2"><div class="ok"><b>${a[0]}</b><span>${a[1]}</span></div><div class="no"><b>${b[0]}</b><span>${b[1]}</span></div></div>`;
const pairn=(a,b)=>`<div class="pairn">${[a,b].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`;
const fig2=l=>`<div class="cmp2">${l.map(([src,b,s])=>`<figure><img src="${src}" alt=""><b>${b}</b><small>${s}</small></figure>`).join('')}</div>`;
const strip3=l=>`<div class="strip three">${l.map(([src,t,sub])=>`<figure><img src="${src}" alt=""><figcaption>${t}<small>${sub}</small></figcaption></figure>`).join('')}</div>`;
const prows=l=>`<div class="prows">${l.map(([src,b,s])=>`<div><img src="${src}" alt=""><div><b>${b}</b><span>${s}</span></div></div>`).join('')}</div>`;
const tabs=(id,l)=>`<div class="ddays tabs3">${l.map((x,j)=>`<a role="button" tabindex="0" data-tab="${j}" class="${j?'':'on'}">${x[0]}</a>`).join('')}</div>${l.map((x,j)=>`<div class="tpanel" data-pn="${j}"${j?' hidden':''}>${x[1]}</div>`).join('')}`;

// ---------- Poop looks different ----------
const diaperSvg=(c,seedy)=>`<svg viewBox="0 0 64 46" aria-hidden="true"><path d="M6 6h52l-6 30q-20 9-40 0z" fill="#fff" stroke="#d9d2c6" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="32" cy="21" rx="19" ry="10" fill="${c}"/>${seedy?'<g fill="#efd98f"><circle cx="25" cy="20" r="1.3"/><circle cx="31" cy="25" r="1.3"/><circle cx="37" cy="19" r="1.3"/><circle cx="41" cy="24" r="1.3"/></g>':''}</svg>`;
const sw=l=>`<div class="swatch3">${l.map(([c,t])=>`<div>${diaperSvg(c)}<b>${t}</b></div>`).join('')}</div>`;
const texture=(seedy)=>`<svg viewBox="0 0 130 74" aria-hidden="true"><path d="M16 8h98l-11 52q-38 16-76 0z" fill="#fff" stroke="#d9d2c6" stroke-width="1.6" stroke-linejoin="round"/>${seedy?'<ellipse cx="65" cy="36" rx="32" ry="14" fill="#c9a94b"/><g fill="#efd98f"><circle cx="46" cy="33" r="2"/><circle cx="57" cy="42" r="2"/><circle cx="70" cy="30" r="2"/><circle cx="80" cy="40" r="2"/><circle cx="90" cy="35" r="2"/></g>':'<g fill="#7d6044"><circle cx="47" cy="32" r="7"/><circle cx="62" cy="40" r="8"/><circle cx="78" cy="30" r="7"/><circle cx="86" cy="45" r="6"/></g>'}</svg>`;
const poop=()=>page(
 hero('POOP LOOKS DIFFERENT','Well, that’s a new color.','Who knew you’d study poop this closely?',
  `${vh('Let’s start with the color.')}<p class="swl ok">Usually fine</p>${sw([['#c4a443','Mustard'],['#7f8a4e','Green'],['#a2804f','Tan or brown']])}
   <p class="swl no">Call his pediatrician</p>${sw([['#e8e1d2','White or pale'],['#a8443f','Red or bloody'],['#33302a','Black*']])}
   <p class="vnote">*Black, sticky poop is normal in the first few days. After that, call his pediatrician.</p>`,
  'Not sure about a color? Snap a photo to show his pediatrician.')
 +sec(`<h2>Color looks fine. What about the texture?</h2><p class="lead">He’s on an all-liquid diet, after all.</p>
   <div class="tex2"><figure>${texture(true)}<b>Soft or seedy</b><small>Loose or pasty is expected.</small></figure><figure>${texture(false)}<b>Hard or pebbly</b><small>That can mean constipation.</small></figure></div>
   ${rows([['drop','Suddenly much more watery?','Going more often, too? It could be diarrhea. Call his pediatrician.']])}`)
 +sec(`<h2>And how often should he be going?</h2><p class="lead">His diaper rhythm changes as he grows.</p>
   <div class="stat2"><div><strong>3+ a day</strong><span>In the early weeks, once your milk comes in.</span></div><div><strong>Every few days</strong><span>Can be normal after 6 weeks, if he’s breastfed.</span></div></div>
   ${rows([['poop','Not much poop early on?','He may need more milk. Call his pediatrician.']])}
   ${tip('Formula-fed babies may have a different rhythm.')}${lnk('Is he getting enough?','enough')}`)
 +sec(`<h2>But why is he working so hard to poop?</h2><div class="side"><img src="${F}poop-strain.jpg" alt=""><p>The grunting, the red face… it takes practice to push and relax at the same time.</p></div>
   ${rows([['heart','Soft poop?','He’s probably just figuring it out.'],['tummy','Hard poop?','Check with his pediatrician. Gentle bicycle legs may help him feel better.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'drop',h:'Tempted to give water or juice?',p:'Not unless his doctor says so. The same goes for laxatives.'})
 +help('White, red or black poop after the first few days? Call his pediatrician promptly.','Diarrhea with fewer wet diapers? Get medical care now.'));

// ---------- Milk allergy ----------
const allergy=()=>page(
 hero('MILK ALLERGY','Could it be something in his milk?','A fussy tummy can make you wonder. Look for other clues, too.',
  pair2(['Often normal','Gas, spit-up, fussy evenings.'],['Worth a call','Blood in his poop, ongoing vomiting or eczema.']))
 +sec(`<h2>Seeing some of those signs?</h2><p class="lead">His pediatrician can help work out whether milk protein is the problem.</p>
   ${rows([['cam','Snap a photo.','Photograph any unusual poop or rash.'],['call','Talk it through first.','Ask his pediatrician before cutting dairy or switching formula.']])}`)
 +callout('heart','So, what do you feed him in the meantime?','Keep his usual milk unless his doctor says otherwise. Had a sudden reaction? Get medical advice before offering it again.')
 +help('Blood in his poop or repeated vomiting? Get medical advice promptly.','Trouble breathing, sudden swelling or collapse? Call 911.'));

// ---------- Pulling away or refusing ----------
const pullaway=()=>page(
 hero('PULLING AWAY OR REFUSING','Hungry, but won’t eat?','Rooting one minute, pulling away the next. What’s getting in the way?',
  `${vh('First, does he still seem hungry?')}${fig2([[N+'ryb-away-n.jpg','Calm, looking away','He may be full or need a breather.'],[F+'poop-strain.jpg','Upset, still hungry','Something may be making it hard to eat.']])}`)
 +sec(`<h2>Still hungry? When does he pull away?</h2><p class="lead">What happens just before he stops can give you a clue.</p>
   ${tabs('pa',[
     ['Before',`<h3>Maybe he’s too upset to start.</h3><p class="lead2">Crying is a late hunger cue. It’s hard to eat mid-cry.</p>${rows([['heart','Calm him first.','Hold him close, sway and shush.'],['clock','Catch those early cues.','Rooting or hands to mouth? Offer milk.']])}`],
     ['At first',`<h3>Maybe the flow isn’t quite right.</h3>${rows([['drop','At the breast','Express a few drops first. If milk sprays, try leaning back.'],['bottle','With a bottle','Check the nipple flow and give him time to latch.']])}`],
     ['Mid-feed',`<h3>Maybe he needs a breather.</h3>${rows([['pause','Pause the feed.','Hold him upright and give him a chance to burp.'],['redo','Still hungry?','Offer again without pushing him to finish.']])}`]])}`)
 +sec(`<h2>What if it’s not the milk flow?</h2>${rows([['nose','A little stuffy?','Try saline drops and gentle suction before feeding.'],['tummy','Arching or squirming?','His tummy may be bothering him.']])}${lnk('Gas or reflux?','gas')}`)
 +callout('heart','Getting frustrated? Take a breather.','Pause when he gets upset. Try again once he’s calm.')
 +help('Every feed a struggle? Ask for feeding support.','Fewer wet diapers or too sleepy to eat? Get medical care now.','Can’t wake him? Call 911.'));

// ---------- Bottle refusal ----------
const bottlerefuse=()=>page(
 hero('BOTTLE REFUSAL','Not a fan of the bottle yet?','A new shape, a new flow, a new feeling.',
  fig2([[N+'tu-nurse.jpg','What he knows','Nursing feels familiar.'],[F+'newborn-bottle.jpg','What’s new','A bottle takes practice.']]),
  '<b>It’s a new skill, not a rejection.</b>')
 +sec(`<h2>So, how do you help him get used to it?</h2>
   ${prows([[F+'nobottle-other.jpg','Someone else’s turn.','Let someone else offer it while you step away.'],[N+'hungry-root.png','Catch him early.','Try at the first hunger cues, before he’s upset.'],[F+'distracted-bottle.jpg','Let him get acquainted.','Brush the nipple against his lips and wait for him to open.']])}
   ${tip('<b>Getting upset?</b> Stop and try another time. Never force it.')}`)
 +yellow('Still not taking it?','Before buying another bottle, try a different nipple flow or feeding position.',lnk('Find the right nipple flow','nipples'))
 +help('Can’t get him to take a bottle when he needs one? Ask for feeding support.','Refusing milk altogether or fewer wet diapers? Get medical care now.'));

// ---------- Worried about weight gain ----------
const curve=(up)=>`<svg viewBox="0 0 140 84" aria-hidden="true"><g stroke="#ece6e0"><path d="M6 18H134M6 38H134M6 58H134M6 78H134"/></g><path d="M6 76Q70 44 134 8M6 84Q70 58 134 26" fill="none" stroke="#d8d0c8" stroke-dasharray="3 3"/>${up?'<path d="M6 78Q70 50 134 16" fill="none" stroke="#3b5a92" stroke-width="3" stroke-linecap="round"/>':'<path d="M6 62Q40 40 75 39T134 39" fill="none" stroke="#883b5e" stroke-width="3" stroke-linecap="round"/>'}</svg>`;
const weight=()=>page(
 hero('WORRIED ABOUT WEIGHT GAIN','Watching every ounce?','Of course you are, after all the work you put into feeding him.',
  `${vh('Being small isn’t the same as growing slowly.')}<div class="curve2"><figure class="ok">${curve(true)}<b>Growing steadily</b><small>Following his own curve.</small></figure><figure class="no">${curve(false)}<b>Slowing down</b><small>Worth a closer look with his pediatrician.</small></figure></div>
   <p class="vnote">Born early? His growth chart and goals may look different.</p>`,
  'It’s how his weight changes over time that matters.')
 +sec(`<h2>But what if he eats all the time?</h2><p class="lead">Sometimes he needs a little help getting more from each feed.</p>
   ${tiles3([['drop','More milk','Latch help or extra milk.'],['bottle','Easier feeds','Help if drinking wears him out.'],['plus','Extra calories','Some babies need fortified milk.']])}
   ${tip('Only change how his milk is mixed if his care team tells you to.')}`)
 +sec(`<h2>How will you know the plan is working?</h2><p class="lead">Leave his next checkup with a plan for:</p>
   ${tiles3([['chart','His growth','How much to gain.'],['clock','His feeds','How much, how often.'],['cal','Weigh-ins','When to check again.']])}
   ${tip('Not meeting his feed goals? Tell his care team rather than pushing him to finish.')}`)
 +help('Worried? Call his pediatrician, even between checkups.','Fewer wet diapers or too sleepy to eat? Get medical care now.'));

// ---------- Topping up with formula ----------
const topup=()=>page(
 hero('TOPPING UP WITH FORMULA','A little extra milk.','If nursing alone isn’t quite enough, a little formula can help fill the gap.',
  `${vh('So, what does a feed look like now?')}${strip3([[N+'tu-nurse.jpg','1. Nurse','Offer both breasts.'],[N+'tu-bottle.jpg','2. Top up','Offer extra milk.'],[N+'tu-full.jpg','3. All done','Follow his fullness cues.']])}`)
 +sec(`<h2>But how much extra does he need?</h2><div class="side"><img src="${F}bm-bottle2.jpg" alt=""><p>It depends on how much he gets at the breast. Ask his pediatrician for a starting amount.</p></div>
   ${tip('Follow any feeding plan you’re given, without pushing him to finish.')}`)
 +sec(`<h2>And what about your milk supply?</h2>${pairn(['Want to keep it up?','Pump when a top-up replaces milk he would have taken at the breast.'],['Happy doing both?','You don’t have to aim for nursing only.'])}${lnk('A pump session, start to finish','pumpdeck')}`)
 +yellow('Will he get used to the bottle instead?','A slow-flow nipple and little pauses help keep bottle feeds at his pace.')
 +callout('heart','Will we always feed this way?','As nursing picks up, he may need less extra milk. Check with his pediatrician before cutting back. And if doing both works for you? Keep going.')
 +help('Fewer wet diapers, very sleepy or feeding poorly?','Get medical care promptly.'));

// ---------- Clogged duct ----------
const duct=`<svg viewBox="0 0 320 104" class="duct" aria-hidden="true"><rect width="320" height="104" rx="12" fill="#fff"/><path d="M18 42H302M18 66H302" stroke="#e3aab6" stroke-width="4" stroke-linecap="round"/><ellipse cx="160" cy="32" rx="48" ry="20" fill="#f4cbd3"/><ellipse cx="160" cy="76" rx="48" ry="20" fill="#f4cbd3"/><path d="M30 54H288M280 48l8 6-8 6" fill="none" stroke="#883b5e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><g font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#883b5e" text-anchor="middle"><text x="160" y="16">Swollen tissue</text><text x="60" y="96">Milk flow</text></g></svg>`;
const clog=()=>page(
 hero('CLOGGED DUCT','A tender lump? Let’s calm it down.','That sore spot may be swelling that makes it harder for milk to flow.',
  `${duct}${pair2(['Clogged duct','Tender, firm spot. You feel fine otherwise.'],['Possible mastitis','Hot, painful breast, sometimes fever or chills.'])}`)
 +sec(`<h2>So, how do you get that lump to settle?</h2><p class="lead">Think soothing, not squeezing.</p>
   ${rows([['snow','Ice, not heat.','A wrapped cold pack for 10–20 minutes.'],['hand','A gentle touch.','Light strokes toward your armpit. Skip deep massage.'],['drop','Your usual feeds.','No extra pumping to clear the lump.'],['plus','Pain relief.','Ask about ibuprofen if it’s safe for you.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Feeling better, but it keeps coming back?',p:'A lactation consultant can check your supply, pumping routine and flange fit. Ask about sunflower lecithin, too.'})
 +help('Not improving within a day or two? Get it checked.','Fever, chills, or redness or pain getting worse? Call your doctor today.'));

// ---------- Too much milk ----------
const cycle=`<svg viewBox="0 0 300 76" class="cyc" aria-hidden="true"><rect x="2" y="8" width="118" height="60" rx="14" fill="#fff"/><rect x="180" y="8" width="118" height="60" rx="14" fill="#fff"/><path d="M130 38H170M162 31l8 7-8 7" fill="none" stroke="#883b5e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><g font-family="Inter,sans-serif" font-size="13" font-weight="650" fill="#883b5e" text-anchor="middle"><text x="61" y="35">More milk</text><text x="61" y="52">removed</text><text x="239" y="35">More milk</text><text x="239" y="52">made</text></g></svg>`;
const toomuch=()=>page(
 hero('TOO MUCH MILK','More milk than he needs?','More milk isn’t always an easier feed.',
  pairn(['For you','Painfully full, sore or leaking.'],['For him','Gulping, coughing or pulling off.']))
 +sec(`<h2>Why is your body making so much?</h2><p class="lead">Your body makes milk in response to how much you remove.</p><div class="cycw">${cycle}</div><p class="lead2">Extra pumping can keep that cycle going.</p>`)
 +sec(`<h2>So, how can you slow things down for him?</h2>
   ${prows([[F+'hold-laidback2.jpg','Lean back.','Gravity can help slow the flow.'],[N+'sp-cloth.png','Give him a breather.','If milk sprays, catch it in a cloth, then offer again.']])}
   ${tip('Let him finish the first side. Offer the other if he’s still hungry.')}`)
 +sec(`<h2>And what about that uncomfortable fullness?</h2>${rows([['snow','Ice between feeds.','A wrapped cold pack can ease fullness.'],['drop','Just enough for relief.','Express a little milk rather than a whole extra session.']])}
   ${tip('Pumping for every feed? Shorten sessions slowly, with guidance.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'How do you bring your supply down?',p:'A lactation consultant can help you lower it gradually.'})
 +help('Hot, painful breast with fever or chills?','Call your doctor today.'));

return {poop, allergy, pullaway, bottlerefuse, weight, topup, clog, toomuch};
})();
