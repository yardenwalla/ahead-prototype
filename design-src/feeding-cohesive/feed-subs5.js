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
  loop:`<svg ${S}><path d="M19 12a7 7 0 1 1-2-5M19 4v4h-4"/></svg>`
});
const wide=(src,pos)=>`<div class="wide tight"><img src="${src}" alt="" style="object-position:${pos||'50% 50%'}"></div>`;

/* ================= Ready for solids ================= */
const ready=()=>page(
 hero('READINESS SIGNS','How do I know he’s ready?','Look for all three together, around 6 months.',
  tabsOn(0,[['Steady head',wide(F+'sign-head.jpg?v=4','50% 25%')+say('Nice and steady.','{S} {hold|holds} his head up on his own and {turn|turns} it without wobbling.')],['Sits upright',wide(F+'sign-sits.jpg?v=4','50% 30%')+say('Sitting tall.','{S} {sit|sits} up with a little support, without slumping to the side.')],['Reaches out',wide(F+'sign-interest.jpg?v=4','50% 25%')+say('Hands on everything.','{S} {reach|reaches} for food and toys and {bring|brings} them to his mouth.')]]))
 +sec(`<h2>He’s got all three. Now what?</h2>${side(N+'rs-swallow.jpg','Offer a tiny taste. The last sign is that {s} {swallow|swallows} it, rather than pushing it back out with his tongue.')}${rows([['redo','Pushed it all out?','Try again in a week or two. Some babies need a little longer.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'There’s no rush.',p:'Solids wait until at least 4 months, and most babies are ready around 6. Born early? Count from his due date and ask his pediatrician.'})
 +sec(`<h2>What if he’s only staring at your plate?</h2><p class="lead">Being curious about your food is a great start, but on its own it doesn’t mean he’s ready.</p>${lnk('Spoon or fingers? See both ways','rfsways')}`));

const milkSolids=()=>page(
 hero('MILK & SOLIDS','Milk isn’t going anywhere yet.','Same milk feeds, with a few new tastes.',
  `${vh('How his menu will grow.')}${strip3([[N+'menu-6.jpg','6 months','A few tastes.'],[N+'menu-9.jpg','9 months','Small meals.'],[N+'menu-12.jpg','12 months','Family meals.']])}`,
  'Milk stays alongside all year. Food slowly takes up more of the day.')
 +sec(`<h2>So, when do I offer food?</h2><p class="lead">Pick a happy, alert moment between feeds.</p>${rows([['bottle','Too hungry to try?','Offer a little milk first.'],['spoon','How much?','A teaspoon or two to start. Let his appetite guide you.']])}`)
 +sec(`<h2>And what should it be?</h2>${strip([[F+'iron-meat.jpg','Meat'],[F+'iron-beans.jpg','Beans'],[F+'iron-oats.jpg','Iron-fortified cereal']],'three')}${tip('Start iron-rich foods early. The iron he was born with starts running low after 4 months.')}${lnk('Find something to try','foodlist')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'cup',h:'His first little sips.',p:'From 6 months, offer water with meals in an open or straw cup. Up to 8 oz a day is plenty.',flinks:[['Which cup do I buy?','rfscups']]}));

