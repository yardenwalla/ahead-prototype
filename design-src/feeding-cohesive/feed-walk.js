// "A feed, start to finish" in the Feeding card kit (mock, v3). Yarden's Dec 18 copy + design notes; photos from the live page.
window.FDX_feedWalk=function(){
const G='assets/feeding/fw/g/';
const card=window.FDX_card;
const ico=k=>{const h=card({h:'x',combo:[k,'a','b']});const m=h.match(/<svg[\s\S]*?<\/svg>/);return m?m[0]:''};
const num=n=>`<span class="num">${n}</span>`;
// Photo strip with one line under each photo (single text hierarchy).
const strip=(l,cls)=>`<div class="strip ${cls}">${l.map(([src,t,pos])=>`<figure><img src="${src}" alt="" style="${pos?'object-position:'+pos:''}"><figcaption>${t}</figcaption></figure>`).join('')}</div>`;
const lnk=(t,k)=>window.FDX_link([t,k]);
const sec=(inner,cls='')=>`<section class="card fwc ${cls}">${inner}</section>`;

const hero=`<section class="hero"><div class="herocopy"><div class="eyebrow">A FEED, START TO FINISH</div><h1>He’s hungry. Now what?</h1><p>Let’s go through a feed together.</p></div>
<div class="heroimg"><img src="assets/feeding_new/fw-hero.jpg" alt=""></div>${window.FDX_SPARK}</section>`;

const cues=sec(`<h2>${num(1)}First, how do you know he’s hungry?</h2><p class="lead">He’ll give you little clues before he starts crying.</p>
${strip([[G+'hungry-root.jpg','Turning to look'],[G+'cue-hands.jpg?v=2','Sucking his hands'],[G+'cue-lips.jpg?v=2','Smacking his lips']],'three')}
<p class="tip"><b>Already crying?</b> Settle him before trying to latch.</p>`);

const step2=sec(`<h2>${num(2)}He’s ready. Let’s get set up.</h2><p class="lead">Bring him up to you, rather than leaning down to him.</p>
<div class="wide"><img src="${G}hold-cradle2.jpg" alt="" style="object-position:50% 40%"><span class="pin" style="right:3%;top:19%">Shoulders supported</span><span class="pin" style="right:4%;top:40%">Head and body in line</span><span class="pin" style="right:4%;bottom:8%">Tummy to you</span></div>
${lnk('Other nursing positions','nholds')}`);

const step3=sec(`<h2>${num(3)}Now, let’s get him latched.</h2><p class="lead">Wait for his mouth to open wide, then bring him in.</p>
${strip([[G+'latch-line.jpg?v=2','Nose to nipple'],[G+'latch-wide.jpg?v=2','Wait for a wide mouth'],[G+'latch-in.jpg?v=2','Bring him in, chin first']],'three')}
<div class="gbreast"><b>Need to guide your breast?</b><div><svg viewBox="0 0 120 112" aria-hidden="true"><circle cx="72" cy="56" r="44" fill="#fdeef2" stroke="#883b5e" stroke-width="2"/><circle cx="72" cy="56" r="16" fill="#f3cfdb"/><circle cx="72" cy="56" r="5.5" fill="#c98599"/><rect x="2" y="10" width="24" height="94" rx="12" fill="#fff" stroke="#883b5e" stroke-width="2"/><rect x="10" y="78" width="80" height="13" rx="6.5" fill="#fff" stroke="#883b5e" stroke-width="2"/><rect x="10" y="92" width="72" height="13" rx="6.5" fill="#fff" stroke="#883b5e" stroke-width="2"/><rect x="10" y="17" width="70" height="14" rx="7" fill="#fff" stroke="#883b5e" stroke-width="2"/></svg><span>Place your thumb above your nipple and your fingers below, keeping them back from the areola so he has room to latch.</span></div></div>
<div class="pair2"><div class="ok"><b>Looks good</b><span>Lips flipped out, round cheeks.</span></div><div class="no"><b>Try again</b><span>Lips tucked in, dimpled cheeks, clicking.</span></div></div>
${window.FDX_SUBS._h.rows([['heart','How does that feel?','A gentle tug is normal. Pinching or pain? Break the seal with a clean finger and try again.']])}
`);

const wave='<svg viewBox="0 0 300 78" class="wave2" aria-hidden="true"><path d="M10 15 Q25 60 40 30 L58 30 Q73 60 88 15 L105 15 Q120 60 135 30 L153 30 Q168 60 183 15 L200 15 Q215 60 230 30 L248 30 Q263 60 280 15" fill="none" stroke="#883b5e" stroke-width="3" stroke-linecap="round"/><g><path d="M49 40 v8" stroke="#c98ba7" stroke-width="1.5"/><text x="49" y="64" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#883b5e">swallow</text></g><g><path d="M144 40 v8" stroke="#c98ba7" stroke-width="1.5"/><text x="144" y="64" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#883b5e">swallow</text></g><g><path d="M239 40 v8" stroke="#c98ba7" stroke-width="1.5"/><text x="239" y="64" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#883b5e">swallow</text></g></svg>';
const step4=sec(`<h2>${num(4)}There it is. He’s drinking.</h2><p class="lead">Look for deep sucks and little pauses to swallow.</p>${wave}
<div class="dur"><div><small>Still going?</small><strong>20–45 min</strong></div><p>Some newborn feeds take this long. He’ll often get quicker as he grows.</p></div>
${lnk('How long should a feed take?','flnurse')}`);

const notice=sec(`<h2>A few things that might happen mid-feed.</h2>
${window.FDX_SUBS._h.rows([['drop','Slowing down?','Gently compress your breast to help milk flow.'],['pause','Pulling off or coughing?','Pause and let him settle. Milk may be flowing fast.'],['cloth','Other side leaking?','Grab a burp cloth.']])}`);

const burp=sec(`<h2>Time for a little burp?</h2><p class="lead">Try one between breasts or if he seems uncomfortable.</p>
${strip([[G+'nb-burp.jpg','On your shoulder'],[G+'burp-sitting.jpg','Sitting up'],[G+'burp-tummy.jpg','Across your lap']],'three')}
<p class="tip">Support his head and neck, then pat gently.</p><p class="tip2">No burp? That’s okay.</p>
${window.FDX_SUBS._h.rows([['heart','Ready for seconds?','Offer the other breast. He doesn’t have to take both.']])}`,'yellow');

const step5=sec(`<h2>${num(5)}Hello, milk-drunk baby.</h2>
<div class="wide"><img src="${G}full-relax2.jpg?v=2" alt="" style="object-position:50% 35%"><span class="pin" style="left:5%;bottom:32%">Relaxed body</span><span class="pin" style="right:5%;bottom:10%">Open hands</span></div>
<p class="lead2">When he’s full, he may let go or turn away.</p>
${lnk('Dozing off before he’s finished? Here’s what helps','wake')}`);

const next=`<div class="callout"><svg viewBox="0 0 24 24" fill="none" stroke="#883b5e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13l-3-3M20 15H7l3 3"/></svg><div><b>Next feed, switch it up.</b><span>Start with the breast he took second, or the one he didn’t take.</span></div></div>`;

const help=sec(`<h2>Feeding not going smoothly?</h2><p class="lead">Sore nipples? Sleepy baby? Endless feeds?</p>
${lnk('Here’s what helps','challenges')}
<p class="urgent2"><span class="uh">Too sleepy to feed or unusually hard to wake? Get urgent medical care.</span><span>Can’t wake him? Call 911.</span></p>`);

return `<div class="fdx fw">${hero}${cues}${step2}${step3}${step4}${notice}${burp}${step5}${next}${help}</div>`;
};
