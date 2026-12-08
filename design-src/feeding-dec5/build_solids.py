# Ready for solids subpages. Reuses the shared page helpers from build_friend.py.
src=open('build_friend.py').read(); exec(src[:src.find('# ---------- FOOD AND DRINKS')])
HEAD_S=HEAD+'''<style>
.tb3{display:flex;gap:6px;margin:0 0 12px}.tb3 span{flex:1;text-align:center;padding:8px 4px;border-radius:999px;background:rgba(255,255,255,.65);font-size:13.5px;font-weight:650;color:#8f4a68}.tb3 span.on{background:#8f2f5a;color:#fff}
.bigph{width:100%;aspect-ratio:1.45;object-fit:cover;border-radius:16px;display:block}
.cap3{margin:12px 4px 2px}.cap3 b{display:block;font-size:18px;color:#2a2430}.cap3 span{display:block;font-size:14.5px;color:#5d5560;margin-top:3px;line-height:1.4}
</style>'''
def spage(fn,kick,h1,lead,body):
    nv='<div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Ready for solids</b><span></span></div>'
    open(fn,'w').write(HEAD_S+f'</head><body><div><section class="wph">\n {nv}\n <div class="k">{kick}</div>\n <h1>{h1}</h1>\n <p class="lead">{lead}</p>\n{body}\n</section></div></body></html>')

# ---------- HOW TO TELL HE'S READY
SIGNS=[('Steady head','sign-head.jpg','50% 30%','Nice and steady.','He holds his head up on his own and turns it without wobbling.'),
       ('Sits upright','sign-sits.jpg','50% 35%','Sitting tall.','He sits up with a little support, without slumping to the side.'),
       ('Reaches out','sign-interest.jpg','40% 50%','Hands on everything.','He reaches for food and toys and brings them to his mouth.')]
def ready(i):
    tabs=''.join(f'<span{" class=\"on\"" if k==i else ""}>{s[0]}</span>' for k,s in enumerate(SIGNS))
    n,img,pos,b,s=SIGNS[i]
    card=f'<div class="cmpc"><div class="tb3">{tabs}</div><img class="bigph" src="assets/feeding/{img}" style="object-position:{pos}"><div class="cap3"><b>{b}</b><span>{s}</span></div></div>'
    spage(f'rd_{i}.html','Readiness signs','How do I know he’s ready?','Look for all three together, around 6 months.',
      card+rows('Then, at his first taste.',[
        ('heart','He swallows it.','Reaching is a great start. He also needs to swallow, not push it back out.'),
        ('clock','Pushed it all out?','Try again in a week or two. Some babies need a little longer.')])
      +gtk('GOOD TO KNOW','There’s no rush.','Not before 4 months. Born early? Count from his due date, and ask his pediatrician.'))
for i in range(3): ready(i)

