# Recipes redesign: the library and the recipe page, in the Feeding subpage pattern (Leo, 10 months).
exec(open('build_mealsub.py').read())
A='assets/feeding/'
R_CSS='''<style>
.srch{display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #ecdfe3;border-radius:16px;padding:11px 14px;margin-top:14px;font-size:15px;color:#9a8b92}
.srch svg{width:18px;height:18px;fill:none;stroke:#9a8b92;stroke-width:2;stroke-linecap:round}
.chp{display:flex;gap:8px;margin:12px 0 2px;overflow:hidden}.chp span{flex:none;padding:8px 14px;border-radius:20px;border:1.5px solid #ecdfe3;background:#fff;font-size:14px;font-weight:700;color:#8f2f5a}.chp .on{background:#8f2f5a;border-color:#8f2f5a;color:#fff}
.ft{display:flex;gap:14px;align-items:center}.ft img{width:118px;height:118px;border-radius:18px;object-fit:cover;flex:none}
.ft small{display:block;font-size:12px;font-weight:800;letter-spacing:.8px;color:#a04a6a}.ft b{display:block;font-size:18px;color:#2a2430;margin:4px 0 4px;line-height:1.2}.ft span{display:block;font-size:14px;color:#6d5a62;line-height:1.35}
.mt{display:flex;gap:12px;margin-top:8px;font-size:13px;color:#7d6a72}.mt i{display:flex;align-items:center;gap:4px;font-style:normal}.mt svg{width:15px;height:15px;fill:none;stroke:#a04a6a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.grp{font-size:19px;font-weight:800;color:#2a2430;margin:22px 4px 10px;display:flex;justify-content:space-between;align-items:baseline}.grp a{font-size:14px;font-weight:700;color:#8f2f5a}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.g2>div{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 1px 2px rgba(80,40,60,.04),0 4px 14px rgba(80,40,60,.05)}
.g2 img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}.g2 div div{padding:10px 12px 12px}.g2 b{display:block;font-size:15px;color:#2a2430;line-height:1.25}.g2 span{display:block;font-size:13px;color:#7d6a72;margin-top:4px}
.hero{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:22px;display:block;margin-top:16px}
.ig{display:grid;gap:8px;margin-top:4px}.ig>div{text-align:center}.ig img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;display:block;background:#f8f2ee}
.ig b{display:block;font-size:14px;color:#2a2430;margin-top:6px;line-height:1.25}.ig small{display:block;font-size:12.5px;color:#7d6a72;line-height:1.3}
.st{list-style:none;padding:0;margin:4px 0 0}.st li{display:flex;gap:12px;padding:12px 0;border-top:1px solid #f1ebe8}.st li:first-child{border-top:0}
.st i{flex:none;width:26px;height:26px;border-radius:50%;background:#fbdbe5;color:#8f2f5a;font-style:normal;font-weight:800;font-size:13.5px;display:grid;place-items:center}
.st b{display:block;font-size:15.5px;color:#2a2430}.st span{display:block;font-size:14px;color:#6d5a62;margin-top:2px;line-height:1.4}
.pre{display:flex;gap:10px;align-items:center;background:#f8f2ee;border-radius:12px;padding:10px 12px;font-size:14px;color:#3c1f2e;margin-top:6px}.pre svg{width:18px;height:18px;fill:none;stroke:#a04a6a;stroke-width:1.8}
.cook{display:flex;align-items:center;justify-content:center;gap:8px;background:#8f2f5a;color:#fff;border-radius:16px;padding:14px;font-size:16px;font-weight:700;margin-top:16px}
.cook svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:1.8}
.sv{display:grid;grid-template-columns:1fr 1fr;gap:10px}.sv>div{background:rgba(255,255,255,.6);border-radius:16px;padding:10px;text-align:center}.sv>div.now{background:#fff;box-shadow:0 0 0 2.5px #8f2f5a}
.sv img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block}.sv .ph0{aspect-ratio:4/3;border-radius:12px;background:#f3e4ea;display:grid;place-items:center}
.sv .ph0 svg{width:40px;height:40px;fill:none;stroke:#c9a3b2;stroke-width:1.6}
.sv small{display:block;font-size:12.5px;font-weight:700;color:#a04a6a;margin-top:8px}.sv b{display:block;font-size:15px;color:#2a2430;margin-top:1px}
.alw{display:flex;gap:10px;align-items:center;background:#fff;border-radius:14px;padding:11px 12px;margin-top:12px;font-size:14px;color:#3c1f2e;line-height:1.35}.alw svg{width:20px;height:20px;flex:none;fill:none;stroke:#a04a6a;stroke-width:1.8}
</style>'''
CLK='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'
FORK='<svg viewBox="0 0 24 24"><path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7a2 2 0 0 1-2 2M8 3v6"/><path d="M17 21V3c-2 1.5-3 4-3 7v3h3"/></svg>'
SNOW='<svg viewBox="0 0 24 24"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/></svg>'
OVEN='<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M3.5 8.5h17"/><rect x="7" y="11.5" width="10" height="6" rx="1"/></svg>'
EGG='<svg viewBox="0 0 24 24"><path d="M12 3c3.5 0 6.5 6 6.5 10.5a6.5 6.5 0 0 1-13 0C5.5 9 8.5 3 12 3z"/></svg>'
PLAY='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 8.8v6.4l5-3.2z" fill="#fff"/></svg>'
SRCH='<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>'
STRIPS='<svg viewBox="0 0 24 24"><rect x="4" y="5" width="4" height="14" rx="1.5"/><rect x="10" y="5" width="4" height="14" rx="1.5"/><rect x="16" y="5" width="4" height="14" rx="1.5"/></svg>'
def meta(t,mk,frz): return f'<div class="mt"><i>{CLK}{t}</i><i>{FORK}{mk}</i>'+(f'<i>{SNOW}Freezes well</i>' if frz else '')+'</div>'
def rnav(fn,body):
    nv='<div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Meals</b><span></span></div>'
    open(fn,'w').write(HEAD_S+R_CSS+f'</head><body><div><section class="wph">\n {nv}\n{body}\n</section></div></body></html>')

