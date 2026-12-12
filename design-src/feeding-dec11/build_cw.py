import re
from pathlib import Path
S=Path('../feeding-dec5')
c=(S/'cluster.html').read_text(); w=(S/'wake.html').read_text()
ch=c[:c.index('<body')]; wh=w[:w.index('<body')]
wstyles=''.join(re.findall(r'<style>.*?</style>',wh,flags=re.S))
EXTRA='''<style>
.cl .h3x{font-size:20px;font-weight:800;letter-spacing:-.3px;color:#2f2430;margin:2px 2px 12px;line-height:1.2}
.cl .thats.band{background:none;box-shadow:none;padding:12px 2px 0}
.cl .thats.band b{font-size:17px}
.sg3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 4px}
.sg3 div{background:#faf6f3;border-radius:14px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}
.sg3 .i{width:36px;height:36px;border-radius:50%;display:grid;place-items:center}
.sg3 .i svg{width:19px;height:19px;fill:none;stroke:#8f4a68;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sg3 b{font-size:14px;line-height:1.25;color:#2f2430}
.lkr{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1ebe8;margin-top:10px;padding:12px 0 2px;font-size:15px;font-weight:700;color:#8f2f5a}
.lkr svg{width:16px;height:16px;fill:none;stroke:#8f2f5a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.alarm{background:linear-gradient(160deg,#f9dde7,#fcebf0 60%,#fdf0ea);border-radius:24px;padding:18px 16px 16px;margin-top:16px}
.alarm h2{margin:0;font-size:20px;line-height:1.22;color:#2f2430;letter-spacing:-.3px}
.alarm p.sub{font-size:14px;color:#6d5a62;line-height:1.4;margin:4px 0 12px}
.nx2{display:grid;grid-template-columns:1fr 70px 1fr;gap:6px;align-items:center}
.nx2 .t{background:rgba(255,255,255,.85);border-radius:16px;padding:12px 6px;text-align:center}
.nx2 .t b{display:block;font-size:21px;font-weight:800;color:#2f2430}.nx2 .t span{display:block;font-size:13px;color:#6d5a62;margin-top:1px}
.nx2 .gap{text-align:center;font-size:14px;font-weight:800;color:#8f2f5a}
.nx2 .gap svg{display:block;width:62px;height:12px;margin:3px auto 0;fill:none;stroke:#8f4a68;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.alarm .cnt{font-size:12.5px;color:#7d6a72;text-align:center;margin:10px 0 0}
.alarm .soon{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.7);border-radius:14px;padding:10px 12px;margin-top:12px;font-size:14px;color:#2f2430;line-height:1.35}
.alarm .soon b{color:#8f2f5a}
.alarm .soon .i{flex:none;width:30px;height:30px;border-radius:50%;background:#fbe3ea;display:grid;place-items:center}
.alarm .soon .i svg{width:16px;height:16px;fill:none;stroke:#8f4a68;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.gtk{display:block;background:#fff6e2;border-radius:20px;padding:14px 16px;margin-top:16px}.gtk small{display:block;font-size:11px;font-weight:800;letter-spacing:.8px;color:#9a6a1e}.gtk b{display:block;font-size:17px;color:#2f2430;margin-top:4px}.gtk span{display:block;font-size:14px;color:#6d6570;margin-top:2px;line-height:1.4}
</style>'''
def icon(p): return f'<svg viewBox="0 0 24 24">{p}</svg>'
I=dict(drop='<path d="M12 3.5s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11z"/>',diaper='<path d="M3 7h18v3a9 9 0 0 1-18 0z"/><path d="M8 7v2M16 7v2"/>',trend='<path d="M3.5 16.5l5-5 4 3.5 7-7.5M14.5 7.5h5v5"/>',
 heart='<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',bottle='<path d="M10 2.5h4v3h-4zM9 5.5h6l1.5 3v11a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-11z"/><path d="M7.5 12h5M7.5 15.5h5"/>',
 scale='<path d="M5 20V12M10 20V8M15 20v-6M20 20V5"/>',moon='<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',sun='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>')