# ---------- SET UP HIS LITTLE PLACE
L='#5e2844'
seat=f'''<svg viewBox="0 0 320 250" style="width:100%;display:block">
<defs><filter id="wb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter></defs>
<g filter="url(#wb)" opacity=".8"><ellipse cx="160" cy="130" rx="95" ry="100" fill="#f7d3d8"/><ellipse cx="190" cy="100" rx="60" ry="55" fill="#fbe4e6"/></g>
<g fill="none" stroke="{L}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M118 70v95h84V70a42 42 0 0 0-84 0z" fill="#fff7f2"/>
<path d="M112 165h96M124 165l-14 78M196 165l14 78M118 214h84"/>
<path d="M128 214h64v10h-64z" fill="#fbeee4"/>
<circle cx="160" cy="58" r="20" fill="#fffaf6"/>
<path d="M146 54c2-3 6-3 8 0M166 54c2-3 6-3 8 0M154 66c3 3 9 3 12 0"/>
<path d="M140 128c0-30 8-46 20-46s20 16 20 46" fill="#f5dfe6"/>
<path d="M146 92l-6 36M174 92l6 36" stroke-width="3.2"/>
<path d="M140 128h40v18h-40z" fill="#f5dfe6"/>
<path d="M146 146l-2 36q0 6 6 6h0M174 146l2 36q0 6-6 6" fill="none"/>
<path d="M140 190h14M166 190h14" stroke-width="3.4"/>
<path d="M142 104l-14 18M178 104l14 18"/>
</g>
<g font-family="Figtree,sans-serif" font-size="13" font-weight="700" fill="#3c1f2e">
<g><circle cx="176" cy="50" r="3.5" fill="{L}"/><path d="M176 50h52" stroke="{L}" stroke-width="1.4"/><rect x="226" y="36" width="88" height="28" rx="14" fill="#fff"/><text x="270" y="55" text-anchor="middle">Head steady</text></g>
<g><circle cx="140" cy="110" r="3.5" fill="{L}"/><path d="M140 110H92" stroke="{L}" stroke-width="1.4"/><rect x="6" y="96" width="88" height="28" rx="14" fill="#fff"/><text x="50" y="115" text-anchor="middle">Buckled in</text></g>
<g><circle cx="181" cy="130" r="3.5" fill="{L}"/><path d="M181 130h47" stroke="{L}" stroke-width="1.4"/><rect x="226" y="116" width="88" height="28" rx="14" fill="#fff"/><text x="270" y="135" text-anchor="middle">Sits upright</text></g>
<g><circle cx="146" cy="192" r="3.5" fill="{L}"/><path d="M146 192H92" stroke="{L}" stroke-width="1.4"/><rect x="6" y="178" width="88" height="28" rx="14" fill="#fff"/><text x="50" y="197" text-anchor="middle">Feet resting</text></g>
</g></svg>'''
STRIP='<div class="cof" style="display:flex;align-items:center;gap:10px;background:#fdf3d9;border-radius:16px;padding:12px 14px;margin-top:16px;font-size:14.5px"><svg viewBox="0 0 24 24" style="width:20px;height:20px;stroke:#a0712a;fill:none;stroke-width:1.8;stroke-linecap:round;flex:none"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/></svg><b style="flex:1;font-weight:600">{}</b></div>'
ICON['spoon']='<path d="M15 4a3 3 0 0 1 3 3c0 2-2 3.5-3.5 3.5L7 18a1.5 1.5 0 0 1-2-2l7.5-7.5C12.5 7 13 4 15 4z"/>'
ICON['bib']='<path d="M8 4h8l1 4a5 5 0 0 1-10 0zM7 8c-2 1-3 4-3 6M17 8c2 1 3 4 3 6"/>'
LB=[('Head steady',60,12,'r',66,9),('Buckled in',53,33,'l',4,26),('Sitting upright',52,53,'r',63,46),('Feet on a footrest',46,79,'l',4,70)]
lines=''.join(f'<line x1="{x}" y1="{y}" x2="{cx+ (0 if s=="r" else 30)}" y2="{cy+4}" stroke="#5e2844" stroke-width="1.3" vector-effect="non-scaling-stroke"/><circle cx="{x}" cy="{y}" r="1.2" fill="#5e2844"/>' for n,x,y,s,cx,cy in LB)
chips=''.join(f'<span class="lbc" style="left:{cx}%;top:{cy}%">{n}</span>' for n,x,y,s,cx,cy in LB)
seat=f'<div class="lbw"><img src="assets/feeding_new/rs-seated.jpg"><svg viewBox="0 0 100 100" preserveAspectRatio="none">{lines}</svg>{chips}</div>'
HEAD_S+='<style>.lbw{position:relative;border-radius:16px;overflow:hidden;aspect-ratio:.9}.lbw img{width:100%;height:100%;object-fit:cover;object-position:50% 0;display:block}.lbw svg{position:absolute;inset:0;width:100%;height:100%}.thb{width:72px;height:72px;border-radius:14px;object-fit:cover;flex:none}.lbc{position:absolute;background:#fff;border-radius:999px;padding:5px 11px;font-size:13px;font-weight:700;color:#3c1f2e;box-shadow:0 2px 8px rgba(60,30,45,.12);white-space:nowrap}</style>'
spage('setup.html','His seat','Let’s get him set up.','A steady seat lets him focus on the food.',
  f'<div class="cmpc">{seat}<div class="cap3"><b>That’s the position you’re after.</b><span>Sitting upright helps him swallow safely. Free arms let him explore.</span></div></div>'
  +'<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">The rest is simple.</h2><div class="rows3">'
    +''.join(f'<div class="r3"><img class="thb" src="assets/feeding_new/{im}" style="object-position:{pos}"><div><b>{b}</b><span>{s}</span></div></div>' for im,pos,b,s in [
      ('rs-spoon-use.jpg','62% 35%','Grab a small, soft spoon.','Shallow, so he can take the food off with his lips.'),
      ('rs-bib-use.jpg','50% 55%','Add a bib and a mat.','Food will go everywhere. That’s part of the learning.')])
    +'<div class="r3"><img class="thb" src="assets/feeding_new/cup-straw-sq.jpg"><div style="flex:1"><b>Pick a small cup.</b><span>Open or straw both work.</span></div><svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:#b58a9c;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none;align-self:center"><path d="M9 6l6 6-6 6"/></svg></div>'
    +'</div></div></div>'
  +STRIP.format('Buckle him in every time, and stay right beside him while he eats.')
  +gtk('GOOD TO KNOW','No need to buy the whole baby aisle.','A safe seat and a few basics are plenty.'))

