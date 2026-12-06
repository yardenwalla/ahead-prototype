src=open('build_ready2.py').read()
exec(src[:src.index("body=f'''")])
head=head.replace('</style>','''
.wg{background:linear-gradient(170deg,#fbe2eb,#fdeef3);border-radius:26px;padding:16px 16px 14px;margin-top:20px}
.wg h3{font-size:17px;margin:0 0 10px}
.cmp{display:grid;gap:8px}
.cmp.c2{grid-template-columns:1fr 1fr}.cmp.c3{grid-template-columns:1fr 1fr 1fr}
.cmp>div{background:#fff;border-radius:16px;padding:12px}
.cmp small{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.cmp small i{width:8px;height:8px;border-radius:50%;display:inline-block}
.cmp b{display:block;font-size:14px;margin-top:6px;line-height:1.3}
.cmp span{display:block;font-size:12.5px;color:#6f5a66;line-height:1.35;margin-top:2px}
.cmp svg.ic{width:26px;height:26px;stroke:var(--fi);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block}
.wg p{margin:12px 2px 0;font-size:14px;line-height:1.45;color:#4a4350}
.wg svg.cv{width:100%;display:block;background:#fff;border-radius:16px;font-family:inherit}
</style>''',1)
G=('#3f9a68','Usually normal'); O=('#d9783f','Worth a call')
I=dict(BURP='<path d="M8 20c-2-2-3-5-2-8 1-4 5-6 8-5"/><circle cx="16" cy="6" r="2"/><path d="M14 13l4 4"/>',BIKE='<circle cx="6" cy="16" r="3"/><circle cx="18" cy="16" r="3"/><path d="M6 16l4-7h5l3 7M10 9l2 7"/>',
TUM='<path d="M3 16h18M6 16c0-4 3-7 6-7s6 3 6 7"/>',CLOCK='<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',WAVE='<path d="M2 12c3-6 5 6 8 0s5 6 8 0 3-3 4-2"/>',
NOSE='<path d="M12 4c-2 4-3 7-3 10a3 3 0 0 0 6 0c0-3-1-6-3-10z"/>',SLEEP='<path d="M20 15a8 8 0 1 1-9-11 6 6 0 0 0 9 11z"/>',LEAN='<path d="M4 18l8-12 8 12"/><path d="M8 18h8"/>',
LATCH='<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',FINGER='<path d="M9 11V5a1.5 1.5 0 0 1 3 0v6l3 1a2 2 0 0 1 1 2l-1 5H9l-3-5a1.5 1.5 0 0 1 2-2z"/>',DROP='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>',
HAND='<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.3-2L8 14"/>',BOT='<path d="M10 3h4M9 6h6l-1 3v10a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V9z"/>',
DIAPER='<path d="M4 7h16l-2 9a4 4 0 0 1-4 3h-4a4 4 0 0 1-4-3z"/>',CHAT='<path d="M4 5h16v11H9l-5 4z"/>',CAM='<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 7l2-3h4l2 3"/>',
PUMP='<path d="M9 3h6v4l2 3v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l2-3z"/><path d="M7 12h10"/>',SIDE='<rect x="4" y="5" width="7" height="14" rx="3"/><rect x="13" y="5" width="7" height="14" rx="3" fill="currentColor" opacity=".25"/>',
PH='<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>')
def r3(bg,ic,b,sp): return f'<div class="r3"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
def two(a,b): return f'<div class="cmp c2"><div><small style="color:{G[0]}"><i style="background:{G[0]}"></i>{a[0]}</small><b>{a[1]}</b><span>{a[2]}</span></div><div><small style="color:{O[0]}"><i style="background:{O[0]}"></i>{b[0]}</small><b>{b[1]}</b><span>{b[2]}</span></div></div>'
def three(items): return '<div class="cmp c3">'+''.join(f'<div><svg class="ic" viewBox="0 0 24 24">{I[ic]}</svg><b>{t}</b><span>{s}</span></div>' for ic,t,s in items)+'</div>'
def help_(t): return f'<div class="call"><span class="i"><svg viewBox="0 0 24 24">{I["PH"]}</svg></span><div><b>When to get help</b><span>{t}</span></div><svg class="chev" style="color:#c9a3b2;align-self:center" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>'
def trick(b,s): return f'<div class="gtk"><small>A LITTLE TRICK</small><b>{b}</b><span>{s}</span></div>'
curve='<svg class="cv" viewBox="0 0 320 120"><line x1="20" y1="58" x2="300" y2="58" stroke="#e8d6dd" stroke-dasharray="4 4"/><text x="22" y="50" font-size="10.5" font-weight="700" fill="#9a8d94">Birth weight</text><path d="M20 58 C 50 80, 80 86, 110 72 S 150 56, 170 58 S 240 34, 300 18" stroke="#b96a8c" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="170" cy="58" r="5" fill="#884866"/><text x="170" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#884866">About 2 weeks</text><text x="64" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a8d94">A little dip</text><text x="300" y="44" text-anchor="end" font-size="10.5" font-weight="700" fill="#3f9a68">Then gains</text></svg>'
P=[
 dict(k='Gassy or fussy',h='Those little legs are working overtime.',l='Lots of newborns are gassy. Their tummies are still learning the ropes.',
  wg='<h3>Where all that air comes from</h3>'+three([('BOT','Gulping','Fast flow or a big hurry'),('WAVE','Crying','Every wail brings in air'),('TUM','New tummy','Still learning to digest')])+'<p>It’s uncomfortable for him, not harmful.</p>',
  rows=r3('var(--t2)','BURP','Burp partway through.','Not just at the end. Slowing down is a good cue.')+r3('var(--t3)','BIKE','Bicycle his legs.','Gently, while he’s on his back. It helps move the bubbles.')+r3('var(--t1)','TUM','Tummy time, while awake.','A little pressure on his belly can help too.'),
  help='Crying that won’t settle for hours, a hard, swollen belly, or vomiting? Call his pediatrician.'),
 dict(k='Pulling away or refusing',h='Hungry, but fighting the feed?',l='Pulling off, fussing, arching. Frustrating, and usually fixable.',
  wg='<h3>The usual suspects</h3>'+three([('WAVE','Too fast','Gulping or coughing'),('NOSE','Stuffy nose','Hard to breathe and drink'),('SLEEP','Too tired','Or too hungry to focus')])+'<p>Watch what happens right before he pulls away. It’s often the clue.</p>',
  rows=r3('var(--t2)','CLOCK','Start before he’s frantic.','Early hunger cues make for calmer feeds.')+r3('var(--t3)','LEAN','Slow the flow.','Lean back while nursing, or try a slower nipple.')+r3('var(--t1)','NOSE','Clear his nose.','A little saline, then gentle suction.'),
  help='Refusing most feeds, fewer wet diapers, or very sleepy? Call his pediatrician.'),
 dict(k='Feeding hurts',h='A tug is okay. A pinch isn’t.',l='Some tenderness early on is common. Real pain usually means something needs a tweak.',
  wg=two(('Usually normal','A strong tug','Eases after the first minute.'),('Worth fixing','Pinching or burning','Or pain all feed long.')),
  rows=r3('var(--t2)','LATCH','Check the latch.','Wait for the big yawn, then bring him in, chin first.')+r3('var(--t3)','FINGER','Break the seal first.','Slide a clean finger in before taking him off.')+r3('var(--t1)','DROP','Soothe between feeds.','A little milk on the nipple, then let it air-dry.'),
  trick=('Pumping hurts in the first minute?','A dab of nipple-safe oil inside the flange helps it glide.'),
  help='Cracked or bleeding nipples, or a hot, painful breast with fever? Get help today.'),
 dict(k='Bottle refusal',h='Not a fan of the bottle yet?',l='Totally common for babies who nurse. Most come around with a little patience.',
  wg=two(('What he knows','You','Warm, familiar, and you smell like home.'),('What’s new','The bottle','A new shape, a new flow, a new feel.')).replace(G[0],'#884866').replace(O[0],'#5b8fc9')+'<p>It’s not a rejection. It’s just new.</p>',
  rows=r3('var(--t2)','HAND','Hand it off.','Someone else offers it, ideally while you’re out of the room.')+r3('var(--t3)','CLOCK','Catch him early.','Before he’s very hungry. Calm is easier.')+r3('var(--t1)','BOT','Go slow.','A slow-flow nipple, and give it a few days.'),
  help='Refusing all feeds, or fewer wet diapers than usual? Call his pediatrician.'),
 dict(k='Weight gain',h='Let’s look at how he’s growing.',l='A little dip at first is expected. Then the gains start.',
  wg='<h3>The first few weeks</h3>'+curve+'<p>Most babies are back to birth weight by about 2 weeks. His pediatrician checks at each visit.</p>',
  rows=r3('var(--t2)','DIAPER','Count the diapers.','6+ wet diapers a day after day 5 is a great sign.')+r3('var(--t3)','CLOCK','Feed often.','8–12 times a day, waking him if needed.')+r3('var(--t1)','CHAT','Bring your questions.','His weight checks are the best answer.'),
  help='Fewer wet diapers, very sleepy, or not back to birth weight by 2 weeks? Call his pediatrician.'),
 dict(k='Milk allergy',h='Could it be something in his milk?',l='True milk allergy is uncommon, but it helps to know the signs.',
  wg=two(('Usually normal','Everyday stuff','Some spit-up, gas, fussy evenings.'),('Worth a call','Something more','Blood or mucus in poop, a rash, lots of vomiting.')),
  rows=r3('var(--t2)','CHAT','Talk to his pediatrician first.','Before switching formula or changing your diet.')+r3('var(--t3)','CAM','Snap a photo.','A picture of a worrying diaper really helps.')+r3('var(--t1)','HAND','Keep feeding.','Most babies keep nursing while you figure it out.'),
  help='Swelling, hives, trouble breathing or repeated vomiting? Get emergency care.'),
 dict(k='Too much milk',h='Making more than he needs?',l='Always full, leaking, or a gulpy baby? Your supply may be running ahead of him.',
  wg='<h3>Signs to look for</h3>'+two(('What you notice','You','Very full, leaking, clogged ducts.'),('What he does','Him','Gulps, coughs, pulls off, lots of gas.')).replace(G[0],'#884866').replace(O[0],'#884866'),
  rows=r3('var(--t2)','LEAN','Lean back to feed.','Gravity slows a fast flow.')+r3('var(--t3)','PUMP','Don’t pump to empty.','Just enough for comfort. Extra pumping makes more.')+r3('var(--t1)','SIDE','Ask about block feeding.','One side per feed, with a lactation consultant’s help.'),
  help='A hot, painful breast with fever or chills? Call your doctor today.'),
]
for n,p in enumerate(P):
    tr=trick(*p['trick']) if p.get('trick') else ''
    body=f'''<div><section class="wph" id="T{n}">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">{p['k']}</div><h1>{p['h']}</h1><p class="lead">{p['l']}</p>
 <div class="wg">{p['wg']}</div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">A few things to try</h2><div class="rows3">{p['rows']}</div></div></div>
 {tr}
 {help_(p['help'])}
</section></div>'''
    open(f'tr{n}.html','w').write(head+body+'</body></html>')
