// Newborn subpages, fourth set (Dec 19): The latch, up close · Nursing positions · How long feeds take.
// From Yarden's "feeding page updates" zip, built with the same kit as feed-subs*.js. Facts: AAP HealthyChildren
// (Ensuring Proper Latch-On; How Often to Breastfeed; safe sleep), KidsHealth (feed length), keeping the old pages' details.
window.FDX_SUBS4 = (function(){
const H=window.FDX_SUBS._h, {I,rows,lnk,sec,hero,card,page,tiles3}=H, F='assets/feeding/', N='assets/feeding_new/', G='assets/feeding/fw/g/';
const tip=t=>`<p class="tip">${t}</p>`;
const help=(...l)=>sec(`<h2>When to get help</h2><p class="urgent2">${l.map(x=>`<span>${x}</span>`).join('')}</p>`);
const pair2=(a,b)=>`<div class="pair2"><div class="ok"><b>${a[0]}</b><span>${a[1]}</span></div><div class="no"><b>${b[0]}</b><span>${b[1]}</span></div></div>`;
const strip3=l=>`<div class="strip three">${l.map(([src,t,sub])=>`<figure><img src="${src}" alt=""><figcaption>${t}<small>${sub}</small></figcaption></figure>`).join('')}</div>`;
const fig2=l=>`<div class="cmp2">${l.map(([src,b,s])=>`<figure><img src="${src}" alt=""><b>${b}</b><small>${s}</small></figure>`).join('')}</div>`;
const num=n=>`<span class="num">${n}</span>`;
const w1='<svg viewBox="0 0 120 30" class="mw"><path d="M3 15 q5 -12 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0" fill="none" stroke="#883b5e" stroke-width="2.4" stroke-linecap="round"/></svg>';
const w2='<svg viewBox="0 0 120 30" class="mw"><path d="M3 8 Q10 28 20 22 L30 22 Q40 28 48 6 Q56 28 66 22 L76 22 Q86 28 94 6 Q102 28 112 22" fill="none" stroke="#883b5e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// C-hold, line style in Feeding ink
const chold=`<svg viewBox="0 0 300 130" class="chold" aria-hidden="true"><circle cx="160" cy="65" r="54" fill="#f6d9e3"/><circle cx="160" cy="65" r="22" fill="#eab8c6"/><circle cx="160" cy="65" r="7" fill="#c98599"/><path d="M118 22Q88 65 118 108" fill="none" stroke="#883b5e" stroke-width="8" stroke-linecap="round"/><g font-family="Inter,sans-serif" font-size="11.5" font-weight="650" fill="#883b5e"><text x="8" y="61">Your fingers,</text><text x="8" y="76">well back</text><text x="224" y="61">The darker</text><text x="224" y="76">area</text></g><path d="M76 66h18M220 66h-34" stroke="#883b5e" stroke-width="1.3" stroke-linecap="round"/></svg>`;

const latch=()=>page(
 hero('THE LATCH, UP CLOSE','Let’s get that latch comfortable.','A few little adjustments can make nursing more comfortable for both of you.',
  pair2(['A deep latch','Lips flipped out, round cheeks, soft swallows.'],['A shallow latch','Lips tucked in, dimpled cheeks, clicking.']),
  'Deep sucks, swallows and no pain? Keep going.')
 +sec(`<h2>${num(1)}First, support your breast.</h2><div class="cycw cw2">${chold}</div><p class="lead2">Make a C with your hand, fingers well back from the darker area.</p>`)
 +sec(`<h2>${num(2)}Line him up, then wait.</h2><p class="lead">A little opening isn’t enough yet. Wait for the big yawn.</p>
   ${strip3([[G+'latch-line.jpg?v=2','Nose to nipple','Hand on his shoulders.'],[G+'latch-wide.jpg?v=2','Open wide','Brush his top lip.'],[G+'latch-in.jpg?v=2','Chin first','Bring him in close.']])}
   ${tip('Support his shoulders, not his head, so he can tip his head back.')}`)
 +sec(`<h2>${num(3)}How does that feel?</h2>${pair2(['A gentle tug','Usually okay.'],['Pinching or pain','Break the seal with a clean finger and try again.'])}${lnk('Try another nursing position','nholds')}`)
 +help('Still pinching, or not latching?','A lactation consultant can watch a feed, and may suggest a nipple shield if it’s right for you.'));

const nholds=()=>page(
 hero('NURSING POSITIONS','There isn’t one right way to hold him.','Close, comfy and latched well? That’s the right hold.',
  `<div class="heroimg"><img src="${F}hold-cradle.jpg" alt="" style="object-position:50% 40%"></div>`)
 +sec(`<h2>Still getting the hang of nursing?</h2>${fig2([[F+'hold-cradle2.jpg','Cradle','His head rests in the bend of your arm.'],[F+'hold-crosscradle.jpg','Cross-cradle','Your other hand guides his head. Handy while learning.']])}`)
 +sec(`<h2>Want to take the weight off your arms?</h2>${fig2([[F+'hold-laidback2.jpg','Laid-back','Lean back, with him tummy-down on you.'],[F+'hold-sidelying.jpg','Side-lying','Lie facing each other.']])}
   ${rows([['moon','Getting sleepy?','Move him to his own firm, flat bed, on his back.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Whatever hold you choose…',p:'Keep his ear, shoulder and hip in a line, his nose clear and his body close to yours.'})
 +sec(`<h2>Still sore with every hold?</h2><p class="lead">It might be his latch rather than the position.</p>${lnk('The latch, up close','latchdeck')}`));

const flnurse=()=>page(
 hero('HOW LONG FEEDS TAKE','Will this feed ever end?','Long feeds are common early on. As he gets better at nursing, they often get shorter.',
  `<div class="stat3"><div><small>First weeks</small><strong>20–45 min</strong><span>a feed</span></div><div><small>2–3 months</small><strong>10–20 min</strong><span>a feed</span></div><div><small>4 months+</small><strong>5–10 min</strong><span>a side</span></div></div>`,
  'Examples, not a timer. His cues matter more than the clock.')
 +sec(`<h2>Is he drinking or just sucking?</h2><div class="duo"><div class="db">${w2}<b>Deep sucks &amp; swallows</b><span>Milk is flowing.</span></div><div class="db">${w1}<b>Quick, fluttery sucks</b><span>Resting or comfort sucking.</span></div></div>`)
 +sec(`<h2>What if the swallowing slows?</h2>${rows([['hand','Try a gentle squeeze.','Pressing on your breast helps milk flow again.'],['redo','Then switch sides.','The other breast gives him a fresh flow.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'A short feed can be a good feed.',p:'Wet diapers and steady weight gain tell you more than minutes alone.'})
 +help('Most feeds over 45 minutes, painful, or he’s still hungry after?','Ask a lactation consultant or his pediatrician.'));

return {latch, nholds, flnurse};
})();
