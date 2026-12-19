// "A pump session, start to finish" in the Feeding card kit (Dec 18). Yarden's mock, the old pumping page's must-keeps
// (sides can differ, a pump can't measure supply, when / how often to pump) folded in. ep = exclusively pumping.
window.FDX_pumpWalk=function(ep){
const H=window.FDX_SUBS._h, {I,rows,strip,lnk,sec,card,tiles3}=H, F='assets/feeding/', N='assets/feeding_new/';
const S='viewBox="0 0 24 24" fill="none" stroke="#883b5e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
Object.assign(I,{
  hand:`<svg ${S}><path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V5a1.5 1.5 0 0 1 3 0v6M14 11V6.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-.5a5.5 5.5 0 0 1-4.6-2.5L4 14.6a1.5 1.5 0 0 1 2.4-1.8L8 14.5"/></svg>`,
  photo:`<svg ${S}><rect x="3" y="5" width="18" height="14" rx="2.5" fill="#fdeef2"/><circle cx="12" cy="11" r="2.5"/><path d="M7.5 17a4.5 4.5 0 0 1 9 0"/></svg>`,
  sides:`<svg ${S}><path d="M7 16a4 4 0 1 1 0-.1M17 16a3 3 0 1 1 0-.1" fill="#e7effc"/><path d="M7 4v4M17 6v4"/></svg>`
});
const num=n=>`<span class="num">${n}</span>`;
const pw=(d)=>`<svg viewBox="0 0 120 30" class="mw"><path d="${d}" fill="none" stroke="#883b5e" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const quick=pw('M3 15 q3 -11 6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0');
const slow=pw('M3 15 Q16 -4 30 15 T57 15 T84 15 T111 15');
const flow=`<svg viewBox="0 0 300 96" class="pflow" aria-hidden="true"><path d="M10 82 C25 82 30 22 52 22 C75 22 85 65 110 69 C135 72 140 37 160 37 C185 37 195 73 220 75 C245 77 250 60 266 60 Q280 60 290 84 L290 88 L10 88Z" fill="#fdeef2"/><path d="M10 82 C25 82 30 22 52 22 C75 22 85 65 110 69 C135 72 140 37 160 37 C185 37 195 73 220 75 C245 77 250 60 266 60 Q280 60 290 84" fill="none" stroke="#883b5e" stroke-width="2.5" stroke-linecap="round"/><g font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#883b5e" text-anchor="middle"><text x="52" y="13">Letdown</text><text x="160" y="28">Another letdown</text></g></svg>`;

const hero=`<section class="hero"><div class="herocopy"><div class="eyebrow">A PUMP SESSION, START TO FINISH</div><h1>Just you and the pump.</h1><p>Let’s get some milk, one step at a time.</p></div>
<div class="heroimg"><img src="${N}pump-hero2.jpg" alt="" style="object-position:50% 30%"></div>${window.FDX_SPARK}</section>`;

const step1=sec(`<h2>${num(1)}Let’s get everything ready.</h2><p class="lead">Wash your hands and put together your clean pump parts.</p>
${strip([[F+'pump-1.jpg','Clean hands'],[N+'pump-flat.png','Clean parts'],[N+'pump-snack.jpg','Something for you']],'three')}`);

const step2=sec(`<h2>${num(2)}Now, let’s get those flanges on.</h2><p class="lead">Center your nipple in the tunnel.</p>
<div class="wide"><img src="${F}pump-2.jpg" alt="" style="object-position:50% 50%;aspect-ratio:16/10;height:auto"></div>
<div class="pair2"><div class="ok"><b>Just right</b><span>Your nipple moves freely.</span></div><div class="no"><b>Not quite right</b><span>Rubbing, pinching or pain.</span></div></div>
<p class="tip">Each side may need a different size.</p>
${lnk('Find your flange size','size')}`);

const step3=sec(`<h2>${num(3)}Ready? Start with gentle suction.</h2><p class="lead">Many electric pumps have two modes.</p>
<div class="duo"><div class="db">${quick}<b>First, stimulation</b><span>Quick, light pulls get milk flowing.</span></div><div class="db">${slow}<b>Then, expression</b><span>Slower pulls once it’s flowing.</span></div></div>
${rows([['heart','How high should the suction go?','Only as high as feels comfortable. Stronger isn’t better.']])}`);

const trick=sec(`<div class="eyebrow">A LITTLE TRICK</div><h2>Still waiting for those first drops?</h2><p class="lead">Milk can take a few minutes to start flowing.</p>
${tiles3([['hand','Gentle massage',''],['sun','A little warmth',''],['photo','A photo of him','']])}`,'yellow');

const step4=sec(`<h2>${num(4)}There it is. You’ve got milk!</h2><p class="lead">It may spray, drip, slow down, then pick up again.</p>${flow}
<div class="dur"><div><small>How long?</small><strong>15–20 min</strong></div><p>A typical session, pumping both sides at once.</p></div>`);

const notice=sec(`<h2>A few things you might notice.</h2>
${rows([['drop','Milk slowing down?','Switch back to stimulation mode for another letdown.'],['sides','One side making more?','That’s common. Most people have a busier side.'],['pause','Pumping hurts?','Lower the suction and check your flange fit.']])}`);

const step5=sec(`<h2>${num(5)}So, when can you stop?</h2><p class="lead">${ep?'Look for these clues.':'Pumping to replace a feed? Look for these clues.'}</p>
${tiles3([['drop','The flow slows to drops',''],['heart','Your breasts feel softer','']]).replace('class="itiles"','class="itiles two"')}
<p class="tip">Turn off the pump before gently taking the flanges off.</p>`);

const gtk=card({tint:'gtk',eyebrow:'Good to know',spot:'drop',h:'Not much in the bottle?',p:ep?'Some sessions are smaller, especially early on. A pump can’t measure your supply.':'Even drops count in the first days, and less is normal if you just nursed. A pump can’t measure your supply.',flinks:[['How much should I be pumping?','amount']]});

const made=sec(`<h2>Look what you made.</h2><div class="wide"><img src="${F}bm-bottle2.jpg" alt="" style="object-position:50% 50%"></div>
<p class="lead2">Using it soon or saving it for later?</p>${lnk('Get his bottle ready','ready')}${lnk('Store your milk safely','store')}`);

const parts=sec(`<h2>One last thing. Those pump parts.</h2><p class="lead">Wash the parts that touch milk after each use, then let them air-dry.</p>${lnk('What to wash and when to sanitize','clean')}`);

const when=ep?`<div class="callout">${I.clock}<div><b>So, when’s the next session?</b><span>8–12 times a day at first, nights too. That tells your body how much milk to make.</span>${lnk('Pumping for every feed','ep')}</div></div>`
 :`<div class="callout">${I.clock}<div><b>So, when’s the next session?</b><span>Around when someone else gives him a bottle. Latch trouble? Start early.</span></div></div>`;

const help=sec(`<h2>Pumping not going smoothly?</h2><p class="lead">Sore nipples, low output or a painful lump?</p>${lnk('Here’s what helps','challenges')}
<p class="urgent2"><span>A hot, painful breast with fever or flu-like symptoms?</span><span>Get medical advice today.</span></p>`);

return `<div class="fdx fw">${hero}${step1}${step2}${step3}${trick}${step4}${notice}${step5}${gtk}${made}${parts}${when}${help}</div>`;
};
