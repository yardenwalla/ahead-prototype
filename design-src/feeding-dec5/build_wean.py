# Weaning from the pump: Feeding subpage (home: Pumping & bottles hub; also linked from Meals "Already?!").
exec(open('build_mealsub.py').read())
W_CSS='''<style>
.wtb{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:rgba(255,255,255,.55);border-radius:14px;padding:4px;margin-bottom:14px}
.wtb span{text-align:center;padding:9px 0;border-radius:11px;font-size:14px;font-weight:700;color:#7d5a6b}.wtb .on{background:#fff;color:#8f2f5a;box-shadow:0 1px 4px rgba(120,60,80,.12)}
.wq{display:flex;align-items:flex-start;justify-content:space-between;gap:2px}
.wq>div{flex:1;text-align:center}.wq i{align-self:center;margin-top:-26px;color:#c9a3b2;font-style:normal;font-size:18px;flex:none}
.wq .bt{width:46px;height:62px;margin:0 auto;display:block}
.wq .mb{height:62px;display:flex;align-items:center;justify-content:center;gap:2px;flex-wrap:wrap;max-width:76px;margin:0 auto}.wq small{display:block;font-size:12.5px;font-weight:700;color:#8f4a68;margin-top:8px}.wq b{display:block;font-size:15px;color:#2a2430;margin-top:1px}
</style>'''
def btl(fill,state=''):
    # state: '' normal, 'f' faded/dropped, 'on' highlighted
    stroke='#8f2f5a' if state!='f' else '#d9b6c4'; liq='#f3c9d8' if state!='f' else 'none'; dash=' stroke-dasharray="3 4"' if state=='f' else ''
    top=58-fill*34
    return (f'<svg class="bt" viewBox="0 0 46 62"><path d="M18 4h10v6l5 5v38a5 5 0 0 1-5 5H18a5 5 0 0 1-5-5V15l5-5z" fill="#fff" stroke="{stroke}" stroke-width="2.2" stroke-linejoin="round"{dash}/>'
            +(f'<clipPath id="k{fill}{state}"><path d="M18 4h10v6l5 5v38a5 5 0 0 1-5 5H18a5 5 0 0 1-5-5V15l5-5z"/></clipPath><rect x="10" y="{top}" width="26" height="62" fill="{liq}" clip-path="url(#k{fill}{state})"/>' if state!='f' else '')
            +'</svg>')
STATES=[('Drop one',[('5 pumps','Now',.8,''),('4 pumps','In 3–4 days',.8,''),('3 pumps','Then',.8,'')],
         'Drop one pump at a time.','Start with the one that gives you the least milk. Wait 3–4 days, or until you feel comfortable, before dropping the next.'),
        ('Shorter',[('20 min','Now',.8,''),('15 min','3–4 days later',.55,''),('10 min','Then',.3,'')],
         'Take a few minutes off.','Trim a few minutes, hold for 3–4 days, then trim again. Very short pumps are easy to drop.'),
        ('Spread out',[('Every 3 hrs','Now',.8,''),('Every 4 hrs','3–4 days later',.8,''),('Every 5 hrs','Then',.8,'')],
         'Stretch the time between.','Wait a little longer before each pump, so you end up pumping fewer times a day.')]
MINI='<svg viewBox="0 0 14 22" style="width:12px;height:19px"><path d="M5 1h4v2l2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5l2-2z" fill="#f3c9d8" stroke="#8f2f5a" stroke-width="1.4"/></svg>'
def card(st):
    tabs=''.join(f'<span class="{"on" if k==st else ""}">{t[0]}</span>' for k,t in enumerate(STATES))
    _,tiles,b,s=STATES[st]
    def vis(n,f,x):
        if st==0:
            k=int(n[0]); return '<div class="mb">'+''.join(MINI for _ in range(k))+'</div>'
        if st==2:
            h=int(n.split()[1]); return f'<svg class="bt" viewBox="0 0 46 62"><circle cx="23" cy="33" r="19" fill="#fff" stroke="#8f2f5a" stroke-width="2.2"/><path d="M23 33V20" stroke="#8f2f5a" stroke-width="2.4" stroke-linecap="round"/><path d="M23 33 L{23+12*__import__("math").sin(h*__import__("math").pi/6):.1f} {33-12*__import__("math").cos(h*__import__("math").pi/6):.1f}" stroke="#d27a9c" stroke-width="2.4" stroke-linecap="round"/></svg>'
        return btl(f,x)
    tl='<i>›</i>'.join(f'<div>{vis(n,f,x)}<small>{w}</small><b>{n}</b></div>' for n,w,f,x in tiles)
    return (f'<div class="cmpc"><div class="wtb">{tabs}</div><div class="wq">{tl}</div>'
            f'<p class="cap2" style="margin-top:14px"><b>{b}</b>{s}</p></div>')
