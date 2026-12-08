exec(open('build_ff.py').read())
F='assets/feeding/'
def mpage(fn,kick,h1,lead,body):
    nv='<div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Meals</b><span></span></div>'
    open(fn,'w').write(HEAD_S+f'</head><body><div><section class="wph">\n {nv}\n <div class="k">{kick}</div>\n <h1>{h1}</h1>\n <p class="lead">{lead}</p>\n{body}\n</section></div></body></html>')
ICON['people']='<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M15 14c3 0 6 2 6 5"/>'
HEAD_S+='''<style>
.tb4{display:flex;gap:6px;margin:0 0 12px}.tb4 span{flex:1;text-align:center;padding:8px 2px;border-radius:999px;background:#f6eef1;font-size:13.5px;font-weight:650;color:#8f4a68}.tb4 span.on{background:#8f2f5a;color:#fff}
.rg{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px}.rg img{width:100%;aspect-ratio:1.15;object-fit:cover;border-radius:14px;display:block}
.rg b{display:block;font-size:15px;color:#2a2430;margin-top:7px;line-height:1.3}.rg span{display:block;font-size:12.5px;color:#7d7580;margin-top:2px}
.pt3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.pt3 img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px;display:block;transform:none}
.pt3 div{text-align:center}.pt3 b{display:block;font-size:14.5px;color:#2a2430;margin-top:8px}.pt3 span{display:block;font-size:12.5px;color:#6d6570;margin-top:1px;line-height:1.3}
.mtl{position:relative;text-align:left}.mtl>div>div{text-align:left}.mtl>div{display:grid;grid-template-columns:72px 40px 1fr;align-items:center;gap:10px;padding:7px 0}
.mtl small{font-size:13px;font-weight:700;color:#8f4a68;text-align:left}
.mtl i{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:#fff;box-shadow:0 2px 8px rgba(143,47,90,.08)}
.mtl i.b{background:#8f2f5a}.mtl i svg{width:21px;height:21px;fill:none;stroke:#8f2f5a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.mtl i.b svg{stroke:#fff}
.mtl i.s{background:#fdeedd}
.mtl b{display:block;font-size:15px;color:#2a2430}.mtl em{display:block;font-style:normal;font-size:13px;color:#6d6570;margin-top:1px}
.tlk{display:flex;gap:14px;font-size:12.5px;color:#6d6570;margin:10px 2px 0}.tlk span{display:flex;align-items:center;gap:6px}.tlk i{width:12px;height:12px;border-radius:4px;display:block}
</style>'''
CV='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
MLK=lambda t:f'<a class="mlk">{t}{CV}</a>'

# ---------- MEAL IDEAS
REC=[('rc-chili','Mild bean chili','30 min'),('rc-salmon','Salmon potato cakes','45 min'),
     ('rc-meatballs','Veggie meatballs','30 min'),('rc-cottagepie','Mini cottage pie','50 min')]
grid=('<div class="cmpc"><div class="tb4"><span>Breakfast</span><span>Lunch</span><span class="on">Dinner</span><span>Snacks</span></div><div class="rg">'
  +''.join(f'<div><img src="{F}{p}.jpg"><b>{n}</b><span>{t}</span></div>' for p,n,t in REC)+'</div>'
  +'<a class="mlk" style="margin-top:14px">See all 20 recipes'+CV+'</a></div>')
plate=('<div class="mo" style="margin-top:16px"><div class="mi" style="padding-bottom:16px"><h2 style="margin:0 0 4px">No recipe? No problem.</h2>'
  '<p style="margin:0 0 14px;font-size:14px;color:#6d6570">A little of each goes a long way.</p><div class="pt3">'
  +f'<div><img src="{F}iron-meat.jpg"><b>Iron-rich</b><span>Meat or beans</span></div>'
  +f'<div><img src="{F}ing-broccoli.jpg"><b>Fruit or veg</b><span>Soft and ripe</span></div>'
  +f'<div><img src="{F}ing-pasta.jpg"><b>Filling</b><span>Pasta, rice, toast</span></div></div></div></div>')
mpage('ml_ideas.html','Meal ideas','What’s for dinner?','Easy family meals that work for him, too.',
  grid+plate
  +rows('Before it hits his plate.',[
    ('hand','Do the squish test.','It should mash easily between your thumb and finger.'),
    ('leaf','Cut it pinch-size.','Pea-size pieces he can pick up himself.'),
    ('heart','Add something he loves.','A familiar favorite next to the new stuff.')])
  +STRIP.format('Honey-glazed? Not for him. No honey before his first birthday, even cooked.')
  +MLK('Choking first aid &amp; food safety'))

