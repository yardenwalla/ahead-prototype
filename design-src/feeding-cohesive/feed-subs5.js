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
 +sec(`<h2>If milk does it all, why start?</h2><p class="lead">${fm()?'He’s learning a whole new way to eat. Foods rich in iron are a great place to begin.':'He’s learning to eat, and the iron he was born with is running low. These help.'}</p>${strip([[F+'iron-meat.jpg','Meat'],[F+'iron-beans.jpg','Beans'],[F+'iron-oats.jpg','Baby cereal']],'three')}${tip('Look for “iron-fortified” on the cereal box.')}${lnk('Popular first foods','firsts')}`)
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

// That first bite, food by food (6–8 months): what to use, how it should look, a flavor that goes with it.
const BITE={avocado:["Fork", "Ripe avocado turns creamy in seconds.", "Smooth, with no firm bits. If it won’t mash, it isn’t ripe yet.", "A squeeze of lime, or a pinch of cumin"],
banana:["Fork", "Ripe banana mashes almost to a purée.", "Thick and a little sticky, so stir in some of his milk to loosen it.", "A little fresh ginger, finely grated"],
sweetpotato:["Fork or blender", "Mash it while it’s hot. If you see strings, blend it.", "Like smooth mashed potato. Thin it with his milk or water.", "Mild paprika or cumin"],
strawberry:["Blender", "A fork leaves slippery chunks.", "Smooth and loose. Too runny? Stir it into oatmeal or yogurt.", "Finely chopped mint or basil"],
apple:["Blender", "Even soft-cooked apple stays grainy with a fork.", "Like smooth applesauce.", "A little fresh ginger, finely grated"],
pear:["Blender", "Pear has tiny grains that a fork leaves behind.", "Smooth and loose. Too runny? Stir in baby oatmeal.", "A little fresh ginger, finely grated"],
peach:["Fork or blender", "Very ripe peach mashes easily. Blend it if it’s stringy.", "Soft and juicy, with no skin.", "Finely chopped mint or basil"],
mango:["Blender", "Mango has strings that a fork can’t break up.", "Silky, with no strings.", "A squeeze of lime"],
blueberry:["Fork or blender", "Cook them first. If the skins stay whole, blend.", "Thick and jammy, with no round berries left.", "A squeeze of lemon"],
raspberry:["Fork", "They fall apart as soon as you press.", "Flat, with no firm berries. Easy to stir into yogurt.", "Finely chopped mint"],
melon:["Just a knife", "There’s nothing to cook or mash.", "It should squash easily between your fingers.", "A squeeze of lime"],
watermelon:["Just a knife", "There’s nothing to cook or mash.", "Soft and juicy, with every seed out.", "Finely chopped mint"],
kiwi:["Just a knife", "Ripe kiwi is already soft.", "It should give when you press it.", ""],
orange:["Just a knife", "There’s nothing to cook or mash.", "Big and juicy, with the seeds out.", ""],
grapes:["Just a knife", "Cut each one lengthwise into four.", "Long and thin, with nothing round left.", ""],
cherry:["Just a knife", "Take out the pit, then quarter it.", "Small and flat, with nothing round left.", ""],
pineapple:["Blender", "It’s stringy, so a fork isn’t enough.", "Tiny bits stirred into yogurt, with no strings.", "Finely chopped mint"],
papaya:["Knife or fork", "Cut it for his hands, or mash it for a spoon.", "Soft enough to squash with no effort.", "A squeeze of lime"],
broccoli:["Blender", "A fork leaves lots of tiny loose bits.", "Smooth. Too watery? Stir in some mashed potato.", "A pinch of garlic powder, or a squeeze of lemon"],
carrot:["Blender", "Carrot stays grainy with a fork, even when it’s soft.", "Smooth. Add water a spoonful at a time.", "Fresh dill or a pinch of cumin"],
peas:["Blender", "A fork leaves the skins behind.", "Smooth, with no loose skins. Strain it if you see some.", "Finely chopped mint"],
greenbeans:["Steam it", "Cook them longer than you would for yourself.", "They should squash easily, with no crunch.", "A pinch of garlic powder"],
zucchini:["Steam or roast", "It goes soft quickly.", "It should squash easily, but still hold together.", "Finely chopped basil or dill"],
cauliflower:["Steam or roast", "Leave the florets big, so he can hold the stem.", "The top and the stem should both squash.", "Mild paprika or cumin"],
cucumber:["Just a knife", "It stays raw, so its size is what keeps it safe.", "Longer than his fist, with the skin off.", "Finely chopped dill"],
spinach:["Blender", "Leaves stay stringy with a fork.", "Very fine, and stirred into another mash.", "A pinch of garlic powder"],
potato:["Fork", "Skip the blender. It turns potato gluey.", "Smooth and moist. Thin it with his milk.", "Finely chopped chives"],
tomato:["Just a knife", "Ripe tomato is already soft.", "A big, juicy wedge he can suck on.", "Finely chopped basil"],
corn:["Boil it", "Cook the cob until the kernels are tender.", "A piece short enough to hold with two hands.", "A squeeze of lime"],
squash:["Roast it", "For a spoon, it mashes with a fork.", "It should squash easily, with no stringy bits.", "A pinch of thyme"],
beets:["Roast it", "For a spoon, blend it. A fork leaves it grainy.", "A fork should slide in with no effort.", "Finely chopped dill"],
pepper:["Roast it, then peel", "The skin is hard to chew, so it comes off.", "Soft, floppy strips.", "A pinch of cumin"],
asparagus:["Steam it", "Cook it until it bends.", "It should squash all the way down the stem.", "A squeeze of lemon"],
egg:["Fork", "Mash fully cooked egg with a little of his milk.", "Moist and crumbly, with no big rubbery pieces.", "Finely chopped chives"],
salmon:["Fork", "It flakes apart, then mashes into something moist.", "Fine flakes, with no bones and no dry clumps.", "Finely chopped dill, or a squeeze of lemon"],
chicken:["Blender", "A fork leaves dry strings.", "Smooth and moist. Loosen it with water or no-salt broth.", "A pinch of thyme or cumin"],
beef:["Blender", "Ground beef stays pebbly with a fork.", "Smooth and moist. Loosen it with water or no-salt broth.", "A pinch of cumin or garlic powder"],
beans:["Fork or blender", "If the skins stay whole, blend.", "Creamy, not pasty. Stir in water to loosen it.", "A pinch of cumin"],
lentils:["Fork", "Red lentils fall apart as they cook.", "Like thick oatmeal. Stir in water to loosen it.", "A pinch of cumin, or finely grated ginger"],
tofu:["Fork", "Soft tofu mashes right away.", "Creamy, with only tiny soft bits.", "A little fresh ginger, finely grated"],
turkey:["Blender", "Ground turkey stays pebbly with a fork.", "Smooth and moist. Loosen it with water or no-salt broth.", "A pinch of thyme"],
pork:["Blender", "Even tender pork leaves strings with a fork.", "Smooth and moist. Loosen it with its own cooking juices.", "A pinch of mild paprika"],
whitefish:["Fork", "It flakes as soon as you press.", "Soft and moist, with every bone out.", "A squeeze of lemon, or finely chopped parsley"],
tuna:["Fork", "Mash it into avocado or potato, since it’s dry on its own.", "Moist all the way through, with no dry clumps.", "A squeeze of lemon"],
shrimp:["Blender", "It’s springy, so a fork won’t break it down.", "Tiny bits, stirred into something smooth.", "A pinch of garlic powder"],
chickpeas:["Blender", "A fork leaves the skins and firm centers.", "Smooth, like hummus. Thin it with water.", "A pinch of cumin"],
nutbutter:["Just stir", "Never straight from the jar. It’s too sticky to swallow safely.", "Thin enough to drip off the spoon.", ""],
oatmeal:["Just stir", "Baby oatmeal is fine as it is. Blend regular oats before you cook them.", "Runny at first, so it slides off the spoon.", "Mashed pear or banana"],
rice:["Blender", "Loose grains are tricky on a spoon at first.", "Soft and thick, like porridge.", "A little fresh ginger, finely grated"],
quinoa:["Just stir", "Cook it soft, then stir it into something smooth.", "Spread all the way through, with no dry clumps.", "A pinch of cumin"],
cheese:["A fine grater", "Thick shreds clump together in his mouth.", "Thin and soft, or melted into egg.", ""],
cottage:["Fork", "A quick mash breaks up the curds.", "Small, soft and moist.", "Mashed peach"],
yogurt:["Nothing", "It’s already smooth enough.", "It should slide off the spoon.", "Mashed berries"],
pasta:["Boil it extra soft", "Cook it a few minutes past the package time.", "It should squash flat between your fingers.", "Finely chopped basil"],
toast:["Toast it lightly", "Too soft turns gummy. Too crisp is scratchy.", "Firm enough to hold, but not hard.", ""],
plum:["Just a knife", "Very ripe plum is already soft.", "It should squash easily, with the skin off.", ""],
raisins:["A sharp knife", "Soak them first, then chop very fine.", "Tiny soft bits, stirred all the way in.", ""],
hummus:["Nothing", "It’s already smooth enough.", "Stiff? Stir in water until it slides off the spoon.", "A squeeze of lemon"]};
const firstBite=id=>{const b=BITE[id];if(!b)return '';
 const f=/fork|blender/i.test(b[0]);
 return `<div class="fdx fw fbite">${sec(`<h2>Making that first bite.</h2>${rows([[f?'spoon':'squish',f?(b[0]==='Fork'?'A fork is enough.':b[0]==='Blender'?'Use a blender.':b[0]==='Knife or fork'?'A knife or a fork.':'Fork or blender.'):b[0]==='Nothing'?'No prep needed.':b[0]+'.',b[1]],['eye','How it should look',b[2]]].concat(b[3]?[['leaf','A little flavor',b[3]+'.']]:[]))}${b[3]?tip('Try it plain first. Then a pinch is plenty, with no salt or sugar.'):''}${lnk('How smooth, how soft, how big?','rfsways')}`)}</div>`};
