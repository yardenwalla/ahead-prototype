exec(open('build_solids.py').read())
def fpage(fn,kick,h1,lead,body):
    nv='<div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · First foods</b><span></span></div>'
    open(fn,'w').write(HEAD_S+f'</head><body><div><section class="wph">\n {nv}\n <div class="k">{kick}</div>\n <h1>{h1}</h1>\n <p class="lead">{lead}</p>\n{body}\n</section></div></body></html>')
A='assets/feeding_new/'
HEAD_S+='''<style>.cue{display:flex;gap:12px;align-items:center;padding:10px 0}.cue+.cue{border-top:1px solid rgba(143,47,90,.12)}
.cue img{width:76px;height:76px;border-radius:16px;object-fit:cover;flex:none}
.cue small{display:block;font-size:12.5px;font-weight:700;color:#8f4a68}.cue b{display:block;font-size:16px;color:#2a2430;margin-top:1px}.cue span{display:block;font-size:13.5px;color:#5d5560;margin-top:2px;line-height:1.38}</style>'''
HEAD_S+='''<style>.cg{display:grid;grid-template-columns:1fr 1fr;gap:16px 12px}.cg img{width:100%;aspect-ratio:1.1;object-fit:cover;border-radius:16px;display:block}
.cg small{display:block;font-size:12.5px;font-weight:700;color:#8f4a68;margin-top:9px}.cg b{display:block;font-size:17px;color:#2a2430;margin-top:3px}.cg span{display:block;font-size:13.5px;color:#5d5560;margin-top:3px;line-height:1.38}</style>'''
CUES=[('ff-cue-open.jpg','Leans in, mouth open','More, please!','Offer a bite, then wait for him to swallow.'),
      ('ff-scrunch.jpg','The scrunch','Give it a sec.','New taste? Pause and see how he responds.'),
      ('ff-reach.jpg','Reaches for food','Let him have a go.','Offer a loaded spoon or a soft, safely shaped piece.'),
      ('ff-cue-away.jpg','Turns away, lips closed','All done.','Stop offering. No need for one more bite.')]
fpage('ff_face.html','Reading his cues','Well, that’s a new face.','He can’t say “more” or “all done” yet. His face and hands can.',
  '<div class="cmpc"><div class="cg">'+''.join(f'<div><img src="{A}{im}"><small>{c}</small><b>{t}</b><span>{l}</span></div>' for im,c,t,l in CUES)+'</div></div>'
  +rows('Let’s make meals fun.',[
     ('clock','Pick a happy, hungry-ish time.','Not too full, not too hungry, not too tired.'),
     ('heart','Pull up a chair.','Eat with him. He learns by watching you.'),
     ('leaf','Keep it short and sweet.','Follow his lead, not the clock.')])
  +gtk('GOOD TO KNOW','“No” today can be “yes” later.','A new food can take lots of tastes to love. Try again another day, no pressure.'))

