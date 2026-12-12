import re
v=open('dayp_v4.html').read()
head=v.split('</head>')[0]
css='''<style>
.ct{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:14px 6px 0}
.ct div{background:rgba(255,255,255,.8);border-radius:14px;text-align:center;padding:10px 2px 9px}
.ct b{display:block;font-size:22px;font-weight:700;color:#8f2f5a;line-height:1.1}.ct span{display:block;font-size:14px;color:#6d5a62;margin-top:2px}
</style>'''
A='../../assets/'
arrow='<div class="ar"><svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"></path></svg></div>'
sun='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"></circle><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"></path></svg>'
moon='<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"></path></svg>'
def fig(img,pos,t,l): return f'<figure><img src="{A}{img}" style="object-position:{pos}"><b>{t}</b><span>{l}</span></figure>'
def state(dots,counts,title,sub,figs):
    return f'''<div class="h3">One possible day of feeds.</div>
<div class="sm" style="margin-left:6px"><span style="left:25%">{sun}</span><span style="left:75%">{moon}</span></div>
<div class="ac one"><div class="dt">{''.join(f'<u style="left:{d}%"></u>' for d in dots)}</div></div>
<div class="ax4" style="margin-left:6px"><span>6 am</span><span>Noon</span><span>6 pm</span><span>Midnight</span><span>6 am</span></div>
<div class="ct">{''.join(f'<div><b>{n}</b><span>{l}</span></div>' for n,l in zip(counts,['Morning','Afternoon','Evening','Overnight']))}</div>
<div class="fp"><h2>{title}</h2><p class="sub">{sub}</p><div class="fl">{figs[0]}{arrow}{figs[1]}{arrow}{figs[2]}</div></div>
<p class="ex">An example, not a schedule. Follow his cues.</p>'''
# hours 6am=0 .. 24h; percent = h/24*100
P=lambda hs:[round(h/24*100,1) for h in hs]
d0=P([1,3.3,5.4, 8,10.5, 13,15.2,17.3, 19.7,21.6,22.9])   # 3/2/3/3 = 11
d1=P([1,4.6, 8.2,11.4, 14.6,17.6, 21])                  # 2/2/2/1 = 7
s0=state(d0,[3,2,3,3],'So, what does a feed look like?','A simple rhythm that works for most babies.',
 [fig('feeding/formula-3.jpg','50% 40%','Prepare','Make a bottle.'),fig('feeding/newborn-bottle.jpg','40% 40%','Feed','At his pace, with breaks.'),fig('feeding/clean-wash.jpg','40% 50%','Clean up','Wash and reset.')])
s1=state(d1,[2,2,2,1],'A rhythm starts to show.','He’s awake longer, so feeds fall into a loop.',
 [fig('feeding_new/bottle-dad.png','55% 50%','Feed him','A bigger bottle.'),fig('dev/play-follow-toy.jpg','40% 50%','Play','Awake time grows.'),fig('sleep/bassinetnap.jpg','50% 50%','Sleep','Then a nap.')])
I=dict(drop='<path d="M12 3.5s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11z"/>',bottle='<path d="M10 2.5h4v3h-4zM9 5.5h6l1.5 3v11a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-11z"/><path d="M7.5 12h5M7.5 15.5h5"/>',
 trend='<path d="M3.5 16.5l5-5 4 3.5 7-7.5M14.5 7.5h5v5"/>',fridge='<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M6 9.5h12M9 5.5v2M9 12.5v3"/>',
 temp='<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 10.5v6"/>',bag='<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>')
ic=lambda k:f'<svg viewBox="0 0 24 24">{I[k]}</svg>'
def row(k,tint,t,l): return f'<div class="rw"><span class="ib" style="background:{tint}">{ic(k)}</span><div><b>{t}</b><span>{l}</span></div></div>'
def tile(k,tint,t,l): return f'<div><span class="ib" style="background:{tint}">{ic(k)}</span><b>{t}</b><span>{l}</span></div>'
rows='<div class="c5"><h2>Of course, he has other plans.</h2>'+row('drop','#e6f5ec','Hungry sooner than expected?','You can offer a smaller, earlier feed if he’s showing hungry cues.')+row('bottle','#e7effc','Finishes only part of the bottle?','That’s okay, amounts vary. Toss what’s left within an hour of starting.')+row('trend','#fff3dc','Hungrier than usual?','Growth spurts can bring a few extra-hungry days, often at 6 weeks and 3 months.')+'</div>'
trick='<div class="tr"><small>A LITTLE TRICK</small><h2>Make bottle feeds easier.</h2><div class="tg">'+tile('fridge','#fdeee6','Batch bottles','Fridge a day’s worth.')+tile('temp','#e7effc','Skip warming','Room temp is fine.')+tile('bag','#fdeef2','On the go','Pack powder, mix later.')+'</div></div>'
gk='<div class="gk"><small>GOOD TO KNOW</small><b>You don’t have to do it all.</b><span>Feeding is a lot right now. Let others take a bottle, the burps or dinner.</span></div>'
top=f'<div class="top"><div class="sw3"><button class="on" onclick="T(0)">These first weeks</button><button onclick="T(1)">As he grows</button></div><div class="stk"><div class="st0">{s0}</div><div class="st1 off">{s1}</div></div></div>'
hdr='''<section id="P"><div class="apb"><span class="logo">ahead<i>.</i></span><span class="av"><svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:none;stroke:#302d3c;stroke-width:1.6"><path d="M7 4h10v16l-5-3.5L7 20z"/></svg></span></div>
<div class="aph"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 1 week</small></div><span></span></div>
<div class="k">FORMULA</div><h1>When do feeds happen?</h1><p class="lead">They come around the clock, then spread out.</p>'''
open('dayf_v4.html','w').write(head+css+'</head><body>'+hdr+top+rows+trick+gk+'</section></body></html>')
