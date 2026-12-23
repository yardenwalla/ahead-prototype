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

const {mini,foot}=window.FDX_SUBS4._k;

/* ================= Ready for solids ================= */
const ready=()=>page(
 hero('HOW TO TELL HE’S READY','What does ready look like?','You’ll want to see all three, usually around 6 months.',
  tabsOn(0,[['Steady head',wide(F+'sign-head.jpg?v=4','50% 25%')+say('Nice and steady.','{S} {hold|holds} his head up on his own and {turn|turns} it without wobbling.')],['Sits upright',wide(F+'sign-sits.jpg?v=4','50% 30%')+say('Sitting tall.','{S} {sit|sits} up with a little support, without slumping to the side.')],['Swallows it',wide(N+'rs-swallow.jpg','50% 25%')+say('It stays in.','{S} {move|moves} a tiny taste to the back of his mouth and {swallow|swallows} it.')]]))
 +sec(`<h2>But how do you check the last one?</h2><p class="lead">Once he has the first two, offer a tiny taste.</p>${fig2([[N+'rs-swallow.jpg','Swallows it','He’s ready to start.'],[F+'sign-spoon.jpg','Pushes it out','Try again in a week or two.']])}${tip('That push is a reflex. It fades with time.')}${lnk('How to make his first bite','rfsways')}`)
 +sec(`<h2>He watches every bite you take.</h2>${side(F+'sign-interest2.jpg','He’s curious, and that’s a great start. But plenty of babies stare before they’re ready.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'Waiting is fine, too.',p:'Most babies are ready around 6 months, and never before 4. Born early? Ask his pediatrician.'}));

const milkSolids=()=>page(
 hero('FITTING FOOD INTO HIS DAY','One little taste a day.','That’s the only change. His milk stays the same.',
  `<div class="slotrow on"><p><b>His day with food</b><span>example</span></p>${slot('mfmmmmm')}</div><p class="ends"><span>Morning</span><span>Evening</span></p>`)
 +sec(`<h2>So when do you offer it?</h2>${side(F+'ready-hero.jpg','Between hungry and full. Give him a little milk first, then a teaspoon or two of food.')}${tip('Too hungry, and he’ll only want his milk.')}`)
 +sec(`<h2>If milk does it all, why start?</h2><p class="lead">${fm()?'He’s learning a whole new way to eat. Foods rich in iron are a great place to begin.':'He’s learning to eat, and the iron he was born with is running low. These help.'}</p>${strip([[F+'iron-meat.jpg','Meat'],[F+'iron-beans.jpg','Beans'],[F+'iron-oats.jpg','Baby cereal']],'three')}${tip('Look for “iron-fortified” on the cereal box.')}${lnk('Find something to try','foodlist')}`)
 +sec(`<h2>Then his menu grows with him.</h2>${strip3([[N+'menu-6.jpg','6 months','A few tastes'],[N+'menu-9.jpg','9 months','Small meals'],[N+'menu-12.jpg','12 months','Family meals']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'cup',h:'He can have a little water, too.',p:'From 6 months, offer sips with meals. Keep it to 8 oz a day, so he has room for milk.',flinks:[['Which cup do I buy?','rfscups']]}));

const AL=[['peanut','Peanut','Peanut butter, not peanuts.','Whole nuts are a choking risk, so babies try it as smooth peanut butter.','srvnutbutter'],['egg','Egg','The whole egg counts.','Egg allergy is common in babies, and most outgrow it.','srvegg'],['dairy','Dairy','Yogurt can come before milk.','Cow’s milk as a drink waits until his first birthday.','srvyogurt'],['wheat','Wheat','It’s not just bread.','Wheat cereal and soft pasta count, too.','srvpasta'],['soy','Soy','Tofu makes an easy first taste.','It’s soft, mild and simple to mash.','srvtofu'],['fish','Fish','Fish is on the menu, too.','Low-mercury fish like salmon are the ones to choose.','srvsalmon'],['shellfish','Shellfish','No need to save it for later.','Shrimp is a common one to start with.','srvshrimp'],['sesame','Sesame','Meet tahini.','It’s sesame seed paste, and it’s in hummus, too.','srvhummus'],['treenuts','Tree nuts','Each nut is a little different.','Almond doesn’t count as cashew. Each gets its own first taste.','srvnutbutter']];
const grid=(on,done)=>`<div class="alg">${AL.map((a,j)=>`<a role="button" tabindex="0" data-tab="${j}" class="${j===on?'on':''}${done.includes(a[0])?' dn':''}"><span><img src="${F}al-${a[0]}.jpg" alt=""></span><b>${a[1]}</b></a>`).join('')}</div>`;
const allergens=()=>page(
 hero('ALLERGENS','Wait, peanut already?','Yes! Starting early may help prevent food allergies.',
  `${vh('The 9 to try')}${grid(0,[])}${AL.map((a,j)=>`<div class="tpanel" data-pn="${j}"${j?' hidden':''}>${say(a[2],a[3])}</div>`).join('')}`)
 +sec(`<h2>Not on day one, though.</h2>${rows([['spoon','Let a few first foods go well.','Usually in his first weeks of solids.'],['clock','Then, one new allergen at a time.','At home when he’s well, so you can watch him for 2 hours.'],['loop','Once it goes well, don’t stop.','A few times a week helps his body stay used to it.']])}${lnk('See his first taste of each','ffallergens')}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'nut',h:'Ask before his first peanut.',p:'If he has severe eczema or an egg allergy, talk to his pediatrician. He may need a test.'})
 +sec(`<h2>What would a reaction look like?</h2>${side(F+'rash-hives.jpg','Look for hives. They’re raised, itchy bumps, usually within 2 hours.')}<p class="urgent2"><span>A few hives, but otherwise fine? Stop that food and call his pediatrician.</span><span>Hives all over, vomiting, a swollen face or lips, or trouble breathing? Call 911.</span></p>`));

const wait=()=>page(
 hero('FOODS TO WAIT ON','Not ready for his plate.','A few foods wait until he {turn|turns} one. Most just need a little prep.',
  strip3([[F+'no-honey.jpg','Honey','Unsafe, even baked in.'],[F+'no-milk.jpg','Cow’s milk','Fine in cooking, not as a drink.'],[F+'no-juice.jpg','Juice','Whole fruit is the better pick.']]))
 +sec(`<h2>Grapes can stay. Just not whole.</h2><p class="lead">Round, hard or sticky foods can block his airway, so change how you serve them.</p>
  <div class="swap"><div class="swh"><b class="no">Not like this</b><i></i><b class="ok">Try this</b></div>${[[F+'no-grapes.jpg','Whole grapes',F+'sv-grape-quarter.jpg','Quartered lengthwise'],[F+'ing-carrot.jpg','Raw carrot',F+'carrot.jpg','Cooked until squishy'],[F+'sv-al-pb-spoon.jpg','Thick nut butter',N+'al-pb-thin.jpg','Thinned nut butter']].map(x=>`<div><figure><img src="${x[0]}" alt=""><span>${x[1]}</span></figure><i>›</i><figure><img src="${x[2]}" alt=""><span>${x[3]}</span></figure></div>`).join('')}</div>
  ${lnk('See how to serve other foods','foodlist')}`)
 +sec(`<h2>Skip these, even cut up.</h2><p class="lead">They’re still a choking risk.</p>${strip([[F+'no-nuts.jpg','Whole nuts'],[F+'no-popcorn.jpg','Popcorn'],[F+'no-hotdog.jpg','Round hot dog slices']],'three')}${tip('Hard candy, too.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bowl',h:'Dairy isn’t off the menu.',p:'Pasteurized plain yogurt and soft cheese are fine.'})
 +sec(`<h2>Season yours last.</h2>${rows([['salt','Skip added salt and sugar.','Take out his portion first. Salt is hard on his kidneys.']])}`));

const portion=()=>page(
 hero('HIS PORTION, MADE SAFE','Same grapes. Safer shape.','Whole, they can block his airway. Quartered the long way, he can handle them.',
  fig2([[F+'no-grapes.jpg','Yours','Whole and round'],[F+'sv-grape-quarter.jpg','His','Quartered lengthwise']]))
 +sec(`<h2>What else needs a quick fix?</h2><p class="lead">Look for anything round, hard or sticky.</p>
  <div class="swap"><div class="swh"><b class="no">Not like this</b><i></i><b class="ok">Try this</b></div>${[[F+'ing-carrot.jpg','Raw carrot',F+'carrot.jpg','Cooked until squishy'],[F+'sv-al-pb-spoon.jpg','Thick nut butter',N+'al-pb-thin.jpg','Thinned nut butter']].map(x=>`<div><figure><img src="${x[0]}" alt=""><span>${x[1]}</span></figure><i>›</i><figure><img src="${x[2]}" alt=""><span>${x[3]}</span></figure></div>`).join('')}</div>${lnk('See how to serve other foods','foodlist')}`)
 +sec(`<h2>Not sure it’s soft enough?</h2>${side(F+'squish2.jpg','Give it a squeeze. If it squashes easily between your fingers, his gums can handle it.')}`)
 +sec(`<h2>A few stay on your plate.</h2><p class="lead">They’re a choking risk, even cut up.</p>${strip([[F+'no-nuts.jpg','Whole nuts'],[F+'no-popcorn.jpg','Popcorn'],[F+'no-hotdog.jpg','Hot dog slices']],'three')}${tip('Hard candy, too. And no honey until he {turn|turns} one.')}`)
 +sec(`<h2>Take his out before the salt.</h2>${side(N+'ml-his-dinner.jpg','Too much is hard on his kidneys. Set his aside, then season yours.')}${lnk('Gagging or choking? Know the difference','rfsgag')}`));

const gag=()=>page(
 hero('GAGGING OR CHOKING?','Can you hear him?','Gagging is noisy, and it protects his airway. Choking is often quiet, and blocks it.',
  `<div class="cmp2"><figure><img src="${F}gag.jpg" alt=""><b class="ok">Gagging</b><small>Noisy. Tongue pushes out. He can still breathe.</small></figure><figure><img src="${N}rs-choke.jpg" alt=""><b class="no">Choking</b><small>Weak or silent cough. Can’t cry or breathe.</small></figure></div>`)
 +sec(`<h2>If he’s choking, act right away.</h2>${`<div class="prows big">${[[F+'choke-call.jpg','Call 911 on speaker.','Or have someone call while you start.'],[F+'choke-back.jpg','Give 5 back blows.','Face down, head low and supported. Firm blows between his shoulders.'],[N+'rs-chest.jpg','Give 5 chest thrusts.','Face up, head low. Heel of one hand, just below his nipples.']].map((x,i)=>`<div><img src="${x[0]}" alt=""><div><b>${num(i+1)}${x[1]}</b><span>${x[2]}</span></div></div>`).join('')}</div>`}
  <div class="urgent3"><p>Repeat 5 and 5 until it’s out. If he stops responding, start CPR on a flat surface. 911 will guide you.</p></div>`)
 +sec(`<h2>Two things not to do.</h2>${rows([['mouth','Don’t sweep his mouth.','Only take out food you can see and reach.'],['tummy','No Heimlich on babies.','Tummy thrusts can hurt him under 1. Use chest thrusts.']])}`)
 +sec(`<h2>Only gagging? Let him work it out.</h2><p class="lead">Stay close and calm. It gets less common with practice.</p>`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Take an infant CPR class.',p:'It’s easier to learn these moves before you need them.'}));

const W=[['Banana',N+'rs-ban-spoon.jpg','Mash it up and wait for him to open his mouth.',N+'rs-ban-hand.jpg','Long enough to poke out of his fist.'],['Beef',N+'rs-beef-puree.jpg','Blend cooked beef with a little liquid until smooth.',N+'rs-beef-log.jpg','Soft ground beef, shaped into a finger-length log.'],['Egg',F+'al-egg.jpg','Scrambled all the way through, then mashed.',F+'opt-egg.jpg','A thin omelet, cooked through, cut into strips.'],['Avocado',F+'tx-avo-2.jpg','Ripe avocado, mashed with a fork.',F+'opt-avocado.jpg','Thick wedges that stick out of his fist.']];
const ways=()=>page(
 hero('FROM KITCHEN TO HIGH CHAIR','Let’s make that first bite.','Mash it for a spoon, or cut it for his hands. Either way works.',
  tabsOn(0,W.map(w=>[w[0],fig2([[w[1],'On a spoon',w[2]],[w[3],'In his hands',w[4]]])])))
 +sec(`<h2>${num(1)}Is it soft enough?</h2>${side(F+'squish2.jpg','Give it a squeeze. If it squashes easily between your fingers, his gums can handle it.')}`)
 +sec(`<h2>${num(2)}Now, sit him up.</h2>${side(N+'rs-seated.jpg','Buckled in, upright, feet supported. It helps him swallow safely.')}`)
 +sec(`<h2>${num(3)}Offer it, then wait.</h2><p class="lead">Let him come to the food. That’s how he learns to be in charge.</p>${fig2([[N+'rs-spoon-use.jpg','With a spoon','Hold it near his mouth.'],[N+'rs-ban-hand.jpg','With his hands','Put a strip on his tray.']])}`)
 +sec(`<h2>${num(4)}One bite, and he’s done?</h2>${side(N+'ff-nottoday.jpg','That counts as a meal. When he turns away, stop there and try again tomorrow.')}${lnk('How much food is enough?','ffamount')}`)
 +sec(`<h2>Banana’s only the beginning.</h2>${side(F+'tray.jpg','See how to serve each food at his age.')}${lnk('See all 59 foods','foodlist')}`));

const cups=()=>page(
 hero('HIS FIRST CUP','Which cup comes first?','Open or straw. Both teach him to sip, and he only needs a little water.',
  strip3([[N+'cup-open.jpg','Open cup','With your help.'],[N+'cup-straw-sq.jpg','Straw cup','Easy on the go.'],[N+'cup-sippy.jpg','Sippy cup','You can skip it.']]),
  'Start around 6 months.')
 +sec(`<h2>Why skip the sippy?</h2>${side(N+'cup-sippy.jpg','He drinks from it like a bottle. The other two teach him to sip.')}`)
 +sec(`<h2>Expect to wear some of it.</h2><p class="lead">Drinking from a cup takes practice.</p>${steps([['Pour just a splash.','Tiny sips give him time to swallow.'],['Bring it to his lips.','Tilt it a little and go slowly.'],['Keep it at the table.','A few sips with each meal.']])}`)
 +sec(`<h2>And what goes in it?</h2>${nums([['4–8 oz','Water a day is plenty'],['No juice','Until after his first birthday']])}${tip('Breast milk or formula can go in there, too.')}`));

/* ================= First foods ================= */
const face=()=>page(
 hero('READING HIS CUES','What’s he trying to tell you?','He can’t say it yet, so watch his face and hands.',
  strip3([[N+'rs-spoon-use.jpg','More, please','Leans in, mouth open.'],[F+'ready.jpg','My turn','Reaches for the food.'],[F+'refuse-turn.jpg','All done','Turns away, lips closed.']]))
 +sec(`<h2>And here’s how to answer.</h2>${rows([['mouth','Leaning in?','Offer a bite, then wait.'],['hand','Reaching out?','Give him a spoon or a soft piece.'],['refuse','Turning away?','Stop there, so he learns to trust his tummy.']])}`)
 +sec(`<h2>That scrunch is mostly surprise.</h2>${side(N+'ff-scrunch.jpg','It often means “new,” not “yuck.” Wait and see if he wants more.')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'face',h:'Don’t give up on it yet.',p:'A new food can take 10 tries or more. Bring it back another day.'})
 +sec(`<h2>You’re the best part of the meal.</h2><p class="lead">He learns by watching you, so eat together.</p><div class="wide"><img src="${F}fl-ready.jpg" alt="" style="object-position:50% 40%"></div>${tip('When he loses interest, you’re both done.')}`));

const amt=()=>{const d=days(),on=d>=240?2:d>=205?1:0, m=nurse(),f=fm();return page(
 hero('HOW MUCH FOOD','Wait, that’s all he ate?','Two bites can be a good meal.',
  trio(on,[['First tastes','1–2 tsp','once a day',say('That’s really all it takes.','He’s learning how to eat, not filling up.')],['As he learns','1–2 tbsp','twice a day',say('A little more, a little more often.','You offer. He {decide|decides} how much.')],['By 8 months','3–4 tbsp','2–3 meals',say('Now it looks like a meal.','Some days he’ll finish it. Some days he won’t.')]]))
 +sec(`<h2>Food is practice. Milk is still the meal.</h2><p class="lead">So look here, not at his bowl.</p>${tiles3([[m?'drop':'bottle',m?'Nursing':'Bottles',f?'About 24–32 oz a day.':'About as often as before.'],['diaper','Wet diapers','As many as usual.'],['up','Growth','Steady at checkups.']])}${lnk('How milk and meals fit together','ffday')}`)
 +sec(`<h2>Tomorrow, he may want the whole bowl.</h2><p class="lead">His appetite changes from day to day. Follow his lead.</p><div class="wide"><img src="${N}ff-reach.jpg" alt="" style="object-position:50% 35%"></div>`))};

const slot=l=>`<div class="slots">${[...l].map(x=>`<i class="${x}">${x==='f'?I.bowl:nurse()?I.drop:I.bottle}</i>`).join('')}</div>`;
const day=()=>{const d=days(),n=d>=240?2:d>=205?1:0;return page(
 hero('A DAY WITH SOLIDS','Is he ready for meal two?','Yes, if he’s swallowing well and still wants more. There’s no set date.',
  `${[['First tastes','one meal','mfmmmmm'],['As he learns','two meals','mfmmfmm'],['By 8 months','two or three','mfmfmfm']].map((x,i)=>`<div class="slotrow${i===n?' on':''}"><p><b>${x[0]}</b><span>${x[1]}</span></p>${slot(x[2])}</div>`).join('')}<p class="ends"><span>Morning</span><span>Evening</span></p>`,
  'An example. Night feeds stay the same.')
 +sec(`<h2>So where does the new one go?</h2>${side(F+'first-foods.jpg','In a gap between two milk feeds. Keep his milk as it is.')}`)
 +sec(`<h2>Go by his mood, not the clock.</h2>${rows([['bottle','Too hungry?','Offer some milk first.'],['clock','Just had a big feed?','Wait a little while.'],['play','Happy and curious?','Perfect. Pull up his high chair.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'sun',h:'Which meal comes first?',p:'Whichever one is calmest at your house.'}))};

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
 `<section class="hero"><div class="herocopy"><div class="eyebrow">ALLERGENS</div><h1>Let’s add them to his menu.</h1><p>Try one at a time, then keep it on the menu.</p></div><div class="viz"><div class="alst"><b>What’s he tried?</b><span>${t.length} of 9</span></div><div class="albar"><i style="width:${t.length/9*100}%"></i></div>${grid(on,t)}</div>${window.FDX_SPARK}</section>`
 +AL.map((a,j)=>{const k=a[0],x=FT[k],m=MORE[k];return `<div data-pn="${j}"${j===on?'':' hidden'}>${t.includes(k)
   ?sec(`<h2>${m[0]}</h2>${fig2([[m[1],m[2],m[3]],[m[4],m[5],m[6]]])}${tip('How often? '+(m[7]||'A few times a week.'))}${lnk('More ways to serve '+m[8],a[4])}<button type="button" class="undo" data-untry="${k}">Not yet? Take it off the list</button>`)
   :sec(`<h2>His first taste of ${a[1].toLowerCase()}.</h2><div class="prows">${[[x[0],x[1],x[2]],[x[3],TASTE[1],TASTE[2]]].map((r,i)=>`<div><img src="${r[0]}" alt=""><div><b>${num(i+1)}${r[1]}</b><span>${r[2]}</span></div></div>`).join('')}</div>${x[4]?tip(x[4]):''}<button type="button" class="fbtn" data-try="${k}">He’s tried it</button>`)}</div>`}).join('')
 +sec(`<h2>Pick a boring morning.</h2>${rows([['sun','Go early in the day.','When he’s well, so you can watch him for 2 hours.'],['bowl','Mix it into something familiar.','Small amounts count.'],['loop','Missed a few days?','Just offer it again.']])}`)
 +sec(`<h2>What would a reaction look like?</h2><p class="urgent2"><span>A few hives, but otherwise fine? Stop that food and call his pediatrician.</span><span>Hives all over, vomiting, a swollen face or lips, or trouble breathing? Call 911.</span></p>`))}</div>`};

const order=(a,b,w)=>`<div class="ord ${w?'yes':''}"><div>${I[a[0]]}<b>${a[1]}</b><span>${a[2]}</span></div><i>›</i><div>${I[b[0]]}<b>${b[1]}</b><span>${b[2]}</span></div></div>`;
const mk=()=>nurse()?'drop':'bottle';
const lessMilk=()=>page(
 hero('MILK & MEALS','Less interested in milk?','Food is new and exciting. Milk is the same old menu.',
  `<p class="qlab">If the meal comes first</p>${order(['bowl','Meal','Full tummy'],[mk(),'Milk','Less interested'])}<p class="qlab">Try milk first</p>${order([mk(),'Milk','Hungry and ready'],['bowl','Meal','A little later'],1)}`,
  'He still needs plenty of milk.')
 +sec(`<h2>Did his meals get big, fast?</h2>${side(N+'ff-lentil.jpg','A full bowl leaves less room for milk. Build up slowly.')}${lnk('How much food is enough?','ffamount')}`)
 +sec(`<h2>Or is something bugging him?</h2>${rows([['eye','Everything’s more interesting now.','A calm, dim room helps.'],['nose','A stuffy nose or sore gums?','Drinking can be uncomfortable for a few days.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'A little less can be normal.',p:nurse()?'Shorter feeds can still be full feeds. Check his wet diapers and growth.':'Keep offering his usual feeds, and let him stop when he’s full.'})
 +help('Drinking much less, fewer wet diapers or very sleepy?','Call his pediatrician now.'));

/* ================= Learning to eat ================= */
const fingerFirst=()=>{try{return !!(window.__chg&&window.__chg.local&&window.__chg.local.approach==='finger')}catch(e){return false}};
const tx=(l,h,p,m)=>`${strip(l,'three')}${say(h,p)}<p class="mv">${m}</p>`;
const textures=()=>{const on=days()>=213?1:0,b=fingerFirst();const P=tabsOn(on,[['Smooth',tx([[N+'ff-avo.jpg','Avocado'],[N+'ff-oat.jpg','Oatmeal'],[N+'ff-lentil.jpg','Lentils']],'Silky and a little runny.','Blend it, then thin it with his usual milk.','Move on when {s} {swallow|swallows} it easily.')],['Mashed',tx([[N+'ff-sweet.jpg','Sweet potato'],[N+'ff-banana.jpg','Banana'],[N+'ff-eggbits.jpg','Egg']],'A few little lumps.','Swap the blender for a fork.','Move on when {s} {eat|eats} them easily.')],['Pieces',tx([[N+'ff-avospear.jpg','Avocado'],[N+'ff-broc.jpg','Broccoli'],[N+'ff-sp-dice.jpg','Sweet potato']],'Soft pieces to feed himself.','Start with finger-length strips he can hold.','Go pea-size once {s} can pinch them.')]]);
 const B=tabsOn(on,[['Strips',tx([[N+'ff-avospear.jpg','Avocado'],[N+'rs-ban-hand.jpg','Banana'],[N+'ff-broc.jpg','Broccoli']],'Something to get his hands on.','Soft and finger-length, so a little sticks out of his fist.','Move on when {s} can pinch with his thumb and finger.')],['Pieces',tx([[N+'ff-ban-dice.jpg','Banana'],[N+'ff-egg-dice.jpg','Egg'],[N+'ff-sp-dice.jpg','Sweet potato']],'Look at that little pinch!','Soft and pea-size, so he can pick them up.','Move on when {s} {chew|chews} soft pieces easily.')],['More to chew',tx([[F+'plate-chicken.jpg','Chicken'],[N+'ff-toast.jpg','Toast'],[F+'rc-shrimprice.jpg','Rice']],'A little more like your plate.','Shredded meat, toast and soft-cooked rice.','Up next: family meals, cut his size.')]]);
 return page(
 hero('BITE BY BITE','What’s next on his tray?','A little more to chew, one step at a time.',
  `<div class="path"><span>He started with</span><a role="button" tabindex="0" data-pt="0" class="${b?'':'on'}">Purées</a><a role="button" tabindex="0" data-pt="1" class="${b?'on':''}">Finger foods</a></div><div data-pp="0"${b?' hidden':''}>${P}</div><div data-pp="1"${b?'':' hidden'}>${B}</div>`)
 +sec(`<h2>But he hardly has any teeth.</h2>${side(F+'squish2.jpg','His gums can mash anything your fingers can easily squash.')}`)
 +sec(`<h2>And if he gags?</h2><p class="lead">It’s a reflex that protects him while he learns. Stay close and calm.</p>${lnk('Gagging or choking? Know the difference','rfsgag')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'carrot',h:'Earlier is easier.',p:'New textures before 9 months can help him take to more foods later.'})
 +sec(`<h2>Change the lumps, not the food.</h2><p class="lead">If he’s not a fan, make a favorite a little chunkier each time.</p><div class="wide"><img src="${F}textures.jpg" alt=""></div>`))};

const fingers=()=>{const t=(a,b,c)=>`<div class="tl3 g3"><div><small>First foods</small><b>${a[0]}</b><span>${a[1]}</span></div><div class="on"><small>Learning</small><b>${b[0]}</b><span>${b[1]}</span></div><div><small>Toddler</small><b>${c[0]}</b><span>${c[1]}</span></div></div>`;return page(
 hero('FEEDING HIMSELF','One skill at a time.','Fingers usually come first. The spoon and cup take longer.',
  tabsOn(0,[['Fingers',wide(N+'le-pincer.jpg','50% 40%')+t(['Whole hand','Rakes it in'],['Pinch','Picks up peas'],['Tiny bits','Even crumbs'])+say('Thumb, meet finger.','Offer soft, pea-size pieces to pick up.')],['Spoon',wide(F+'fl-textures.jpg','40% 30%')+t(['You load it','He {steer|steers}'],['He {dip|dips} it','With your help'],['He {scoop|scoops}','All by himself'])+say('You load, he {steer|steers}.','Hand him a loaded spoon. Keep a spare for you.')],['Cup',wide(F+'g-cups.jpg','30% 50%')+t(['You hold it','He {sip|sips}'],['Together','He {tip|tips} it'],['He holds it','Spills and all'])+say('Hands on, hands near.','Let him tip it himself, with your hand close by.')+lnk('Which cup do I buy?','rfscups')]]))
 +sec(`<h2>Bring two spoons.</h2>${side(N+'ml-scoop.jpg','He practices with one while you sneak in bites with the other.')}`)
 +sec(`<h2>Expect it to end up in his hair.</h2><p class="lead">Squishing food is how he gets to know it. Wipe up at the end.</p><div class="wide"><img src="${N}ml-alldone.jpg" alt="" style="object-position:50% 30%"></div>`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'clock',h:'He may eat a little less.',p:'Feeding himself is hard work. If he gets frustrated, help with a few spoonfuls.'}))};

/* ================= Family meals ================= */
const mlday=()=>{const M=nurse(),m=(s)=>['m',M?'Nurse':'Milk',s];const row=([c,b,s])=>`<div class="dr ${c}"><i>${c==='m'?I[mk()]:c==='s'?I.apple:I.bowl}</i><b>${b}</b><span>${s}</span></div>`;
 return page(
 hero('A DAY OF MEALS','Milk when he wakes. Then food.','His naps set the rhythm, so meals fall in between.',
  `<div class="dayl"><p>Morning</p>${row(m('When he wakes'))}${row(['f','Breakfast','Oatmeal and mashed berries'])}<p>After his morning nap</p>${row(m('When he wakes'))}${row(['f','Lunch','Lentils and sweet potato'])}<p>After his afternoon nap</p>${row(['s','A little snack','Yogurt or soft fruit'])}${row(['f','Dinner','What you’re having, his way'])}${row(m('Before bed, then brush his teeth'))}</div>`,
  M?'Just an example. Nurse whenever he needs it.':'Just an example. Offer milk whenever he needs it.')
 +sec(`<h2>When the day goes off script.</h2>${rows([['moon','Too tired to eat?','Move the meal, not the nap.'],['bowl','Not hungry at mealtime?',M?'Space out nursing and snacks.':'Space out milk and snacks.'],['apple','Hungry between meals?','That’s what a snack is for.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bowl',h:'A snack is just a mini meal.',p:'Give him the same food you’d serve at lunch, only less of it.'})
 +sec(`<h2>One dinner. Two plates.</h2>${fig2([[N+'ml-your-dinner.jpg','Yours','Salt it last.'],[N+'ml-his-dinner.jpg','His','Taken out first, soft and small.']])}${lnk('Family meal ideas','mlideas')}`))};

const mlamt=()=>{const M=nurse(),d=days(),on=d>=365?2:1;const B=M?[['6–8 months','4–6','feeds a day'],['9–12 months','3–4','feeds a day'],['After 1','It varies','feeds a day']]:[['6–8 months','32 oz','milk a day, at most'],['9–12 months','About 24','oz of milk a day'],['After 1','16–24','oz of milk a day']];
 return page(
 hero('BALANCING MILK & MEALS','He barely touched his dinner.','Look at the whole week, not one meal.',
  `${vh('One week of dinners.')}<div class="bars wkb">${[['Mon',.75],['Tue',.2],['Wed',1],['Thu',.5],['Fri',.12],['Sat',.85],['Sun',.6]].map(([t,v])=>`<div><i style="height:${Math.round(v*58)+4}px"></i><span>${t}</span></div>`).join('')}</div>`,
  'An example. Big days and small days are normal.')
 +sec(`<h2>Start smaller than you’d like.</h2><p class="lead">A spoonful or two of each food. Let him ask for more.</p>${rows([['refuse','Watch for “all done.”','He turns away, closes his mouth or plays.'],['heart','Skip the “one more bite.”','You pick what. He {pick|picks} how much.']])}`)
 +sec(`<h2>As meals grow, milk shrinks.</h2><p class="lead">Too much milk can leave no room for dinner.</p><div class="g3 tl3">${B.map((x,i)=>`<div class="${i===on?'on':''}"><small>${x[0]}</small><b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>${tip('Plus 3 meals, 1–2 snacks and 4–8 oz of water a day.')}`)
 +sec(`<h2>How to tell he’s eating enough.</h2>${tiles3([['up','Growing steadily','At checkups'],['diaper','Wet diapers','As usual'],['play','Alert & active','When awake']])}`)
 +foot('Eating much less, fewer wet diapers, or worried about his growth? Call his pediatrician.'))};

const allMilk=()=>page(
 hero('MILK & MEALS','All milk, no meals?','He’ll skip food if he’s already full of milk.',photo(N+'ff-cue-away.jpg','50% 30%'))
 +sec(`<h2>Try switching the order.</h2><p class="lead">He still gets his milk, only a little later.</p><div class="mt">${order(['bowl','Meal','Ready to explore'],[mk(),'Milk','Afterward'],1)}</div>`)
 +sec(`<h2>He may be drinking his dinner.</h2>${side(nurse()?F+'th-feedsnow.jpg':F+'milk-bottle.jpg',nurse()?'About 3–4 feeds a day is plenty now. More can leave no room for food.':'About 24 oz a day is plenty now. More can leave no room for food.')}${lnk('Balancing his milk & meals','mlamount')}`)
 +sec(`<h2>Give food a fighting chance.</h2>${rows([['clock','Catch him at the right moment.','When he’s not too full, hungry or tired.'],['heart','Start with something he loves.','Put the new food right next to it.'],['people','Eat it with him.','It’s hard to resist what’s on your plate.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'Milk still matters.',p:'He still needs it until he {turn|turns} one, only a little less.'})
 +foot('Not gaining weight, or refusing most foods for weeks? Call his pediatrician.'));

const IDEAS=[['Breakfast',['pancakes','omelet','eggybread','tofuscramble']],['Lunch',['lentil','pasta','fritters','shrimprice']],['Dinner',['chili','salmon','meatballs','cottagepie']],['Snacks',['yogurt','eggbites','muffins','tahinibites']]];
const ideas=()=>{const R=(window.__fb&&window.__fb.RECIPES)||[],h=new Date().getHours(),on=h<10?0:h<14?1:2;return page(
 hero('FAMILY MEAL IDEAS','What’s cooking?','Easy meals the whole family can eat.',
  tabsOn(on,IDEAS.map(([t,ids])=>[t,`<div class="cmp2 rc">${ids.map(id=>R.find(r=>r.id===id)).filter(Boolean).map(r=>`<figure role="button" tabindex="0" onclick="openPage('chg:Feeding:mock:recipe-${r.id}')"><img src="${F+r.pic}.jpg" alt=""><b>${r.n}</b><small>${r.time}</small></figure>`).join('')}</div>`]))+lnk('See all 20 recipes','recipes'))
 +sec(`<h2>No recipe? No problem.</h2><p class="lead">Put a little of each on his plate.</p><div class="wide"><img src="${N}ml-plate.jpg" alt=""></div>${chain([['bowl','Iron-rich','Meat or beans'],['leaf','Fruit or veg','Soft and ripe'],['rice','Grains','Pasta or toast']]).replace(/<i>›<\/i>/g,'<i>+</i>')}`)
 +sec(`<h2>Now, make it his.</h2>${rows([['salt','Take his out first.','Then add salt to yours.'],['squish','Do the squish test.','It should mash easily between your fingers.'],['hand','Make it easy to grab.','Strips or pea-size, depending on his grab.'],['heart','Add something he loves.','Put it next to the new food.']])}${lnk('How to make his portion safe','portion')}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'bowl',h:'Honey-glazed? Not for him.',p:'No honey before his first birthday, even cooked.'}))};

const one=()=>{const b=nurse()||feed()!=='Formula';return page(
 hero('MILK, CUPS & MEALS AT ONE','Soon, food takes the lead.','Remember those tiny feeds? Milk is about to be the side dish.',
  strip3([[N+'ml-his-breakfast.jpg','Breakfast','Eggs and toast'],[N+'ml-his-lunch.jpg','Lunch','Rice and veggies'],[N+'ml-his-dinner.jpg','Dinner','Whatever you’re having']]),
  'Plus 2 or 3 snacks a day.')
 +sec(`<h2>Then how much milk?</h2><div class="stopt"><span class="sq">${I.cup}</span><div><strong>16–24 oz</strong><small>Whole milk a day, from a cup. Formula can stop.</small></div></div>${tip('More than that can fill him up before he eats.')}`)
 +sec(`<h2>Two things come off the wait list.</h2>${fig2([[F+'no-milk.jpg','Cow’s milk','As a drink, too'],[F+'no-honey.jpg','Honey','Safe from 12 months']])}`)
 +sec(`<h2>Say goodbye one bottle at a time.</h2><p class="lead">Aim to be done by 18 months.</p>${steps([['Start with the morning bottle.','Offer milk in a cup with breakfast instead.'],['Swap the after-nap one next.','Try it about a week later.'],['Save bedtime for last.','It’s his comfort bottle, so add extra cuddles.']])}`)
 +card({tint:'peach',eyebrow:'A little heads up',spot:'moon',h:'No bottles in bed.',p:'Milk sitting on new teeth can cause cavities. Brush after his last drink.'})
 +(b?sec(`<h2>Still nursing or pumping?</h2><p class="lead">Keep going or stop whenever you’re ready.</p>${lnk('Ready to stop? Here’s how','wean')}`):''))};

const combine=()=>page(
 hero('INTRODUCING & COMBINING FOODS','Oats today. What’s next?','Add one new food every 3 to 5 days. The ones he knows can stay on the menu.',
  strip3([[N+'ff-oat.jpg','Days 1–3','Oats'],['assets/feeding/sv-pear-puree.jpg','Days 4–6','Oats + pear'],[N+'ff-lentil.jpg','Days 7–9','+ lentils']]),
  'An example. Pick foods your family eats.')
 +sec(`<h2>Why wait a few days?</h2><p class="lead">If something doesn’t agree with him, you’ll know which food it was. Once he’s fine with one, it can go in with the others.</p>`)
 +sec(`<h2>He spat out the pear. Now what?</h2>${side(N+'ff-nottoday.jpg','Bring it back another day. Liking a food can take 10 tries or more.')}${tip('Put a tiny taste next to something he already likes.')}`)
 +sec(`<h2>Then keep the variety coming.</h2><p class="lead">Over a few weeks, try for some of each.</p>${tiles3([['bowl','Iron-rich','Meat, beans, oats'],['leaf','Fruit & veg','Every color'],['egg','Allergens','One at a time']])}${lnk('Find something to try','foodlist')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'carrot',h:'Veggies don’t have to go first.',p:'There’s no proof that starting with fruit gives babies a sweet tooth.'}));

return {portion,ready,milkSolids,allergens,wait,gag,ways,cups,face,amt,day,tracker,lessMilk,textures,fingers,mlday,mlamt,allMilk,ideas,one,combine,
 _al:{tried,save,names:Object.fromEntries(AL.map(a=>[a[0],a[1]])),open:k=>{alOpen=AL.findIndex(a=>a[0]===k)}}};
})();