const portion=()=>page(
 hero('HIS PORTION, MADE SAFE','Same grapes. Safer shape.','Whole, they can block his airway. Quartered the long way, he can handle them.',
  fig2([[F+'no-grapes.jpg','Yours','Whole and round'],[F+'sv-grape-quarter.jpg','His','Quartered lengthwise']]))
 +sec(`<h2>What else needs a quick fix?</h2><p class="lead">Look for anything round, hard or sticky.</p>
  <div class="swap"><div class="swh"><b class="no">Not like this</b><i></i><b class="ok">Try this</b></div>${[[F+'ing-carrot.jpg','Raw carrot',F+'carrot.jpg','Cooked until squishy'],[F+'sv-al-pb-spoon.jpg','Thick nut butter',N+'al-pb-thin.jpg','Thinned nut butter']].map(x=>`<div><figure><img src="${x[0]}" alt=""><span>${x[1]}</span></figure><i>›</i><figure><img src="${x[2]}" alt=""><span>${x[3]}</span></figure></div>`).join('')}</div>${lnk('See how to serve other foods','foodlist')}`)
 +sec(`<h2>Not sure it’s soft enough?</h2>${side(F+'squish2.jpg','Give it a squeeze. If it squashes easily between your fingers, his gums can handle it.')}`)
 +sec(`<h2>A few stay on your plate.</h2><p class="lead">They’re a choking risk, even cut up.</p>${strip([[F+'no-nuts.jpg','Whole nuts'],[F+'no-popcorn.jpg','Popcorn'],[F+'no-hotdog.jpg','Hot dog slices']],'three')}${tip('Hard candy, too. And no honey until he {turn|turns} one.')}`)
 +sec(`<h2>Take his out before the salt.</h2>${side(N+'ml-his-dinner.jpg','Too much is hard on his kidneys. Set his aside, then season yours.')}${lnk('Gagging or choking? Know the difference','rfsgag')}`));