chev='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
phone='<span class="i"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span>'
def r3(k,tint,t,l): return f'<div class="r3"><span class="i" style="background:var({tint})">{icon(I[k])}</span><div><b>{t}</b><span>{l}</span></div></div>'
def card(inner): return f'<div class="mo" style="margin-top:16px"><div class="mi" style="padding-bottom:14px">{inner}</div></div>'
H2=lambda t,p: f'<h2 style="margin-bottom:4px">{t}</h2><p style="margin:0;font-size:14.5px;color:#6d6570;line-height:1.4">{p}</p>'
def cluster(bottle):
    top=c[c.index('<div class="cl">'):c.index('<div class="thats">')]
    top=top.replace('<div class="cl">','<div class="cl"><div class="h3x">Little feeds, close together.</div>')
    top+='<div class="thats band"><b>That’s cluster feeding.</b><span>It’s common in the early months. It can happen during the day, too.</span></div>\n </div>'
    sg='<div class="sg3">'+''.join(f'<div><span class="i" style="background:var({t})">{icon(I[k])}</span><b>{l}</b></div>' for k,t,l in [('drop','--t1','Swallowing milk'),('diaper','--t2','Wet diapers'),('trend','--t3','Steady growth')])+'</div>'
    enough=card(H2('But is he getting enough?','Frequent feeds don’t mean something’s wrong. These signs tell you he’s doing well.') if bottle else H2('But am I making enough?','Frequent feeds don’t mean low supply. Nursing often helps your body make more.'))
    enough=enough.replace('</div></div>',sg+f'<div class="lkr">How to tell he’s getting enough{chev}</div></div></div>',1)
    rows='<div class="rows3">'+(r3('bottle','--t1','Smaller bottles, more often?','That’s okay. Let him drink at his pace. No need to finish the bottle.') if bottle else '')+r3('heart','--t2','A little break?','If he’s finished, hand him over for a cuddle or a diaper change.')+'</div>'
    keep=card(H2('So I just keep feeding him?','Yes, if he’s showing hunger cues. Let him stop when he’s full.')+'<div style="height:6px"></div>'+rows)
    settle=c[c.index('<div class="mo" style="margin-top:16px">'):c.index('<div class="hu">')]
    settle=re.sub(r'<div class="mi" style="padding-top:6px">.*?</div></div></div>','<div style="height:14px"></div></div>',settle,flags=re.S)
    hu='<div class="hu"><svg class="spark" viewBox="0 0 28 28"><path d="M8 4l3 6M16 3v7M22 8l-5 4"/></svg><small>A LITTLE HEADS UP</small><b>Will every evening be like this?</b><span>Bursts usually last a few hours, a few evenings in a row. Growth spurts, around 2–3 weeks, 6 weeks and 3 months, can bring them back.</span></div>'
    call=f'<div class="call">{phone}<div><b>When to get help</b><span>Nonstop all day, fewer wet diapers or slow gain? Call his pediatrician.</span></div></div>'
    body=f'''<body><section class="wph" id="C">
 <div class="k">Cluster feeding</div><h1>And… he’s hungry again.</h1><p class="lead">Some evenings, one feed rolls straight into the next.</p>
 {top}{enough}{keep}{settle}{hu}{call}</section></body></html>'''
    return ch.replace('</head>',EXTRA+'</head>')+body
def wake():
    arrow='<svg viewBox="0 0 62 12"><path d="M2 6h56M52 1.5 58 6l-6 4.5"/></svg>'
    alarm=f'''<div class="alarm"><h2>So, when do I set my alarm?</h2><p class="sub">Early on, feed at least every 2–3 hours by day, and wake him by 4 hours at night.</p>
<div class="nx2"><div class="t"><b>11 pm</b><span>Feed starts</span></div><div class="gap">4 hours{arrow}</div><div class="t"><b>3 am</b><span>Wake to feed</span></div></div>
<p class="cnt">Count from the start of the feed.</p>
<div class="soon"><span class="i">{icon(I['drop'])}</span><span><b>Hungry before then?</b> Feed him.</span></div></div>'''
    off=card(H2('When can the alarm stop?','Once he’s back to birth weight, usually by about 2 weeks.')+'<div style="height:6px"></div><div class="rows3">'+r3('scale','--t1','Gaining steadily?','Ask his pediatrician if you can let him wake on his own.')+r3('heart','--t2','Born early or slow to gain?','He may need waking for longer. Follow his feeding plan.')+'</div>')
    tiles=w[w.index('<div class="tiles3"'):w.index('</div>',w.index('<div class="tiles3"'))+6]
    snooze=f'<div class="mo" style="margin-top:16px"><div class="mi" style="padding-bottom:12px">'+H2('Still fast asleep?','Try waking him gently.')+f'</div>{tiles}<div class="mi" style="padding-top:0;padding-bottom:12px"><div class="lkr" style="margin-top:0">Falls asleep mid-feed?{chev}</div></div></div>'
    trick='<div class="gtk"><small>A LITTLE TRICK</small><b>Keep nights boring.</b><span>Dim lights, quiet voices. After feeding, back to his own flat, firm sleep space, on his back.</span></div>'
    call=f'<div class="call" style="margin-top:16px">{phone}<div><b>When to get help</b><span>Hard to wake or too sleepy to feed? Get urgent care. Can’t wake him? Call 911.</span></div></div>'
    body=f'''<body><section class="wph" id="W">
 <div class="k">Waking to feed</div><h1>Never wake a sleeping baby? Well, sometimes.</h1><p class="lead">Newborns can sleep right through hunger.</p>
 {alarm}{off}{snooze}{trick}{call}</section></body></html>'''
    return ch.replace('</head>',wstyles+EXTRA+'</head>')+body
(S/'cluster2.html').write_text(cluster(False)); (S/'cluster2_b.html').write_text(cluster(True)); (S/'wake2.html').write_text(wake())
