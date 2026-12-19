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

const nholds=()=>page(
 hero('NURSING POSITIONS','There isn’t one right way to hold him.','Any hold works when these three are true.',
  tiles3([['heart','Tummy to you',''],['people','Head and body in line',''],['sofa','You’re comfy, too','']]))
 +sec(`<h2>Start with one of these.</h2>${fig2([[F+'hold-cradle2.jpg','Cradle','His head rests in the bend of your arm.'],[F+'hold-crosscradle.jpg','Cross-cradle','Your other hand guides his head. Handy while learning.']])}`)
 +sec(`<h2>Want to take the weight off your arms?</h2>${fig2([[F+'hold-laidback2.jpg','Laid-back','Lean back, with him tummy-down on you.'],[F+'hold-sidelying.jpg','Side-lying','Lie facing each other, tummy to tummy.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'moon',h:'Getting sleepy?',p:'When you’re done, move him to his own firm, flat sleep space, on his back.'})
 +sec(`<h2>Still sore with every hold?</h2><p class="lead">It might be his latch rather than the position.</p>${lnk('When feeding hurts','hurts')}`));

const flnurse=()=>page(
 hero('HOW LONG FEEDS TAKE','Will this feed ever end?','Long feeds are common early on. Most babies get quicker as they grow.',
  `<div class="stat3"><div><small>First weeks</small><strong>20–45 min</strong><span>is common</span></div><div><small>2–3 months</small><strong>10–20 min</strong><span>is common</span></div><div><small>4 months+</small><strong>5–10 min</strong><span>a side</span></div></div>`,
  'Rough ranges, not targets. Follow his cues, not the clock.')
 +sec(`<h2>How can you tell he’s actually drinking?</h2><div class="duo"><div class="db">${w2}<b>Deep sucks &amp; swallows</b><span>Milk is flowing.</span></div><div class="db">${w1}<b>Quick, fluttery sucks</b><span>Resting or comfort sucking.</span></div></div>`)
 +sec(`<h2>Swallowing slowed down?</h2>${rows([['hand','Try a gentle squeeze.','Pressing on your breast helps milk flow again.'],['redo','Then switch sides.','The other breast gives him a fresh flow.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'A short feed can be a good feed.',p:'Wet diapers and steady weight gain tell you more than minutes alone.'})
 +help('Most feeds over 45 minutes, painful, or he’s still hungry after?','Ask a lactation consultant or his pediatrician.'));

return {nholds, flnurse};
})();