const gag=()=>page(
 hero('GAGGING OR CHOKING?','Can he breathe and cough?','If yes, he’s gagging, and that protects him. If not, he’s choking.',
  `<div class="cmp2"><figure><img src="${F}gag.jpg" alt=""><b class="ok">Gagging</b><small>Coughs hard, tongue out. He can still breathe.</small></figure><figure><img src="${N}rs-choke.jpg" alt=""><b class="no">Choking</b><small>Weak cough or none. High-pitched sounds, or can’t cry.</small></figure></div>`)
 +sec(`<h2>If he’s choking, act right away.</h2>${`<div class="prows big">${[[F+'choke-call.jpg','Call 911 on speaker.','Or have someone call while you start.'],[F+'choke-back.jpg','Give 5 back blows.','Face down, head low and supported. Firm blows between his shoulders.'],[N+'rs-chest.jpg','Give 5 chest thrusts.','Face up, head low. Heel of one hand, just below his nipples.']].map((x,i)=>`<div><img src="${x[0]}" alt=""><div><b>${num(i+1)}${x[1]}</b><span>${x[2]}</span></div></div>`).join('')}</div>`}
  <div class="urgent3"><p>Repeat 5 and 5 until it’s out. If he stops responding, start CPR on a flat surface. 911 will guide you.</p></div>${tip('Skin turning blue or gray? Treat it as choking, even if you can hear him.')}`)
 +sec(`<h2>Two things not to do.</h2>${rows([['mouth','Don’t sweep his mouth.','Only take out food you can see and reach.'],['tummy','No Heimlich on babies.','Tummy thrusts can hurt him under 1. Use chest thrusts.']])}`)
 +sec(`<h2>Only gagging? Let him work it out.</h2><p class="lead">Stay close and calm. It gets less common with practice.</p>`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'heart',h:'Take an infant CPR class.',p:'It’s easier to learn these moves before you need them.'}));

