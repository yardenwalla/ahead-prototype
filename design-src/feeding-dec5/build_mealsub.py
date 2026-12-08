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
  +f'<div><img src="{F}ing-pasta.jpg"><b>Grains</b><span>Pasta, rice, toast</span></div></div></div></div>')
mpage('ml_ideas.html','Meal ideas','What’s for dinner?','Easy family meals that work for him, too.',
  grid+plate
  +rows('Before it hits his plate.',[
    ('hand','Do the squish test.','It should mash easily between your thumb and finger.'),
    ('leaf','Make it easy to grab.','Strips or pea-size, depending on his grab.'),
    ('heart','Add something he loves.','A familiar favorite next to the new stuff.')])
  +STRIP.format('Honey-glazed? Not for him. No honey before his first birthday, even cooked.')
  +MLK('Choking first aid &amp; food safety'))

# ---------- LITTLE FINGERS
SK=[('ml-pinch.jpg','Pinches','Pea-size, soft pieces.','Let him pick them up himself. Beans, peas and soft pasta work well.'),
    ('ml-scoop.jpg','Scoops','Give him his own spoon.','Dip it in oatmeal or yogurt, then hand it over.'),
    ('ml-sip.jpg','Sips','A cup just like yours.','Start with a splash of water. Help him tip it.')]
SKL=[('Pinches','ml-pinch.jpg','New, often between 9 and 12 months','Thumb, meet finger.','Offer soft, pea-size pieces like beans, peas and soft pasta.','Less is more.','A few pieces at a time give him room to practice.'),
     ('Scoops','ml-scoop.jpg','From holding the spoon to dipping it','His very own spoon.','Dip it in oatmeal or yogurt, then hand it over.','Two spoons, happier meals.','One for him to hold, one for you to feed with.'),
     ('Sips','ml-sip.jpg','From your hands to his','A cup like yours.','A splash of water. Hold the cup with him.','Start with a splash.','Less water in the cup means less to mop up.')]
for k,(lab,p,when,t,l,tt,ts) in enumerate(SKL):
    tabs=''.join(f'<span{" class=on" if i==k else ""}>{x[0]}</span>' for i,x in enumerate(SKL))
    card=(f'<div class="cmpc"><div class="tb3">{tabs}</div><img class="bigph" src="{A}{p}">'
      +f'<div class="cap3" style="margin-top:14px"><small style="display:block;font-size:12.5px;font-weight:700;color:#8f4a68;margin-bottom:2px">{when}</small><b>{t}</b><span>{l}</span></div></div>')
    mpage(f'ml_fingers_{k}.html','Feeding himself','He wants to do it himself.','It’s messy and slow, and it’s exactly how he learns.',
      card+gtk('A LITTLE TRICK',tt,ts,False))

# ---------- THROWING FOOD
def ins(h):
    k=h.rfind('</div></div></div>'); return h[:k+6]+SIGN+h[k+6:]
SIGN=('<div style="margin:4px 0 6px 54px"><img src="'+A+'ml-alldone.jpg" style="width:100%;aspect-ratio:1.5;object-fit:cover;object-position:50% 35%;border-radius:16px;display:block">'
  '<p style="margin:10px 2px 0;font-size:14.5px;color:#3c3346;line-height:1.4"><b style="color:#2a2430">Here’s how:</b> hands up, palms out, then twist them side to side.</p>'
  '<a class="mlk" style="margin:8px 0 0;font-size:14.5px">More baby signs to try'+CV+'</a></div>')
mpage('ml_throw.html','Throwing food','Food on the floor again?','He’s discovered gravity. Lucky you.',
  cmp2(('#7fb38f','Still exploring?','Eating some, dropping some.'),('#e0a64a','Had enough?','Turning away, mouth closed.'),note='Showing you he’s done? It’s okay to end the meal.')
  +ins(rows('What helps.',[
    ('bowl','Serve a little at a time.','A few pieces, then more once they’re gone.'),
    ('heart','Keep it boring.','A big reaction turns it into a game.'),
    ('hand','Teach him “all done.”','So he can tell you, instead of throwing.')]))

  +gtk('A LITTLE TRICK','A little less cleanup.','Put a wipeable mat or an old towel under his chair.',False))

# ---------- ALL MILK
mpage('ml_milk.html','Milk and meals','All milk, no meals?','A lot of milk can leave little room for food.',
  rows('Let’s make room for meals.',[
    ('clock','Offer meals first.','Then milk after, or between meals.'),
    ('cup','Serve water with meals.','A few sips from his cup, instead of milk.'),
    ('bottle','Keep milk to about 24 oz.','More than that can fill him up.')])
  +gtk('GOOD TO KNOW','Milk still matters.','It’s his main food until he turns one.')
  +CALL.format('Not gaining weight, or refusing most foods for weeks? Call his doctor.'))