# ---------- WAIT, THAT'S ALL HE ATE?
HEAD_S+='''<style>.bld{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.bld>div{background:rgba(255,255,255,.75);border-radius:16px;padding:12px 10px;text-align:center}
.bld>div.nw{background:#fff;box-shadow:0 0 0 2px #8f2f5a}
.bld small{display:block;font-size:12.5px;font-weight:700;color:#8f4a68}.bld b{display:block;font-size:16.5px;white-space:nowrap;color:#8f2f5a;margin-top:6px;line-height:1.1}.bld span{display:block;font-size:13px;color:#5d5560;margin-top:4px}
.bld i{font-style:normal;display:inline-block;margin-top:6px;font-size:11px;font-weight:700;color:#fff;background:#8f2f5a;border-radius:99px;padding:1px 8px}</style>'''
HEAD_S+='<style>.mlk{display:flex;justify-content:space-between;align-items:center;margin:14px 4px 0;font-size:15px;font-weight:650;color:#8f2f5a}.mlk svg{width:18px;height:18px;fill:none;stroke:#8f2f5a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}</style>'
BLD=[('Now','1–2 tsp','Once a day',True),('As he learns','1–2 tbsp','Twice a day',False),('At 8 months','3–4 tbsp','2–3 meals',False)]
fpage('ff_amount.html','How much','Wait, that’s all he ate?','A few bites is a great start. Little tastes will turn into little meals.',
  '<div class="cmpc"><div class="bld">'+''.join(f'<div class="{"nw" if n else ""}"><small>{a}</small><b>{b}</b><span>{c}</span></div>' for a,b,c,n in BLD)+'</div>'
  '<div class="cap3" style="margin-top:14px"><b>You offer. He decides.</b><span>Gradually offer more food, more often. Let him decide how much.</span></div></div>'
  +rows('But is he getting enough?',[
     ('drop','Still about 24–32 oz a day.','Formula still covers most of his needs.'),
     ('leaf','Wet diapers as usual.','A good sign he’s getting enough fluids.'),
     ('heart','He’s growing steadily.','His growth over time tells you more than an empty bowl.')])
  +'<a class="mlk">How milk and meals fit together<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a>'
  +gtk('GOOD TO KNOW','Big days, tiny days.','Some days he’ll surprise you. Others, not so much. One meal doesn’t tell the whole story.'))

src=open('ff_amount.html').read()
open('ff_amount_n.html','w').write(src.replace('Still about 24–32 oz a day.','Nursing about as often as before.').replace('Formula still covers most of his needs.','Breast milk still covers most of his needs.'))

# ---------- TIME FOR A FEW LUMPS?
HEAD_S+='''<style>.stp{display:flex;gap:12px;align-items:center;border-top:1px solid rgba(143,47,90,.15);margin-top:14px;padding-top:14px}.stp img{width:56px;height:56px;border-radius:12px;object-fit:cover;flex:none}.stp b{display:block;font-size:15px;color:#2a2430}.stp span{display:block;font-size:13.5px;color:#5d5560;margin-top:2px;line-height:1.35}.tb3 span{white-space:nowrap;font-size:13.5px!important;padding-left:4px!important;padding-right:4px!important}.lb3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}.lb3 img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;display:block}.lb3 figure{margin:0;text-align:center}.lb3 figcaption{font-size:13.5px;font-weight:650;color:#3c1f2e;margin-top:6px}
.rdy{display:flex;gap:8px;align-items:flex-start;background:rgba(255,255,255,.8);border-radius:14px;padding:10px 12px;margin-top:12px;font-size:13.5px;color:#4d4550;line-height:1.38}.rdy svg{width:18px;height:18px;flex:none;fill:none;stroke:#8f2f5a;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;margin-top:1px}.rdy b{color:#2a2430}</style>'''
TEX=[('Smooth',[('ff-avo','Avocado'),('ff-oat','Oatmeal'),('ff-lentil','Lentils')],'To start','Silky and a little runny.','Blend it, then thin it with his usual milk.','Move on when he swallows easily, without pushing it out.'),
     ('Mashed',[('ff-sweet','Sweet potato'),('ff-banana','Banana'),('ff-eggbits','Egg')],'Once he swallows well','Soft lumps he can squish.','Mash with a fork instead of blending.','Move on when he handles lumps without much fuss.'),
     ('Finger foods',[('ff-avospear','Avocado'),('ff-broc','Broccoli'),('ff-sp-dice','Sweet potato')],'Once he can grab','Soft pieces to feed himself.','Start with finger-length strips he can hold.','Dice them pea-size once he picks things up with his thumb and finger.')]