const W=[['Banana',N+'rs-ban-spoon.jpg','Mash it up and wait for him to open his mouth.',N+'rs-ban-hand.jpg','Long enough to poke out of his fist.'],['Beef',N+'rs-beef-puree.jpg','Blend cooked beef with a little liquid until smooth.',N+'rs-beef-log.jpg','Soft ground beef, shaped into a finger-length log.'],['Egg',F+'al-egg.jpg','Scrambled all the way through, then mashed.',F+'opt-egg.jpg','A thin omelet, cooked through, cut into strips.'],['Avocado',F+'tx-avo-2.jpg','Ripe avocado, mashed with a fork.',F+'opt-avocado.jpg','Thick wedges that stick out of his fist.']];
const ways=()=>page(
 hero('FROM KITCHEN TO HIGH CHAIR','Let’s make that first bite.','Tap how you’d like to serve it. You can always do both.',
  `<div class="kinds two">${[[N+'rs-ban-spoon.jpg','On a spoon'],[N+'rs-ban-hand.jpg','In his hands']].map(([s,t],j)=>`<a role="button" tabindex="0" data-pt="${j}" class="${j?'':'on'}"><img src="${s}" alt=""><b>${t}</b></a>`).join('')}</div>`)
 +`<div data-pp="0">`
 +sec(`<h2>A fork is often enough.</h2><p class="lead">It depends on what’s left behind when you mash.</p>${fig2([[N+'ff-avo.jpg','Use a fork','Avocado, banana, soft tofu and egg turn creamy.'],[N+'rs-beef-puree.jpg','Use a blender','Meat, peas and carrots stay grainy or stringy.']])}${tip('No matter which, cook it until a fork slides right in first.')}`)
 +sec(`<h2>Let the spoon tell you if it’s smooth.</h2><p class="lead">Scoop some up and tilt the spoon.</p>${fig2([[N+'tex-right.jpg','Just right','It slides off, with no lumps.'],[N+'tex-thick.jpg','Too thick','It sticks. Stir in his milk or water.']])}${tip('Add a teaspoon of liquid at a time. It thins faster than you’d think.')}`)
 +`</div><div data-pp="1" hidden>`
 +sec(`<h2>Give it a squish first.</h2>${side(F+'squish2.jpg','Squeeze a piece between your thumb and finger. If it squashes easily, his gums can do it, too.')}${tip('Still firm in the middle? Cook it a few more minutes.')}`)
 +sec(`<h2>Cut it big enough to hold.</h2>${side(F+'opt-avocado.jpg','About as long and wide as your finger, so some sticks out of his fist.')}${tip('Too slippery? Roll it in crushed baby cereal.')}`)
 +`</div>`
 +sec(`<h2>It doesn’t have to be bland.</h2><p class="lead">Once he’s had a food on its own, add a pinch of flavor.</p>${tiles3([['leaf','Herbs','Dill, basil, mint'],['bowl','Mild spices','Cumin, paprika'],['drop','A squeeze','Lemon or lime']])}${tip('Skip salt, sugar and honey for now.')}`)
 +sec(`<h2>Now, sit him up and wait.</h2>${side(N+'rs-seated.jpg','Buckle him in, feet supported. Hold the food where he can see it, and let him lean in.')}`)
 +sec(`<h2>He might gag. That’s okay.</h2>${side(F+'gag.jpg','It’s how he learns to move food around. If he’s coughing and breathing, stay close and let him clear it.')}${lnk('Gagging or choking? Know the difference','rfsgag')}`)
 +sec(`<h2>One bite, and he’s done.</h2>${side(N+'ff-nottoday.jpg','That counts as a meal. When he turns away, stop there and try again tomorrow.')}${lnk('See how to make each food','foodlist')}`));