# ---------- AMOUNTS
HEAD_S+='<style>.gs3{display:grid;grid-template-columns:repeat(3,1fr);background:#fff;border-radius:16px;padding:12px 4px}.gs3>div{text-align:center}.gs3>div+div{border-left:1px solid #f0e3e8}.gs3 b{display:block;font-size:22px;color:#8f2f5a}.gs3 span{display:block;font-size:13px;color:#6d6570;margin-top:2px}.mf{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-items:end}.mf>div{text-align:center}.mf .br{height:150px;border-radius:14px;overflow:hidden;display:flex;flex-direction:column;background:#fff}.mf .ml{background:#fdf6f8;display:grid;place-items:center;font-size:12.5px;font-weight:700;color:#8f4a68}.mf .fd{background:#c97a98;display:grid;place-items:center;font-size:12.5px;font-weight:700;color:#fff}.mf .on .fd{background:#8f2f5a}.mf .on .br{box-shadow:0 0 0 2.5px #8f2f5a}.mf small{display:block;font-size:12.5px;font-weight:700;color:#8f4a68;margin-top:8px}.mf b{display:block;font-size:15px;color:#2a2430;margin-top:1px}.mf em{display:block;font-style:normal;font-size:12.5px;color:#6d6570}.mfl{display:flex;gap:14px;justify-content:center;margin-top:12px;font-size:12.5px;color:#6d6570}.mfl span{display:flex;align-items:center;gap:5px}.mfl i{width:11px;height:11px;border-radius:3px;display:block}</style>'
HEAD_S+='<style>.mb3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;align-items:end}.mb3>div{text-align:center}.mb3 svg{width:64px;height:110px;display:block;margin:0 auto}.mb3 small{display:block;font-size:12.5px;font-weight:700;color:#8f4a68;margin-top:8px}.mb3 b{display:block;font-size:16px;color:#2a2430;margin-top:1px}.mb3 em{display:block;font-style:normal;font-size:12.5px;color:#6d6570}.mb3 .on b{color:#8f2f5a}</style>'
def bot(fill,on):
    top=96-fill*70
    return (f'<svg viewBox="0 0 64 110"><defs><clipPath id="c{fill}"><path d="M14 30h36v66a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z"/></clipPath></defs>'
      f'<rect x="14" y="{top+8}" width="36" height="{104-top}" fill="{"#8f2f5a" if on else "#e3b6c6"}" clip-path="url(#c{fill})"/>'
      f'<path d="M24 4h16v8l4 6v12H20V18l4-6z" fill="#fff" stroke="{"#8f2f5a" if on else "#c99aac"}" stroke-width="2.4" stroke-linejoin="round"/>'
      f'<path d="M14 30h36v66a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z" fill="none" stroke="{"#8f2f5a" if on else "#c99aac"}" stroke-width="2.4"/></svg>')
MB=[('6–8 months','Up to 32 oz',1.0,False),('Now','About 24 oz',.72,True),('After 1','16–24 oz',.55,False)]
amt=('<div class="cmpc"><h2 style="margin:0 0 4px;font-size:18px">His milk drops on its own.</h2><p style="margin:0 0 16px;font-size:14px;color:#6d6570">He’ll naturally drink less as he eats more.</p><div class="mb3">'
  +''.join(f'<div class="{"on" if on else ""}">{bot(f,on)}<small>{a}</small><b>{oz}</b><em>milk a day</em></div>' for a,oz,f,on in MB)+'</div>'
  '<div class="gs3" style="margin-top:16px"><div><b>3</b><span>Meals a day</span></div><div><b>1–2</b><span>Snacks a day</span></div><div><b>4–8 oz</b><span>Water a day</span></div></div></div>')
CHK='<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:#3f8a5c;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;flex:none"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
mpage('ml_amount.html','How much','How much is enough?','Big days, small days. It evens out over the week.',
  amt
  +rows('He’s the boss of his tummy.',[
    ('bowl','Start with a spoonful or two.','Of each food. Offer more if he wants it.'),
    ('eye','Watch for “all done.”','Turning away, closing his mouth or playing with food.'),
    ('heart','Skip the “one more bite.”','You pick what. He picks how much.')])
  +'<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:6px">Signs it’s going well.</h2>'+''.join(f'<div style="display:flex;gap:10px;align-items:center;padding:6px 0;font-size:15px;color:#3c3346">{CHK}{t}</div>' for t in ['Growing steadily at his checkups.','Wet diapers as usual.','Alert and active when he’s awake.'])+'</div></div>'
  +CALL.format('Eating or drinking much less, fewer wet diapers, or worried about his growth? Call his doctor.'))