CK2='<svg viewBox="0 0 24 24"><path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11.5V5a1.5 1.5 0 0 1 3 0v6.5M14 11.5V6.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-2.7 0-4.2-1.4-5.5-3.6L4 14.6a1.5 1.5 0 0 1 2.6-1.5L8 15"/></svg>'
for k,(lab,fs,when,t,l,ready) in enumerate(TEX):
    tabs=''.join(f'<span{" class=\"on\"" if i==k else ""}>{x[0]}</span>' for i,x in enumerate(TEX))
    nxt=None
    card=(f'<div class="cmpc"><div class="tb3">{tabs}</div>'
          +'<div class="lb3">'+''.join(f'<figure><img src="{A}{im}.jpg"><figcaption>{n}</figcaption></figure>' for im,n in fs)+'</div>'
          +f'<div class="cap3" style="margin-top:14px"><small style="display:block;font-size:12.5px;font-weight:700;color:#8f4a68;margin-bottom:2px">{when}</small><b>{t}</b><span>{l}</span></div>'
          +'<div class="rdy">'+CK2+'<span>'+ready+'</span></div>'
          +'</div>')
    fpage(f'ff_lumps_{k}.html','Textures','What comes after purées?','Little by little, as his skills grow.',
      card
      +rows('Lumps don’t have to be scary.',[
         ('heart','No teeth? No problem.','His gums can mash soft food. If it squashes between your fingers, it’s soft enough.'),
         ('drop','Expect a little gagging.','It’s a reflex that protects him while he learns. Stay close and calm.'),
         ('leaf','Go at his pace.','Change one thing at a time: a new food or a new texture, not both.')])
      +'<a class="mlk">Gagging or choking? Know the difference.<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a>'
      +gtk('GOOD TO KNOW','He’s learning to chew.','Little lumps give him something to practice with. Aim for before 9 months.'))

# ---------- ALLERGENS (First foods)
HEAD_S+='''<style>.alg figure{position:relative}.alg .dn:after{content:"";position:absolute;top:-4px;right:-4px;width:20px;height:20px;border-radius:50%;background:#8f2f5a url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4 8-9'/%3E%3C/svg%3E") center/13px no-repeat;border:2px solid #fbe7ee}
.alst{display:flex;align-items:center;justify-content:space-between;margin:0 2px 10px}.alst b{font-size:15px;color:#3c1f2e}.alst span{font-size:13px;color:#8f4a68;font-weight:650}
.albar{height:6px;border-radius:3px;background:#fff;margin:0 2px 14px;overflow:hidden}.albar i{display:block;height:100%;background:#8f2f5a;border-radius:3px}
.alamt{display:flex;gap:10px;align-items:center;background:#fbeef3;border-radius:12px;padding:10px 12px;margin:6px 0 4px;font-size:14px;color:#3c1f2e}.alamt b{font-weight:700}
.altry{display:block;text-align:center;border:1.5px solid #8f2f5a;color:#8f2f5a;border-radius:999px;padding:10px;font-weight:700;font-size:15px;margin:10px 0 4px}</style>'''
TRIED={'Peanut','Egg','Dairy'}
CHKS='<svg viewBox="0 0 24 24" style="width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round"><path d="M6 12.5l4 4 8-9"/></svg>'
HEAD_S+="""<style>.alchip{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:700;padding:4px 10px;border-radius:999px;background:#f1edf0;color:#6d6470;margin:4px 0 8px}.alchip.ok{background:#e3f3e9;color:#2f7a4f}
.kg{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:10px 0 6px}.kg figure{margin:0}.kg img{width:100%;aspect-ratio:1.15;object-fit:cover;border-radius:14px;display:block}.kg b{display:block;font-size:15px;color:#2a2430;margin-top:8px}.kg span{display:block;font-size:13.5px;color:#5d5560;margin-top:2px;line-height:1.35}
.altry{background:#8f2f5a;color:#fff!important}</style>"""