# ---------- LITTLE FINGERS
SK=[('ml-pinch.jpg','Pinches','Pea-size, soft pieces.','Let him pick them up himself. Beans, peas and soft pasta work well.'),
    ('ml-scoop.jpg','Scoops','Give him his own spoon.','Dip it in oatmeal or yogurt, then hand it over.'),
    ('ml-sip.jpg','Sips','A cup just like yours.','Start with a splash of water. Help him tip it.')]
mpage('ml_fingers.html','Feeding himself','He wants to do it himself.','It’s messy and slow, and it’s exactly how he learns.',
  '<div class="cmpc">'+''.join(f'<div class="cue"><img src="{A}{p}"><div><small>{k}</small><b>{t}</b><span>{l}</span></div></div>' for p,k,t,l in SK)+'</div>'
  +gtk('GOOD TO KNOW','Slow and messy is the point.','Every grab and spill is practice.')
  +gtk('A LITTLE TRICK','Two spoons, fewer battles.','One for him to hold, one for you to feed with.',False))

# ---------- THROWING FOOD
mpage('ml_throw.html','Throwing food','Food on the floor again?','He’s discovered gravity. Lucky you.',
  cmp2(('#7fb38f','Still exploring?','Eating some, dropping some.'),('#e0a64a','All done?','Throwing more, eating less.'),note='All done? It’s okay to end the meal there.')
  +rows('What helps.',[
    ('bowl','Serve a little at a time.','A few pieces, then more once they’re gone.'),
    ('heart','Keep it boring.','A big reaction turns it into a game.'),
    ('hand','Teach him “all done.”','Show him the sign, then end the meal.')])
  +gtk('A LITTLE TRICK','Clean up in seconds.','Put a wipeable mat or an old towel under his chair.',False))

# ---------- ALL MILK
mpage('ml_milk.html','Milk and meals','All milk, no meals?','A lot of milk can leave little room for food.',
  rows('Let’s make room for meals.',[
    ('clock','Offer meals first.','Then milk after, or between meals.'),
    ('cup','Serve water with meals.','A few sips from his cup, instead of milk.'),
    ('bottle','Keep milk to about 24 oz.','More than that can fill him up.')])
  +gtk('GOOD TO KNOW','Milk still matters.','It’s still his main food until he turns one.')
  +CALL.format('Not gaining weight, or refusing most foods for weeks? Call his doctor.'))

# ---------- AMOUNTS
amt=('<div class="cmpc"><div class="gl3">'
  '<div><small>Meals</small><b>3</b><span>Just like yours</span></div>'
  '<div><small>Snacks</small><b>1–2</b><span>Between meals</span></div>'
  '<div><small>Milk</small><b>24 oz</b><span>3–4 bottles</span></div></div>'
  '<p class="cap2" style="font-size:14px;margin-top:12px">Plus 4–8 oz of water from a cup.</p></div>')
mpage('ml_amount.html','How much','How much is enough?','Less than you’d think. He’ll let you know.',
  amt
  +rows('Let him decide how much.',[
    ('bowl','Start with a spoonful or two.','Of each food. Offer more if he wants it.'),
    ('eye','Watch for “all done.”','Turning away, closing his mouth or playing with food.'),
    ('heart','Skip the “one more bite.”','Pushing can make meals harder over time.')])
  +'<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:8px">Signs he’s getting enough.</h2>'+''.join(f'<div style="display:flex;gap:10px;align-items:center;padding:7px 0;font-size:15px;color:#3c3346"><svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:#3f8a5c;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;flex:none"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>{t}</div>' for t in ['Growing steadily at his checkups.','Wet diapers as usual.','Alert and active when he’s awake.'])+'</div></div>'
  +gtk('GOOD TO KNOW','Not quite three meals yet?','Two is fine at 9 months. He’ll build up as he gets the hang of it.')
  +CALL.format('Losing weight, or not interested in food or milk for days? Call his doctor.'))

