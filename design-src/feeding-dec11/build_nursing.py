import re
base=open('feeding-dec11/dayp_v2.html').read()
head=base.split('</head>')[0]
css='''<style>
.nx{display:grid;grid-template-columns:1fr 72px 1fr;align-items:stretch;gap:6px;padding:4px 0 16px}
.nx .t{background:#fdf0f4;border-radius:14px;text-align:center;padding:12px 4px;display:flex;flex-direction:column;justify-content:center}
.nx .t b{display:block;font-size:20px;font-weight:700;color:#8f2f5a;letter-spacing:-.2px}
.nx .t span{display:block;font-size:13px;color:#6d5a62;margin-top:1px}
.nx .gap{display:flex;flex-direction:column;justify-content:center;text-align:center;font-size:14px;font-weight:700;color:#2f2430}
.nx .gap svg{display:block;width:68px;height:12px;margin:3px auto 0;fill:none;stroke:#8f4a68;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.out{display:flex;gap:14px;align-items:center;padding:4px 0 16px}
.out img{width:112px;height:84px;object-fit:cover;border-radius:14px;flex:none}
.out p{font-size:14px;line-height:1.42;color:#5d5560}
</style>'''
def ic(p): return f'<svg viewBox="0 0 24 24">{p}</svg>'
I=dict(drop=ic('<path d="M12 3.5s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11z"/>'),
 moon=ic('<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>'),
 trend=ic('<path d="M3.5 16.5l5-5 4 3.5 7-7.5M14.5 7.5h5v5"/>'),
 cup=ic('<path d="M7 7h10l-1.2 13H8.2z"/><path d="M9.5 7V4.5h5V7"/>'),
 sofa=ic('<path d="M6 11V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4"></path><path d="M4 11a2 2 0 0 1 2 2v2h12v-2a2 2 0 1 1 4 0v4H2v-4a2 2 0 0 1 2-2zM5 17v3M19 17v3"></path>'),
 tv=ic('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M10 9.2v4.6l4-2.3z"/><path d="M8 20.5h8"/>'))
clock='<svg viewBox="1 1 22 22"><circle cx="12" cy="12.5" r="8"/><path d="M12 8.5v4l2.8 1.8M9.5 2.8h5"/></svg>'
arrow='<svg viewBox="0 0 68 12"><path d="M2 6h62M58 1.5 64 6l-6 4.5"/></svg>'
def row(icon,tint,t,l): return f'<div class="rw"><span class="ib" style="background:{tint}">{I[icon]}</span><div><b>{t}</b><span>{l}</span></div></div>'
def tile(icon,tint,t,l): return f'<div><span class="ib" style="background:{tint}">{I[icon]}</span><b>{t}</b><span>{l}</span></div>'
def page(tab,dots,num,numline,gap,nexttime,rows_title,rows,out_title,out_img,out_pos,out_text):
    top=f'''<div class="top"><div class="sw3"><button{' class="on"' if tab==0 else ''}>These first weeks</button><button{' class="on"' if tab==1 else ''}>As he grows</button></div>
<div class="h3">Milk, around the clock.</div>
<div class="sm" style="margin-left:6px"><span style="left:25%"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"></circle><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"></path></svg></span><span style="left:75%"><svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"></path></svg></span></div>
<div class="ac one"><div class="dt">{''.join(f'<u style="left:{d}%"></u>' for d in dots)}</div></div>
<div class="ax4" style="margin-left:6px"><span>6 am</span><span>Noon</span><span>6 pm</span><span>Midnight</span><span>6 am</span></div>
<div class="c1"><span class="pi">{clock}</span><div><b>{num}</b><span>{numline}</span></div></div><p class="ex">An example, not a schedule.</p></div>'''
    nx=f'''<div class="c5"><h2>So, when’s his next feed?</h2><p class="sub">Count from the start of a feed, not the end.</p>
<div class="nx"><div class="t"><b>9 am</b><span>Starts nursing</span></div><div class="gap">{gap}{arrow}</div><div class="t"><b>{nexttime}</b><span>Next feed, maybe</span></div></div></div>'''
    rw=f'<div class="c5"><h2>{rows_title}</h2>'+''.join(row(*r) for r in rows)+'</div>'
    out=f'<div class="c5"><h2>{out_title}</h2><div class="out"><img src="../../assets/{out_img}" style="object-position:{out_pos}"><p>{out_text}</p></div></div>'
    tr='<div class="tr"><small>A LITTLE TRICK</small><h2>Get comfy. You might be here a while.</h2><div class="tg">'+tile('cup','#fdeee6','Snacks & water','Keep them nearby.')+tile('sofa','#e7effc','A comfy spot','Support your arms.')+tile('tv','#fdeef2','A show queued up','Long feeds go faster.')+'</div></div>'
    gk='<div class="gk"><small>GOOD TO KNOW</small><b>You don’t have to do it all.</b><span>Feeding is a lot right now. Let others take the diapers, burps and dinner.</span></div>'
    body=f'''<section id="P"><div class="apb"><span class="logo">ahead<i>.</i></span><span class="av"><svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:none;stroke:#302d3c;stroke-width:1.6"><path d="M7 4h10v16l-5-3.5L7 20z"/></svg></span></div>
<div class="aph"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 1 week</small></div><span></span></div>
<div class="k">NURSING</div><h1>Didn’t we just do this?</h1><p class="lead">It can feel like you’re nursing all day. You’re not imagining it.</p>{top}{nx}{rw}{out}{tr}{gk}</section>'''
    return head+css+'</head><body>'+body+'</body></html>'
d0=[0.8,10.8,17.1,26.7,36.7,43.3,48.3,53.8,66.7,80]
d1=[2,14,26.5,39,51.5,63.5,78.5,92]
open('feeding-dec11/dayn_v2.html','w').write(page(0,d0,'8–12 feeds a day','About every 2–3 hours, day and night. Sometimes even closer.','~2 hours','11 am',
 'Of course, he has other plans.',[('drop','#e6f5ec','Hungry again already?','Feed him again. Close-together feeds are part of these early weeks.'),
 ('moon','#e7effc','Fell asleep, then wants more?','Offer another feed if he shows hungry cues.'),
 ('trend','#fff3dc','Cluster feeding tonight?','Evening feeds often bunch together in the first weeks. It passes.')],
 'Can we actually leave the house?','outings/town.jpg','45% 50%','Yes! Head out after a feed. If he gets hungry, you can nurse him wherever you go.'))
open('feeding-dec11/dayn_v2_grows.html','w').write(page(1,d1,'About 7–9 feeds a day','Around every 3 hours now, and he’s getting quicker at it.','~3 hours','Noon',
 'Of course, he keeps you guessing.',[('drop','#e6f5ec','Hungry again already?','It still happens. Follow his cues and feed him.'),
 ('moon','#e7effc','Fell asleep, then wants more?','A short top-up feed can help him settle.'),
 ('trend','#fff3dc','Hungrier than usual?','Growth spurts can bring a few extra-hungry days, often at 6 weeks and 3 months.')],
 'A little more freedom.','outings/restaurant-young.jpg','50% 40%','More time for a walk, a coffee or lunch out. Wear something easy to nurse in.'))