# ---------- ONE BANANA, TWO WAYS (food explorer)
HEAD_S+="""<style>
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.two figure{margin:0}.two img{width:100%;aspect-ratio:1.1;object-fit:cover;border-radius:14px;display:block;background:#fbf6f2}
.two b{display:block;font-size:15px;color:#2a2430;margin-top:8px}.two span{display:block;font-size:13.5px;color:#5d5560;margin-top:2px;line-height:1.35}
.fch{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 12px}.fch span{padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.7);font-size:13.5px;font-weight:650;color:#8f4a68}.fch span.on{background:#8f2f5a;color:#fff}
.fpr{font-size:13.5px;color:#7d5a68;margin:0 0 8px;font-weight:600}
.lkr{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid rgba(143,47,90,.15);font-size:15px;font-weight:650;color:#8f2f5a}.lkr svg{width:18px;height:18px;stroke:#8f2f5a;fill:none;stroke-width:2.2}
.sq{display:flex;gap:12px;align-items:center}.sq img{width:96px;height:72px;border-radius:12px;object-fit:cover;flex:none}.sq b{display:block;font-size:16px;color:#2a2430}.sq span{display:block;font-size:14px;color:#5d5560;margin-top:2px;line-height:1.35}
</style>"""
CHV='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
FOODX=[('Banana','feeding_new/rs-ban-spoon.jpg','60% 45%','Mash it up and wait for him to open his mouth.','feeding_new/rs-ban-hand.jpg','35% 40%','A soft piece long enough to stick out of his fist.'),
 ('Beef','feeding_new/rs-beef-puree.jpg','50% 55%','Blend cooked beef with a little liquid until smooth.','feeding_new/rs-beef-log.jpg','55% 45%','Soft ground beef, shaped into a finger-length log.'),
 ('Egg','feeding/al-egg.jpg','50% 50%','Scrambled all the way through, then mashed.','feeding/opt-egg.jpg','50% 50%','A thin omelet, cooked through, cut into strips.'),
 ('Avocado','feeding/tx-avo-2.jpg','50% 50%','Ripe avocado, mashed with a fork.','feeding/opt-avocado.jpg','50% 50%','Thick wedges that stick out of his fist.'),
 ('Sweet potato','feeding/tx-sp-1.jpg','50% 50%','Steamed, then blended smooth.','feeding/ff-spear.jpg','50% 50%','Soft wedges a fork slides into easily.'),
 ('Broccoli','feeding/sv-broc-puree.jpg','50% 50%','Steamed, then mashed or blended.','feeding/opt-broccoli.jpg','50% 50%','Big soft florets. The stem is the handle.')]
squish='<div class="mo" style="margin-top:16px"><div class="mi"><div class="sq"><img src="assets/feeding/squish2.jpg" style="object-position:50% 60%"><div><b>Do the squish test.</b><span>Soft finger foods should squash easily when you press them.</span></div></div></div></div>'
IRON='<span style="position:absolute;left:8px;top:8px;background:#fff;color:#8f2f5a;font-size:12px;font-weight:750;padding:4px 9px;border-radius:999px;box-shadow:0 2px 6px rgba(60,30,45,.15)">Iron-rich</span>'
def ways(k,fn):
    n,sp,spp,sl,hp,hpp,hl=FOODX[k]
    chips=''.join(f'<span{" class=\"on\"" if q==k else ""}>{f[0]}</span>' for q,f in enumerate(FOODX))
    top=f'''<div class="cmpc"><p class="fpr">Tap a food to see both ways.</p><div class="fch">{chips}</div><div class="two">
<figure style="position:relative"><img src="assets/{sp}" style="object-position:{spp}"><b>On a spoon</b><span>{sl}</span></figure>
<figure><img src="assets/{hp}" style="object-position:{hpp}"><b>In his hands</b><span>{hl}</span></figure></div>
<div class="lkr">See all 59 foods{CHV}</div></div>'''
    spage(fn,'Ways to serve','Same food, two ways.','Spoon, fingers, or both. No need to pick a team.',
      top+squish+gtk('GOOD TO KNOW','Let him lead the way.','Offer, wait, and let him decide when he’s done.'))
ways(0,'ways.html'); ways(1,'ways_beef.html')