def wpage(fn,body):
    nv='<div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Pumping</b><span></span></div>'
    open(fn,'w').write(HEAD_S+W_CSS+f'</head><body><div><section class="wph">\n {nv}\n <div class="k">Weaning from the pump</div>\n <h1>Ready to stop pumping?</h1>\n <p class="lead">Go slow. Your body needs time to make less milk.</p>\n{body}\n</section></div></body></html>')
for st in range(3):
    wpage(f'wean_pump{"" if st==0 else "_s"+str(st)}.html',
      card(st)
      +rows('Keep yourself comfortable.',[
        ('drop','Pump just enough for relief.','Too full? Stop once you feel better, not when you’re empty.'),
        ('snow','Cool things down.','A cold pack after pumping can ease swelling.'),
        ('bottle','Fill his bottles another way.','Use your freezer stash first, then formula if he’s under 1.')])
      +gtk('GOOD TO KNOW','Feeling a little low?','Hormone shifts from weaning can affect your mood. If it lasts more than a couple of weeks, tell your doctor.')
      +CALL.format('A hard, red spot, a fever or a low mood that won’t lift? Call your doctor.'))

# ---------------- Weaning from nursing
NURSE='<svg viewBox="0 0 22 22" style="width:19px;height:19px"><circle cx="11" cy="11" r="10" fill="#fbdbe5"/><path d="M11 16s-4.5-2.8-4.5-6.2A2.5 2.5 0 0 1 11 8.3a2.5 2.5 0 0 1 4.5 1.5C15.5 13.2 11 16 11 16z" fill="#d27a9c"/></svg>'
BIGN='<svg class="bt" viewBox="0 0 46 62"><circle cx="23" cy="31" r="21" fill="#fbdbe5"/><path d="M23 42s-10-6-10-13.5A5.5 5.5 0 0 1 23 25a5.5 5.5 0 0 1 10 3.5C33 36 23 42 23 42z" fill="#d27a9c"/></svg>'
SMALLN='<svg viewBox="0 0 46 62" style="width:30px;height:40px"><circle cx="23" cy="31" r="17" fill="#fbdbe5"/><path d="M23 40s-8-5-8-11a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8c0 6-8 11-8 11z" fill="#d27a9c"/></svg>'
NS=[('One at a time','Swap one feed at a time.','Start with the one he cares about least, often midday. Wait 3–4 days before swapping the next. Bedtime usually goes last.'),
    ('Shorter first','Nurse a little less first.','Shorten one feed and top it up with a bottle. After a few days, the bottle takes over.')]
def ncard(st):
    tabs=''.join(f'<span class="{"on" if k==st else ""}">{t[0]}</span>' for k,t in enumerate(NS))
    if st==0:
        T=[('Now','All nursing',5,0),('In 3–4 days','One bottle',4,1),('Then','Two bottles',3,2)]
        tl='<i>›</i>'.join(f'<div><div class="mb">{NURSE*n}{MINI*b}</div><small>{w}</small><b>{l}</b></div>' for w,l,n,b in T)
    else:
        T=[('Now','As usual',BIGN),('A few days','Plus a bottle','<div class="mb" style="gap:4px">'+SMALLN+btl(.5,'').replace('class="bt"','style="width:30px;height:40px"')+'</div>'),('Then','A bottle',btl(.8,''))]
        tl='<i>›</i>'.join(f'<div>{v}<small>{w}</small><b>{l}</b></div>' for w,l,v in T)
    _,b,s=NS[st]
    return (f'<div class="cmpc"><div class="wtb" style="grid-template-columns:repeat(2,1fr)">{tabs}</div><div class="wq">{tl}</div>'
            f'<p class="cap2" style="margin-top:14px"><b>{b}</b>{s}</p></div>')
def npage(fn,body):
    nv='<div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Nursing</b><span></span></div>'
    open(fn,'w').write(HEAD_S+W_CSS+f'</head><body><div><section class="wph">\n {nv}\n <div class="k">Weaning from nursing</div>\n <h1>Ready to stop nursing?</h1>\n <p class="lead">One feed at a time. You’ll both adjust.</p>\n{body}\n</section></div></body></html>')
for st in range(2):
    npage(f'wean_nurse{"" if st==0 else "_s"+str(st)}.html',
      ncard(st)
      +rows('Make the switch easier.',[
        ('people','Let someone else offer the bottle.','He may take it more easily when you’re not right there.'),
        ('heart','Keep the cuddles.','Snuggle during bottles and at bedtime. The closeness stays.'),
        ('snow','Too full? Ease the pressure.','Express just enough to feel better, then try a cold pack.')])
      +gtk('GOOD TO KNOW','What does he drink instead?','Under 1, your stored breast milk or formula. After his first birthday, whole milk in a cup.')
      +CALL.format('A hard, red spot, a fever or a low mood that won’t lift? Call your doctor.'))