KEEP={'Peanut':('A little peanut goes a long way.',[('al-pb-oats','In his oatmeal.','Stir in thinned smooth peanut butter.'),('al-pb-bananamash','With his banana.','Mix peanut powder into mashed banana.')],'About 2 tsp, 3 times a week.','nut butter')}
def ffalgrid(sel): return ''.join(f'<figure class="{"on " if n==sel else ""}{"dn" if n in TRIED else ""}"><img src="assets/feeding/{p}.jpg"><figcaption>{n}</figcaption></figure>' for n,p in ALS)
def ffal(sel,fn):
    if sel in TRIED:
        h,items,amt,serve=KEEP[sel]
        box=(f'<div class="als"><h3>{h}</h3>'
             +'<div class="kg">'+''.join(f'<figure><img src="{A}{p}.jpg"><b>{t}</b><span>{l}</span></figure>' for p,t,l in items)+'</div>'
             +f'<div class="alamt"><span><b>How much?</b> {amt}</span></div>'
             +f'<div class="lkr">More ways to serve {sel.lower()}{CHV}</div></div>')
    else:
        low,p1,t1,l1,p2,serve=RECIPE[sel]
        box=(f'<div class="als"><h3>His first taste of {low}.</h3>'
             f'<div class="alr"><img src="assets/feeding/{p1}.jpg"><div><b>1. {t1}</b><span>{l1}</span></div></div>'
             f'<div class="alr"><img src="assets/feeding/{p2}.jpg"><div><b>2. Start with a tiny taste.</b><span>Tip of the spoon. Wait 10 minutes. No reaction? Offer more.</span></div></div>'
             f'<span class="altry">He’s tried it</span></div>')
    n=len(TRIED)
    fpage(fn,'Allergens','Let’s add them to his menu.','Try one at a time. Once one goes well, keep it coming each week.',
      f'<div class="cmpc"><div class="alst"><b>What’s on his menu?</b><span>{n} of 9</span></div><div class="albar"><i style="width:{n/9*100:.0f}%"></i></div><div class="alg">{ffalgrid(sel)}</div>{box}</div>'
      +rows('No need to overthink it.',[
        ('heart','Mix it into something familiar.','Small amounts count. It doesn’t need to be a meal of its own.'),
        ('clock','Try one new allergen at a time.','Earlier in the day, when he’s well, so you can watch him for 2 hours.'),
        ('leaf','Pick it back up after a break.','Missed a few days? Just offer it again.')])
      +CALL.format('Swollen lips or face, or trouble breathing? Call 911.'))
ffal('Peanut','ff_allergens.html')
ffal('Sesame','ff_allergens_sesame.html')

# ---------- ALLERGENS (Ready for solids, explain only)
FORM={'Peanut':('Peanut butter, not peanuts.','Whole nuts are a choking risk, so babies try it as smooth peanut butter.'),'Egg':('The whole egg counts.','Egg allergy is common in babies, and most outgrow it.'),'Dairy':('Yogurt can come before milk.','Cow’s milk as a drink waits until his first birthday.'),'Wheat':('It’s not just bread.','Wheat cereal and soft pasta count, too.'),'Soy':('Tofu makes an easy first taste.','It’s soft, mild and simple to mash.'),'Fish':('Fish is on the menu, too.','Low-mercury fish like salmon are the ones to choose.'),'Shellfish':('No need to save it for later.','Shrimp is a common one to start with.'),'Sesame':('Meet tahini.','It’s sesame seed paste, and it’s in hummus, too.'),'Tree nuts':('Each nut is a little different.','Almond doesn’t count as cashew. Each gets its own first taste.')}
def rfsal(sel,fn):
    f1,f2=FORM[sel]
    spage(fn,'Allergens','Wait, peanut already?','Yes! Offering common allergens early may help prevent food allergies.',
      f'<div class="cmpc"><div class="alst"><b>The 9 to try</b></div><div class="alg">{algrid(sel)}</div>'
      +f'<div class="als"><small style="display:block;font-size:12px;letter-spacing:.08em;font-weight:700;color:#8f4a68;margin-top:2px">{sel.upper()}</small><h3 style="margin-top:2px">{f1}</h3><div style="font-size:13.5px;color:#5d5560;margin-top:2px">{f2}</div><div class="lkr" style="margin-top:8px;border-top:1px solid #f3ecef;padding-top:10px">Peek ahead: his first taste of {sel.lower()}{CHV}</div></div></div>'
      +rows('So when do we start?',[
        ('clock','Once a few first foods go well.','Usually within his first weeks of solids.'),
        ('heart','One new allergen at a time.','At home, when he’s well and you can watch him for 2 hours.'),
        ('leaf','Then keep it on the menu.','A few times a week helps his body stay used to it.')])
      +STRIP.format('Severe eczema or an egg allergy? Ask his pediatrician before peanut.')
      +CALL.format('Swollen lips or face, or trouble breathing? Call 911.'))