// Popular first foods: where to start, and an order for anyone who wants one
const go=k=>`role="button" tabindex="0" onclick="openPage('chg:Feeding:mock:serve-${k}')"`;
const picks=l=>`<div class="cmp2 rc">${l.map(([k,src,t,s])=>`<figure ${go(k)}><img src="${src}" alt=""><b>${t}</b><small>${s}</small></figure>`).join('')}</div>`;
const firsts=()=>page(
 hero('POPULAR FIRST FOODS','Not sure where to start?','Any of these is a good first food. Tap one to see how to make it.',
  tabsOn(0,[['Easiest',picks([['avocado',N+'ff-avo.jpg','Avocado','Mash with a fork'],['banana',N+'ff-banana.jpg','Banana','Mash with a fork'],['sweetpotato',N+'ff-sweet.jpg','Sweet potato','Cook, then mash'],['pear',F+'sv-pear-puree.jpg','Pear','Cook, then blend']])],
   ['Iron-rich',picks([['oatmeal',N+'ff-oat.jpg','Baby oatmeal','Stir in his milk'],['lentils',N+'ff-lentil.jpg','Red lentils','Simmer, then mash'],['beef',N+'rs-beef-puree.jpg','Beef','Cook, then blend'],['beans',F+'iron-beans.jpg','Beans','Rinse, then mash']])],
   ['Allergens',picks([['nutbutter',N+'al-pb-thin.jpg','Peanut butter','Thin it with water'],['egg',F+'al-egg.jpg','Egg','Cook through, mash'],['yogurt',N+'al-yog-bowl.jpg','Yogurt','Ready as it is'],['salmon',F+'sv-salmon-mash.jpg','Salmon','Flake, then mash']])]]))
 +sec(`<h2>There’s no perfect order.</h2><p class="lead">But if you’d like one to follow, here’s an easy way in.</p>${steps([['Begin with two or three easy ones.','Let him get used to a spoon and new tastes.'],['Add iron, then offer it every day.','The iron he was born with is running low.'],['Bring in peanut and egg.','Once a few foods have gone well. One at a time.'],['Then follow your own kitchen.','Make a soft version of what you’re eating.']])}${lnk('Introducing allergens safely','ffallergens')}`)
 +sec(`<h2>Go as fast as you like.</h2><p class="lead">A new food every day or one a week, both are fine. Just space out the allergens.</p>${lnk('Find a pace that suits you','combine')}`)
 +sec(`<h2>Now, to the kitchen.</h2>${side(N+'tex-right.jpg','See when a fork is enough, and how smooth it should be.')}${lnk('From kitchen to high chair','rfsways')}`)
 +sec(`<h2>Something else in the fridge?</h2>${side(F+'tray.jpg','Look up how to serve it at his age.')}${lnk('See all 59 foods','foodlist')}`));

