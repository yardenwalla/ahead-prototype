// Newborn subpages, second set (Dec 18): Spitting up · Feeding hurts · Gas or reflux · Feeding challenges · Pumping & bottles.
// Copy from Yarden's "next five" zip; same pattern and helpers as feed-subs.js. Write with he/his/him; build.py makes pronoun tokens.
window.FDX_SUBS2 = (function(){
const H=window.FDX_SUBS._h, {I,rows,strip,lnk,sec,hero,card,urgent,page}=H, F='assets/feeding/', G='assets/feeding/fw/g/', N='assets/feeding_new/';
const S='viewBox="0 0 24 24" fill="none" stroke="#883b5e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
Object.assign(I,{
  bottle:`<svg ${S}><path d="M9 3h6M10 3v3l-2 3v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V9l-2-3V3"/><path d="M8 13h8"/></svg>`,
  snow:`<svg ${S}><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M10 5l2 2 2-2M10 19l2-2 2 2"/></svg>`,
  pump:`<svg ${S}><path d="M7 4h7a3 3 0 0 1 0 6H7Z"/><path d="M9 10v3a3 3 0 0 0 3 3h0a3 3 0 0 1 3 3v2"/><path d="M16 6.5h3"/></svg>`,
  sparkle:`<svg ${S}><path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6Z"/><path d="M18.5 16v4M16.5 18h4"/></svg>`,
  nipple:`<svg ${S}><path d="M7 20h10M8 20v-5a4 4 0 0 1 8 0v5"/><path d="M10.5 11V8a1.5 1.5 0 0 1 3 0v3"/></svg>`,
  balm:`<svg ${S}><rect x="5" y="10" width="14" height="9" rx="3"/><path d="M7 10V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/></svg>`,
  pad:`<svg ${S}><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>`,
  air:`<svg ${S}><circle cx="8" cy="14" r="3"/><circle cx="15" cy="9" r="2.5"/><circle cx="16.5" cy="16.5" r="1.8"/></svg>`,
  tummy:`<svg ${S}><path d="M4 15c2-6 14-6 16 0"/><path d="M12 10v-3M9 11l-1.5-2.5M15 11l1.5-2.5"/></svg>`,
  poop:`<svg ${S}><path d="M7 18h10a3 3 0 0 0 0-6h-.5a3 3 0 0 0-3-4h-.5a2.5 2.5 0 0 0-5 1 3 3 0 0 0-1 9Z"/></svg>`,
  allergy:`<svg ${S}><circle cx="12" cy="12" r="8"/><path d="M12 8v5M12 16h.01"/></svg>`,
  refuse:`<svg ${S}><path d="M14 6l-6 6 6 6"/></svg>`,
  scale2:`<svg ${S}><path d="M5 19h14M7 19l2-11h6l2 11"/><path d="M12 8V5"/></svg>`,
  plus:`<svg ${S}><path d="M12 6v12M6 12h12"/></svg>`,
  lump:`<svg ${S}><circle cx="12" cy="12" r="8"/><circle cx="14" cy="10" r="2.2" fill="#883b5e" stroke="none"/></svg>`,
  wave:`<svg ${S}><path d="M3 12c2.5-4 5.5-4 8 0s5.5 4 8 0"/></svg>`,
});
const pair2=(a,b)=>`<div class="pair2"><div class="ok"><b>${a[0]}</b><span>${a[1]}</span></div><div class="no"><b>${b[0]}</b><span>${b[1]}</span></div></div>`;
const fig2=l=>`<div class="cmp2">${l.map(([src,b,s])=>`<figure><img src="${src}" alt=""><b>${b}</b><small>${s}</small></figure>`).join('')}</div>`;
const steps=l=>`<div class="irows2">${l.map(([t,s],n)=>`<div class="ir2"><span class="sq t${n%5} n">${n+1}</span><div><b>${t}</b>${s?`<span>${s}</span>`:''}</div></div>`).join('')}</div>`;
const nurse=()=>!window.FV3||!window.FV3.nurse||window.FV3.nurse();

const strip2=l=>`<div class="strip three">${l.map(([src,t,sub])=>`<figure><img src="${src}" alt=""><figcaption>${t}<small>${sub}</small></figcaption></figure>`).join('')}</div>`;

const spitup=()=>page(
 hero('SPITTING UP','Did it all come back up?','It probably looks like more milk than it really is.',
  `<p class="vh">Here’s what a teaspoon of milk looks like.</p>${fig2([[F+'spit-spoon.jpg','Milk in a spoon','Just a teaspoon'],[F+'spit-shirt.jpg','Milk on your shirt','Looks like way more']])}`,
  '<b>Same amount of milk. Really.</b> Spit-up is common because the muscle that keeps milk in his tummy is still developing.')
 +sec(`<h2>So, when should you worry?</h2>${pair2(['Spit-up','Milk dribbles out easily. Usually normal.'],['Forceful vomiting','Milk shoots out with force. Get medical care.'])}<p class="tip">Comfortable, feeding well and gaining weight? Spit-up is usually nothing to worry about.</p>${lnk('Uncomfortable after feeds? See gas or reflux','gas')}`)
 +sec(`<h2>Does he need to eat again?</h2><p class="lead">Follow his cues, not how much came up.</p>${fig2([[F+'spit-happy.jpg','Happy as can be?','Clean him up and carry on.'],[G+'hungry-root.jpg','Still hungry?','Let him settle, then offer more.']])}`)
 +sec(`<h2>A few ways to reduce spit-up.</h2>${strip2([[G+'burp-sitting.jpg','Pause for a burp','During the feed.'],[G+'real-turn.jpg','Let him stop','No need to finish.'],[F+'nb-burp.jpg','Hold him upright','After feeds, while awake.']])}${rows([['moon','What if he spits up in his sleep?','Still put him down flat on his back. It’s the safest way to sleep, even with reflux.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'The burp cloth won’t last forever.',p:'Spit-up often peaks around 4 months. Most babies outgrow it by their first birthday.'})
 +sec(`<h2>When to get help</h2><p class="urgent2"><span>Poor weight gain or frequent discomfort? Call his pediatrician.</span><span>Forceful, green or bloody vomit? Get urgent medical care.</span></p>`));

const hurts=()=>page(
 hero('FEEDING HURTS','A tug is okay. A pinch isn’t.','You don’t have to grit your teeth through every feed.',
  pair2(['Gentle pulling','Brief tenderness that eases.'],['Pinching or pain','Especially if it lasts through the feed.']))
 +sec(`<h2>It might be his latch.</h2><p class="lead">A shallow latch can make nursing painful. Try taking him off and starting again.</p>${steps([['Break the seal','Slip a clean finger into the corner of his mouth.'],['Wait for a big yawn','Brush his upper lip with your nipple.'],['Bring him in close','Chin first, nose clear.']])}${lnk('See what a good latch looks like','latchdeck')}${lnk('Try another nursing position','nholds')}`)
 +sec(`<h2>And while your nipples heal…</h2>${rows([['balm','Nipple balm','Choose one that’s safe for nursing.'],['pad','Soft nursing pads','Protect sore skin from rubbing. Change when damp.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Sometimes it takes a second pair of eyes.',p:'A lactation consultant can watch a feed and spot things that are hard to see yourself.'})
 +sec(`<h2>What if it still hurts?</h2><p class="lead">If feeds keep hurting, reach out for feeding support.</p><p class="urgent2"><span>A hot, painful breast with fever or flu-like symptoms?</span><span>Get medical advice today.</span></p>`));

const gas=()=>page(
 hero('GAS OR REFLUX','Oh, that little tummy.','Squirming or fussing after a feed? Two common culprits are gas and reflux.',
  `<div class="gr"><figure><svg class="tum" viewbox="0 0 140 112"><path d="M22 6v46a48 44 0 0 0 96 0V6" fill="#f6efe9" stroke="#e2d6cc" stroke-width="2"></path><path d="M42 92h52a7 7 0 0 1 0 14H40" fill="none" stroke="#d8c8d1" stroke-linecap="round" stroke-width="11"></path><path d="M64 0v34" stroke="#a5788b" stroke-linecap="round" stroke-width="10"></path><circle cx="72" cy="58" fill="#fff" r="22" stroke="#9b5577" stroke-width="3"></circle><circle cx="80" cy="52" fill="#fff" r="7" stroke="#9b5577" stroke-width="2.4"></circle><circle cx="66" cy="64" fill="#fff" r="5" stroke="#9b5577" stroke-width="2.4"></circle><circle cx="82" cy="68" fill="#fff" r="4" stroke="#9b5577" stroke-width="2.4"></circle><circle cx="52" cy="98" fill="#fff" r="3.2" stroke="#9b5577" stroke-width="1.8"></circle><circle cx="74" cy="100" fill="#fff" r="3.2" stroke="#9b5577" stroke-width="1.8"></circle></svg><b>Gas</b><span>Air moving through his digestive system.</span><small>Burps, toots, legs pulling up.</small></figure><figure><svg class="tum" viewbox="0 0 140 112"><path d="M22 6v46a48 44 0 0 0 96 0V6" fill="#f6efe9" stroke="#e2d6cc" stroke-width="2"></path><path d="M42 92h52a7 7 0 0 1 0 14H40" fill="none" stroke="#d8c8d1" stroke-linecap="round" stroke-width="11"></path><path d="M64 0v34" stroke="#a5788b" stroke-linecap="round" stroke-width="10"></path><circle cx="72" cy="58" fill="#fff" r="22" stroke="#9b5577" stroke-width="3"></circle><path d="M50.5 60a21.5 21.5 0 0 0 43 0z" fill="#efe0a2"></path><circle cx="72" cy="58" fill="none" r="22" stroke="#9b5577" stroke-width="3"></circle><path d="M64 48V8M58 15l6-7 6 7" fill="none" stroke="#c99a2e" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6"></path></svg><b>Reflux</b><span>Milk coming back up from his stomach.</span><small>Spit-up, arching or coughing.</small></figure></div>`,
  'It’s not always easy to tell them apart, but some of the same things can help.')
 +sec(`<h2>Start with his next feed.</h2>${rows([['air','Help him swallow less air.','Check his latch or bottle nipple flow.'],['pause','Give him a little breather.','If he gets fussy, pause for a burp.']])}${lnk('Check how he’s feeding','latch')}`)
 +sec(`<h2>Finished eating? Stay for a cuddle.</h2><div class="wide"><img src="${F}gas-hero.jpg" alt="" style="object-position:50% 40%"></div><p class="lead2">Holding him upright against your chest after a feed may help with reflux.</p>${rows([['moon','And when it’s time to sleep?','Flat on his back, even with reflux. No wedges or inclined sleepers.']])}`)
 +sec(`<h2>Still a little gassy?</h2><p class="lead">Try these between feeds.</p>${strip([[F+'gas-bicycle.jpg','Bicycle legs'],[N+'gas-rub.jpg','Gentle tummy rubs']],'two')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'drop',h:'What about gas drops or gripe water?',p:'Popular, but there’s limited evidence they help. Ask his pediatrician before trying them.'})
 +sec(`<h2>When to get help</h2><p class="urgent2"><span>Often in pain, refusing milk or not gaining well? Call his pediatrician.</span><span>Forceful or green vomit, or a fever of 100.4°F or higher under 3 months? Get urgent medical care.</span></p>`));

const challenges=()=>nurse()?page(
 hero('FEEDING CHALLENGES','Something not quite right?','What are you noticing? Let’s start there.')
 +sec(`<h2>Is it his little tummy?</h2>${rows([['drop','He’s spitting up','','spitup'],['air','He’s gassy or uncomfortable','','gas'],['poop','His poop looks different','','poop'],['allergy','Could it be a milk allergy?','','allergy']])}`)
 +sec(`<h2>Or is feeding itself tricky?</h2>${rows([['refuse','He’s pulling away or refusing milk','','pullaway'],['bottle','He won’t take a bottle','','bottlerefuse'],['scale2','Is he gaining enough weight?','','weight'],['plus','Does he need extra milk or formula?','','topup']])}`)
 +sec(`<h2>And how are you doing?</h2>${rows([['heart','It hurts to feed','','hurts'],['lump','I’ve got a painful lump in my breast','','clog'],['drop','Am I making enough milk?','','enough'],['wave','I’m making too much milk','','toomuch']])}`)
 +sec(`<h2>Some things shouldn’t wait.</h2><div class="urgent3"><p>Get urgent medical care if:</p><ul><li>He’s unusually hard to wake or too sleepy to feed.</li><li>His vomit is green or forceful.</li><li>He has a fever of 100.4°F or higher and is under 3 months.</li></ul><p class="u911">Trouble breathing or can’t wake him? Call 911.</p></div>`)):null;

const bottles=()=>page(
 hero('PUMPING & BOTTLES','From pump to little tummy.','From getting the milk to washing the last bottle, here’s how it all fits together.',
  `<div class="heroimg"><img src="${F}bottles-hero.jpg" alt=""></div>`)
 +sec(`<h2>First, let’s get that milk.</h2>${rows([['pump','Get comfortable pumping','The right fit and suction make a difference.','pumpdeck'],['snow','Not using it right away?','How to store your milk safely.','store']])}`)
 +sec(`<h2>He’s hungry. Let’s get a bottle ready.</h2>${rows([['bottle','Prepare his milk','Cold or warm, depending on what he likes.','ready'],['nipple','Find the right nipple flow','One he can comfortably keep up with.','nipples']])}`)
 +sec(`<h2>Ready for his bottle?</h2><div class="side"><img src="${N}bottle-paced.png" alt=""><p>Just like at the breast, he gets to decide the pace and when he’s had enough.</p></div>${lnk('A bottle feed, start to finish','bottledeck')}`)
 +sec(`<h2>One last thing before you’re done.</h2>${rows([['sparkle','Wash the pump and bottle parts','What to clean and when to sanitize.','clean']])}`)
 +`<div class="callout cl2"><div><b>When you’re ready to pump less.</b><span>You don’t have to stop all at once. Here’s how to gradually cut back.</span>${lnk('How to wean from pumping','wean')}</div></div>`);

return {spitup, hurts, gas, challenges, bottles};
})();