# ---------- HIS DAY
BOT=ICON['bottle']; BW=ICON['bowl']; SN='<circle cx="12" cy="13" r="7"/><path d="M12 6c0-2 1.5-3 3-3"/>'; MN='<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'
HEAD_S+='<style>.sd{display:grid;grid-template-columns:72px 1fr;gap:12px;padding:12px 0;align-items:start}.sd+.sd{border-top:1px solid rgba(143,47,90,.14)}.sd img,.sd .bi{width:72px;height:72px;border-radius:14px;object-fit:cover;display:block}.sd .bi{background:#fff;display:grid;place-items:center}.sd .bi svg{width:30px;height:30px;fill:none;stroke:#8f2f5a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.sd small{display:block;font-size:12.5px;font-weight:750;color:#8f4a68}.sd b{display:block;font-size:16px;color:#2a2430;margin-top:1px}.sd ul{margin:5px 0 0;padding:0;list-style:none}.sd li{font-size:13.5px;color:#4d4550;line-height:1.45}.sd li i{font-style:normal;font-weight:700;color:#2a2430}</style>'
F2='assets/feeding/'
SD=[('Breakfast · 7:30',F2+'rc-oats.jpg','Oatmeal and berries',[('¼–½ cup','oatmeal'),('¼–½ cup','berries, mashed'),('4–6 oz','milk')]),
    ('Snack · 10:00',F2+'plate-veg.jpg','Veggie bites',[('¼–½ cup','soft-cooked veggies'),('4–6 oz','milk')]),
    ('Lunch · 12:30',F2+'rc-lentil.jpg','Lentils and sweet potato',[('¼–½ cup','lentils'),('¼–½ cup','sweet potato'),('4–6 oz','milk')]),
    ('Snack · 3:00',F2+'rc-yogurt.jpg','Yogurt and a cracker',[('¼–½ cup','yogurt'),('1','cracker'),('A few sips','of water')]),
    ('Dinner · 5:30',A+'ml-his-dinner.jpg','Pasta and meat sauce, his way',[('¼–½ cup','each of meat, pasta and peas'),('4–6 oz','milk')]),
    ('Before bed · 7:00',None,'Milk, then teeth',[('6–8 oz','milk'),('Then','water or a toothbrush')])]
tl=('<div class="cmpc">'+''.join(f'<div class="sd">'+(f'<img src="{p}">' if p else f'<span class="bi"><svg viewBox="0 0 24 24">{BOT}</svg></span>')+f'<div><small>{k}</small><b>{n}</b><ul>'+''.join(f'<li><i>{a}</i> {t}</li>' for a,t in its)+'</ul></div></div>' for k,p,n,its in SD)
  +'<p style="margin:8px 2px 0;font-size:13.5px;color:#6d6570">Amounts are a rough guide, and any similar food works. Some days he’ll eat more, some days less.</p></div>')
mpage('ml_day.html','His day','His day, bite by bite.','Here’s what a real day can look like.',
  tl
  +rows('Find your rhythm.',[
    ('clock','Leave a little room between meals.','So he’s hungry, not starving.'),
    ('bottle','Offer food first, then milk.','That way, milk doesn’t fill him up.'),
    ('people','Eat together when you can.','He learns a lot from watching you eat.')])
  +gtk('GOOD TO KNOW','A snack is just a mini meal.','Same good food, just less of it, at the table.'))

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
  ('throw','var(--t3)','Throwing food','Exploring, or telling you he’s done?'),
  ('spoon','var(--t2)','Turning down food','Even yesterday’s favorite can get a no.'),
  ('milk','var(--t1)','All milk, no meals','Let’s make a little room for food.'),
  ('tooth','var(--t5)','Teething and off his food','Cool, soft foods can soothe sore gums.'),
  ('therm','var(--t4)','Eating less while he’s sick','Keep him drinking. His appetite may dip.')])
 +grp('In his diaper',[
  ('tummy','var(--t1)','Struggling to poop','Some foods help get things moving.'),
  ('poop','var(--t4)','Poop looks different','New foods can bring surprising colors.')])
 +grp('After a bite',[
  ('rash','#f3eefa','A rash after a new food','Skin irritation or an allergic reaction?'),
  ('gag','var(--t5)','Gagging or choking','Know the difference, and what to do.')])+'''<div class="urg"><div class="t"><span class="i"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span><b>When to get help</b></div>
  <p style="margin:10px 0 0;font-size:14px;color:#4f4a55">Call 911 if he:</p><ul style="margin-top:4px"><li>Has trouble breathing</li><li>Has a swollen face, lips or tongue</li><li>Has hives all over, or hives with vomiting</li></ul></div>''')
open('ml_hub.html','w').write(head+f'''<body><div><section class="wph">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Meals</b><span></span></div>
 <div class="k">Mealtime bumps</div>
 <h1>Not going to plan?</h1>
 <p class="lead">Meals can get messy. Let’s figure it out together.</p>
 {body}
</section></div></body></html>''')
