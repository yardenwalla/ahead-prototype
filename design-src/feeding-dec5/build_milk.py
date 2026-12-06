s=open('milkin.html').read()
head=s[:s.index('<body>')+6].replace('</style>','''
.mk .drops .dr{opacity:1}
.mk .drops .dr.on:after{display:none}
.mk .drops .dr small{white-space:nowrap;color:#5d5560;font-weight:600;font-size:12px;margin-top:8px;padding:3px 0}
.mk .drops .dr.on small{background:var(--fi);color:#fff;border-radius:99px;padding:3px 10px}
.drops{gap:4px;justify-content:space-between;padding:0}
.drops.ln{position:relative}
.drops.ln:before{content:"";position:absolute;left:18%;right:18%;top:34px;border-top:1.5px solid #efc3d2;z-index:0}
.drops.ln .dr{position:relative;z-index:1}
.stg2{display:inline-block;background:#f6d3e0;color:var(--fi);border-radius:99px;padding:3px 9px;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;margin-bottom:6px}
.mk .mkb2 h3{font-size:22px;margin:0 0 6px}
.cof{display:flex;align-items:center;gap:10px;background:#fdf3d9;border-radius:16px;padding:10px 14px;margin-top:12px;font-size:14.5px}
.cof svg.c{width:22px;height:22px;stroke:#a0712a;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.cof b{flex:1;font-weight:700;color:#2a2430}
.cof a{color:var(--fi);font-weight:700;font-size:13.5px;white-space:nowrap;display:flex;align-items:center;gap:2px}
.cof a svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2.2}
.mk .mkb2 p{margin:0;font-size:15px;line-height:1.45;color:#4a4350}
</style>''',1)
chev='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
gch='<svg class="chev" style="color:#a8a1a6;align-self:center" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
def drop(c,sz,lab,on=False,stroke='#e2b76b'):
    st='#a2466c' if on else stroke; sw='2.2' if on else '1.5'
    return f'<div class="dr{" on" if on else ""}"><svg width="{sz}" height="{int(sz*1.25)}" viewBox="0 0 40 50"><path d="M20 3C26 14 35 22 35 32a15 15 0 0 1-30 0C5 22 14 14 20 3z" fill="{c}" stroke="{st}" stroke-width="{sw}"/><ellipse cx="14" cy="30" rx="3" ry="5" fill="#ffffff" opacity=".6"/></svg><small>{lab}</small></div>'
I=dict(CLOCK='<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
HAND='<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.3-2L8 14"/>',
SNOW='<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',
DROP='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>',
PUMP='<path d="M9 3h6v4l2 3v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l2-3z"/><path d="M7 12h10"/>',
DIAL='<circle cx="12" cy="12" r="7"/><path d="M12 12l3-3"/>',
BRA='<path d="M3 8c1 6 4 9 7 9 1 0 2-1 2-3 0 2 1 3 2 3 3 0 6-3 7-9M3 8l3 0M21 8h-3"/>',
COF='<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 4v2M11 4v2"/>',
PH='<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>')
def r3(bg,ic,b,sp):
    return f'<div class="r3"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
four=drop('#f3c96a',36,'First days')+drop('#f7e3b0',46,'Days 2–5',True)+drop('#fbf1d8',42,'Week 2',False,'#e7d3a6')+drop('#fdfaf3',42,'Weeks 6–12',False,'#e3dccd')
three=drop('#f7e3b0',46,'Days 2–5',True)+drop('#fbf1d8',42,'Next week',False,'#e7d3a6')+drop('#fdfaf3',42,'Gradually settles',False,'#e3dccd')
V={
'nurse':dict(k='Your milk',h1='Your milk is getting a makeover.',lead='That thick, golden milk? Just the opening act.',drops=four,ln=False,
  body="Your milk is getting thinner and whiter, and there’s more of it. That full, firm feeling? Milk and a little swelling.",
  tt='Tricks for this week.',rows=[('var(--t2)','CLOCK','Feed on cue.','All those feeds build your supply.'),('var(--t1)','HAND','Too full to latch?','Hand-express just enough to soften. No need to empty.'),('var(--t3)','SNOW','Your new best friend: a cold pack.','Between feeds, to ease swelling.')],
  coffee=True,help='Milk not in by day 5, nipple pain that won’t quit, or a hot, painful breast with fever? Call your care team.'),
'pump':dict(k='Your milk',h1='Your milk is getting a makeover.',lead='That thick, golden milk? Just the opening act.',drops=four,ln=False,
  body="Your milk is getting thinner and whiter, and there’s more of it. That full, firm feeling? Milk and a little swelling.",
  tt='Tricks for this week.',rows=[('var(--t2)','PUMP','Keep those pumps coming.','As often as he eats, nights too. No extras.'),('var(--t1)','DIAL','No need for full blast.','Comfy suction and a good flange fit.'),('var(--t3)','SNOW','Your new best friend: a cold pack.','Between sessions, to ease swelling.')],
  coffee=True,help='Milk not increasing by day 5, pumping that hurts, or a hot, painful breast with fever? Call your care team.'),
'formula':dict(k='Your body',h1='Your milk might still show up.',lead='Your body got the memo that you had a baby. It hasn’t quite caught up with how you’re feeding him.',drops=three,ln=True,
  body="Your breasts may feel full, firm or leak for a few days. With no milk being removed, your supply slows down on its own.",
  tt='Let’s get you comfy.',rows=[('var(--t2)','BRA','A comfy bra.','Supportive, not tight.'),('var(--t3)','SNOW','Cold packs to the rescue.','Wrapped, to ease swelling.'),('var(--t1)','HAND','Painfully full?','Hand-express a little for comfort, not to empty.')],
  coffee=False,help='A hot, painful breast with fever or chills, or pain that’s getting worse? Call your doctor.'),
}
for key,v in V.items():
    rows=''.join(r3(*r) for r in v['rows'])
    cof=f'<div class="cof"><svg class="c" viewBox="0 0 24 24">{I["COF"]}</svg><b>And yes, you can still have coffee.</b><a>{chev}</a></div>' if v['coffee'] else ''
    body=f'''<div><section class="wph" id="M">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">{v['k']}</div><h1>{v['h1']}</h1><p class="lead">{v['lead']}</p>
 <div class="mk"><div class="drops{' ln' if v['ln'] else ''}">{v['drops']}</div>
  <div class="mkb2"><h3>Hello, new bra size.</h3><p>{v['body']}</p></div></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">{v['tt']}</h2><div class="rows3">{rows}</div></div></div>
 {cof}
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>{v['help']}</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
    open(f'milk_{key}.html','w').write(head+body+'</body></html>')