rfsal('Peanut','rfs_allergens2.html')

# ---------- HUB: TURNING DOWN FOOD
fpage('ff_refuse.html','Turning down food','He loved it yesterday?','Turning food down is normal. Tastes and moods change from day to day.',
  rows('What are you noticing?',[
    ('leaf','Not a fan yet?','It can take 10–15 tastes before a new food feels familiar. Try again another day.'),
    ('heart','Turning down a favorite?','Give it a break, then bring it back later.'),
    ('clock','Not very hungry today?','Teething, a cold or tiredness can play a part. Keep offering his usual milk.')])
  +gtk('A LITTLE TRICK','A new food, an old favorite.','Serve them side by side and let him explore without pressure.',False)
  +CALL.format('Turning down most foods for weeks, fewer wet diapers, or slow growth? Call his doctor.'))

# ---------- HUB PAGES (Dec 7, rebuilt to the new bar)
ICON['bowl']='<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M15 7.5l3.5-4"/>'
ICON['note']='<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 8.5h6M9 12h6M9 15.5h4"/>'
ICON['cup']='<path d="M6 4h12l-1.5 15a1.5 1.5 0 0 1-1.5 1.4H9a1.5 1.5 0 0 1-1.5-1.4z"/><path d="M6.5 9h11"/>'
HEAD_S+='''<style>.c2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.c2>div{background:#fff;border-radius:16px;padding:12px 13px}
.c2 b{display:flex;align-items:center;gap:7px;font-size:15px;color:#2a2430}.c2 b i{width:9px;height:9px;border-radius:50%;flex:none}
.c2 span{display:block;font-size:13.5px;color:#5d5560;margin-top:5px;line-height:1.38}
.c2 img{width:100%;aspect-ratio:1.05;object-fit:cover;border-radius:12px;display:block;margin-bottom:9px}
.sw{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center;align-items:start}.sw i{display:block;width:38px;height:38px;border-radius:50%;margin:0 auto 6px;box-shadow:inset 0 -3px 6px rgba(0,0,0,.08)}
.sw b{display:block;font-size:13.5px;color:#2a2430}.sw span{display:block;font-size:12px;color:#6d6470;margin-top:1px;line-height:1.25}
.swh{font-size:12.5px;font-weight:750;color:#8f4a68;margin:2px 2px 10px}.swd{border-top:1px solid rgba(143,47,90,.15);margin:14px 0 12px}
.sw.w3{grid-template-columns:repeat(3,1fr)}.sw.w3 i{border:2px solid #fff;outline:2px solid #e8b3bf}</style>'''
def cmp2(a,b,imgs=None,note=''):
    out='<div class="cmpc"><div class="c2">'
    for k,(col,t,l) in enumerate((a,b)):
        im=f'<img src="{imgs[k]}">' if imgs else ''
        out+=f'<div>{im}<b><i style="background:{col}"></i>{t}</b><span>{l}</span></div>'
    return out+'</div>'+(f'<p style="margin:12px 4px 0;font-size:14px;color:#4f4a55">{note}</p>' if note else '')+'</div>'

# Teething
fpage('ff_teeth.html','Teething and meals','Sore gums, short meals?','Teething can make eating uncomfortable for a few days. It passes.',
  rows('What helps.',[
    ('snow','Let him chew something cool.','Before meals, a chilled (not frozen) teether or damp washcloth.'),
    ('bowl','Serve something cool.','Try chilled yogurt or mashed fruit.'),
    ('leaf','Go softer for a few days.','Even favorite foods can feel uncomfortable on sore gums.')])
  +STRIP.format('Skip numbing gels (benzocaine, lidocaine) and amber necklaces. Neither is safe.')
  +CALL.format('Refusing to drink, or a fever? Teething doesn’t cause fevers, so call his doctor.'))