# ---------------- LIBRARY
tile=lambda p,n,t:f'<div><img src="{A}{p}.jpg"><div><b>{n}</b><span>{t}</span></div></div>'
rnav('rc_lib.html',
 '<div class="k">Little meals</div><h1>What shall we try next?</h1><p class="lead">Simple recipes, cut right for his age.</p>'
 f'<div class="srch">{SRCH}Try “banana” or “egg”</div>'
 '<div class="chp"><span class="on">All</span><span>Breakfast</span><span>Lunch &amp; dinner</span><span>Snacks</span></div>'
 f'<div class="cmpc" style="margin-top:14px"><div class="ft"><img src="{A}rc-meatballs.jpg"><div><small>OUR PICK FOR LEO</small><b>Soft beef and veggie meatballs</b><span>Iron-rich, soft, and easy to make ahead.</span><div class="mt"><i>{CLK}30 min</i><i>{FORK}Makes 15</i></div></div></div></div>'
 '<div class="grp">Breakfast<a>See all</a></div><div class="g2">'+tile('rc-pancakes','Banana oat pancakes','15 min')+tile('rc-omelet','Spinach omelet strips','10 min')+'</div>'
 '<div class="grp">Lunch and dinner<a>See all</a></div><div class="g2">'+tile('rc-chili','Mild bean chili for everyone','30 min')+tile('rc-lentil','Lentil and sweet potato mash','25 min')+'</div>'
 '<div class="grp">Snacks<a>See all</a></div><div class="g2">'+tile('rc-yogurt','Berry yogurt swirl','5 min')+tile('rc-muffins','Banana almond muffins','30 min')+'</div>'
 +gtk('GOOD FOR EVERY RECIPE','No added salt, sugar or honey.','And let it cool before it goes on his tray.'))

# ---------------- RECIPE PAGE
def recipe(fn,meal,name,why,pic,t,mk,frz,past,now,nowpic,allergen,ings,pre,steps,keep):
    ig='<div class="ig" style="grid-template-columns:repeat(%d,1fr)">'%min(len(ings),4)+''.join(f'<div><img src="{A}ing-{k}.jpg"><b>{q}</b>'+(f'<small>{d}</small>' if d else '')+'</div>' for k,q,d in ings)+'</div>'
    st=(f'<div class="pre">{OVEN}<span>{pre}</span></div>' if pre else '')+'<ol class="st">'+''.join(f'<li><i>{k+1}</i><div><b>{a}</b><span>{b}</span></div></li>' for k,(a,b) in enumerate(steps))+'</ol>'
    svc=('<div class="cmpc" style="margin-top:16px"><div class="ft"><img src="'+A+nowpic+'.jpg"><div><small>FOR LEO · 10 MONTHS</small><b>'+now+'</b>'+(f'<span>{past}</span>' if past else '')+'</div></div>'
         +(f'<div class="alw">{EGG}<span>{allergen}</span></div>' if allergen else '')+'</div>')
    rnav(fn,
     f'<div class="k">{meal}</div><h1>{name}</h1><p class="lead">{why}</p>{meta(t,mk,frz)}<img class="hero" src="{A}{pic}.jpg">'
     +svc
     +f'<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:10px">What you’ll need.</h2>{ig}</div></div>'
     +f'<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">Let’s make it.</h2>{st}</div></div>'
     +f'<div class="cook">{PLAY}Cook with me, step by step</div>'
     +gtk('GOOD TO KNOW','Make a batch, save some for later.',keep))
recipe('rc_pancakes.html','Breakfast','Banana oat pancakes','Just three ingredients. Easy to hold, and they freeze well.','rc-pancakes','15 min','Makes 8',True,
  'At 6–8 months, long strips.','Small pieces he can pick up.','rv-pancakes','Has egg. Try egg on its own first.',
  [('banana','1 ripe banana',''),('egg','1 egg',''),('oats','¼ cup quick oats','')],None,
  [('Mash, then mix.','Mash the banana, then stir in the egg and oats.'),('Whisk it thick.','It should look like a thick batter.'),
   ('Cook them through.','Spoon small rounds into an oiled pan on medium-low, 2–3 minutes a side, until set inside.'),
   ('Cool and cut.','Let them cool, then cut them for his age.')],
  'Fridge for 3 days, or freezer for 3 months.')
recipe('rc_chili.html','Lunch and dinner','Mild bean chili for everyone','One pot for the whole family. Season your share at the table.','rc-chili','30 min','Serves 4',True,
  None,'Mashed, with every bean squashed flat.','rv-chili',None,
  [('beans','1 can beans','low-sodium, rinsed'),('tomatoes','1 can tomatoes','no salt added'),('sweetpotato','1 sweet potato','diced'),('paprika','½ tsp paprika','or cumin')],None,
  [('Simmer it all.','Add ½ cup water and simmer 20–25 minutes, until the sweet potato is very soft.'),
   ('Take his portion out first.','Then season the rest for the grown-ups.'),('Mash his portion.','Squash every bean flat until he chews well.')],
  'Fridge for 3 days, or freezer for 3 months.')
