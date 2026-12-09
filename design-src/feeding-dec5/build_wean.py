# Weaning from the pump: Feeding subpage (home: Pumping & bottles hub; also linked from Meals "Already?!").
exec(open('build_mealsub.py').read())
W_CSS='''<style>
.wtb{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:rgba(255,255,255,.55);border-radius:14px;padding:4px;margin-bottom:14px}
.wtb span{text-align:center;padding:9px 0;border-radius:11px;font-size:13.5px;font-weight:700;color:#7d5a6b}.wtb .on{background:#fff;color:#8f2f5a;box-shadow:0 1px 4px rgba(120,60,80,.12)}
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
STATES=[('Fewer pumps',[('5 pumps','Now',.8,''),('4 pumps','In 3–4 days',.8,''),('3 pumps','Then',.8,'')],
         'Want more time back?','Drop your smallest pump first, then one every 3–4 days. Too full? Halve it first.'),
        ('Shorter pumps',[('20 min','Now',.8,''),('15 min','3–4 days later',.55,''),('10 min','Then',.3,'')],
         'Prefer to keep your routine?','Trim a few minutes every 3–4 days. Once a pump is down to about 5 minutes, drop it.'),
        ('Longer gaps',[('Every 3 hrs','Now',.8,''),('Every 4 hrs','3–4 days later',.8,''),('Every 5 hrs','Then',.8,'')],
         'Want a more flexible day?','Stretch the gap between pumps every 3–4 days.')]
MINI='<svg viewBox="0 0 14 22" style="width:12px;height:19px"><path d="M5 1h4v2l2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5l2-2z" fill="#f3c9d8" stroke="#8f2f5a" stroke-width="1.4"/></svg>'
MINIF='<svg viewBox="0 0 14 22" style="width:12px;height:19px"><path d="M5 1h4v2l2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5l2-2z" fill="none" stroke="#d9b6c4" stroke-width="1.4" stroke-dasharray="2 2"/></svg>'
import math
def timer(mins):
    a=mins/20*2*math.pi*0.75
    x=23+15*math.sin(a); y=33-15*math.cos(a); big=1 if a>math.pi else 0
    return (f'<svg class="bt" viewBox="0 0 46 62"><rect x="19" y="6" width="8" height="5" rx="1.5" fill="#8f2f5a"/><circle cx="23" cy="33" r="19" fill="#fff" stroke="#8f2f5a" stroke-width="2.2"/>'
            f'<path d="M23 33 L23 18 A15 15 0 {big} 1 {x:.1f} {y:.1f} Z" fill="#f3c9d8"/></svg>')
def card(st):
    tabs=''.join(f'<span class="{"on" if k==st else ""}">{t[0]}</span>' for k,t in enumerate(STATES))
    _,tiles,b,s=STATES[st]
    def vis(n,f,x):
        if st==0:
            k=int(n[0]); return '<div class="mb">'+MINI*k+MINIF*(5-k)+'</div>'
        if st==1:
            return timer(int(n.split()[0]))
        if st==2:
            h=int(n.split()[1]); return f'<svg class="bt" viewBox="0 0 46 62"><circle cx="23" cy="33" r="19" fill="#fff" stroke="#8f2f5a" stroke-width="2.2"/><path d="M23 33V20" stroke="#8f2f5a" stroke-width="2.4" stroke-linecap="round"/><path d="M23 33 L{23+12*__import__("math").sin(h*__import__("math").pi/6):.1f} {33-12*__import__("math").cos(h*__import__("math").pi/6):.1f}" stroke="#d27a9c" stroke-width="2.4" stroke-linecap="round"/></svg>'
        return btl(f,x)
    tl='<i>›</i>'.join(f'<div>{vis(n,f,x)}<small>{w}</small><b>{n}</b></div>' for n,w,f,x in tiles)
    return (f'<div class="cmpc"><h2 style="margin:0 0 12px;font-size:18px">Choose how to wind down.</h2><div class="wtb">{tabs}</div><div class="wq">{tl}</div>'
            f'<p class="cap2" style="margin-top:14px"><b>{b}</b>{s}</p></div>')
def wpage(fn,body):
    nv='<div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Pumping</b><span></span></div>'
    open(fn,'w').write(HEAD_S+W_CSS+f'</head><body><div><section class="wph">\n {nv}\n <div class="k">Weaning from the pump</div>\n <h1>Ready to stop pumping?</h1>\n <p class="lead">Give your body a little time to make less milk.</p>\n{body}\n</section></div></body></html>')
for st in range(3):
    wpage(f'wean_pump{"" if st==0 else "_s"+str(st)}.html',
      card(st)
      +rows('Keep yourself comfortable.',[
        ('drop','Pump just enough for relief.','Stop once you feel better, not empty.'),
        ('snow','Cool things down.','A cold pack can ease swelling.'),
        ('bottle','Fill his bottles another way.','Under 1, stored breast milk or formula.')])
      +gtk('GOOD TO KNOW','How long will it take?','Often a few weeks. Go by how you feel, not the calendar.')
      +CALL.format('Fever, a painful red breast, or mood changes? Call your doctor.'))

# ---------------- Weaning from nursing
NURSE='<svg viewBox="0 0 22 22" style="width:20px;height:20px"><circle cx="11" cy="11" r="10.5" fill="#fbdbe5"/><circle cx="9" cy="7.2" r="2.4" fill="none" stroke="#8f2f5a" stroke-width="1.4"/><path d="M5.5 17c0-3.5 1.8-5.8 4.2-5.8 1.2 0 2 .6 2.6 1.4" fill="none" stroke="#8f2f5a" stroke-width="1.4" stroke-linecap="round"/><circle cx="14.2" cy="13.6" r="2.3" fill="#d27a9c"/></svg>'
BIGN='<svg class="bt" viewBox="0 0 46 62"><circle cx="23" cy="31" r="21" fill="#fbdbe5"/><circle cx="19" cy="22" r="5" fill="none" stroke="#8f2f5a" stroke-width="2.2"/><path d="M11 45c0-8 4-13 9-13 2.6 0 4.4 1.3 5.6 3" fill="none" stroke="#8f2f5a" stroke-width="2.2" stroke-linecap="round"/><circle cx="29" cy="36" r="5" fill="#d27a9c"/></svg>'
SMALLN=BIGN.replace('class="bt"','style="width:30px;height:40px"')
NS=[('Replace a feed','Swap one feed at a time.','Daytime feeds go first. Give each swap about a week, until you’re comfortable. Wake-up and bedtime usually go last.'),
    ('Shorten a feed','Want to go even slower?','Nurse a little less and top up with a bottle. Over a week or so, the bottle takes over.')]
NTILE='<span class="nt"><svg viewBox="0 0 24 24"><circle cx="10" cy="7" r="2.6" fill="none" stroke="#8f2f5a" stroke-width="1.6"/><path d="M5 19c0-4.2 2.2-7 5-7 1.4 0 2.4.7 3.1 1.7" fill="none" stroke="#8f2f5a" stroke-width="1.6" stroke-linecap="round"/><circle cx="15.5" cy="15" r="2.6" fill="#d27a9c"/></svg></span>'
NHALF='<span class="nt"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="2.2" fill="none" stroke="#8f2f5a" stroke-width="1.6"/><path d="M5 18c0-3.4 1.8-5.6 4-5.6" fill="none" stroke="#8f2f5a" stroke-width="1.6" stroke-linecap="round"/><path d="M16 5h3v2l1 1.5V18a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V8.5L16 7z" fill="#fff" stroke="#8f2f5a" stroke-width="1.4"/></svg></span>'
BTILE='<span class="bt2"><svg viewBox="0 0 24 24"><path d="M10 3h4v3l2 2v12a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8l2-2z" fill="#f3c9d8" stroke="#8f2f5a" stroke-width="1.5"/></svg></span>'
N_CSS="""<style>.dy3{margin-top:2px}.dy3 .ax{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center;font-size:12px;font-weight:600;color:#8a7380;margin:0 0 4px 92px}
.dy3 .r{display:flex;align-items:center;gap:8px;margin-top:8px}.dy3 .r>div:first-child{width:84px;flex:none}.dy3 small{display:block;font-size:12px;font-weight:700;color:#a04a6a}.dy3 b{display:block;font-size:14px;color:#2a2430;line-height:1.2}
.dy3 .t{flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.dy3 .nt,.dy3 .bt2{height:40px;border-radius:10px;display:grid;place-items:center}.dy3 .nt{background:#fbdbe5}.dy3 .bt2{background:#fff;box-shadow:0 0 0 2px #8f2f5a inset}
.dy3 svg{width:22px;height:22px}.dy3 .lg{display:flex;gap:14px;font-size:12.5px;color:#7d6a72;margin:12px 2px 0}.dy3 .lg i{display:inline-block;width:12px;height:12px;border-radius:4px;margin-right:5px;vertical-align:-1px}</style>"""
NS=[('Replace a feed','Swap one feed at a time.','Daytime feeds go first. Give each swap about a week, until you’re comfortable. Wake-up and bedtime usually go last.'),
    ('Shorten a feed','Ease in with a shorter feed.','At one daytime feed, nurse for less time and top up with a bottle. About a week later, the bottle takes over that feed.')]
def ncard(st):
    tabs=''.join(f'<span class="{"on" if k==st else ""}">{t[0]}</span>' for k,t in enumerate(NS))
    if st==0: R=[('Week 1','All nursing',[NTILE]*4),('Week 2','One bottle',[NTILE,BTILE,NTILE,NTILE]),('Week 3','Two bottles',[NTILE,BTILE,BTILE,NTILE])]
    else:     R=[('Week 1','All nursing',[NTILE]*4),('Week 2','Shorter feed',[NTILE,NHALF,NTILE,NTILE]),('Week 3','One bottle',[NTILE,BTILE,NTILE,NTILE])]
    rows=''.join(f'<div class="r"><div><small>{w}</small><b>{l}</b></div><div class="t">{"".join(t)}</div></div>' for w,l,t in R)
    _,b,s_=NS[st]
    return (N_CSS+f'<div class="cmpc"><h2 style="margin:0 0 12px;font-size:18px">Choose how to wind down.</h2><div class="wtb" style="grid-template-columns:repeat(2,1fr)">{tabs}</div>'
            f'<div class="dy3"><div class="ax"><span>Wake-up</span><span>Midday</span><span>Afternoon</span><span>Bedtime</span></div>{rows}'
            '<div class="lg"><span><i style="background:#fbdbe5"></i>Nursing</span><span><i style="background:#fff;box-shadow:0 0 0 2px #8f2f5a inset"></i>Bottle</span></div></div>'
            f'<p class="cap2" style="margin-top:14px"><b>{b}</b>{s_}</p></div>')
def npage(fn,body):
    nv='<div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Nursing</b><span></span></div>'
    open(fn,'w').write(HEAD_S+W_CSS+f'</head><body><div><section class="wph">\n {nv}\n <div class="k">Weaning from nursing</div>\n <h1>Ready to stop nursing?</h1>\n <p class="lead">Take it one feed at a time. You’ll both adjust.</p>\n{body}\n</section></div></body></html>')
for st in range(2):
    npage(f'wean_nurse{"" if st==0 else "_s"+str(st)}.html',
      ncard(st)
      +rows('Make the switch easier.',[
        ('people','Let someone else offer the bottle.','He may take it more easily from them.'),
        ('bottle','Choose what replaces the feed.','Under 1, formula or your stored breast milk. After 1, whole milk in a cup.'),
        ('snow','Too full? Ease the pressure.','Express a little, then try a cold pack.'),
        ('heart','Keep the cuddles.','Snuggle at bottle time and bedtime.')])
      +gtk('GOOD TO KNOW','Not ready to stop completely?','You can keep a bedtime feed you both love.')
      +CALL.format('Fever, a painful red breast, or mood changes? Call your doctor.'))