const cups=()=>page(
 hero('HIS FIRST CUP','Which cup comes first?','Open or straw. Both teach him to sip, and he only needs a little water.',
  strip3([[N+'cup-open.jpg','Open cup','With your help'],[N+'cup-straw-sq.jpg','Straw cup','Easy on the go'],[N+'cup-sippy.jpg','Sippy cup','You can skip it']]),
  'Start around 6 months.')
 +sec(`<h2>Hold the open cup for him.</h2><p class="lead">Expect to wear some.</p>${steps([['Pour just a splash.','There’s less to spill, and less to swallow.'],['Rest the rim on his bottom lip.','Wait for him to open his mouth.'],['Tilt until water touches his lips.','Then bring it back down so he can swallow.']])}`)
 +sec(`<h2>He chews the straw. Now what?</h2><p class="lead">He doesn’t know there’s water in it yet. Show him.</p><div class="wide"><img src="${N}straw-trick.jpg" alt="" style="object-position:50% 40%"></div>${steps([['Trap a little water.','Dip the straw, then cover the top with your finger.'],['Bring it to his lips.','Lift your finger so a few drops fall in.'],['Wait for him to close and suck.','Then try it with the straw in the cup.']])}`)
 +sec(`<h2>Let him look inside.</h2>${side(N+'cup-look.jpg','Take the lid off so he can see the water. Then sip from yours, and let him copy you.')}${tip('A straw can take weeks to click. A few tries at each meal is plenty.')}`)
 +sec(`<h2>Fill it with plain water.</h2>${nums([['4–8 oz','Water a day is plenty'],['No juice','Until after his first birthday']])}${tip('Breast milk or formula can go in there, too.')}`)
 +sec(`<h2>You can skip the sippy.</h2><p class="lead">He drinks from a spout much like a bottle, so he isn’t learning anything new.</p>`));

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
 hero('BUILDING UP TO MORE MEALS','When do you add a meal?','Once the first one is going well. For most babies, it goes something like this.',
  `${[['First few weeks','one meal','mfmmmmm'],['Around 7 months','two meals','mfmmfmm'],['By 8 or 9 months','two or three','mfmfmfm']].map((x,i)=>`<div class="slotrow${i===n?' on':''}"><p><b>${x[0]}</b><span>${x[1]}</span></p>${slot(x[2])}</div>`).join('')}<p class="ends"><span>Morning</span><span>Evening</span></p>`,
  'A guide, not a deadline. Night feeds stay the same.')
 +sec(`<h2>He’ll show you he’s ready.</h2><p class="lead">Look for these most days, not only once.</p>${rows([['mouth','He opens up for the spoon.','Or he reaches for the food himself.'],['bowl','He finishes, and wants more.','A tablespoon or two goes down easily.'],[mk(),'He’s still drinking his usual milk.','Food adds to it. It doesn’t replace it yet.']])}`)
 +sec(`<h2>Not there yet?</h2>${side(N+'ff-cue-away.jpg','Stay at one meal and keep it short. A week or two can make a big difference.')}`)
 +sec(`<h2>Slip the second one into a gap.</h2>${side(F+'first-foods.jpg','Pick a time between two milk feeds that you can keep most days.')}`)
 +sec(`<h2>Nothing new to cook.</h2><p class="lead">Start with foods he already knows, and make one of them rich in iron.</p>${fig2([[N+'ff-oat.jpg','Breakfast','Oats + mashed pear'],[N+'ff-lentil.jpg','Lunch','Lentils + sweet potato']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'sun',h:'Then comes dinner.',p:'When two meals feel easy, add a third. Many babies are there by around 9 months.'})
 +foot('Still refusing most food after a month of trying? Bring it up with his pediatrician.'))};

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
 +sec(`<h2>His meals may have grown fast.</h2>${side(N+'ff-lentil.jpg','A full bowl leaves less room for milk. Build up slowly.')}${lnk('How much food is enough?','ffamount')}`)
 +sec(`<h2>Or is something bugging him?</h2>${rows([['eye','Everything’s more interesting now.','A calm, dim room helps.'],['nose','A stuffy nose or sore gums?','Drinking can be uncomfortable for a few days.']])}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'bottle',h:'A little less can be normal.',p:nurse()?'Shorter feeds can still be full feeds. Check his wet diapers and growth.':'Keep offering his usual feeds, and let him stop when he’s full.'})
 +help('Drinking much less, fewer wet diapers or very sleepy?','Call his pediatrician now.'));