# Sick
fpage('ff_sick.html','Eating while sick','Not hungry while he’s sick?','It’s okay if solids take a back seat. His milk keeps him nourished and hydrated.',
  rows('What helps.',[
    ('bottle','Offer milk more often.','Smaller feeds, more often, can be easier when he’s stuffy.'),
    ('drop','Clear his nose before meals.','Saline drops, then gentle suction, so he can eat and breathe.'),
    ('bowl','Stick to his favorites.','Offer something familiar, without worrying how much he eats.')])
  +gtk('GOOD TO KNOW','His appetite should pick up.','As he starts feeling better, he’ll usually get interested in food again.')
  +CALL.format('Drinking less, fewer wet diapers, getting sicker, or a fever over a day? Call his doctor.'))

# Constipation
fpage('ff_poop_firm.html','Struggling to poop','Firmer poop since solids?','His tummy is still getting used to solid food.',
  cmp2(('#7fb38f','Usually fine','Firmer, but still soft and easy to pass.'),('#c0566f','Constipated?','Hard, dry poop or little pebbles that hurt to pass.'),note='Grunting and a red face are normal. The poop itself tells you more.')
  +rows('Let’s get things moving.',[
    ('cup','Offer a few extra sips.','Water with meals, about 4–8 oz a day.'),
    ('leaf','Remember the “P” fruits.','Pears, prunes, peaches and plums. Serve them soft or mashed.'),
    ('bowl','Give oatmeal a go.','Iron-fortified oatmeal has more fiber than rice cereal.')])
  +CALL.format('Blood, pain or vomiting, or no poop for days after trying these? Call his doctor.'))

# Poop colors
SW=[('#e89a4a','Orange','Carrots'),('#7d9a4e','Green','Spinach'),('#8a5a3c','Dark brown','Iron'),('#c4a36a','Bits','Food skins')]
SWC=[('#f1eee8','White or gray','Call right away'),('#2f2a2a','Black, tarry','Call his doctor'),('#b33a3a','Red streaks','Call his doctor')]
card=('<div class="cmpc"><div class="swh">New foods, new colors</div><div class="sw">'+''.join(f'<div><i style="background:{c}"></i><b>{t}</b><span>{l}</span></div>' for c,t,l in SW)+'</div>'
      +'<div class="swd"></div><div class="swh">Worth a call</div><div class="sw w3">'+''.join(f'<div><i style="background:{c}"></i><b>{t}</b><span>{l}</span></div>' for c,t,l in SWC)+'</div></div>')
fpage('ff_poop_color.html','Poop changes','Wait, why is it orange?','New foods change his poop’s color, smell and texture. Most of it is normal.',
  card
  +gtk('GOOD TO KNOW','Did that come out whole?','Little bits of food can pass right through while he learns to chew.')
  +'<a class="mlk">See every poop color<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a>'
  +CALL.format('White, gray or black poop, or blood in it? Call his doctor.'))

# Rash
fpage('ff_rash.html','A rash after a new food','Red around his mouth?','Sometimes it’s just skin irritation. Here’s what to watch for.',
  cmp2(('#e0a64a','Irritation?','Flat redness just where food touched.'),('#c0566f','Or an allergy?','Raised hives, swelling or other symptoms.'),
       ['assets/feeding/rash-mouth.jpg','assets/feeding/rash-hives.jpg'])
  +rows('Here’s what to do.',[
    ('drop','Just irritation?','Wipe his skin. That food can stay on the menu.'),
    ('clock','Hives, swelling, or not sure?','Pause the food. Ask his doctor before offering it again.'),
    ('note','Either way, snap a photo.','Rashes fade, so a photo helps his doctor.')])
  +gtk('A LITTLE TRICK','Protect his skin before meals.','A thin layer of petroleum jelly around his mouth can help.',False)
  +CALL.format('A few hives? Call his doctor today. Trouble breathing or a swollen face? Call 911.'))
