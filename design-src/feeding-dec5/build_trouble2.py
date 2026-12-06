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
I.update(LEGS='<path d="M8 3v8l-3 8M16 3v8l3 8M8 11h8"/>',CLOUD='<path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.5-1.5A3.5 3.5 0 0 1 17 18z"/>',PEOPLE='<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M15 14c3 0 6 2 6 5"/>',
UP='<path d="M4 17l6-6 4 4 6-7"/><path d="M15 8h5v5"/>',SNOW='<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>',SCISS='<circle cx="12" cy="12" r="8"/><path d="M12 8v4"/>',MINUS='<circle cx="12" cy="12" r="8"/><path d="M8 12h8"/>',MOON='<path d="M20 15a8 8 0 1 1-9-11 6 6 0 0 0 9 11z"/>')
def tiles(items): return '<div class="cmp c3">'+''.join(f'<div style="text-align:center"><svg class="ic" style="margin:0 auto" viewBox="0 0 24 24">{I[ic]}</svg><b style="font-size:13px">{t}</b></div>' for ic,t in items)+'</div>'
def crow(ic,b,s): return f'<div class="r3" style="border-color:#f1cbd8"><span class="i" style="background:#fff"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{s}</span></div></div>'
def lab2(a,b,ca=G[0],cb=O[0]): return f'<div class="cmp c2"><div><small style="color:{ca}"><i style="background:{ca}"></i>{a[0]}</small><span style="color:#4a4350;margin-top:6px">{a[1]}</span></div><div><small style="color:{cb}"><i style="background:{cb}"></i>{b[0]}</small><span style="color:#4a4350;margin-top:6px">{b[1]}</span></div></div>'
P=[
 dict(k='Gassy or fussy',h='Little tummy. Big complaints.',l='His digestive system is still getting the hang of things.',
  wg='<h3>What you might notice</h3>'+tiles([('LEGS','Pulls his legs up'),('WAVE','Squirms or grunts'),('CLOUD','Settles after passing gas')])+'<p>Squirms and grunts are also just how newborns digest. They don’t always mean gas.</p>',
  t='Let’s get those bubbles moving.',rows=r3('var(--t2)','BURP','Pause for a burp.','Try during feeds, not just at the end.')+r3('var(--t3)','BIKE','Bicycle those little legs.','Gently, on his back.')+r3('var(--t1)','TUM','A little tummy time.','Only while awake and supervised.'),
  help='Persistent crying, poor feeding or a hard, swollen belly? Call his pediatrician. Green vomit? Go to the ER.'),
 dict(k='Pulling away or refusing',h='Hungry, but fighting the feed?',l='Watch what happens just before he pulls away.',
  wg='<div class="rows3">'+crow('DROP','Milk coming faster than he’d like?','Slow things down and let him set the pace.')+crow('NOSE','Stuffy nose?','Try saline and gentle suction before feeding.')+crow('MOON','Too upset to latch?','Calm him first, then offer milk.')+'</div>',
  t='Sometimes he just needs a minute.',rows='<p style="margin:2px 0 6px;font-size:14px;color:#5d5560">Take a break. Never force a feed.</p>',
  help='Suddenly feeding poorly or fewer wet diapers? Get medical care now.'),
 dict(k='Feeding hurts',h='A tug is okay. A pinch isn’t.',l='Don’t tough it out. A small change to his latch can make a big difference.',
  wg=lab2(('A strong tug','Usually normal. Often eases after the first minute.'),('Pinching or burning','Or pain throughout a feed. Worth fixing.')),
  t='Let’s make feeding more comfortable.',rows=r3('var(--t2)','CLOCK','Wait for the big yawn.','Bring him in chin first.')+r3('var(--t3)','FINGER','Break the seal first.','Use a clean finger to release suction.')+r3('var(--t1)','PEOPLE','Get a second pair of eyes.','A lactation consultant can check the latch.'),
  help='Nipple damage or ongoing pain? Get lactation help. Hot, painful breast with fever or chills? Call your doctor today.'),
 dict(k='Bottle refusal',h='Not a fan of the bottle yet?',l='A new shape, a new flow, a new feeling.',
  wg=two(('What he knows','You','Warm, familiar, and you smell like home.'),('What’s new','The bottle','A new shape, a new flow, a new feel.')).replace(G[0],'#884866').replace(O[0],'#5b8fc9')+'<p style="text-align:center">It’s not a rejection. It’s just new.</p>',
  t='A gentler introduction.',rows=r3('var(--t2)','HAND','You might actually be the distraction.','Let someone else offer it while you’re out of sight.')+r3('var(--t3)','CLOCK','Catch him early.','Try when calm and showing hunger cues.')+r3('var(--t1)','BOT','Little tries, no pressure.','Stop if he gets upset. Never force it.'),
  help='Refusing milk altogether or fewer wet diapers? Get medical care now.'),
 dict(k='Weight gain',h='Let’s look at how he’s growing.',l='One number isn’t the whole story. It’s how his weight changes over time that matters.',
  wg=curve+'<p>Most regain birth weight by about 2 weeks. His care team follows his trend.</p>',
  t='Three clues to look for.',rows=r3('var(--t2)','DIAPER','Diapers.','At least 6 wet a day by day 5–6.')+r3('var(--t3)','DROP','Frequent feeds.','Follow his feeding plan.')+r3('var(--t1)','UP','Weight checks.','Ask how his growth is progressing.'),
  help='Poor feeding, fewer wet diapers or unusual sleepiness? Get medical care now. Worried about weight? Call his pediatrician.'),
 dict(k='Milk allergy',h='Could it be something in his milk?',l='Gas and spit-up alone don’t tell us it’s an allergy.',
  wg=lab2(('Common on their own','Gas, spit-up, fussy evenings.'),('Worth a call','Blood in poop, persistent vomiting or eczema.')),
  t='Let’s figure it out together.',rows=r3('var(--t2)','CHAT','Talk to his pediatrician first.','Before switching formula or dairy. Lots of feeding issues look alike.')+r3('var(--t3)','CAM','Snap a photo.','Note symptoms and when they happen.')+r3('var(--t1)','PEOPLE','Ask about a feeding plan.','Get personalized guidance for him.'),
  help='Breathing trouble, swelling or collapse? Call 911. Blood in poop or repeated vomiting? Get medical care promptly.'),
 dict(k='Too much milk',h='Can there be too much of a good thing?',l='More milk isn’t always an easier feed. Sometimes there’s more coming out than he can comfortably keep up with.',
  wg=lab2(('You','Waking up engorged or sore, very full, leaking.'),('Him','Gulping, coughing, pulling off.'),'#884866','#884866'),
  t='A little less rush.',rows=r3('var(--t2)','LEAN','Lean back to nurse.','Gravity can help slow the flow.')+r3('var(--t3)','SNOW','Ice for the fullness.','A wrapped cold pack between feeds.')+r3('var(--t1)','PUMP','Skip extra pumping.','Express a little for comfort only.')+r3('var(--t5)','SIDE','Block feeding?','Only with a lactation consultant’s guidance.'),
  help='Hot, painful breast with fever or chills? Call your doctor today.'),
 dict(k='Too much milk',h='Can there be too much of a good thing?',l='Sometimes your supply runs ahead of what he needs.',
  wg=lab2(('You','Waking up engorged or sore, very full.'),('Your freezer','Filling up faster than he drinks.'),'#884866','#884866'),
  t='Let’s ease it back, gently.',rows=r3('var(--t5)','PEOPLE','Talk to a lactation consultant first.','Especially in the newborn weeks. Cutting back too fast can cause clogs.')+r3('var(--t2)','CLOCK','Then, trim a few minutes.','Shorter sessions tell your body to make less.')+r3('var(--t3)','MINUS','Or drop a session, slowly.','One at a time, a few days apart.')+r3('var(--t1)','SNOW','Ice for the fullness.','A wrapped cold pack between sessions.'),
  help='Hot, painful breast with fever or chills? Call your doctor today.'),
 dict(k='Pumping hurts',h='Pumping shouldn’t pinch.',l='Don’t tough it out. Most pumping pain comes down to fit or settings.',
  wg=lab2(('A gentle pull','Rhythmic and comfortable, once milk is flowing.'),('Pinching or rubbing','Or sore after you pump. Worth fixing.')),
  t='Let’s make pumping more comfortable.',rows=r3('var(--t2)','LATCH','Check your fit while you’re pumping.','Your nipple can change size under suction.')+r3('var(--t3)','MINUS','Turn the suction down.','Comfy beats full blast.')+r3('var(--t1)','PEOPLE','Get a second pair of eyes.','A lactation consultant can check your fit.'),
  trick=('Ouch in the first minute?','Before milk flows, the flange can drag. A dab of nipple-safe oil inside helps it glide.'),
  help='Nipple damage or ongoing pain? Get lactation help. Hot, painful breast with fever or chills? Call your doctor today.'),
]
for n,p in enumerate(P):
    tr=trick(*p['trick']) if p.get('trick') else ''
    body=f'''<div><section class="wph" id="Q{n}">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">{p['k']}</div><h1>{p['h']}</h1><p class="lead">{p['l']}</p>
 <div class="wg">{p['wg']}</div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">{p['t']}</h2><div class="rows3">{p['rows']}</div></div></div>
 {tr}
 {help_(p['help'])}
</section></div>'''
    open(f'tq{n}.html','w').write(head+body+'</body></html>')
