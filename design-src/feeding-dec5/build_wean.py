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
STATES=[('Drop one',[('5 pumps','Now',.8,''),('4 pumps','In a few days',.8,''),('3 pumps','Then',.8,'')],
         'Drop one pump at a time.','Start with the one that gives you the least milk. Wait a few days, until you feel comfortable, before dropping the next.'),
        ('Shorter',[('20 min','Now',.8,''),('15 min','A few days later',.55,''),('10 min','Then',.3,'')],
         'Take a few minutes off.','Trim a few minutes, hold for a few days, then trim again. Very short pumps are easy to drop.'),
        ('Spread out',[('Every 3 hrs','Now',.8,''),('Every 4 hrs','A few days later',.8,''),('Every 5 hrs','Then',.8,'')],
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
      +CALL.format('A hard, red or sore spot, a fever, or a low mood that won’t lift? Call your doctor.'))