# ---------- ALLERGENS
HEAD_S+='''<style>
.alg{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.alg figure{margin:0;text-align:center}.alg img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;display:block;border:2px solid transparent;box-sizing:border-box}
.alg .on img{border-color:#8f2f5a}.alg figcaption{font-size:11.5px;font-weight:650;color:#5d5560;margin-top:3px;line-height:1.15}.alg .on figcaption{color:#8f2f5a}
.als{background:#fff;border-radius:16px;padding:12px 14px;margin-top:12px}
.als h3{margin:0 0 4px;font-size:17px;color:#2a2430}
.alr{display:flex;gap:12px;align-items:center;padding:9px 0;border-bottom:1px solid #f3ecef}.alr:last-of-type{border:0}
.alr img{width:60px;height:60px;border-radius:12px;object-fit:cover;flex:none}.alr b{display:block;font-size:15px;color:#2a2430}.alr span{display:block;font-size:13.5px;color:#5d5560;margin-top:2px;line-height:1.35}
.als .lkr{margin-top:4px}.altip{display:flex;gap:10px;align-items:flex-start;background:#e9f0fb;border-radius:12px;padding:10px 12px;margin:6px 0 4px}.altip svg{width:18px;height:18px;flex:none;stroke:#3b5a92;fill:none;stroke-width:2;margin-top:2px}.altip b{display:block;font-size:14px;color:#2d4675}.altip span{display:block;font-size:13px;color:#4a4350;margin-top:1px}
</style>'''
ALS=[('Peanut','al-peanut'),('Egg','al-egg'),('Dairy','al-dairy'),('Wheat','al-wheat'),('Soy','al-soy'),('Fish','al-fish'),('Shellfish','al-shellfish'),('Sesame','al-sesame'),('Tree nuts','al-treenuts')]
grid=''.join(f'<figure{" class=\"on\"" if n=="Peanut" else ""}><img src="assets/feeding/{p}.jpg"><figcaption>{n}</figcaption></figure>' for n,p in ALS)
RECIPE={
 'Peanut':('peanut','../feeding_new/al-pb-thin','Thin a little peanut butter.','Stir 2 tsp smooth peanut butter into 2–3 tsp hot water. Let it cool.','../feeding_new/al-pb-spoon2','nut butter'),
 'Egg':('egg','al-egg','Scramble an egg.','Cook it all the way through, then mash about a third of it.','sv-al-egg-spoon','egg'),
 'Dairy':('dairy','../feeding_new/al-yog-bowl','Spoon out some yogurt.','Try 1–2 tbsp plain, pasteurized whole-milk yogurt.','../feeding_new/al-yog-spoon','yogurt'),
 'Wheat':('wheat','sv-al-wheat-cereal','Make a little wheat cereal.','Cook until soft, then thin 2–3 tbsp with his usual milk or water.','iron-oats','pasta'),
 'Soy':('soy','../feeding_new/al-tofu-mash','Mash some soft tofu.','Mash about 2 tbsp until smooth.','../feeding_new/al-tofu-spoon','tofu'),
 'Fish':('fish','al-fish','Flake some cooked salmon.','Remove all skin and bones, then mash 1–2 tbsp into a familiar purée.','sv-salmon-mash','salmon'),
 'Shellfish':('shellfish','../feeding_new/al-shrimp-bowl','Prepare a little shrimp.','Cook fully, shell it, then blend about 1 tbsp into a familiar purée.','../feeding_new/al-shrimp-spoon','shrimp'),
 'Sesame':('sesame','../feeding_new/al-tahini-bowl','Thin a little tahini.','Mix 2 tsp tahini (sesame paste) with water or a familiar purée until thin.','../feeding_new/al-tahini-spoon','hummus'),
 'Tree nuts':('tree nuts','../feeding_new/al-almond-bowl','Thin one kind of nut butter.','Mix 2 tsp smooth almond or cashew butter with warm water until thin.','../feeding_new/al-almond-spoon2','nut butter')}
def algrid(sel): return ''.join(f'<figure{" class=\"on\"" if n==sel else ""}><img src="assets/feeding/{p}.jpg"><figcaption>{n}</figcaption></figure>' for n,p in ALS)
TIPS={'Tree nuts':('One nut isn’t all nuts.','Try each tree nut on its own.'),
 'Fish':('Salmon is just the start.','Try other low-mercury fish separately.'),
 'Shellfish':('Shrimp is one example.','Try other shellfish separately, too.'),
 'Dairy':('Already drinking milk-based formula?','He’s likely already had cow’s milk protein.')}
def altip(sel):
    if sel not in TIPS: return ''
    b,s=TIPS[sel]
    return f'<div class="altip"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/></svg><div><b>{b}</b><span>{s}</span></div></div>'