# ---------- HIS DAY
BOT=ICON['bottle']; BW=ICON['bowl']; SN='<path d="M7 5h10l-1 14H8z"/><path d="M9 9h6"/>'
SN='<circle cx="12" cy="13" r="7"/><path d="M12 6c0-2 1.5-3 3-3"/>'
DAY=[('Morning','m','Milk','When he wakes up'),('','b','Breakfast',''),('','s','Snack',''),('Midday','b','Lunch','Then a nap'),
     ('','m','Milk','After his nap'),('Afternoon','s','Snack',''),('Evening','b','Dinner','With the family, if you can'),('','m','Milk','Then bed')]
tl=('<div class="cmpc"><div class="mtl">'+''.join(f'<div><small>{t}</small><i class="{k}"><svg viewBox="0 0 24 24">{BOT if k=="m" else BW if k=="b" else SN}</svg></i><div><b>{n}</b>'+(f'<em>{e}</em>' if e else '')+'</div></div>' for t,k,n,e in DAY)
  +'</div><p style="margin:10px 2px 0;font-size:13.5px;color:#6d6570">Just one example. Your day will look different.</p></div>')
mpage('ml_day.html','His day','His day, bite by bite.','Three meals, with milk in between.',
  tl
  +rows('Make it work for your day.',[
    ('clock','Leave a little room between meals.','So he’s hungry, not starving.'),
    ('bottle','Offer milk after meals.','Not right before, so he has room for food.'),
    ('people','Eat together when you can.','He learns a lot from watching you eat.')]))

# ---------- ALMOST ONE
ST=[('ml-sip.jpg','Now','Get comfy with a cup.','Water, breast milk or formula, in an open or straw cup.'),
    ('ing-milk.jpg','At 12 months','Switch to whole milk.','16–24 oz a day, from a cup. Formula can stop.'),
    ('bottle-cup.jpg','12–18 months','Bye-bye, bottles.','One at a time. The bedtime bottle usually goes last.')]
stp=('<div class="cmpc">'+''.join(f'<div class="cue"><img src="{(A if p.startswith("ml") else F)}{p}"><div><small>{k}</small><b>{t}</b><span>{l}</span></div></div>' for p,k,t,l in ST)+'</div>')
mpage('ml_one.html','Turning one','Already?!','Remember those tiny feeds? Look at him now.',
  stp
  +STRIP.format('No bottles in bed. Milk sitting on new teeth can cause cavities.')
  +gtk('GOOD TO KNOW','Nursing? No need to stop.','Keep going for as long as you both want.'))

# ---------- MEALS HUB
s=open('hub3.html').read(); head=s[:s.index('<body')]
exec(open('build_ffhub.py').read().split('body=(')[0].split("head=s[:s.index('<body')]")[1])
IC['throw']='<circle cx="9" cy="15" r="4"/><path d="M13 11l6-6M15 5h4v4"/>'
IC['milk']='<path d="M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3M8 13h8"/>'
body=(grp('At the table',[
  ('throw','var(--t3)','Food on the floor?','Exploring, or telling you he’s done?'),
  ('spoon','var(--t2)','Turning down food?','Even yesterday’s favorite can get a no.'),
  ('milk','var(--t1)','All milk, no meals?','Let’s make a little room for food.'),
  ('tooth','var(--t5)','Teething and off his food?','Cool, soft foods can soothe sore gums.'),
  ('therm','var(--t4)','Eating less while he’s sick?','Keep him drinking. His appetite may dip.')])
 +grp('In his diaper',[
  ('tummy','var(--t1)','Struggling to poop?','Some foods help get things moving.'),
  ('poop','var(--t4)','Poop looks different?','New foods can bring surprising colors.')])
 +grp('After a bite',[
  ('rash','#f3eefa','A rash after a new food?','Skin irritation or an allergic reaction?'),
  ('gag','var(--t5)','Gagging or choking?','Know the difference, and what to do.')])+'''<div class="urg"><div class="t"><span class="i"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span><b>When to get help</b></div>
  <p style="margin:10px 0 0;font-size:14px;color:#4f4a55">Call 911 if he:</p><ul style="margin-top:4px"><li>Has trouble breathing</li><li>Has a swollen face, lips or tongue</li><li>Has hives all over, or hives with vomiting</li></ul></div>''')
open('ml_hub.html','w').write(head+f'''<body><div><section class="wph">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Meals</b><span></span></div>
 <div class="k">Mealtime bumps</div>
 <h1>Not going to plan?</h1>
 <p class="lead">Meals can get messy. Let’s figure it out together.</p>
 {body}
</section></div></body></html>''')
