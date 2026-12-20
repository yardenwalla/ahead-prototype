// Newborn subpages, fifth set (Dec 19): pumping & bottles. Storing milk · Storing formula · Getting pumped milk ready · Cleaning.
// From Yarden's "feeding page updates" zip, built with the same kit. Facts: CDC Breast Milk Storage and Preparation;
// CDC Infant Formula Preparation and Storage; CDC How to Clean, Sanitize, and Store Infant Feeding Items / breast pumps.
window.FDX_SUBS5 = (function(){
const H=window.FDX_SUBS._h, {I,rows,lnk,sec,hero,card,page}=H, F='assets/feeding/', N='assets/feeding_new/';
const tip=t=>`<p class="tip">${t}</p>`;
const yellow=(h,p)=>sec(`<div class="eyebrow">A LITTLE TRICK</div><h2>${h}</h2><p class="lead">${p}</p>`,'yellow');
const strip3=l=>`<div class="strip three">${l.map(([src,t,sub])=>`<figure><img src="${src}" alt=""><figcaption>${t}<small>${sub}</small></figcaption></figure>`).join('')}</div>`;
const side=(src,t)=>`<div class="side"><img src="${src}" alt=""><p>${t}</p></div>`;

// A sentence picker: one or two rows of chips, one answer per combination.
const pick=(rowsL,ans,def)=>`<div class="spick" data-a="${def[0]}" data-b="${def[1]||0}">${rowsL.map(([lab,opts],r)=>`<p class="splab">${lab}</p><div class="ddays">${opts.map((o,j)=>`<a role="button" tabindex="0" data-sp="${r?'b':'a'}" data-v="${j}" class="${j===(def[r]||0)?'on':''}">${o}</a>`).join('')}</div>`).join('')}
 ${Object.entries(ans).map(([k,[big,line]])=>`<div class="spans" data-ans="${k}"${k===String(def[0])+String(def[1]||0)?'':' hidden'}><strong>${big}</strong><span>${line}</span></div>`).join('')}</div>`;

const store=()=>page(
 hero('STORING BREAST MILK','Can I still use this milk?','You worked hard for those ounces. Let’s check.',
  pick([['My milk is',['Fresh','Thawed','Leftover']],['It’s been',['Out','Fridge','Freezer']]],{
   '00':['Up to 4 hours','At room temperature, 77°F or cooler.'],
   '01':['Up to 4 days','At 40°F or colder, from when you pumped.'],
   '02':['Up to 6 months','That’s best. Up to 12 months is okay.'],
   '10':['1–2 hours','Once it’s at room temperature.'],
   '11':['Up to 24 hours','From when it’s fully thawed.'],
   '12':['Don’t refreeze it','Once it’s thawed, it can’t go back.'],
   '20':['Up to 2 hours','From when he finishes. Then toss it.'],
   '21':['Up to 2 hours','From when he finishes. The fridge doesn’t add time.'],
   '22':['Don’t freeze it','Leftovers can’t be saved for later.']},[0,1]),
  'Born early or in the NICU? Follow his care team’s storage plan.')
 +sec(`<h2>Make tomorrow’s bottles easier.</h2>${rows([['cal','Date every bag.','Use the oldest milk first.'],['drop','Freeze small amounts.','2–4 oz at a time. You can always thaw more.'],['up','Leave a little room.','Milk expands as it freezes.'],['snow','Keep it at the back.','The door gets warmer every time it opens.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'Smells a little like soap?',p:'Natural changes in milk fats can do that. Go by the storage times, not your nose.'})
 +sec(`<h2>Ready to use it?</h2><p class="lead">Thawing, warming and that creamy layer on top.</p>${lnk('Getting pumped milk ready','ready')}`));

const storef=()=>page(
 hero('STORING FORMULA','Can I still use this bottle?','Mixed formula doesn’t keep for long. Here’s how long you’ve got.',
  pick([['This bottle is',['Just mixed','In the fridge','Leftover']]],{
   '00':['Within 2 hours','Not using it yet? Put it straight in the fridge.'],
   '10':['Up to 24 hours','As long as he hasn’t started drinking it.'],
   '20':['Pour it out','Once he starts, use it within an hour.']},[0]),
  'Always follow the instructions on his formula.')
 +sec(`<h2>Less formula down the drain.</h2>${rows([['cal','Date the tin.','Most are good for a month once opened. Check the label.'],['drop','Make smaller bottles.','He can always have more. Leftovers can’t be saved.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'Why can’t leftovers wait?',p:'Once the bottle has touched his mouth, germs can grow in the formula.'}));

const ready=()=>page(
 hero('GETTING PUMPED MILK READY','Time for a bottle?','Whether it’s frozen or from the fridge, here’s what to do.',
  strip3([[N+'rd-thaw.png','Thaw it','In the fridge overnight.'],[N+'rd-warm.png','Warm it','If he likes it warm.'],[N+'rd-swirl.png','Swirl it','Gently, to mix it.']]),
  'Cold or room-temperature milk is fine, too.')
 +sec(`<h2>A few things to keep it safe.</h2>${rows([['clock','In a hurry?','Thaw it in a bowl of lukewarm water instead.'],['pause','Never use the microwave.','It makes hot spots that can burn his mouth.'],['hand','Test a few drops on your wrist.','It should feel warm, not hot.'],['snow','Don’t refreeze thawed milk.','Once fully thawed, use it within 24 hours if refrigerated.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'Once it’s warmed, the clock starts.',p:'Use it within 2 hours. Leftovers, too: 2 hours after he finishes.'})
 +sec(`<h2>How long does it keep?</h2><p class="lead">In the fridge, the freezer or left after a feed.</p>${lnk('Can I still use this milk?','store')}`));

const vh=t=>`<p class="vh5">${t}</p>`;
const tabs=(l)=>`<div class="ddays tabs3">${l.map((x,j)=>`<a role="button" tabindex="0" data-tab="${j}" class="${j?'':'on'}">${x[0]}</a>`).join('')}</div>${l.map((x,j)=>`<div class="tpanel" data-pn="${j}"${j?' hidden':''}>${x[1]}</div>`).join('')}`;
const prows=l=>`<div class="prows">${l.map(([src,b,s])=>`<div><img src="${src}" alt=""><div><b>${b}</b><span>${s}</span></div></div>`).join('')}</div>`;
const clean=()=>page(
 hero('CLEANING','So tiny. So many dishes.','Good news: you don’t need to hand-wash every little piece. Here’s what actually matters.',
  H.tiles3([['hand','Take it apart',''],['drop','Wash it',''],['heart','Sanitize','']]))
 +sec(`<h2>First, take everything apart.</h2>${side(F+'clean-apart.jpg','Bottles, nipples, valves, pump parts: anything milk touches needs cleaning after use.')}`)
 +sec(`<h2>Then, pick your washing method.</h2>${tabs([['By hand',side(N+'cl-wash.png','Hot, soapy water in a separate basin. Rinse and air-dry.')],['Dishwasher',side(N+'cl-dw.png','Use a basket for small parts and a suitable cycle.')],['Bottle washer',side(N+'cl-washer.jpg','Use its wash cycle and follow the machine’s instructions.')]])}`)
 +sec(`<h2>And what about sanitizing?</h2><p class="lead">Do it daily if he’s under 2 months, born early or has a weakened immune system.</p>
   ${vh('You may already be doing it.')}
   ${H.tiles3([['cup','Dishwasher','Heated dry'],['redo','Bottle washer','Sanitize setting'],['clock','Boil or steam','5 minutes']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'drop',h:'What about pump parts?',p:'Wash the parts that touch milk after each use. Tubing usually stays dry. If milk gets inside, follow your pump’s instructions.'}));


// ---- How much milk · Nipples and bottles · Flange size ----
// Amounts: AAP HealthyChildren (How often and how much should your baby eat; Amount and schedule of formula feedings), CDC formula page.
// Flange: Cleveland Clinic, Children's Mercy lactation services, Healthline (measure at the nipple base).
const help=(...l)=>sec(`<h2>When to get help</h2><p class="urgent2">${l.map(x=>`<span>${x}</span>`).join('')}</p>`);
const ladder=(l,now)=>`<div class="stat3 ladder${l.length===2?" two":""}">${l.map(([a,b],j)=>`<div class="${j===now?'now':''}">${j===now?'<em>Now</em>':''}<small>${a}</small><strong>${b}</strong></div>`).join('')}</div>`;
const amount=()=>{
 const f=(typeof profile!=='undefined'&&profile.feed)||'Both', fm=f==='Formula', d=window.FV3&&FV3.days?FV3.days():3;
 const now=fm?(d<=7?0:1):(d<=30?0:1);
 const L=fm?[['First week','About 1–2 oz'],['By 1 month','About 3–4 oz']]:[['First weeks','About 1–2 oz'],['After that','Often 3–4 oz']];
 return page(
 hero('HOW MUCH MILK','How much should go in the bottle?','A starting point, not a target. Let him lead.',ladder(L,now),
  fm?'Approximate. Every 2–3 hours at first, then a little less often.':'Approximate. Breastfed babies often take smaller, more frequent feeds.')
 +sec(`<h2>But what if he leaves some?</h2>${rows([['hand','Watch him, not the bottle.','Relaxed hands, slowing down or turning away can mean he’s full.'],['clock','Still hungry?','Offer a little more if he’s still showing hunger cues.']])}
   ${fm?tip('Most babies take no more than about 32 oz of formula a day. Seems to want more? Ask his pediatrician.'):''}${lnk('How to tell he’s getting enough','enough')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'What if he drinks less than that?',p:'Steady growth and plenty of wet diapers matter more than an exact number.'})
 +help('Fewer wet diapers or refusing feeds? Call his pediatrician.','Too sleepy to feed? Get urgent medical care.'));};

const flow3=`<div class="flow3"><div><b>Too slow</b><span>Working hard, getting frustrated</span><em>Try a faster flow</em></div><div class="ok"><b>Just right</b><span>Calm, steady drinking</span><em>Stay put</em></div><div><b>Too fast</b><span>Gulping, coughing or milk spilling</span><em>Try a slower flow</em></div></div>`;
const nipples=()=>page(
 hero('NIPPLES AND BOTTLES','So many bottles. Which one?','You don’t need a fancy bottle. Start by watching how he drinks.',flow3,
  'Go by his cues, not the age on the box.')
 +sec(`<h2>What about the bottle itself?</h2>${rows([['cup','Wide or narrow?','Either works. Pick one he takes well and that’s easy to clean.'],['drop','Start with a slow-flow nipple.','It’s often easier for a newborn to manage. Watch how he drinks.']])}`)
 +sec(`<h2>Still not loving his bottle?</h2>${rows([['redo','Fussy before the milk comes?','Try a different hold or nipple shape.'],['pause','Fussy once it’s flowing?','The flow may be too fast or too slow.']])}${lnk('He won’t take a bottle','bottlerefuse')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'A level 1 isn’t always a level 1.',p:'Flow varies by brand. Watch him closely after any switch.'})
 +help('Often coughing, choking or struggling to drink? Call his pediatrician.'));

const tun=(nh,areola)=>`<svg viewBox="0 0 96 64" aria-hidden="true"><path d="M2 4 L40 24 H92 M2 60 L40 40 H92" fill="none" stroke="#883b5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>${areola?'<path d="M4 18 Q30 20 50 25 L50 39 Q30 44 4 46 Z" fill="#eab8c6"/>':''}<rect x="4" y="${32-nh/2}" width="${areola?66:58}" height="${nh}" rx="${nh/2}" fill="#f6d9e3" stroke="#c98599" stroke-width="1.5"/></svg>`;
const fit3=`<div class="fit3"><div>${tun(16,0)}<b>Too snug</b><span>Rubbing</span></div><div class="ok">${tun(11,0)}<b>Just right</b><span>Moves freely</span></div><div>${tun(8,1)}<b>Too roomy</b><span>Pulls areola in</span></div></div>`;
const measure=`<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="44" r="34" fill="#f6d9e3"/><circle cx="48" cy="44" r="12" fill="#eab8c6" stroke="#c98599" stroke-width="1.5"/><path d="M33 44H63M36 40l-3 4 3 4M60 40l3 4-3 4" fill="none" stroke="#883b5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 88H76M20 84v4M30 85v3M40 85v3M48 84v4M56 85v3M66 85v3M76 84v4" stroke="#883b5e" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const flange=()=>page(
 hero('FLANGE SIZE','Pumping shouldn’t hurt.','A good fit keeps you comfortable and helps your milk flow.',fit3)
 +sec(`<h2>So, what size should you try?</h2><div class="side"><div class="sideart">${measure}</div><p>Measure across the base of your nipple, not the areola.</p></div>${tip('Check your pump’s sizing guide. The best starting size can vary by brand.')}`)
 +sec(`<h2>How do you know it’s right?</h2>${rows([['hand','Your nipple moves freely.','Not rubbing the sides, with little or no areola pulled in.'],['heart','It feels like a gentle pull.','Pinching or pain means it’s worth trying another size.'],['drop','Milk is flowing well.','Steady sprays or drips while you pump.']])}`)
 +sec(`<h2>Right size, still uncomfortable?</h2>${H.tiles3([['drop','Soft flange','If it rubs'],['up','Wider rim','If it presses'],['redo','Insert','To size down']])}${tip('Try one change at a time, and check it fits your pump.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bra',h:'Your fit may change.',p:'As your body adjusts to pumping, you may need a different size. Check again if it starts to hurt.'})
 +help('Pain or sore, damaged nipples? A lactation consultant can help check your fit.'));

return {store, storef, ready, clean, amount, nipples, flange};
})();