const AL=[['peanut','Peanut','Peanut butter, not peanuts.','Whole nuts are a choking risk, so babies try it as smooth peanut butter.','srvnutbutter'],['egg','Egg','The whole egg counts.','Egg allergy is common in babies, and most outgrow it.','srvegg'],['dairy','Dairy','Yogurt can come before milk.','Cow’s milk as a drink waits until his first birthday.','srvyogurt'],['wheat','Wheat','It’s not just bread.','Wheat cereal and soft pasta count, too.','srvpasta'],['soy','Soy','Tofu makes an easy first taste.','It’s soft, mild and simple to mash.','srvtofu'],['fish','Fish','Fish is on the menu, too.','Low-mercury fish like salmon are the ones to choose.','srvsalmon'],['shellfish','Shellfish','No need to save it for later.','Shrimp is a common one to start with.','srvshrimp'],['sesame','Sesame','Meet tahini.','It’s sesame seed paste, and it’s in hummus, too.','srvhummus'],['treenuts','Tree nuts','Each nut is a little different.','Almond doesn’t count as cashew. Each gets its own first taste.','srvnutbutter']];
const grid=(on,done)=>`<div class="alg">${AL.map((a,j)=>`<a role="button" tabindex="0" data-tab="${j}" class="${j===on?'on':''}${done.includes(a[0])?' dn':''}"><span><img src="${F}al-${a[0]}.jpg" alt=""></span><b>${a[1]}</b></a>`).join('')}</div>`;
const allergens=()=>page(
 hero('ALLERGENS','Wait, peanut already?','Yes! Offering common allergens early may help prevent food allergies.',
  `${vh('The 9 to try')}${grid(0,[])}${AL.map((a,j)=>`<div class="tpanel" data-pn="${j}"${j?' hidden':''}>${say(a[2],a[3])}</div>`).join('')}`)
 +sec(`<h2>So, when do we start?</h2>${rows([['spoon','Once a few first foods go well.','Usually within his first weeks of solids.'],['clock','Then, one new allergen at a time.','At home, when he’s well and you can watch him for 2 hours.'],['loop','And keep it on the menu.','A few times a week helps his body stay used to it.']])}${lnk('See his first taste of each','ffallergens')}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'nut',h:'Severe eczema or an egg allergy?',p:'Ask his pediatrician before he tries peanut.'})
 +sec(`<h2>What would a reaction look like?</h2><p class="lead">If he has one, it usually shows up within 2 hours.</p><p class="urgent2"><span>A few hives, but otherwise fine? Stop that food and call his pediatrician.</span><span>Hives all over, vomiting, a swollen face or lips, or trouble breathing? Call 911.</span></p>`));

const wait=()=>page(
 hero('FOODS TO WAIT ON','Not ready for his plate.','A few foods wait until he {turn|turns} one. Most just need a little prep.',
  strip3([[F+'no-honey.jpg','Honey','Unsafe, even baked in.'],[F+'no-milk.jpg','Cow’s milk','Fine in cooking, not as a drink.'],[F+'no-juice.jpg','Juice','Whole fruit is the better pick.']]))
 +sec(`<h2>But what about grapes?</h2><p class="lead">Round, hard or sticky foods can block his airway. How you serve them makes the difference.</p>
  <div class="swap"><div class="swh"><b class="no">Not like this</b><i></i><b class="ok">Try this</b></div>${[[F+'no-grapes.jpg','Whole grapes',F+'sv-grape-quarter.jpg','Quartered lengthwise'],[F+'ing-carrot.jpg','Raw carrot',F+'carrot.jpg','Cooked until squishy'],[F+'sv-al-pb-spoon.jpg','Thick nut butter',N+'al-pb-thin.jpg','Thinned nut butter']].map(x=>`<div><figure><img src="${x[0]}" alt=""><span>${x[1]}</span></figure><i>›</i><figure><img src="${x[2]}" alt=""><span>${x[3]}</span></figure></div>`).join('')}</div>
  ${lnk('See how to serve other foods','foodlist')}`)
 +sec(`<h2>And what stays off his plate?</h2><p class="lead">No amount of prep makes these safe for him yet.</p>${strip([[F+'no-nuts.jpg','Whole nuts'],[F+'no-popcorn.jpg','Popcorn'],[F+'no-hotdog.jpg','Round hot dog slices']],'three')}${tip('Hard candy, too.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bowl',h:'Dairy isn’t off the menu.',p:'Pasteurized plain yogurt and soft cheese are fine.'})
 +sec(`<h2>Can I season it?</h2>${rows([['salt','Skip added salt and sugar.','Salt is hard on his kidneys. Take out his portion, then season yours.']])}`));

const gag=()=>page(
 hero('GAGGING OR CHOKING?','Loud is usually okay. Silent isn’t.','Gagging helps protect his airway. Choking blocks it.',
  `<div class="cmp2"><figure><img src="${F}gag.jpg" alt=""><b class="ok">Gagging</b><small>Noisy. Tongue pushes out. He can still breathe.</small></figure><figure><img src="${N}rs-choke.jpg" alt=""><b class="no">Choking</b><small>Weak or silent cough. Can’t cry or breathe.</small></figure></div>`)
 +sec(`<h2>If he’s choking, act right away.</h2>${`<div class="prows big">${[[F+'choke-call.jpg','Call 911 on speaker.','Or have someone call while you start.'],[F+'choke-back.jpg','Give 5 back blows.','Face down, head low and supported. Firm blows between his shoulders.'],[N+'rs-chest.jpg','Give 5 chest thrusts.','Face up, head low. Heel of one hand, just below his nipples.']].map((x,i)=>`<div><img src="${x[0]}" alt=""><div><b>${num(i+1)}${x[1]}</b><span>${x[2]}</span></div></div>`).join('')}</div>`}
  <div class="urgent3"><p>Repeat 5 and 5 until it’s out. If he stops responding, start CPR on a flat surface. 911 will guide you.</p></div>`)
 +sec(`<h2>Two things not to do.</h2>${rows([['mouth','Don’t sweep his mouth.','Only take out food you can see and reach.'],['tummy','No Heimlich on babies.','Tummy thrusts can hurt him under 1. Use chest thrusts.']])}`)
 +sec(`<h2>And if he’s only gagging?</h2><p class="lead">Stay close, stay calm and let him clear it. It happens a lot while he learns, and it gets less common with practice.</p>`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Take an infant CPR class.',p:'It’s much easier to learn these moves before you need them.'}));

const W=[['Banana',N+'rs-ban-spoon.jpg','Mash it up and wait for him to open his mouth.',N+'rs-ban-hand.jpg','Long enough to poke out of his fist.'],['Beef',N+'rs-beef-puree.jpg','Blend cooked beef with a little liquid until smooth.',N+'rs-beef-log.jpg','Soft ground beef, shaped into a finger-length log.'],['Egg',F+'al-egg.jpg','Scrambled all the way through, then mashed.',F+'opt-egg.jpg','A thin omelet, cooked through, cut into strips.'],['Avocado',F+'tx-avo-2.jpg','Ripe avocado, mashed with a fork.',F+'opt-avocado.jpg','Thick wedges that stick out of his fist.']];
const ways=()=>page(
 hero('WAYS TO SERVE','Same food, two ways.','Spoon, fingers or both. No need to pick a team.',
  tabsOn(0,W.map(w=>[w[0],fig2([[w[1],'On a spoon',w[2]],[w[3],'In his hands',w[4]]])])))
 +sec(`<h2>How soft is soft enough?</h2>${side(F+'squish2.jpg','Press it between your thumb and finger. If it squashes easily, his gums can handle it.')}`)
 +sec(`<h2>And how do I offer it?</h2>${rows([['chair','Sit him upright.','In his high chair, with you right there.'],['pause','Offer, then wait.','Let him lean in, or pick it up himself.'],['heart','Let him call it.','He decides how much, and when he’s done.']])}`)
 +sec(`<h2>What else can he have?</h2><p class="lead">More than you’d think. See how to serve each one at his age.</p>${lnk('See all 59 foods','foodlist')}`));

const cups=()=>page(
 hero('HIS FIRST CUP','Which cup do I buy?','Just one small one. And you can skip the sippy.',
  strip3([[N+'cup-open.jpg','Open cup','From 6 months, with your help.'],[N+'cup-straw-sq.jpg','Straw cup','From around 6 months. Easy on the go.'],[N+'cup-sippy.jpg','Sippy cup','Handy, but optional.']]))
 +sec(`<h2>Why not a sippy?</h2><p class="lead">It’s a lot like a bottle. Open and straw cups teach his mouth something new.</p>`)
 +sec(`<h2>So, how {do|does} he learn?</h2>${steps([['Pour just a splash.','Less to spill while he {learn|learns} to tip.'],['Bring it to his lips.','Tilt it a little and let him go at his pace.'],['Make it part of mealtime.','A few sips with food.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'drop',h:'More on his bib than in his mouth?',p:'That’s part of learning. Tiny sips give him time to swallow.'})
 +sec(`<h2>And what goes in it?</h2>${nums([['4–8 oz','Water a day is plenty'],['No juice','Until after his first birthday']])}${tip('A little breast milk or formula is fine, too.')}`));

/* ================= First foods ================= */
const face=()=>page(
 hero('READING HIS CUES','Well, that’s a new face.','He can’t say “more” or “all done” yet. His face and hands can.',
  strip3([[N+'rs-spoon-use.jpg','More, please','Leans in, mouth open.'],[F+'ready.jpg','My turn','Reaches for the food.'],[F+'refuse-turn.jpg','All done','Turns away, lips closed.']]))
 +sec(`<h2>So, what do I do?</h2>${rows([['mouth','He leans in?','Offer a bite, then wait for him to swallow.'],['hand','He reaches out?','Hand him a loaded spoon or a soft, safe piece.'],['refuse','He turns away?','Stop there. No need for one more bite.']])}`)
 +sec(`<h2>And that face?</h2>${side(N+'ff-scrunch.jpg','A scrunch often means “new,” not “yuck.” Pause and see what he does next.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'face',h:'“No” today can be “yes” later.',p:'A new food can take lots of tastes to love. Try again another day, no pressure.'})
 +sec(`<h2>Let’s make meals fun.</h2>${rows([['play','Pick a happy, hungry-ish time.','Not too full, not too hungry, not too tired.'],['people','Pull up a chair.','Eat with him. {S} {learn|learns} by watching you.'],['clock','Keep it short and sweet.','Follow his lead, not the clock.']])}`));

const amt=()=>{const d=days(),on=d>=240?2:d>=205?1:0, m=nurse();return page(
 hero('HOW MUCH FOOD','Wait, that’s all he ate?','A few bites is a great start. Little tastes turn into little meals.',
  trio(on,[['First tastes','1–2 tsp','once a day',say('That’s really all it takes.','Right now he’s learning how food works, not filling up on it.')],['As he learns','1–2 tbsp','twice a day',say('A little more, a little more often.','You offer. He {decide|decides} how much.')],['By 8 months','3–4 tbsp','2–3 meals',say('Now it looks like a meal.','Some days he’ll finish it. Some days he won’t.')]]))
 +sec(`<h2>But is he getting enough?</h2><p class="lead">${m?(feed()==='Both'?'Breast milk and formula still cover':'Breast milk still covers'):fm()?'Formula still covers':feed()==='Both'?'Breast milk and formula still cover':'Breast milk still covers'} most of what he needs.</p>${rows([m?['drop','Is he nursing as often as before?','That’s where most of his calories come from.']:fm()?['bottle','Is he drinking his usual bottles?','About 24–32 oz a day is still where most of his calories come from.']:['bottle','Is he taking his usual bottles?','That’s where most of his calories come from.'],['diaper','Are his diapers as wet as usual?','A good sign he’s getting enough fluids.'],['up','Is he growing steadily?','That tells you more than an empty bowl.']])}${lnk('How milk and meals fit together','ffday')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bowl',h:'Big days, tiny days.',p:'Some days he’ll surprise you. Others, not so much. One meal doesn’t tell the whole story.'}))};

const slot=l=>`<div class="slots">${[...l].map(x=>`<i class="${x}">${x==='f'?I.bowl:nurse()?I.drop:I.bottle}</i>`).join('')}</div>`;
const day=()=>{const d=days(),n=d>=240?2:d>=205?1:0;return page(
 hero('A DAY WITH SOLIDS','So, where do meals fit?','No need to reinvent his day. Little meals slot in between his milk.',
  `${[['First tastes','one meal','mfmmmmm'],['As he learns','two meals','mfmmfmm'],['By 8 months','two or three','mfmfmfm']].map((x,i)=>`<div class="slotrow${i===n?' on':''}"><p><b>${x[0]}</b><span>${x[1]}</span></p>${slot(x[2])}</div>`).join('')}<p class="ends"><span>Morning</span><span>Evening</span></p>`,
  'Night feeds stay as they are, and every day will look a little different.')
 +sec(`<h2>How do I find his sweet spot?</h2><p class="lead">Somewhere between hungry and full is a lovely time to explore food.</p>${rows([['bottle','Too hungry?','Offer some milk first, so he’s not frustrated.'],['clock','Just had a big feed?','Give his tummy a little time.'],['play','Happy and curious?','Perfect. Pull up his high chair.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'sun',h:'Breakfast person or dinner person?',p:'Whatever works for you both is fine. Aim for 2–3 little meals by around 8 months.'})
 +sec(`<h2>And when do I add another?</h2><p class="lead">When he’s swallowing well and still leaning in for more. There’s no date to hit.</p>${lnk('Wait, that’s all he ate?','ffamount')}`))};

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
 +sec(`<h2>Any tips for the day we try it?</h2>${rows([['sun','Go early in the day.','When he’s well, so you can watch him for 2 hours.'],['bowl','Mix it into something familiar.','Small amounts count. It doesn’t need to be a meal of its own.'],['loop','Missed a few days?','Just offer it again.']])}`)
 +sec(`<h2>What would a reaction look like?</h2><p class="urgent2"><span>A few hives, but otherwise fine? Stop that food and call his pediatrician.</span><span>Hives all over, vomiting, a swollen face or lips, or trouble breathing? Call 911.</span></p>`))}</div>`};

const order=(a,b,w)=>`<div class="ord ${w?'yes':''}"><div>${I[a[0]]}<b>${a[1]}</b><span>${a[2]}</span></div><i>›</i><div>${I[b[0]]}<b>${b[1]}</b><span>${b[2]}</span></div></div>`;
const mk=()=>nurse()?'drop':'bottle';
const lessMilk=()=>page(
 hero('MILK & MEALS','Less interested in milk?','New tastes are exciting, but he still needs plenty of milk.',
  `<p class="qlab">If the meal comes first</p>${order(['bowl','Meal','Full tummy'],[mk(),'Milk','Less interested'])}<p class="qlab">Try milk first</p>${order([mk(),'Milk','Hungry and ready'],['bowl','Meal','A little later'],1)}`,
  'He gets his milk, then can explore food a little later.')
 +sec(`<h2>Could it be something else?</h2>${rows([['eye','Is he distracted?','Everything’s interesting now. A calm, dim room helps him focus.'],['nose','A stuffy nose or sore gums?','Both can make drinking uncomfortable for a few days.']])}`)
 +sec(`<h2>Is he eating too much food?</h2><p class="lead">A few tastes are enough to start. Build up slowly and let his appetite guide you.</p>${lnk('How much food is enough?','ffamount')}`)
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
 +sec(`<h2>What if he gags?</h2><p class="lead">Expect a little. It’s a reflex that protects him while he learns, so stay close and calm.</p>${lnk('Gagging or choking? Know the difference','rfsgag')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'carrot',h:'Earlier is easier.',p:'New textures before 9 months can help him take to more foods later.'})
 +sec(`<h2>Not a fan of the lumps?</h2><p class="lead">Try a favorite a new way. Same taste, just a new texture or size.</p>`))};

const fingers=()=>{const t=(a,b,c)=>`<div class="tl3 g3"><div><small>First foods</small><b>${a[0]}</b><span>${a[1]}</span></div><div class="on"><small>Learning</small><b>${b[0]}</b><span>${b[1]}</span></div><div><small>Toddler</small><b>${c[0]}</b><span>${c[1]}</span></div></div>`;return page(
 hero('FEEDING HIMSELF','He wants to do it himself.','It’s messy and slow, and it’s exactly how he learns.',
  tabsOn(0,[['Fingers',wide(N+'le-pincer.jpg','50% 40%')+t(['Whole hand','Rakes it in'],['Pinch','Picks up peas'],['Tiny bits','Even crumbs'])+say('Thumb, meet finger.','Offer soft, pea-size pieces to pick up.')],['Spoon',wide(F+'fl-textures.jpg','40% 30%')+t(['You load it','He {steer|steers}'],['He {dip|dips} it','With your help'],['He {scoop|scoops}','All by himself'])+say('You load, he {steer|steers}.','Hand him a loaded spoon. Keep a spare for you.')],['Cup',wide(F+'g-cups.jpg','30% 50%')+t(['You hold it','He {sip|sips}'],['Together','He {tip|tips} it'],['He holds it','Spills and all'])+say('Hands on, hands near.','Let him tip it himself, with your hand close by.')]]))
 +sec(`<h2>What if he grabs the spoon?</h2><p class="lead">Give him one of his own. You feed with yours while he practices with his.</p>${lnk('Which cup do I buy?','rfscups')}`)
 +sec(`<h2>And now there’s food everywhere.</h2>${side(N+'ml-alldone.jpg','That’s how he learns. Wipe up at the end, not after every bite.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bowl',h:'He may eat a little less for now.',p:'Feeding himself is hard work. It’s fine to help with a few spoonfuls.'})
 +sec(`<h2>Getting frustrated?</h2><p class="lead">Offer a little help, then let him try again.</p>`))};

/* ================= Family meals ================= */
const mlday=()=>{const M=nurse(),m=(s)=>['m',M?'Nurse':'Milk',s];const row=([c,b,s])=>`<div class="dr ${c}"><i>${c==='m'?I[mk()]:c==='s'?I.apple:I.bowl}</i><b>${b}</b><span>${s}</span></div>`;
 return page(
 hero('A DAY OF MEALS','Three meals? When?!','His naps can help you find a rhythm.',
  `<div class="dayl"><p>Morning</p>${row(m('When he wakes'))}${row(['f','Breakfast','Oatmeal and mashed berries'])}<p>After his morning nap</p>${row(m('When he wakes'))}${row(['f','Lunch','Lentils and sweet potato'])}<p>After his afternoon nap</p>${row(['s','A little snack','Yogurt or soft fruit'])}${row(['f','Dinner','What you’re having, his way'])}${row(m('Before bed, then brush his teeth'))}</div>`,
  M?'Just an example. Nurse whenever he needs it.':'Just an example. Offer milk whenever he needs it.')
 +sec(`<h2>But what if he has other plans?</h2>${rows([['moon','Too tired to eat?','Move the meal, not the nap.'],['bowl','Not hungry at mealtime?',M?'Space out nursing and snacks a bit more.':'Space out milk and snacks a bit more.'],['apple','Hungry between meals?','That’s what a snack is for.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bowl',h:'A snack is just a mini meal.',p:'Same good food, just less of it, at the table.'})
 +sec(`<h2>And what do I make?</h2><p class="lead">Often, what you’re already having. Take his portion out before you add salt.</p>${lnk('Family meal ideas','mlideas')}`))};

const mlamt=()=>{const M=nurse(),d=days(),on=d>=365?2:1;const B=M?[['6–8 months','4–6','feeds a day'],['9–12 months','3–4','feeds a day'],['After 1','It varies','feeds a day']]:[['6–8 months','32 oz','milk a day, at most'],['9–12 months','About 24','oz of milk a day'],['After 1','16–24','oz of milk a day']];
 return page(
 hero('HOW MUCH','How much is enough?','Big days, small days. It evens out over the week.',
  `${vh(M?'His feeds drop on their own.':'His milk drops on its own.')}<div class="g3 tl3">${B.map((x,i)=>`<div class="${i===on?'on':''}"><small>${x[0]}</small><b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>`,
  M?'He’ll naturally nurse less as he eats more.':'He’ll naturally drink less as he eats more.')
 +sec(`<h2>And what takes its place?</h2>${tiles3([['bowl','3 meals','A day'],['apple','1–2 snacks','A day'],['cup','4–8 oz','Water a day']])}`)
 +sec(`<h2>So, how much goes on his plate?</h2><p class="lead">Start with a spoonful or two of each food. If he wants more, offer more.</p>${rows([['refuse','Watch for “all done.”','Turning away, closing his mouth or playing with food.'],['heart','Skip the “one more bite.”','You pick what. He {pick|picks} how much.']])}`)
 +sec(`<h2>He barely touched dinner. Do I worry?</h2><p class="lead">Not over one meal. These tell you more:</p>${tiles3([['up','Growing steadily','At checkups'],['diaper','Wet diapers','As usual'],['play','Alert & active','When awake']])}`)
 +help('Eating much less, fewer wet diapers, or worried about his growth?','Call his pediatrician.'))};

const allMilk=()=>page(
 hero('MILK & MEALS','All milk, no meals?','Milk is easy. Eating takes a little more effort.',
  `<p class="qlab">${nurse()?'If he’s just nursed':'If he’s just had a big milk feed'}</p>${order([mk(),'Milk','Full tummy'],['bowl','Meal','Less interested'])}<p class="qlab">Try switching things around</p>${order(['bowl','Meal','Ready to explore'],[mk(),'Milk','Afterward'],1)}`,
  'A new order can make all the difference, and he still gets the milk he needs.')
 +sec(`<h2>Is he filling up on milk?</h2><p class="lead">${nurse()?'About 3–4 feeds a day is plenty now. More than that can leave no room for food.':'About 24 oz a day is plenty now. More than that can leave no room for food.'}</p>${lnk('Balancing his milk & meals','mlamount')}`)
 +sec(`<h2>How do I make meals more tempting?</h2>${rows([['clock','Catch him at the right moment.','Not too full, not too hungry, not too tired.'],['heart','Start with something he loves.','A familiar favorite gets him interested.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'Milk still matters.',p:nurse()?'It’s a big part of what he eats until he {turn|turns} one. He’ll nurse a little less as he eats more.':'It’s a big part of what he eats until he {turn|turns} one. He’ll drink a little less as he eats more.'})
 +help('Not gaining weight, or refusing most foods for weeks?','Call his pediatrician.'));

const IDEAS=[['Breakfast',['pancakes','omelet','eggybread','tofuscramble']],['Lunch',['lentil','pasta','fritters','shrimprice']],['Dinner',['chili','salmon','meatballs','cottagepie']],['Snacks',['yogurt','eggbites','muffins','tahinibites']]];
const ideas=()=>{const R=(window.__fb&&window.__fb.RECIPES)||[],h=new Date().getHours(),on=h<10?0:h<14?1:2;return page(
 hero('FAMILY MEAL IDEAS','What’s cooking?','Easy meals the whole family can eat.',
  tabsOn(on,IDEAS.map(([t,ids])=>[t,`<div class="cmp2 rc">${ids.map(id=>R.find(r=>r.id===id)).filter(Boolean).map(r=>`<figure role="button" tabindex="0" onclick="openPage('chg:Feeding:mock:recipe-${r.id}')"><img src="${F+r.pic}.jpg" alt=""><b>${r.n}</b><small>${r.time}</small></figure>`).join('')}</div>`]))+lnk('See all 20 recipes','recipes'))
 +sec(`<h2>No recipe? No problem.</h2><p class="lead">Put a little of each on his plate.</p><div class="wide"><img src="${N}ml-plate.jpg" alt=""></div>${chain([['bowl','Iron-rich','Meat or beans'],['leaf','Fruit or veg','Soft and ripe'],['rice','Grains','Pasta or toast']]).replace(/<i>›<\/i>/g,'<i>+</i>')}`)
 +sec(`<h2>How do I make mine work for him?</h2>${rows([['salt','Take his out first.','Then add salt to yours.'],['squish','Do the squish test.','It should mash easily between your thumb and finger.'],['hand','Make it easy to grab.','Strips or pea-size, depending on his grab.'],['heart','Add something he loves.','A familiar favorite next to the new stuff.']])}${lnk('How to make his portion safe','rfswaiton')}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'bowl',h:'Honey-glazed? Not for him.',p:'No honey before his first birthday, even cooked.'}))};

const one=()=>{const b=nurse()||feed()!=='Formula';return page(
 hero('TURNING ONE','Already?!','Remember those tiny feeds? Look at him now.',
  strip3([[N+'ml-sip.jpg','Now','Sips from a cup.'],[F+'no-milk.jpg','At 12 months','Whole milk.'],[F+'bottle-cup.jpg','By 18 months','Bye-bye, bottles.']]))
 +sec(`<h2>What’s he drinking at one?</h2><div class="stopt"><span class="sq">${I.cup}</span><div><strong>16–24 oz</strong><small>Whole milk a day, from a cup. Formula can stop.</small></div></div>${tip('Until then, keep practicing with water, breast milk or formula in an open or straw cup.')}`)
 +sec(`<h2>So, which bottle goes first?</h2>${steps([['Start with the morning bottle.','Offer that milk in a cup at breakfast instead.'],['Swap the after-nap one next.','About a week later. One at a time is easier.'],['Save bedtime for last.','It’s his comfort bottle. Extra cuddles help.']])}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'moon',h:'No bottles in bed.',p:'Milk sitting on new teeth can cause cavities. Brush after his last drink.'})
 +(b?sec(`<h2>Still nursing or pumping?</h2><p class="lead">Keep going for as long as you both want, or stop when you’re ready. Both are fine.</p>${lnk('Ready to stop? Here’s how','wean')}`):''))};

return {ready,milkSolids,allergens,wait,gag,ways,cups,face,amt,day,tracker,lessMilk,textures,fingers,mlday,mlamt,allMilk,ideas,one,
 _al:{tried,save,names:Object.fromEntries(AL.map(a=>[a[0],a[1]])),open:k=>{alOpen=AL.findIndex(a=>a[0]===k)}}};
})();