def alhow(sel):
    low,p1,t1,l1,p2,serve=RECIPE[sel]
    return f'''<div class="als"><h3>His first taste of {low}.</h3>
<div class="alr"><img src="assets/feeding/{p1}.jpg"><div><b>1. {t1}</b><span>{l1}</span></div></div>
<div class="alr"><img src="assets/feeding/{p2}.jpg"><div><b>2. Start with a tiny taste.</b><span>Tip of the spoon. Wait 10 minutes. No reaction? Offer more.</span></div></div>
{altip(sel)}<div class="lkr">See how to serve {serve}{CHV}</div></div>'''
def alpage(sel,fn):
    spage(fn,'Allergens','A taste of something new.','Once he’s ready for solids, offering foods like peanut and egg early may help prevent allergies.',
      f'<div class="cmpc"><div class="alg">{algrid(sel)}</div>{alhow(sel)}</div>'
      +rows('A few things to remember.',[
        ('clock','Try one new allergen at a time.','At home, when he’s well and you can watch him for 2 hours.'),
        ('heart','Keep it on the menu.','No reaction? Offer it a few times a week.')])
      +STRIP.format('Severe eczema or an egg allergy? Ask his pediatrician before peanut.')
      +CALL.format('Swollen lips or face, or trouble breathing? Call 911.'))
    
alpage('Peanut','allergens.html')
for _n,_f in [('Egg','egg'),('Dairy','dairy'),('Wheat','wheat'),('Soy','soy'),('Fish','fish'),('Shellfish','shellfish'),('Sesame','sesame'),('Tree nuts','treenuts')]: alpage(_n,'allergens_'+_f+'.html')
# ---------- FOODS TO WAIT ON
HEAD_S+='''<style>
.w3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px}.w3 figure{margin:0}.w3 img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;display:block}
.w3 b{display:block;font-size:14.5px;color:#2a2430;margin-top:7px}.w3 span{display:block;font-size:12.5px;color:#5d5560;line-height:1.3;margin-top:1px}
.sw{display:grid;grid-template-columns:1fr 18px 1fr;align-items:center;gap:8px;margin-top:12px}.sw figure{margin:0;text-align:center}.sw img{width:100%;aspect-ratio:1.25;object-fit:cover;border-radius:14px;display:block}
.sw figcaption{font-size:13.5px;font-weight:650;color:#2a2430;margin-top:5px}.sw .no figcaption{color:#8f2f5a}.sw .ok figcaption{color:#3b5a92}.sw i{color:#b9a9b2;font-style:normal;text-align:center;font-size:18px}
.mi h2+p{margin:0;font-size:14px;color:#7d7580}
</style>'''
W=[('no-honey','Honey','Can cause a serious illness, even baked in.'),('no-milk','Cow’s milk','Fine in cooking. Not as a drink.'),('no-juice','Juice','Whole fruit is the better pick.')]
wait='<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:2px">Wait until his first birthday.</h2><div class="w3">'+''.join(f'<figure><img src="assets/feeding/{p}.jpg"><b>{n}</b><span>{l}</span></figure>' for p,n,l in W)+'</div></div></div>'
S=[('ROUND','feeding/no-grapes','Whole grapes','feeding/sv-grape-quarter','Quartered lengthwise'),
   ('HARD','feeding/ing-carrot','Raw carrot','feeding/carrot','Cooked until squishy'),
   ('STICKY','feeding/sv-al-pb-spoon','Thick nut butter','feeding_new/al-pb-thin','Thinned nut butter')]
swap='<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:2px">A little prep helps a lot.</h2><p>Round, hard or sticky foods can block his airway.</p><div class="swh"><span>Avoid</span><span>Try this instead</span></div>'+''.join(f'<div class="swl">{lab}</div><div class="sw" style="margin-top:6px"><figure class="no"><img src="assets/{a}.jpg"><figcaption>{an}</figcaption></figure><i>→</i><figure class="ok"><img src="assets/{b}.jpg"><figcaption>{bn}</figcaption></figure></div>' for lab,a,an,b,bn in S)+STRIP.format('Leave these off his plate: whole nuts, popcorn and hard candy.')+'<div class="lkr">See how to serve other foods'+CHV+'</div></div></div>'
HEAD_S+='<style>.swl{font-size:12px;font-weight:800;letter-spacing:.7px;color:#7d7580;margin-top:16px}.mi .cof{margin-top:16px!important}.swh{display:grid;grid-template-columns:1fr 18px 1fr;gap:8px;margin-top:16px}.swh span{text-align:center;font-size:13px;font-weight:750;padding:5px 0;border-radius:99px}.swh span:first-child{background:#fdf0f4;color:#8f2f5a}.swh span:last-child{grid-column:3;background:#f3f6fc;color:#3b5a92}.sw i{color:#5e5560!important;font-size:22px!important;font-weight:700}</style>'
spage('waiton.html','Foods to wait on','Not ready for his plate.','Some foods wait. Others just need a little prep.',
  wait+swap
  +'<div class="mo" style="margin-top:16px"><div class="mi" style="padding-top:4px;padding-bottom:4px"><div class="rows3"><div class="r3" style="border:0"><span class="i" style="background:var(--t4)"><svg viewBox="0 0 24 24">'+ICON['heart']+'</svg></span><div><b>Skip added salt and sugar.</b><span>Salt is hard on his kidneys, and sugar isn’t needed. Season yours after serving his.</span></div></div></div></div></div>'
  +gtk('GOOD TO KNOW','Dairy isn’t off the menu.','Pasteurized plain yogurt and soft cheese are fine.'))