/* ================= Learning to eat ================= */
const fingerFirst=()=>{try{return !!(window.__chg&&window.__chg.local&&window.__chg.local.approach==='finger')}catch(e){return false}};
const tx=(l,h,p,m)=>`${strip(l,'three')}${say(h,p)}<p class="mv">${m}</p>`;
const textures=()=>{const on=days()>=213?1:0,b=fingerFirst();const P=tabsOn(on,[['Smooth',tx([[N+'ff-avo.jpg','Avocado'],[N+'ff-oat.jpg','Oatmeal'],[N+'ff-lentil.jpg','Lentils']],'Silky and a little runny.','Blend it, then thin it with his usual milk.','Move on when {s} {swallow|swallows} it easily.')],['Mashed',tx([[N+'ff-sweet.jpg','Sweet potato'],[N+'ff-banana.jpg','Banana'],[N+'ff-eggbits.jpg','Egg']],'A few little lumps.','Swap the blender for a fork.','Move on when {s} {eat|eats} them easily.')],['Pieces',tx([[N+'ff-avospear.jpg','Avocado'],[N+'ff-broc.jpg','Broccoli'],[N+'ff-sp-dice.jpg','Sweet potato']],'Soft pieces to feed himself.','Start with finger-length strips he can hold.','Go pea-size once {s} can pinch them.')]]);
 const B=tabsOn(on,[['Strips',tx([[N+'ff-avospear.jpg','Avocado'],[N+'rs-ban-hand.jpg','Banana'],[N+'ff-broc.jpg','Broccoli']],'Something to get his hands on.','Soft and finger-length, so a little sticks out of his fist.','Move on when {s} can pinch with his thumb and finger.')],['Pieces',tx([[N+'ff-ban-dice.jpg','Banana'],[N+'ff-egg-dice.jpg','Egg'],[N+'ff-sp-dice.jpg','Sweet potato']],'Look at that little pinch!','Soft and pea-size, so he can pick them up.','Move on when {s} {chew|chews} soft pieces easily.')],['More to chew',tx([[F+'plate-chicken.jpg','Chicken'],[N+'ff-toast.jpg','Toast'],[F+'rc-shrimprice.jpg','Rice']],'A little more like your plate.','Shredded meat, toast and soft-cooked rice.','Up next: family meals, cut his size.')]]);
 return page(
 hero('BEYOND SMOOTH PURÉES','When can you go lumpier?','Sooner than you might think. Often a few weeks after his first bites.',
  `<div class="path"><span>He started with</span><a role="button" tabindex="0" data-pt="0" class="${b?'':'on'}">Purées</a><a role="button" tabindex="0" data-pt="1" class="${b?'on':''}">Finger foods</a></div><div data-pp="0"${b?' hidden':''}>${P}</div><div data-pp="1"${b?'':' hidden'}>${B}</div>`)
 +sec(`<h2>You don’t have to guess.</h2><p class="lead">He’s ready when you see these three.</p>${rows([['chair','He sits up steadily.','His head stays up for the whole meal.'],['hand','He brings food to his mouth.','Or his spoon, his toys, your sleeve.'],['bowl','Smooth food is easy now.','He swallows it without pushing it back out.']])}${tip('No teeth yet? He doesn’t need them. His gums do the mashing.')}`)
 +sec(`<h2>Work up to lumps.</h2><p class="lead">Go one small step at a time, with a food he likes.</p><div class="wide"><img src="${F}textures.jpg" alt=""></div>${steps([['Make it thicker.','Still smooth, with less liquid.'],['Blend it less.','Leave a few small, soft lumps.'],['Switch to a fork.','Every lump should squash between your fingers.'],['Offer soft pieces.','Finger-length first, then pea-size once he can pinch.']])}`)
 +sec(`<h2>Then watch what he does.</h2>${rows([['heart','He swallows it?','He’s got this. Offer it again tomorrow.'],['redo','He gags, then keeps going?','That’s part of learning. Stay calm and offer another bite.'],['refuse','He spits it out?','Try a smaller, softer lump, and keep offering.']])}${tip('It’s tempting to go back to all smooth. Staying there can make lumps harder later.')}${lnk('Gagging or choking? Know the difference','rfsgag')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'carrot',h:'Sooner is easier.',p:'Babies who first meet lumps after 9 months can be fussier about new foods.'})
 +foot('Gagging or coughing at most meals? Ask his pediatrician.'))};

const fingers=()=>{const t=(a,b,c)=>`<div class="tl3 g3"><div><small>First foods</small><b>${a[0]}</b><span>${a[1]}</span></div><div class="on"><small>Learning</small><b>${b[0]}</b><span>${b[1]}</span></div><div><small>Toddler</small><b>${c[0]}</b><span>${c[1]}</span></div></div>`;return page(
 hero('FEEDING HIMSELF','One skill at a time.','Fingers usually come first. The spoon and cup take longer.',
  tabsOn(0,[['Fingers',wide(N+'le-pincer.jpg','50% 40%')+t(['Whole hand','Rakes it in'],['Pinch','Picks up peas'],['Tiny bits','Even crumbs'])+say('First he rakes, then he pinches.','Offer finger-length strips until he can pinch. Then try pea-size pieces.')],['Spoon',wide(F+'fl-textures.jpg','40% 30%')+t(['You load it','He {steer|steers}'],['He {dip|dips} it','With your help'],['He {scoop|scoops}','All by himself'])+say('You load, he {steer|steers}.','Hand him a loaded spoon. Keep a spare for you.')],['Cup',wide(F+'g-cups.jpg','30% 50%')+t(['You hold it','He {sip|sips}'],['Together','He {tip|tips} it'],['He holds it','Spills and all'])+say('Hands on, hands near.','Let him tip it himself, with your hand close by.')+lnk('Which cup do I buy?','rfscups')]]))
 +sec(`<h2>Wait for the pinch to go smaller.</h2>${side(N+'ml-pinch.jpg','Once he can pinch with his finger and thumb, often around 9 months. Until then, keep them finger-length.')}${tip('Too small, too soon, and he can’t pick them up yet.')}`)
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
 hero('INTRODUCING & COMBINING FOODS','How fast should you go?','That’s up to you. Some families try something new every day. Others take it slower.',
  tabsOn(0,[['A new food daily',strip3([[N+'ff-oat.jpg','Monday','Oats'],[F+'sv-pear-puree.jpg','Tuesday','Pear'],[N+'ff-lentil.jpg','Wednesday','Lentils']])+say('More flavors, sooner.','He gets used to lots of tastes and textures early on.')],
   ['Every few days',strip3([[N+'ff-oat.jpg','Days 1–3','Oats'],[F+'sv-pear-puree.jpg','Days 4–6','Add pear'],[N+'ff-lentil.jpg','Days 7–9','Add lentils']])+say('Easier to keep track.','If something upsets his tummy, you’ll have a good idea what it was.')]]))
 +sec(`<h2>Allergens are the ones to space out.</h2>${side(N+'al-pb-thin.jpg','Try peanut, egg and the rest one at a time. If he reacts, you’ll know which it was.')}${tip('Severe eczema or a food allergy already? Ask his pediatrician what pace is right for him.')}${lnk('Introducing allergens safely','ffallergens')}`)
 +sec(`<h2>Then start mixing.</h2><p class="lead">Once he’s had a food, it can go in with anything else.</p>${fig2([[N+'al-pb-oats.jpg','Stir it in','Peanut butter in his oats'],[F+'sv-yogurt-fruit.jpg','Swirl it','Mashed berries in yogurt']])}`)
 +sec(`<h2>He spat out the pear. Now what?</h2>${side(N+'ff-nottoday.jpg','Bring it back another day. Liking a food can take 10 tries or more.')}${tip('Put a tiny taste next to something he already likes.')}`)
 +sec(`<h2>Don’t track every bite.</h2><p class="lead">Something rich in iron every day. Then a mix of the rest over the week.</p>${tiles3([['bowl','Iron-rich','Meat, beans, oats'],['leaf','Fruit & veg','Every color'],['egg','Allergens','A few times a week']])}${lnk('Popular first foods','firsts')}`)
 +card({tint:'gtk',eyebrow:'Good to know',spot:'carrot',h:'Fruit first is fine.',p:'There’s no proof that starting with fruit gives babies a sweet tooth.'}));

return {firstBite,firsts,portion,ready,milkSolids,allergens,wait,gag,ways,cups,face,amt,day,tracker,lessMilk,textures,fingers,mlday,mlamt,allMilk,ideas,one,combine,
 _al:{tried,save,names:Object.fromEntries(AL.map(a=>[a[0],a[1]])),open:k=>{alOpen=AL.findIndex(a=>a[0]===k)}}};
})();
