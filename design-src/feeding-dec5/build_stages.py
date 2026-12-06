src=open('build_milk.py').read()
exec(src[:src.index("four=")])
I.update(HEART='<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',SPOON='<path d="M4 10h10a5 5 0 0 1-10 0zM14 10l6-4"/>',
DIAPER='<path d="M4 7h16l-2 9a4 4 0 0 1-4 3h-4a4 4 0 0 1-4-3z"/>',UP='<path d="M4 17l6-6 4 4 6-7"/><path d="M15 8h5v5"/>',BOLT='<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',BRA='<path d="M3 8c1 6 4 9 7 9 1 0 2-1 2-3 0 2 1 3 2 3 3 0 6-3 7-9"/>',COF='<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 4v2M11 4v2"/>',PH='<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>')
def r3(bg,ic,b,sp): return f'<div class="r3"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
def fourd(on): 
    L=[('#f3c96a',36,'First days','#e2b76b'),('#f7e3b0',46,'Days 2–5','#e2b76b'),('#fbf1d8',42,'Week 2','#e7d3a6'),('#fdfaf3',42,'Weeks 6–12','#e3dccd')]
    return ''.join(drop(c,sz,l,i==on,st) for i,(c,sz,l,st) in enumerate(L))
def threed(on):
    L=[('#f7e3b0',46,'Days 2–5','#e2b76b'),('#fbf1d8',42,'Next week','#e7d3a6'),('#fdfaf3',42,'Gradually settles','#e3dccd')]
    return ''.join(drop(c,sz,l,i==on,st) for i,(c,sz,l,st) in enumerate(L))
cof=f'<div class="cof"><svg class="c" viewBox="0 0 24 24">{I["COF"]}</svg><b>And yes, you can still have coffee.</b><a>{chev}</a></div>'
S=[
 dict(id='n0',k='Your milk',h1='Your milk is getting a makeover.',lead='That thick, golden milk? Just the opening act.',drops=fourd(0),ln='',
  h='Small but mighty.',p='This first milk is called colostrum. It comes in tiny amounts, but packs a lot of nutrition into every drop.',
  tt='Getting things flowing.',rows=r3('var(--t2)','CLOCK','All those little feeds have a purpose.','They tell your body to make more milk.')+r3('var(--t4)','HEART','Skin to skin.','It helps him wake up and find his way.')+r3('var(--t1)','SPOON','Every drop counts.','Struggling to latch? Hand-expressing a little colostrum can help.'),cof=True,
  help='Very sleepy and not waking to feed? Call his pediatrician.'),
 dict(id='n2',k='Your milk',h1='Your milk is getting a makeover.',lead='That thick, golden milk? Just the opening act.',drops=fourd(2),ln='',
  h='Settling into a rhythm.',p='Your milk is changing color, and that very full feeling may be easing.',
  tt='Your body’s getting the hang of it.',rows=r3('var(--t2)','CLOCK','Keep feeding on cue.','Your supply is learning his appetite.')+r3('var(--t3)','DIAPER','Diapers and weigh-ins tell the story.','Plenty of wet diapers and steady gains are good signs.'),cof=True,
  help='Pain all feed long, or a hot, painful breast with fever? Call your care team.'),
 dict(id='n3',k='Your milk',h1='Your milk is getting a makeover.',lead='That thick, golden milk? Just the opening act.',drops=fourd(3),ln='',
  h='Softer doesn’t always mean less.',p='Your breasts may feel less full. Your supply may simply be settling in.',
  tt='A few things might surprise you.',rows=r3('var(--t2)','BOLT','Remember those marathon feeds?','He’s getting the hang of it. Shorter feeds can still be full feeds if he’s growing well.')+r3('var(--t3)','UP','Suddenly hungry all over again?','A few extra-hungry days can happen as he grows.'),cof=True,
  help='Fewer wet diapers or slower weight gain? Call his pediatrician.'),
 dict(id='f1',k='Your body',h1='Your milk might still show up.',lead='Your body got the memo that you had a baby. It hasn’t quite caught up with how you’re feeding him.',drops=threed(1),ln=' ln',
  h='A little less full, finally.',p='The pressure should gradually ease as your body gets the message to make less milk.',
  tt='Let’s get you comfy.',rows=r3('var(--t3)','SNOW','Cold packs to the rescue.','Wrap one in a cloth to help ease swelling.')+r3('var(--t2)','BRA','Comfort over compression.','A supportive bra, but nothing too tight.')+r3('var(--t1)','HAND','Really uncomfortable?','Express just enough to take the edge off, not to empty.'),cof=False,
  help='A hot, painful breast, fever, chills or worsening pain? Call your doctor promptly.'),
 dict(id='f2',k='Your body',h1='Your milk might still show up.',lead='Your body got the memo that you had a baby. It hasn’t quite caught up with how you’re feeding him.',drops=threed(2),ln=' ln',
  h='Your milk is winding down.',p='It can take a while to stop completely, and that’s okay.',
  tt='A little leaking can linger.',rows=r3('var(--t3)','DROP','Breast pads come in handy here.','Tuck one in until things dry up.'),cof=False,
  help='A hard, painful lump or fever? Call your doctor.'),
]
for v in S:
    body=f'''<div><section class="wph" id="M{v['id']}">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">{v['k']}</div><h1>{v['h1']}</h1><p class="lead">{v['lead']}</p>
 <div class="mk"><div class="drops{v['ln']}">{v['drops']}</div>
  <div class="mkb2"><h3>{v['h']}</h3><p>{v['p']}</p></div></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">{v['tt']}</h2><div class="rows3">{v['rows']}</div></div></div>
 {cof if v['cof'] else ''}
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>{v['help']}</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
    open(f'stage_{v["id"]}.html','w').write(head+body+'</body></html>')