# ---------- GAGGING OR CHOKING
HEAD_S+='''<style>
.cz2{display:grid;grid-template-columns:1fr 1fr;gap:9px}.col{border-radius:18px;padding:10px 10px 12px;display:flex;flex-direction:column}
.c-a{background:#f3f6fc}.c-b{background:#fdf0f4}.ct{display:block;font-size:16px;color:#2a2430;margin-top:10px}
.ds{margin:3px 0 10px;font-size:13.5px;color:#4d4550;line-height:1.38;flex:1}.ds{list-style:none;padding:0}.ds li{margin-top:4px}.ds li b{color:#2a2430;font-weight:650}.ac{border-top:1px solid rgba(120,90,110,.15);padding-top:9px}
.ac b{display:block;font-size:14.5px}.cz2 .ac{min-height:52px}.c-a .ac b{color:#3b5a92}.c-b .ac b{color:#8f2f5a}
.col img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;display:block}
.rpt{display:flex;gap:12px;align-items:center;background:#fdf0f4;border-radius:16px;padding:12px 14px;margin-top:14px}
.rpt .i{width:36px;height:36px;border-radius:11px;background:#fff;display:grid;place-items:center;flex:none}.rpt .i svg{width:19px;height:19px;fill:none;stroke:#8f2f5a;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.rpt b{display:block;font-size:15.5px;color:#2a2430}.rpt span{display:block;font-size:13.5px;color:#5d5560;margin-top:2px;line-height:1.38}
</style>'''
GC=[('c-a','gag.jpg','Gagging',['Noisy retching.','Tongue pushes out.','Can still breathe.'],'Stay close. Let him clear it.'),
    ('c-b','../feeding_new/rs-choke.jpg','Choking',['Weak or silent cough.','Can’t cry.','Struggling or unable to breathe.'],'Act right away.')]
gccard='<div class="mo" style="margin-top:18px"><div class="mi"><div class="cz2">'+''.join(f'<div class="col {c}"><img src="assets/feeding/{im}"><b class="ct">{t}</b><ul class="ds">{"".join(f"<li>{x}</li>" for x in d)}</ul><div class="ac"><b>{a}</b></div></div>' for c,im,t,d,a in GC)+'</div></div></div>'
CS=[('choke-call.jpg','1. Call 911 on speaker.','Or have someone call while you start.'),
    ('choke-back.jpg','2. Give 5 back blows.','Head low and supported. Firm blows between his shoulders.'),
    ('../feeding_new/rs-chest.jpg','3. Give 5 chest thrusts.','Face up, head low. Heel of one hand, just below his nipples.')]
spage('gag.html','Know the difference','Gagging or choking?','Gagging helps protect his airway. Choking can block it. Here’s how to tell.',
  gccard
  +'<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">If he’s choking, act fast.</h2><div class="rows3">'
    +''.join(f'<div class="r3"><img class="thb" src="assets/feeding/{im}"><div><b>{b}</b><span>{t}</span></div></div>' for im,b,t in CS)
    +'</div><div class="rpt"><span class="i"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4"/></svg></span><div><b>Repeat until it’s out or he stops responding.</b><span>Then start CPR on a flat surface. 911 will guide you.</span></div></div>'
    +STRIP.format('Only remove food you can see and reach. No Heimlich on babies.')+'</div></div>'
  +gtk('GOOD TO KNOW','Take an infant CPR class.','It’s much easier to learn these moves before you need them.'))

