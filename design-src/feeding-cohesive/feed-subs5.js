// Feeding subpages, fifth set (Dec 22): Ready for solids, First foods, Learning to eat and Family meals.
// Same pieces as the sets before it. Write with he/his/him; other verbs are written as {plural|singular}.
window.FDX_SUBS5 = (function(){
const H=window.FDX_SUBS._h, K=window.FDX_SUBS3._k, K4=window.FDX_SUBS4._k, {I,rows,strip,lnk,sec,hero,card,num,page,tiles3,GOA}=H, {vh,tip,callout,yellow,help,helpH,steps,side,pair2,fig2,strip3,prows}=K, {trio,tabsOn,say,photo,chain,nums,days,nurse,fm,feed}=K4;
const F='assets/feeding/', N='assets/feeding_new/';
const S='viewBox="0 0 24 24" fill="none" stroke="#883b5e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
Object.assign(I,{
  bowl:`<svg ${S}><path d="M4 12h16a8 8 0 0 1-16 0Z"/><path d="M13 9l5-5"/></svg>`,
  spoon:`<svg ${S}><ellipse cx="8.5" cy="8.5" rx="4" ry="5" transform="rotate(-45 8.5 8.5)"/><path d="M12 12l8 8"/></svg>`,
  leaf:`<svg ${S}><path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14Z"/><path d="M5 19 13 11"/></svg>`,
  chair:`<svg ${S}><path d="M8 4v9h8M8 13l-2 7M16 13l2 7M8 9h7"/></svg>`,
  salt:`<svg ${S}><path d="M8 9h8l1 11H7Z"/><path d="M9 9a3 3 0 0 1 6 0M11 6h.01M13 6h.01"/></svg>`,
  squish:`<svg ${S}><path d="M4 8c3 0 5 2 8 2s5-2 8-2M4 17c3 0 5-2 8-2s5 2 8 2"/><path d="M12 10v5"/></svg>`,
  tooth:`<svg ${S}><path d="M7 4c2 0 3 1 5 1s3-1 5-1c3 0 3 4 2 7-1 4-1.5 9-3.5 9-1.5 0-1.5-5-3.5-5s-2 5-3.5 5C6.5 20 6 15 5 11 4 8 4 4 7 4Z"/></svg>`,
  apple:`<svg ${S}><path d="M12 8c-3-2-7-1-7 4 0 4 3 8 5 8 1 0 1-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8 0-5-4-6-7-4Z"/><path d="M12 8c0-2 1-4 3-4"/></svg>`,
  rice:`<svg ${S}><path d="M12 21V9M12 13c-3 0-5-2-5-5 3 0 5 2 5 5ZM12 13c3 0 5-2 5-5-3 0-5 2-5 5ZM12 8c-1.5-1.5-1.5-3.5 0-5 1.5 1.5 1.5 3.5 0 5Z"/></svg>`,
  egg:`<svg ${S}><path d="M12 4c3.5 0 6 5 6 9a6 6 0 0 1-12 0c0-4 2.5-9 6-9Z"/></svg>`,
  loop:`<svg ${S}><path d="M19 12a7 7 0 1 1-2-5M19 4v4h-4"/></svg>`
});
const wide=(src,pos)=>`<div class="wide tight"><img src="${src}" alt="" style="object-position:${pos||'50% 50%'}"></div>`;

const mini=window.FDX_SUBS4._k.mini;

/* ================= Ready for solids ================= */
const ready=()=>page(
 hero('READINESS SIGNS','How do I know he’s ready?','Look for all three together, around 6 months.',
  tabsOn(0,[['Steady head',wide(F+'sign-head.jpg?v=4','50% 25%')+say('Nice and steady.','{S} {hold|holds} his head up on his own and {turn|turns} it without wobbling.')],['Sits upright',wide(F+'sign-sits.jpg?v=4','50% 30%')+say('Sitting tall.','{S} {sit|sits} up with a little support, without slumping to the side.')],['Reaches out',wide(F+'sign-interest.jpg?v=4','50% 25%')+say('Hands on everything.','{S} {reach|reaches} for food and toys and {bring|brings} them to his mouth.')]]))
 +mini('He watches every bite you take.','Staring at your dinner is a great start. On its own, though, it isn’t a sign he’s ready.','face')
 +sec(`<h2>You’ll see the last sign on the spoon.</h2>${side(N+'rs-swallow.jpg','Once he shows all three, offer a tiny taste. If {s} {swallow|swallows} it, {s’s} ready.')}<p class="lead2">Pushed it all back out? That’s a reflex that fades with time. Try again in a week or two.</p>${lnk('Spoon or fingers? See both ways','rfsways')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'There’s no prize for going first.',p:'Solids wait until at least 4 months, and most babies are ready around 6. Born early? Count from his due date and ask his pediatrician.'}));

const milkSolids=()=>page(
 hero('MILK & SOLIDS','Milk isn’t going anywhere yet.','Food starts as a tiny side dish, then slowly takes up more of the day.',
  `${vh('How his menu will grow.')}${strip3([[N+'menu-6.jpg','6 months','A few tastes.'],[N+'menu-9.jpg','9 months','Small meals.'],[N+'menu-12.jpg','12 months','Family meals.']])}`,
  'His milk stays alongside all year.')
 +sec(`<h2>Catch him between hungry and full.</h2>${side(F+'ready-hero.jpg','A very hungry baby wants milk, not a spoon. Offer some first, then a teaspoon or two of food while he’s happy.')}`)
 +sec(`<h2>Make those tiny bites count.</h2><p class="lead">He was born with iron saved up, and it starts running low after 4 months. So give iron-rich foods an early turn.</p>${strip([[F+'iron-meat.jpg','Meat'],[F+'iron-beans.jpg','Beans'],[F+'iron-oats.jpg','Baby cereal']],'three')}${tip('Look for “iron-fortified” on the cereal box.')}${lnk('Find something to try','foodlist')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'cup',h:'Water gets a seat at the table.',p:'From 6 months, offer sips with meals. Up to 8 oz a day is plenty, so it doesn’t crowd out his milk.',flinks:[['Which cup do I buy?','rfscups']]}));

const AL=[['peanut','Peanut','Peanut butter, not peanuts.','Whole nuts are a choking risk, so babies try it as smooth peanut butter.','srvnutbutter'],['egg','Egg','The whole egg counts.','Egg allergy is common in babies, and most outgrow it.','srvegg'],['dairy','Dairy','Yogurt can come before milk.','Cow’s milk as a drink waits until his first birthday.','srvyogurt'],['wheat','Wheat','It’s not just bread.','Wheat cereal and soft pasta count, too.','srvpasta'],['soy','Soy','Tofu makes an easy first taste.','It’s soft, mild and simple to mash.','srvtofu'],['fish','Fish','Fish is on the menu, too.','Low-mercury fish like salmon are the ones to choose.','srvsalmon'],['shellfish','Shellfish','No need to save it for later.','Shrimp is a common one to start with.','srvshrimp'],['sesame','Sesame','Meet tahini.','It’s sesame seed paste, and it’s in hummus, too.','srvhummus'],['treenuts','Tree nuts','Each nut is a little different.','Almond doesn’t count as cashew. Each gets its own first taste.','srvnutbutter']];
const grid=(on,done)=>`<div class="alg">${AL.map((a,j)=>`<a role="button" tabindex="0" data-tab="${j}" class="${j===on?'on':''}${done.includes(a[0])?' dn':''}"><span><img src="${F}al-${a[0]}.jpg" alt=""></span><b>${a[1]}</b></a>`).join('')}</div>`;
const allergens=()=>page(
 hero('ALLERGENS','Wait, peanut already?','Yes! Offering common allergens early may help prevent food allergies.',
  `${vh('The 9 to try')}${grid(0,[])}${AL.map((a,j)=>`<div class="tpanel" data-pn="${j}"${j?' hidden':''}>${say(a[2],a[3])}</div>`).join('')}`)
 +sec(`<h2>Not on day one, though.</h2>${rows([['spoon','Let a few first foods go well.','Usually within his first weeks of solids.'],['clock','Then, one new allergen at a time.','At home, when he’s well and you can watch him for 2 hours.'],['loop','Once it goes well, don’t stop.','A few times a week helps his body stay used to it.']])}${lnk('See his first taste of each','ffallergens')}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'nut',h:'Severe eczema or an egg allergy?',p:'Ask his pediatrician before he tries peanut. He may need a quick test first, and he stands to gain the most from an early start.'})
 +sec(`<h2>What you’d be watching for.</h2>${side(F+'rash-hives.jpg','Hives are raised, itchy bumps. If he reacts, it usually shows up within 2 hours.')}<p class="urgent2"><span>A few hives, but otherwise fine? Stop that food and call his pediatrician.</span><span>Hives all over, vomiting, a swollen face or lips, or trouble breathing? Call 911.</span></p>`));

const wait=()=>page(
 hero('FOODS TO WAIT ON','Not ready for his plate.','A few foods wait until he {turn|turns} one. Most just need a little prep.',
  strip3([[F+'no-honey.jpg','Honey','Unsafe, even baked in.'],[F+'no-milk.jpg','Cow’s milk','Fine in cooking, not as a drink.'],[F+'no-juice.jpg','Juice','Whole fruit is the better pick.']]))
 +sec(`<h2>Grapes can stay. Just not whole.</h2><p class="lead">Round, hard or sticky foods can block his airway. How you serve them makes the difference.</p>
  <div class="swap"><div class="swh"><b class="no">Not like this</b><i></i><b class="ok">Try this</b></div>${[[F+'no-grapes.jpg','Whole grapes',F+'sv-grape-quarter.jpg','Quartered lengthwise'],[F+'ing-carrot.jpg','Raw carrot',F+'carrot.jpg','Cooked until squishy'],[F+'sv-al-pb-spoon.jpg','Thick nut butter',N+'al-pb-thin.jpg','Thinned nut butter']].map(x=>`<div><figure><img src="${x[0]}" alt=""><span>${x[1]}</span></figure><i>›</i><figure><img src="${x[2]}" alt=""><span>${x[3]}</span></figure></div>`).join('')}</div>
  ${lnk('See how to serve other foods','foodlist')}`)
 +sec(`<h2>A few that no knife can fix.</h2><p class="lead">Keep these off his plate for now, however you cut them.</p>${strip([[F+'no-nuts.jpg','Whole nuts'],[F+'no-popcorn.jpg','Popcorn'],[F+'no-hotdog.jpg','Round hot dog slices']],'three')}${tip('Hard candy, too.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bowl',h:'Dairy isn’t off the menu.',p:'Pasteurized plain yogurt and soft cheese are fine.'})
 +sec(`<h2>Season yours last.</h2>${rows([['salt','Skip added salt and sugar.','Salt is hard on his kidneys. Take out his portion, then season yours.']])}`));

const gag=()=>page(
 hero('GAGGING OR CHOKING?','Loud is usually okay. Silent isn’t.','Gagging helps protect his airway. Choking blocks it.',
  `<div class="cmp2"><figure><img src="${F}gag.jpg" alt=""><b class="ok">Gagging</b><small>Noisy. Tongue pushes out. He can still breathe.</small></figure><figure><img src="${N}rs-choke.jpg" alt=""><b class="no">Choking</b><small>Weak or silent cough. Can’t cry or breathe.</small></figure></div>`)
 +sec(`<h2>If he’s choking, act right away.</h2>${`<div class="prows big">${[[F+'choke-call.jpg','Call 911 on speaker.','Or have someone call while you start.'],[F+'choke-back.jpg','Give 5 back blows.','Face down, head low and supported. Firm blows between his shoulders.'],[N+'rs-chest.jpg','Give 5 chest thrusts.','Face up, head low. Heel of one hand, just below his nipples.']].map((x,i)=>`<div><img src="${x[0]}" alt=""><div><b>${num(i+1)}${x[1]}</b><span>${x[2]}</span></div></div>`).join('')}</div>`}
  <div class="urgent3"><p>Repeat 5 and 5 until it’s out. If he stops responding, start CPR on a flat surface. 911 will guide you.</p></div>`)
 +sec(`<h2>Two things not to do.</h2>${rows([['mouth','Don’t sweep his mouth.','Only take out food you can see and reach.'],['tummy','No Heimlich on babies.','Tummy thrusts can hurt him under 1. Use chest thrusts.']])}`)
 +sec(`<h2>Only gagging? Let him work it out.</h2><p class="lead">Stay close, stay calm and let him clear it. It happens a lot while he learns, and it gets less common with practice.</p>`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Take an infant CPR class.',p:'It’s much easier to learn these moves before you need them.'}));

const W=[['Banana',N+'rs-ban-spoon.jpg','Mash it up and wait for him to open his mouth.',N+'rs-ban-hand.jpg','Long enough to poke out of his fist.'],['Beef',N+'rs-beef-puree.jpg','Blend cooked beef with a little liquid until smooth.',N+'rs-beef-log.jpg','Soft ground beef, shaped into a finger-length log.'],['Egg',F+'al-egg.jpg','Scrambled all the way through, then mashed.',F+'opt-egg.jpg','A thin omelet, cooked through, cut into strips.'],['Avocado',F+'tx-avo-2.jpg','Ripe avocado, mashed with a fork.',F+'opt-avocado.jpg','Thick wedges that stick out of his fist.']];
const ways=()=>page(
 hero('WAYS TO SERVE','Same food, two ways.','Spoon, fingers or both. No need to pick a team.',
  tabsOn(0,W.map(w=>[w[0],fig2([[w[1],'On a spoon',w[2]],[w[3],'In his hands',w[4]]])])))
 +sec(`<h2>Give it a squish first.</h2>${side(F+'squish2.jpg','No teeth? No problem. If it squashes easily between your thumb and finger, his gums can handle it.')}`)
 +sec(`<h2>Now it’s his show.</h2><p class="lead">You choose what’s on the tray. He decides how much of it to eat.</p>${strip3([[N+'rs-seated.jpg','Sit him up','Feet supported.'],[N+'rs-spoon-use.jpg','Offer, then wait','Let him lean in.'],[N+'ff-nottoday.jpg','Let him stop','Even after one bite.']])}`)
 +mini('Banana’s only the beginning.','He can have more than you’d think. See how to serve each food at his age.','carrot',lnk('See all 59 foods','foodlist')));

const cups=()=>page(
 hero('HIS FIRST CUP','Water, and something to put it in.','A few sips with food is all he needs. One small cup will do.',
  strip3([[N+'cup-open.jpg','Open cup','With your help.'],[N+'cup-straw-sq.jpg','Straw cup','Easy on the go.'],[N+'cup-sippy.jpg','Sippy cup','You can skip it.']]),
  'He can start on an open or straw cup from around 6 months.')
 +mini('Why skip the sippy?','He drinks from it much like a bottle. Open and straw cups teach his mouth something new.','cup')
 +sec(`<h2>Expect to wear some of it.</h2><p class="lead">Swallowing from a cup takes practice, so start with less to spill.</p>${steps([['Pour just a splash.','Tiny sips give him time to swallow.'],['Bring it to his lips.','Tilt it a little and let him go at his pace.'],['Keep it at the table.','A few sips with each meal.']])}`)
 +sec(`<h2>Keep it to water and milk.</h2>${nums([['4–8 oz','Water a day is plenty'],['No juice','Until after his first birthday']])}${tip('Breast milk or formula can go in there, too.')}`));

/* ================= First foods ================= */
const face=()=>page(
 hero('READING HIS CUES','Well, that’s a new face.','He can’t say “more” or “all done” yet. His face and hands can.',
  strip3([[N+'rs-spoon-use.jpg','More, please','Leans in, mouth open.'],[F+'ready.jpg','My turn','Reaches for the food.'],[F+'refuse-turn.jpg','All done','Turns away, lips closed.']]))
 +sec(`<h2>He’s talking. Here’s how to answer.</h2>${rows([['mouth','Leaning in?','Offer a bite, then wait for him to swallow.'],['hand','Reaching out?','Hand him a loaded spoon or a soft, safe piece.'],['refuse','Turning away?','Stop there. When you listen, he learns to trust his tummy.']])}`)
 +sec(`<h2>That scrunch is mostly surprise.</h2>${side(N+'ff-scrunch.jpg','It often means “new,” not “yuck.” Give him a second. He may open up for more.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'face',h:'“No” today can be “yes” next week.',p:'A new food can take 10 tries or more. Bring it back another day, no pressure.'.replace('10 tries','10 tastes')})
 +sec(`<h2>You’re the best part of the meal.</h2><p class="lead">He learns to eat by watching you, so pull up a chair and have some, too.</p><div class="wide"><img src="${F}fl-ready.jpg" alt="" style="object-position:50% 40%"></div>${tip('Keep it short. When he loses interest, you’re both done.')}`));

const amt=()=>{const d=days(),on=d>=240?2:d>=205?1:0, m=nurse(),f=fm();return page(
 hero('HOW MUCH FOOD','Wait, that’s all he ate?','You mashed, you served, he had two bites. That’s a good meal.',
  trio(on,[['First tastes','1–2 tsp','once a day',say('That’s really all it takes.','Right now he’s learning how food works, not filling up on it.')],['As he learns','1–2 tbsp','twice a day',say('A little more, a little more often.','You offer. He {decide|decides} how much.')],['By 8 months','3–4 tbsp','2–3 meals',say('Now it looks like a meal.','Some days he’ll finish it. Some days he won’t.')]]))
 +sec(`<h2>Milk is still doing the heavy lifting.</h2><p class="lead">Most of what he needs comes from ${f?'formula':feed()==='Both'?'breast milk and formula':'breast milk'}, so these tell you more than an empty bowl.</p>${tiles3([[m?'drop':'bottle',m?'Nursing':'Bottles',f?'About 24–32 oz a day.':'About as often as before.'],['diaper','Wet diapers','As many as usual.'],['up','Growth','Steady at checkups.']])}${lnk('How milk and meals fit together','ffday')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bowl',h:'Two bites today, the whole bowl tomorrow.',p:'His appetite jumps around. One meal doesn’t tell the whole story.'}))};

const slot=l=>`<div class="slots">${[...l].map(x=>`<i class="${x}">${x==='f'?I.bowl:nurse()?I.drop:I.bottle}</i>`).join('')}</div>`;
const day=()=>{const d=days(),n=d>=240?2:d>=205?1:0;return page(
 hero('A DAY WITH SOLIDS','So, where do meals fit?','In the gaps he already has. Little meals slot in between his milk.',
  `${[['First tastes','one meal','mfmmmmm'],['As he learns','two meals','mfmmfmm'],['By 8 months','two or three','mfmfmfm']].map((x,i)=>`<div class="slotrow${i===n?' on':''}"><p><b>${x[0]}</b><span>${x[1]}</span></p>${slot(x[2])}</div>`).join('')}<p class="ends"><span>Morning</span><span>Evening</span></p>`,
  'Night feeds stay as they are, and every day will look a little different.')
 +sec(`<h2>He’ll tell you when to add another.</h2>${side(F+'first-foods.jpg','Swallowing well and still leaning in for more? Try a second little meal. There’s no date to hit.')}`)
 +sec(`<h2>The trick is his mood, not the time.</h2><p class="lead">Somewhere between hungry and full is when he’ll explore.</p>${rows([['bottle','Too hungry?','Offer some milk first, so he’s not frustrated.'],['clock','Just had a big feed?','Give his tummy a little time.'],['play','Happy and curious?','Perfect. Pull up his high chair.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'sun',h:'Breakfast person or dinner person?',p:'Start with whichever meal is calmest at your house. Aim for 2–3 little ones by around 8 months.'}))};

// The allergen tracker: which of the 9 he's tried, saved per baby (same place as before).
const KEY='ahead-fv3-allergens', dob=()=>{try{return (typeof profile!=='undefined'&&profile&&profile.dob)||''}catch(e){return ''}};
const tried=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return v.dob===dob()?v.tried||[]:[]}catch(e){return []}};
const save=t=>{try{localStorage.setItem(KEY,JSON.stringify({dob:dob(),tried:t}))}catch(e){}};
const TASTE=[F+'x','Start with a tiny taste.','Tip of the spoon. Wait 10 minutes. No reaction? Offer more.'];
const FT={peanut:[N+'al-pb-thin.jpg','Thin a little peanut butter.','Stir 2 tsp smooth peanut butter into 2–3 tsp hot water. Let it cool.',N+'al-pb-spoon2.jpg'],egg:[F+'al-egg.jpg','Scramble an egg.','Cook it all the way through, then mash about a third of it.',F+'sv-al-egg-spoon.jpg'],dairy:[N+'al-yog-bowl.jpg','Spoon out some yogurt.','Try 1–2 tbsp plain, pasteurized whole-milk yogurt.',N+'al-yog-spoon.jpg','Already drinking milk-based formula? {S’s} likely already had cow’s milk protein.'],wheat:[F+'sv-al-wheat-cereal.jpg','Make a little wheat cereal.','Cook until soft, then thin 2–3 tbsp with his usual milk or water.',F+'iron-oats.jpg'],soy:[N+'al-tofu-mash.jpg','Mash some soft tofu.','Mash about 2 tbsp until smooth.',N+'al-tofu-spoon.jpg'],fish:[F+'al-fish.jpg','Flake some cooked salmon.','Remove all skin and bones, then mash 1–2 tbsp into a familiar purée.',F+'sv-salmon-mash.jpg','Salmon is just the start. Try other low-mercury fish separately.'],shellfish:[N+'al-shrimp-bowl.jpg','Prepare a little shrimp.','Cook fully, shell it, then blend about 1 tbsp into a familiar purée.',N+'al-shrimp-spoon.jpg','Shrimp is one example. Try other shellfish separately, too.'],sesame:[N+'al-tahini-bowl.jpg','Thin a little tahini.','Mix 2 tsp tahini (sesame paste) with water or a familiar purée until thin.',N+'al-tahini-spoon.jpg'],treenuts:[N+'al-almond-bowl.jpg','Thin one kind of nut butter.','Mix 2 tsp smooth almond or cashew butter with warm water until thin.',N+'al-almond-spoon2.jpg','One nut isn’t all nuts. Try each tree nut on its own.']};
const MORE={peanut:['A little peanut goes a long way.',N+'al-pb-oats.jpg','In his oatmeal','Stir in thinned smooth peanut butter.',N+'al-pb-bananamash.jpg','With his banana','Mix peanut powder into mashed banana.','About 2 tsp, 3 times a week.','peanut'],egg:['Eggs aren’t just for breakfast.',F+'sv-al-egg-spoon.jpg','Soft scrambled egg','Fully cooked, in soft pieces.',F+'rot-pancake.jpg','In his pancake','Cook through and cut into soft strips.','','egg'],dairy:['Yogurt is an easy win.',N+'al-yog-bowl.jpg','By the spoonful','Plain, pasteurized whole-milk yogurt.',F+'sv-yogurt-fruit.jpg','With his fruit','Swirl in mashed berries.','','yogurt'],wheat:['From breakfast to dinner.',F+'sv-al-wheat-cereal.jpg','In his cereal','Prepare wheat cereal with his usual milk.',F+'sv-pasta-small.jpg','On pasta night','Small shapes, cooked very soft.','','wheat'],soy:['Tofu takes on any flavor.',N+'al-tofu-mash.jpg','Mashed into veggies','Mix soft tofu into a familiar favorite.',N+'al-tofu-strips.jpg','In soft strips','Something he can pick up himself.','','tofu'],fish:['A little fish on his plate.',N+'al-salmon-flake.jpg','Flaked salmon','Fully cooked, with all bones removed.',F+'sv-salmon-mash.jpg','Mashed with potato','Mix the two for a soft, easy bite.','','fish'],shellfish:['Little bites from the sea.',F+'sv-al-shrimp-rice.jpg','Mixed into rice','Fully cooked shrimp, finely minced and moistened.',N+'al-shrimp-patty.jpg','In a soft patty','Mix minced cooked shrimp with mashed potato and cook through.','','shellfish'],sesame:['Meet his new mix-in.',N+'al-tahini-oats.jpg','In his oatmeal','Stir in thinned tahini.',F+'sv-hummus-toast.jpg','Hummus on toast','Spread a thin layer on a lightly toasted strip.','','sesame'],treenuts:['Each nut gets its own turn.',N+'al-almond-oats.jpg','In his oatmeal','Stir in thinned almond butter.',N+'al-cashew-yog.jpg','In his yogurt','Mix in finely ground cashews until smooth.','','tree nuts']};
let alOpen=null;
const tracker=()=>{const t=tried(),first=AL.findIndex(a=>!t.includes(a[0])),on=alOpen!=null?alOpen:Math.max(0,first);alOpen=null;
 return `<div data-tracker>${page(
 `<section class="hero"><div class="herocopy"><div class="eyebrow">ALLERGENS</div><h1>Let’s add them to his menu.</h1><p>Try one at a time. Once one goes well, keep it coming each week.</p></div><div class="viz"><div class="alst"><b>What’s he tried?</b><span>${t.length} of 9</span></div><div class="albar"><i style="width:${t.length/9*100}%"></i></div>${grid(on,t)}</div>${window.FDX_SPARK}</section>`
 +AL.map((a,j)=>{const k=a[0],x=FT[k],m=MORE[k];return `<div data-pn="${j}"${j===on?'':' hidden'}>${t.includes(k)
   ?sec(`<h2>${m[0]}</h2>${fig2([[m[1],m[2],m[3]],[m[4],m[5],m[6]]])}${tip('How often? '+(m[7]||'A few times a week.'))}${lnk('More ways to serve '+m[8],a[4])}<button type="button" class="undo" data-untry="${k}">Not yet? Take it off the list</button>`)
   :sec(`<h2>His first taste of ${a[1].toLowerCase()}.</h2><div class="prows">${[[x[0],x[1],x[2]],[x[3],TASTE[1],TASTE[2]]].map((r,i)=>`<div><img src="${r[0]}" alt=""><div><b>${num(i+1)}${r[1]}</b><span>${r[2]}</span></div></div>`).join('')}</div>${x[4]?tip(x[4]):''}<button type="button" class="fbtn" data-try="${k}">He’s tried it</button>`)}</div>`}).join('')
 +sec(`<h2>Pick a boring morning.</h2>${rows([['sun','Go early in the day.','When he’s well, so you can watch him for 2 hours.'],['bowl','Mix it into something familiar.','Small amounts count. It doesn’t need to be a meal of its own.'],['loop','Missed a few days?','Just offer it again.']])}`)
 +sec(`<h2>What would a reaction look like?</h2><p class="urgent2"><span>A few hives, but otherwise fine? Stop that food and call his pediatrician.</span><span>Hives all over, vomiting, a swollen face or lips, or trouble breathing? Call 911.</span></p>`))}</div>`};

const order=(a,b,w)=>`<div class="ord ${w?'yes':''}"><div>${I[a[0]]}<b>${a[1]}</b><span>${a[2]}</span></div><i>›</i><div>${I[b[0]]}<b>${b[1]}</b><span>${b[2]}</span></div></div>`;
const mk=()=>nurse()?'drop':'bottle';
const lessMilk=()=>page(
 hero('MILK & MEALS','Less interested in milk?','Food is new and exciting. Milk has been on the menu every day of his life.',
  `<p class="qlab">If the meal comes first</p>${order(['bowl','Meal','Full tummy'],[mk(),'Milk','Less interested'])}<p class="qlab">Try milk first</p>${order([mk(),'Milk','Hungry and ready'],['bowl','Meal','A little later'],1)}`,
  'He still needs plenty of milk, and can explore food a little later.')
 +sec(`<h2>Or maybe it’s the dog.</h2>${rows([['eye','Everything’s more interesting now.','A calm, dim room helps him focus.'],['nose','A stuffy nose or sore gums?','Both can make drinking uncomfortable for a few days.']])}`)
 +mini('Or meals got big, fast.','A few tastes are enough to start. Build up slowly and let his appetite guide you.','bowl',lnk('How much food is enough?','ffamount'))
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'A little less can be normal.',p:nurse()?'Shorter feeds don’t always mean less milk. Look at his wet diapers and growth.':'He may drink a little less as meals grow. Keep offering his usual feeds and follow his cues.'})
 +help('Drinking much less, fewer wet diapers or very sleepy?','Call his pediatrician now.'));

/* ================= Learning to eat ================= */
const fingerFirst=()=>{try{return !!(window.__chg&&window.__chg.local&&window.__chg.local.approach==='finger')}catch(e){return false}};
const tx=(l,h,p,m)=>`${strip(l,'three')}${say(h,p)}<p class="mv">${m}</p>`;
const textures=()=>{const on=days()>=213?1:0,b=fingerFirst();const P=tabsOn(on,[['Smooth',tx([[N+'ff-avo.jpg','Avocado'],[N+'ff-oat.jpg','Oatmeal'],[N+'ff-lentil.jpg','Lentils']],'Silky and a little runny.','Blend it, then thin it with his usual milk.','Ready for more when {s} {swallow|swallows} easily, without pushing it out.')],['Mashed',tx([[N+'ff-sweet.jpg','Sweet potato'],[N+'ff-banana.jpg','Banana'],[N+'ff-eggbits.jpg','Egg']],'A few little lumps.','Swap the blender for a fork.','Ready for more when {s} {handle|handles} them without much fuss.')],['Pieces',tx([[N+'ff-avospear.jpg','Avocado'],[N+'ff-broc.jpg','Broccoli'],[N+'ff-sp-dice.jpg','Sweet potato']],'Soft pieces to feed himself.','Start with finger-length strips he can hold.','Go pea-size once {s} {pick|picks} things up with his thumb and finger.')]]);
 const B=tabsOn(on,[['Strips',tx([[N+'ff-avospear.jpg','Avocado'],[N+'rs-ban-hand.jpg','Banana'],[N+'ff-broc.jpg','Broccoli']],'Something to get his hands on.','Soft and finger-length, so a little sticks out of his fist.','Ready for more when {s} {pick|picks} things up with his thumb and finger.')],['Pieces',tx([[N+'ff-ban-dice.jpg','Banana'],[N+'ff-egg-dice.jpg','Egg'],[N+'ff-sp-dice.jpg','Sweet potato']],'Look at that little pinch!','Soft and pea-size, so he can pick them up.','Ready for more when {s} {chew|chews} soft pieces easily.')],['More to chew',tx([[F+'plate-chicken.jpg','Chicken'],[N+'ff-toast.jpg','Toast'],[F+'rc-shrimprice.jpg','Rice']],'A little more like your plate.','Shredded meat, toast and soft-cooked rice.','Up next: family meals, cut his size.')]]);
 return page(
 hero('BITE BY BITE','What’s next on his tray?','A little more to chew, one step at a time.',
  `<div class="path"><span>He started with</span><a role="button" tabindex="0" data-pt="0" class="${b?'':'on'}">Purées</a><a role="button" tabindex="0" data-pt="1" class="${b?'on':''}">Finger foods</a></div><div data-pp="0"${b?' hidden':''}>${P}</div><div data-pp="1"${b?'':' hidden'}>${B}</div>`)
 +sec(`<h2>But he hardly has any teeth.</h2>${side(F+'squish2.jpg','His gums can mash it. If it squashes easily between your fingers, it’s ready for him.')}`)
 +mini('A gag isn’t a step backward.','It’s a reflex that protects him while he learns. Expect a little, and stay close and calm.','shield',lnk('Gagging or choking? Know the difference','rfsgag'))
 +card({tint:'gtk',eyebrow:'Good to know',spot:'carrot',h:'Earlier is easier.',p:'New textures before 9 months can help him take to more foods later.'})
 +sec(`<h2>Change the lumps, not the food.</h2><p class="lead">Not a fan? Take a favorite and leave it a little chunkier each time.</p><div class="wide"><img src="${F}textures.jpg" alt=""></div>`))};

const fingers=()=>{const t=(a,b,c)=>`<div class="tl3 g3"><div><small>First foods</small><b>${a[0]}</b><span>${a[1]}</span></div><div class="on"><small>Learning</small><b>${b[0]}</b><span>${b[1]}</span></div><div><small>Toddler</small><b>${c[0]}</b><span>${c[1]}</span></div></div>`;return page(
 hero('FEEDING HIMSELF','He wants to do it himself.','It’s slower, messier and exactly how he learns.',
  tabsOn(0,[['Fingers',wide(N+'le-pincer.jpg','50% 40%')+t(['Whole hand','Rakes it in'],['Pinch','Picks up peas'],['Tiny bits','Even crumbs'])+say('Thumb, meet finger.','Offer soft, pea-size pieces to pick up.')],['Spoon',wide(F+'fl-textures.jpg','40% 30%')+t(['You load it','He {steer|steers}'],['He {dip|dips} it','With your help'],['He {scoop|scoops}','All by himself'])+say('You load, he {steer|steers}.','Hand him a loaded spoon. Keep a spare for you.')],['Cup',wide(F+'g-cups.jpg','30% 50%')+t(['You hold it','He {sip|sips}'],['Together','He {tip|tips} it'],['He holds it','Spills and all'])+say('Hands on, hands near.','Let him tip it himself, with your hand close by.')+lnk('Which cup do I buy?','rfscups')]]))
 +mini('Two spoons. One each.','When he grabs yours, let him keep it. He practices with his while you sneak in a few bites with the other.','bowl')
 +sec(`<h2>And now it’s in his hair.</h2>${side(N+'ml-alldone.jpg','Squishing it is how he gets to know it. Wipe up at the end, not after every bite.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'More work, fewer bites.',p:'He may eat a little less while he’s learning. Getting frustrated? Help with a few spoonfuls, then let him try again.'}))};

/* ================= Family meals ================= */
const mlday=()=>{const M=nurse(),m=(s)=>['m',M?'Nurse':'Milk',s];const row=([c,b,s])=>`<div class="dr ${c}"><i>${c==='m'?I[mk()]:c==='s'?I.apple:I.bowl}</i><b>${b}</b><span>${s}</span></div>`;
 return page(
 hero('A DAY OF MEALS','Three meals? When?!','Let his naps do the scheduling. Food goes in the gaps.',
  `<div class="dayl"><p>Morning</p>${row(m('When he wakes'))}${row(['f','Breakfast','Oatmeal and mashed berries'])}<p>After his morning nap</p>${row(m('When he wakes'))}${row(['f','Lunch','Lentils and sweet potato'])}<p>After his afternoon nap</p>${row(['s','A little snack','Yogurt or soft fruit'])}${row(['f','Dinner','What you’re having, his way'])}${row(m('Before bed, then brush his teeth'))}</div>`,
  M?'Just an example. Nurse whenever he needs it.':'Just an example. Offer milk whenever he needs it.')
 +sec(`<h2>Then the nap runs late.</h2>${rows([['moon','Too tired to eat?','Move the meal, not the nap.'],['bowl','Not hungry at mealtime?',M?'Space out nursing and snacks a bit more.':'Space out milk and snacks a bit more.'],['apple','Hungry between meals?','That’s what a snack is for.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bowl',h:'A snack is just a mini meal.',p:'No need for the special snack aisle. Give him the same good food, only less of it, at the table.'})
 +sec(`<h2>One dinner. Two plates.</h2>${fig2([[N+'ml-your-dinner.jpg','Yours','Salt it last.'],[N+'ml-his-dinner.jpg','His','Taken out first, soft and small.']])}${lnk('Family meal ideas','mlideas')}`))};

const mlamt=()=>{const M=nurse(),d=days(),on=d>=365?2:1;const B=M?[['6–8 months','4–6','feeds a day'],['9–12 months','3–4','feeds a day'],['After 1','It varies','feeds a day']]:[['6–8 months','32 oz','milk a day, at most'],['9–12 months','About 24','oz of milk a day'],['After 1','16–24','oz of milk a day']];
 return page(
 hero('BALANCING MILK & MEALS','He barely touched his dinner.','One meal looks like a disaster. The whole week usually looks fine.',
  `${vh('One week of dinners.')}<div class="bars wkb">${[['Mon',.75],['Tue',.2],['Wed',1],['Thu',.5],['Fri',.12],['Sat',.85],['Sun',.6]].map(([t,v])=>`<div><i style="height:${Math.round(v*58)+4}px"></i><span>${t}</span></div>`).join('')}</div>`,
  'An example. Big days and small days are how babies eat.')
 +sec(`<h2>Start smaller than you’d like.</h2><p class="lead">A spoonful or two of each food is plenty. You can always add more.</p>${rows([['refuse','Watch for “all done.”','Turning away, closing his mouth or playing with food.'],['heart','Skip the “one more bite.”','You pick what. He {pick|picks} how much.']])}`)
 +sec(`<h2>As meals grow, milk shrinks.</h2><p class="lead">It happens on its own. If he’s still drinking like he did at 6 months, there may be no room for dinner.</p><div class="g3 tl3">${B.map((x,i)=>`<div class="${i===on?'on':''}"><small>${x[0]}</small><b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>${tip('Alongside 3 meals, 1–2 snacks and 4–8 oz of water a day.')}`)
 +sec(`<h2>What tells you more than his plate.</h2>${tiles3([['up','Growing steadily','At checkups'],['diaper','Wet diapers','As usual'],['play','Alert & active','When awake']])}`)
 +help('Eating much less, fewer wet diapers, or worried about his growth?','Call his pediatrician.'))};

const allMilk=()=>page(
 hero('MILK & MEALS','All milk, no meals?','Milk is easy and familiar. Food takes work, so he’ll skip it if he’s already full.',
  `<p class="qlab">${nurse()?'If he’s just nursed':'If he’s just had a big milk feed'}</p>${order([mk(),'Milk','Full tummy'],['bowl','Meal','Less interested'])}<p class="qlab">Try switching things around</p>${order(['bowl','Meal','Ready to explore'],[mk(),'Milk','Afterward'],1)}`,
  'He still gets the milk he needs, only a little later.')
 +mini('He may be drinking his dinner.',nurse()?'About 3–4 feeds a day is plenty now. More than that can leave no room for food.':'About 24 oz a day is plenty now. More than that can leave no room for food.',nurse()?'drop':'bottle',lnk('Balancing his milk & meals','mlamount'))
 +sec(`<h2>Give food a fighting chance.</h2>${rows([['clock','Catch him at the right moment.','Not too full, not too hungry, not too tired.'],['heart','Start with something he loves.','A favorite gets him to the table. The new food sits next to it.'],['people','Eat it with him.','It’s hard to resist what’s on your plate.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'Milk still matters.',p:nurse()?'It’s a big part of what he eats until he {turn|turns} one. He’ll nurse a little less as he eats more.':'It’s a big part of what he eats until he {turn|turns} one. He’ll drink a little less as he eats more.'})
 +help('Not gaining weight, or refusing most foods for weeks?','Call his pediatrician.'));

const IDEAS=[['Breakfast',['pancakes','omelet','eggybread','tofuscramble']],['Lunch',['lentil','pasta','fritters','shrimprice']],['Dinner',['chili','salmon','meatballs','cottagepie']],['Snacks',['yogurt','eggbites','muffins','tahinibites']]];
const ideas=()=>{const R=(window.__fb&&window.__fb.RECIPES)||[],h=new Date().getHours(),on=h<10?0:h<14?1:2;return page(
 hero('FAMILY MEAL IDEAS','What’s cooking?','Easy meals the whole family can eat.',
  tabsOn(on,IDEAS.map(([t,ids])=>[t,`<div class="cmp2 rc">${ids.map(id=>R.find(r=>r.id===id)).filter(Boolean).map(r=>`<figure role="button" tabindex="0" onclick="openPage('chg:Feeding:mock:recipe-${r.id}')"><img src="${F+r.pic}.jpg" alt=""><b>${r.n}</b><small>${r.time}</small></figure>`).join('')}</div>`]))+lnk('See all 20 recipes','recipes'))
 +sec(`<h2>No recipe? No problem.</h2><p class="lead">Put a little of each on his plate.</p><div class="wide"><img src="${N}ml-plate.jpg" alt=""></div>${chain([['bowl','Iron-rich','Meat or beans'],['leaf','Fruit or veg','Soft and ripe'],['rice','Grains','Pasta or toast']]).replace(/<i>›<\/i>/g,'<i>+</i>')}`)
 +sec(`<h2>Now, make it his.</h2>${rows([['salt','Take his out first.','Then add salt to yours.'],['squish','Do the squish test.','It should mash easily between your thumb and finger.'],['hand','Make it easy to grab.','Strips or pea-size, depending on his grab.'],['heart','Add something he loves.','A familiar favorite next to the new stuff.']])}${lnk('How to make his portion safe','rfswaiton')}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'bowl',h:'Honey-glazed? Not for him.',p:'No honey before his first birthday, even cooked.'}))};

const one=()=>{const b=nurse()||feed()!=='Formula';return page(
 hero('TURNING ONE','Already?!','Remember those tiny feeds? Look at him now.',
  strip3([[N+'ml-sip.jpg','Now','Sips from a cup.'],[F+'no-milk.jpg','At 12 months','Whole milk.'],[F+'bottle-cup.jpg','By 18 months','Bye-bye, bottles.']]))
 +sec(`<h2>What’s he drinking at one?</h2><div class="stopt"><span class="sq">${I.cup}</span><div><strong>16–24 oz</strong><small>Whole milk a day, from a cup. Formula can stop.</small></div></div>${tip('Until then, keep practicing with water, breast milk or formula in an open or straw cup.')}`)
 +sec(`<h2>Say goodbye one bottle at a time.</h2>${steps([['Start with the morning bottle.','Offer that milk in a cup at breakfast instead.'],['Swap the after-nap one next.','About a week later. One at a time is easier.'],['Save bedtime for last.','It’s his comfort bottle. Extra cuddles help.']])}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'moon',h:'No bottles in bed.',p:'Milk sitting on new teeth can cause cavities. Brush after his last drink.'})
 +(b?mini('Still nursing or pumping?','Keep going for as long as you both want, or stop when you’re ready. Both are fine.','heart',lnk('Ready to stop? Here’s how','wean')):''))};

const combine=()=>page(
 hero('INTRODUCING & COMBINING FOODS','Yesterday’s oats. Today’s pear.','Start with something he knows, then add one thing that’s new.',
  fig2([[N+'ff-oat.jpg','Yesterday','Oats. He knows these.'],['assets/feeding/sv-pear-puree.jpg','Today','Pear. This one’s new.']]).replace('</figure><figure>','</figure><i class="plus">+</i><figure>'),
  'Serve them side by side, or stir them together.')
 +mini('Why only one new thing?','If something doesn’t agree with him, you’ll know what it was. Foods he already knows can all share a bowl.','bowl')
 +sec(`<h2>He spat it out. Serve it again.</h2>${side(N+'ff-nottoday.jpg','Liking a food can take 10 tries or more. A tiny taste next to a favorite is enough, and he never has to finish it.')}`)
 +sec(`<h2>No perfect order. Just a good mix.</h2><p class="lead">Over a week, try for a little of each.</p>${tiles3([['bowl','Iron-rich','Meat, beans, oats.'],['leaf','Fruit & veg','Every color.'],['egg','Allergens','One at a time.']])}${lnk('Find something to try','foodlist')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'carrot',h:'Veggies don’t have to go first.',p:'Starting with fruit won’t give him a sweet tooth. There’s no proof the order changes what he’ll like.'}));

return {ready,milkSolids,allergens,wait,gag,ways,cups,face,amt,day,tracker,lessMilk,textures,fingers,mlday,mlamt,allMilk,ideas,one,combine,
 _al:{tried,save,names:Object.fromEntries(AL.map(a=>[a[0],a[1]])),open:k=>{alOpen=AL.findIndex(a=>a[0]===k)}}};
})();