# ---------- MILK STAYS
BOWL='<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M13 9l5-5"/>'
HEAD_S+='''<style>
.mrow{display:grid;grid-template-columns:92px 1fr;align-items:center;padding:12px 2px}.mrow+.mrow{border-top:1px solid rgba(143,47,90,.15)}
.mrow .mlb{font-size:13px;font-weight:750;color:#8f4a68;line-height:1.25}
.mtk{display:flex;justify-content:space-between}
.mtk span{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.8)}
.mtk svg{width:18px;height:18px;fill:none;stroke:#8f2f5a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.mtk span.mbw{background:#8f2f5a}.mtk span.mbw svg{stroke:#fff}
.mtk span.gh{background:none;border:1.5px dashed rgba(143,47,90,.3)}
</style>'''
def tk(items): return '<div class="mtk">'+''.join(f'<span class="{ {"b":"mbw","m":"","g":"gh"}[i] }">'+(f'<svg viewBox="0 0 24 24">{ICON["bottle"] if i=="m" else BOWL}</svg>' if i!="g" else '')+'</span>' for i in items)+'</div>'
HEAD_S+='''<style>
.dzl{position:relative;margin:6px 2px 0;padding:8px 0 0}
.dzl .dzn{position:absolute;left:14px;right:14px;top:25px;height:2px;background:rgba(143,47,90,.22)}
.dzl .dzi{position:relative;display:flex;justify-content:space-between;align-items:flex-start}
.dzl .dzi>div{display:flex;flex-direction:column;align-items:center;width:44px}
.dzl .dzi span{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:#fff}
.dzl .dzi svg{width:18px;height:18px;fill:none;stroke:#8f2f5a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.dzl .dzi .mbw span{background:#8f2f5a}.dzl .dzi .mbw svg{stroke:#fff}
.dzl .dzi b{font-size:11.5px;color:#8f2f5a;margin-top:6px;white-space:nowrap;font-weight:750}
.dzl .dze{display:flex;justify-content:space-between;font-size:12.5px;color:#8f4a68;font-weight:650;margin-top:10px}
</style>'''
def dslot(k,lab=''): return f'<div class="{"mbw" if k=="b" else ""}"><span><svg viewBox="0 0 24 24">{BOWL if k=="b" else ICON["bottle"]}</svg></span>'+(f'<b>{lab}</b>' if lab else '')+'</div>'
HEAD_S+='''<style>.pbr{margin-top:14px}.pbr .ppl{font-size:13px;font-weight:750;color:#8f4a68;margin-bottom:6px;display:flex;align-items:center}
.pbr .pbz{display:flex !important;width:100%;height:34px;border-radius:10px;overflow:hidden;gap:3px}
.pbr .pbz i{font-style:normal;display:flex;align-items:center;padding:0 12px;font-size:13.5px;font-weight:700}
.pbr .pmk{flex:1;background:#fff;color:#8f2f5a}.pbr .psd{background:#8f2f5a;color:#fff;justify-content:center;padding:0!important;flex:none}</style>'''
INK='#6e3550'
def grow_svg(k,uid):
    bh={1:46,2:40,3:34}[k]; by=78-bh
    blob=f'<defs><filter id="gb{uid}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7"/></filter></defs><g filter="url(#gb{uid})" opacity=".85"><circle cx="58" cy="52" r="34" fill="#f7d3d8"/><circle cx="82" cy="40" r="22" fill="#f9dde0"/><circle cx="40" cy="64" r="20" fill="#f4c6cf"/></g>'
    bottle=(f'<g fill="none" stroke="{INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'
            f'<path d="M24 {by-10}h12M25 {by-10}v-3a5 5 0 0 1 10 0v3"/><path d="M22 {by-10}h16v6H22z"/>'
            f'<path d="M23 {by-4}l-3 7v{bh-12}a6 6 0 0 0 6 6h8a6 6 0 0 0 6-6v-{bh-12}l-3-7"/>'
            f'<path d="M20.5 {by+bh*0.45}c6-3 12 3 19 0v{bh*0.55-9}a6 6 0 0 1-6 6h-7a6 6 0 0 1-6-6z" fill="#fffaf6" stroke-width="2.2"/></g>')
    foods={1:f'<ellipse cx="80" cy="56" rx="7" ry="5" fill="#f3c79a" stroke="{INK}" stroke-width="2"/><path d="M85 60l10 10" stroke="{INK}" stroke-width="2.6" stroke-linecap="round"/>',
           2:f'<path d="M70 52a8 8 0 0 1 16 0z" fill="#f3c79a" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/><rect x="85" y="45" width="5" height="14" rx="2.5" transform="rotate(20 87 52)" fill="#e9a8b8" stroke="{INK}" stroke-width="2"/><circle cx="76" cy="63" r="4.5" fill="#cfdcbf" stroke="{INK}" stroke-width="2"/><circle cx="86" cy="65" r="4.5" fill="#cfdcbf" stroke="{INK}" stroke-width="2"/>',
           3:f'<ellipse cx="74" cy="51" rx="8" ry="5.5" fill="#f3c79a" stroke="{INK}" stroke-width="2"/><rect x="86" y="44" width="5" height="14" rx="2.5" transform="rotate(20 88 51)" fill="#e9a8b8" stroke="{INK}" stroke-width="2"/><rect x="93" y="47" width="5" height="13" rx="2.5" transform="rotate(20 95 53)" fill="#e9a8b8" stroke="{INK}" stroke-width="2"/><circle cx="72" cy="63" r="4.5" fill="#cfdcbf" stroke="{INK}" stroke-width="2"/><circle cx="82" cy="66" r="4.5" fill="#cfdcbf" stroke="{INK}" stroke-width="2"/><circle cx="92" cy="64" r="4.5" fill="#f7d9a8" stroke="{INK}" stroke-width="2"/>'}[k]
    plate=f'<circle cx="82" cy="58" r="22" fill="#fffaf6" stroke="{INK}" stroke-width="2.6"/><circle cx="82" cy="58" r="15.5" fill="none" stroke="#e8c7d3" stroke-width="1.6"/>'
    spark=f'<g stroke="{INK}" stroke-width="2" stroke-linecap="round"><path d="M104 22v8M100 26h8"/></g>' if k==3 else ''
    return f'<span class="grc"><svg viewBox="12 10 84 74">{bottle}<g transform="translate(-16,2)">{plate}{foods}{spark}</g></svg></span>'
GROW=[(1,'Around 6 months','A few first tastes.','Mostly milk, plus a little food.',True),
      (2,'Around 9 months','More on his plate.','A few small meals, plus his milk.',False),
      (3,'Around 12 months','A seat at the family table.','Family meals, with milk alongside.',False)]
HEAD_S+="""<style>.grl{position:relative;margin-top:10px}
.grl:before{content:"";position:absolute;left:32px;top:40px;bottom:40px;border-left:2px dotted rgba(110,53,80,.3)}
.grw{position:relative;display:grid;grid-template-columns:64px 1fr;gap:14px;align-items:center;padding:5px 0}
.grc{position:relative;width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 2px 10px rgba(143,47,90,.08)}
.grc svg{width:56px;height:50px;display:block}
.grw small{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:#8f4a68}
.grw small i{font-style:normal;background:#8f2f5a;color:#fff;border-radius:99px;padding:1px 8px;font-size:11px}
.grw b{display:block;font-size:16px;color:#2a2430;margin-top:2px}.grw span{display:block;font-size:13.5px;color:#5d5560;margin-top:2px;line-height:1.35}</style>"""
mtop=('<div class="cmpc"><h2 style="margin:0;font-size:18px">How his menu will grow.</h2><div class="grl">'
      +''.join(f'<div class="grw">{grow_svg(k,k)}<div><small>{a}{"<i>Up next</i>" if nx else ""}</small><b>{t}</b><span>{l}</span></div></div>' for k,a,t,l,nx in GROW)
      +'</div></div>')
HEAD_S+="""<style>.amt{display:flex;align-items:center;gap:12px;background:#fff;border-radius:20px;padding:13px 14px 13px 16px;margin-top:18px;border:1px solid #f1e4ea}
.amt>div{flex:1}.amt small{display:block;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#8f4a68}
.amt b{display:block;font-size:17px;color:#2a2430}.amt span{display:block;font-size:13.5px;color:#5d5560;margin-top:1px}
.amt svg{width:18px;height:18px;fill:none;stroke:#9a8f96;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}</style>"""
def amt(big,line): return f'<div class="amt"><div><b>{big}</b><span>{line}</span></div><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>'
AMT_F=amt('About 4–6 oz a bottle for now.','Up to 32 oz a day. He’ll show you when he’s full.')
AMT_N=amt('Nurse as often as he asks.','Wet diapers and steady growth mean he’s getting enough.')
spage('milk.html','Milk and solids','Milk isn’t going anywhere.','Same milk feeds, a few new tastes.',
  AMT_F+mtop
  +rows('Fitting it into his day.',[
     ('clock','Pick a happy, alert moment.','Between feeds works well. Too hungry? Offer a little milk first.'),
     ('leaf','Keep first tastes tiny.','Start with a teaspoon or two. Let his appetite guide you.'),
     ('heart','Add iron early.','His stores run low after 4 months. Try meat, beans, egg or iron-fortified cereal.')])
  +gtk('GOOD TO KNOW','His first little sips.','From 6 months, offer water with meals in an open or straw cup. Up to 8 oz a day.'))


src=open('milk.html').read()
open('milk_n.html','w').write(src.replace(AMT_F,AMT_N))
