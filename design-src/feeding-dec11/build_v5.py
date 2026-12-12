import re
v=open('dayp_v4.html').read()
head=v.split('</head>')[0]
A='../../assets/'
CSS='''<style>
.nx{display:grid;grid-template-columns:1fr 72px 1fr;align-items:stretch;gap:6px;padding:4px 0 12px}
.nx .t{background:#fdf0f4;border-radius:14px;text-align:center;padding:12px 4px;display:flex;flex-direction:column;justify-content:center}
.nx .t b{display:block;font-size:20px;font-weight:700;color:#8f2f5a}.nx .t span{display:block;font-size:13px;color:#6d5a62;margin-top:1px}
.nx .gap{display:flex;flex-direction:column;justify-content:center;text-align:center;font-size:14px;font-weight:700;color:#2f2430}
.nx .gap svg{display:block;width:68px;height:12px;margin:3px auto 0;fill:none;stroke:#8f4a68;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.out{display:flex;gap:14px;align-items:center;padding:4px 0 16px}.out img{width:112px;height:84px;object-fit:cover;border-radius:14px;flex:none}.out p{font-size:14px;line-height:1.42;color:#5d5560}
.c5 .lkr{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1ebe8;padding:12px 0 12px;font-size:15px;font-weight:700;color:#8f2f5a}
.c5 .lkr svg{width:16px;height:16px;fill:none;stroke:#8f2f5a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.c5 p.body{font-size:14px;line-height:1.42;color:#5d5560;margin:2px 0 12px}
.tr .lkr{display:flex;justify-content:space-between;align-items:center;background:#fff;border-radius:14px;margin-top:8px;padding:12px 12px;font-size:15px;font-weight:700;color:#8f2f5a}
.tr .lkr svg{width:16px;height:16px;fill:none;stroke:#8f2f5a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.dt i{position:absolute;top:50%;transform:translate(-50%,-50%);width:13px;height:20px}
.dt i svg{width:13px;height:20px;fill:#fff;stroke:#8f4a68;stroke-width:1.5;stroke-linejoin:round}
.oz{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 6px}
.oz div{background:#faf6f3;border-radius:14px;text-align:center;padding:12px 4px 10px;position:relative}
.oz div.now{background:#fdf0f4;box-shadow:inset 0 0 0 2px #8f2f5a}
.oz small{display:block;font-size:13px;color:#6d5a62}.oz b{display:block;font-size:22px;font-weight:700;color:#8f2f5a;margin-top:2px}
.oz div:not(.now) b{color:#9a8790}
.oz em{position:absolute;top:-9px;left:50%;transform:translateX(-50%);background:#8f2f5a;color:#fff;font-style:normal;font-size:11px;font-weight:700;border-radius:10px;padding:2px 8px}
.ch{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0 12px}
.ch div{background:#faf6f3;border-radius:14px;padding:12px}
.ch b{display:block;font-size:15px;color:#2f2430;line-height:1.25}.ch span{display:block;font-size:13.5px;color:#7d6a72;margin-top:4px;line-height:1.4}
.ch svg{width:26px;height:34px;display:block;margin-bottom:6px;fill:none;stroke:#8f4a68;stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}
.h4{font-size:15.5px;font-weight:700;color:#2f2430;margin:12px 0 2px}
.hu5w{margin-top:14px;background:#fcecdf;border-radius:22px}
.hu5{display:flex;align-items:center;gap:10px;padding:14px 14px 12px 16px}.hu5>div{flex:1}
.hu5 small{font-size:11px;font-weight:800;letter-spacing:.8px;color:#a3601f}
.hu5 b{display:block;font-size:19px;color:#3c1f2e;margin:4px 0 3px;letter-spacing:-.2px}
.hu5 span{display:block;font-size:13.5px;color:#6d5a62;line-height:1.4}
.hu5 img{width:76px;height:76px;object-fit:cover;-webkit-mask-image:radial-gradient(closest-side,#000 65%,transparent);mask-image:radial-gradient(closest-side,#000 65%,transparent);flex:none}
.hub{display:flex;align-items:center;justify-content:space-between;margin:0 14px 0 16px;padding:11px 0 13px;border-top:1px solid rgba(163,96,31,.18)}
.hub b{font-size:15.5px;color:#8f2f5a;font-weight:700}.hub svg{width:16px;height:16px;fill:none;stroke:#8f2f5a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.nx.oz2 .t{padding:12px 4px 10px}.nx.oz2 .t:not(.now){background:#faf6f3}
.nx.oz2 .bt{width:26px;height:40px;margin:0 auto 4px;display:block;fill:none;stroke:#8f4a68;stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}
.nx.oz2 .t b{font-size:21px}.nx.oz2 .gap{padding-top:0}
.rw.lr{align-items:center}.rw.lr>svg{width:16px;height:16px;flex:none;fill:none;stroke:#8f2f5a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.rw.lr>div{flex:1}
</style>'''
def ic(p): return f'<svg viewBox="0 0 24 24">{p}</svg>'
I=dict(heart='<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',drop='<path d="M12 3.5s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11z"/>',moon='<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
 trend='<path d="M3.5 16.5l5-5 4 3.5 7-7.5M14.5 7.5h5v5"/>',cup='<path d="M7 7h10l-1.2 13H8.2z"/><path d="M9.5 7V4.5h5V7"/>',
 sofa='<path d="M6 11V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4"/><path d="M4 11a2 2 0 0 1 2 2v2h12v-2a2 2 0 1 1 4 0v4H2v-4a2 2 0 0 1 2-2zM5 17v3M19 17v3"/>',
 tv='<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M10 9.2v4.6l4-2.3z"/><path d="M8 20.5h8"/>',
 bottle='<path d="M10 2.5h4v3h-4zM9 5.5h6l1.5 3v11a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-11z"/><path d="M7.5 12h5M7.5 15.5h5"/>',
 station='<rect x="3" y="8" width="18" height="11" rx="2"/><path d="M3 12h18M10 12v2h4v-2M8 8V6h8v2"/>',temp='<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 10.5v6"/>',
 bag='<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',sip='<path d="M12 4.5v3M9.5 7.5h5l1 3v8a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-8z"/><path d="M15.5 4l2-1.5M17 7l2.2-.3"/>')
chev='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
arrowsvg='<svg viewBox="0 0 68 12"><path d="M2 6h62M58 1.5 64 6l-6 4.5"/></svg>'
sun='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"></circle><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"></path></svg>'
moonS='<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"></path></svg>'
bottleMini='<svg viewBox="0 0 13 20"><path d="M4.5 1h4v2.5h-4z"/><path d="M3.5 3.5h6l1.5 2.5v11.5a1.5 1.5 0 0 1-1.5 1.5h-6A1.5 1.5 0 0 1 2 17.5V6z"/></svg>'
def row(k,tint,t,l): return f'<div class="rw"><span class="ib" style="background:{tint}">{ic(I[k])}</span><div><b>{t}</b><span>{l}</span></div></div>'
def tile(k,tint,t,l): return f'<div><span class="ib" style="background:{tint}">{ic(I[k])}</span><b>{t}</b><span>{l}</span></div>'
def box(icon,t,l): return f'<div class="c1" id="c1"><span class="pi">{icon}</span><div><b>{t}</b><span>{l}</span></div></div>'
def chart(title,dots,mark='u'):
    m=''.join((f'<i style="left:{d}%">{bottleMini}</i>' if mark=='bottle' else f'<u style="left:{d}%"></u>') for d in dots)
    return f'''<div class="h3">{title}</div><div class="sm" style="margin-left:6px"><span style="left:25%">{sun}</span><span style="left:75%">{moonS}</span></div>
<div class="ac one"><div class="dt">{m}</div></div><div class="ax4" style="margin-left:6px"><span>6 am</span><span>Noon</span><span>6 pm</span><span>Midnight</span><span>6 am</span></div>'''
EX='<p class="ex">An example, not a schedule. Follow his cues.</p>'
def page(k,h1,lead,s0,s1,below):
    hdr=f'''<section id="P"><div class="apb"><span class="logo">ahead<i>.</i></span><span class="av"><svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:none;stroke:#302d3c;stroke-width:1.6"><path d="M7 4h10v16l-5-3.5L7 20z"/></svg></span></div>
<div class="aph"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 1 week</small></div><span></span></div>
<div class="k">{k}</div><h1>{h1}</h1><p class="lead">{lead}</p>'''
    top=f'<div class="top"><div class="sw3"><button class="on" onclick="T(0)">These first weeks</button><button onclick="T(1)">As he grows</button></div><div class="stk"><div class="st0">{s0}</div><div class="st1 off">{s1}</div></div></div>'
    return head+CSS+'</head><body>'+hdr+top+below+'</section></body></html>'
P=lambda hs:[round(h/24*100,1) for h in hs]
clock='<svg viewBox="1 1 22 22"><circle cx="12" cy="12.5" r="8"/><path d="M12 8.5v4l2.8 1.8M9.5 2.8h5"/></svg>'
bigbottle='<svg viewBox="1.5 1 21 22"><path d="M10 2.5h4v2.6h-4z"/><path d="M8.6 5.1h6.8"/><path d="M9.4 5.1h5.2l1.4 3v11.4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8.1z"/><path d="M8 12h4.5M8 15.5h4.5"/></svg>'
# ---------- NURSING ----------
def nxp(gap,t): return f'<div class="fp"><h2>So, when’s his next feed?</h2><p class="sub">Count from the start of a feed, not the end.</p><div class="nx"><div class="t"><b>9 am</b><span>Starts nursing</span></div><div class="gap">{gap}{arrowsvg}</div><div class="t"><b>{t}</b><span>Next feed, maybe</span></div></div></div>'
n0=chart('Milk, around the clock.',[0.8,10.8,17.1,26.7,36.7,43.3,48.3,53.8,66.7,80])+box(clock,'8–12 feeds a day','About every 2–3 hours, day and night. Sometimes even closer.')+'<p class="ex">An example, not a schedule.</p>'+nxp('~2 hours','11 am')
n1=chart('Milk, around the clock.',[2,14,26.5,39,51.5,63.5,78.5,92])+box(clock,'About 7–9 feeds a day','Around every 3 hours now, and he’s getting quicker at it.')+'<p class="ex">An example, not a schedule.</p>'+nxp('~3 hours','Noon')
nbelow=(f'<div class="c5"><h2>That’s a lot of nursing.</h2><div class="rw lr"><span class="ib" style="background:#fdeef2">{ic(I["heart"])}</span><div><b>Making nursing more comfortable</b><span>Some tenderness at first is common. You shouldn’t have to grit your teeth every feed.</span></div>{chev}</div></div>'
 '<div class="c5"><h2>Of course, he has other plans.</h2>'+row('drop','#e6f5ec','Hungry again already?','Feed him again. Close-together feeds are part of these early weeks.')
 +row('moon','#e7effc','Fell asleep, then wants more?','Offer another feed if he shows hungry cues.')
 +row('trend','#fff3dc','Hungrier than usual?','Growth spurts can bring a few extra-hungry days, often at 6 weeks and 3 months.')+'</div>'
 f'<div class="c5"><h2>Can we actually leave the house?</h2><div class="out"><img src="{A}outings/town.jpg" style="object-position:45% 50%"><p>Yes! Head out after a feed. If he gets hungry, you can nurse him wherever you go.</p></div></div>'
 '<div class="tr"><small>A LITTLE TRICK</small><h2>Get comfy. You might be here a while.</h2><div class="tg">'+tile('cup','#fdeee6','Snacks & water','Keep them nearby.')+tile('sofa','#e7effc','A comfy spot','Support your arms.')+tile('tv','#fdeef2','A show queued up','Long feeds go faster.')+'</div></div>'
 '<div class="gk"><small>GOOD TO KNOW</small><b>You don’t have to do it all.</b><span>Feeding is a lot right now. Let others take the diapers, burps and dinner.</span></div>')
open('dayn_v4.html','w').write(page('NURSING','Didn’t we just do this?','It can feel like you’re nursing all day. You’re not imagining it.',n0,n1,nbelow))
# ---------- FORMULA ----------

def btl(level):
    h=34*level; y=40-h
    return f'<svg class="bt" viewBox="0 0 30 46"><path d="M11 2h8v5h-8z"/><clipPath id="c{int(level*100)}"><path d="M9 7h12l4 5v28a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V12z"/></clipPath><rect x="4" y="{y+4:.1f}" width="22" height="{h:.1f}" fill="#f3c9d8" stroke="none" clip-path="url(#c{int(level*100)})"/><path d="M9 7h12l4 5v28a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V12z"/><path d="M5 18h5M5 25h5M5 32h5"/></svg>'
def ozp(a,b):
    t=lambda lab,oz,lv,cls: f'<div class="t{cls}">{btl(lv)}<b>{oz}</b><span>{lab}</span></div>'
    return f'<div class="fp"><h2>So, how much goes in the bottle?</h2><p class="sub">A starting point for each feed.</p><div class="nx oz2">{t(*a," now")}<div class="gap">{arrowsvg}</div>{t(*b,"")}</div></div>'
f0=chart('Little and often.',P([1,3.4,5.6,8,10.6,13.2,16,19,21.8]),'bottle')+box(bigbottle,'8–12 feeds a day','Often every 2–3 hours, or sooner.')+EX+ozp(('First days','1–2 oz',.22),('By 1 month','3–4 oz',.5))
f1=chart('Bigger bottles, longer gaps.',P([1,4.6,8.4,12.6,16.8,20.8]),'bottle')+box(bigbottle,'Every 3–4 hours','He may drink more at each feed.')+EX+ozp(('By 1 month','3–4 oz',.5),('By 2 months','4–5 oz',.68))
bfull='<svg viewBox="0 0 26 34"><path d="M10 2h6v4h-6z"/><path d="M8 6h10l3 4v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V10z"/><path d="M5 12h16v17a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#f3c9d8" stroke="none"/><path d="M8 6h10l3 4v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V10z"/></svg>'
bempty='<svg viewBox="0 0 26 34"><path d="M10 2h6v4h-6z"/><path d="M8 6h10l3 4v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V10z"/></svg>'
blow='<svg viewBox="0 0 26 34"><path d="M10 2h6v4h-6z"/><path d="M5 21h16v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#f3c9d8" stroke="none"/><path d="M8 6h10l3 4v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V10z"/></svg>'
fbelow=('<div class="c5"><h2>Time to make a change?</h2>'
 ''
 f'<div class="ch"><div>{bempty}<b>Finishes it and still hungry?</b><span>Offer a little more. If it keeps happening, make bigger bottles.</span></div><div>{blow}<b>Often leaves milk?</b><span>Try a smaller bottle. You can always offer more.</span></div></div>'
 +row('sip','#e7effc','Snacking?','Sips every hour? He may want comfort. Try a cuddle, then a full bottle when he’s hungry.')
 +f'<div class="lkr">How much milk at his age?{chev}</div></div>'
 '<div class="c5"><h2>Of course, he has other plans.</h2>'+row('drop','#e6f5ec','Hungry sooner than expected?','Feed him. No need to wait for the clock.')+row('bottle','#fff3dc','Half the bottle left?','Let him stop. Toss what’s left within an hour of starting.')+'</div>'
 '<div class="tr"><small>A LITTLE TRICK</small><h2>Make the next bottle easier.</h2><div class="tg">'+tile('station','#fdeee6','Set up a station','All in one spot.')+tile('temp','#e7effc','Skip the warmer','Room temp is fine.')+tile('bag','#fdeef2','Heading out?','Pack ready-to-feed formula.')+f'</div><div class="lkr">Making and storing formula safely{chev}</div></div>'
 '<div class="gk"><small>GOOD TO KNOW</small><b>Someone else can take a turn.</b><span>Let them take the next bottle while you rest.</span></div>')
open('dayf_v5.html','w').write(page('FORMULA','Another bottle already?!','Little bottles, all around the clock.',f0,f1,fbelow))

# ---------- FORMULA v6 (design pass) ----------
def mini(level,scale):
    w,h=13*scale,20*scale; fy=6+12.5*(1-level)
    return f'<i style="width:{w:.1f}px;height:{h:.1f}px"><svg viewBox="0 0 13 20" style="width:{w:.1f}px;height:{h:.1f}px"><path d="M4.5 1h4v2.5h-4z"/><path d="M3.5 3.5h6l1.5 2.5v11.5a1.5 1.5 0 0 1-1.5 1.5h-6A1.5 1.5 0 0 1 2 17.5V6z"/><path d="M2.6 {fy:.1f}h7.8v11.4a1 1 0 0 1-1 1H3.6a1 1 0 0 1-1-1z" fill="#c97a9c" stroke="none"/></svg></i>'
def chart2(title,dots,level,scale):
    m=''.join(f'<span class="bm" style="left:{d}%">{mini(level,scale)}</span>' for d in dots)
    return f'''<div class="h3">{title}</div><div class="sm" style="margin-left:6px"><span style="left:25%">{sun}</span><span style="left:75%">{moonS}</span></div>
<div class="ac one"><div class="dt tall">{m}</div></div><div class="ax4" style="margin-left:6px"><span>6 am</span><span>Noon</span><span>6 pm</span><span>Midnight</span><span>6 am</span></div>'''
def stats(a,b): return f'<div class="st2"><div><small>How often</small><b>{a[0]}</b><span>{a[1]}</span></div><div><small>How much</small><b>{b[0]}</b><span>{b[1]}</span></div></div>'
g0=chart2('Little and often.',P([1,3.4,5.6,8,10.6,13.2,16,19,21.8]),.4,1)+stats(('Every 2–3 hrs','8–12 bottles a day'),('1–2 oz','in the first days'))+'<p class="ex">An example, not a schedule. Follow his cues.</p>'
g1=chart2('Bigger bottles, longer gaps.',P([1,4.6,8.4,12.6,16.8,20.8]),.8,1.3)+stats(('Every 3–4 hrs','6–8 bottles a day'),('4–5 oz','by about 2 months'))+'<p class="ex">An example, not a schedule. Follow his cues.</p>'
def big(level):
    fy=12+30*(1-level)
    return f'<svg class="bb" viewBox="0 0 40 60"><path d="M15 2h10v7H15z"/><path d="M12 9h16l5 7v37a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5V16z"/>'+(f'<path d="M8 {fy:.1f}h24v{53-fy:.1f}a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#f3c9d8" stroke="none"/><path d="M12 9h16l5 7v37a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5V16z"/>' if level>0 else '')+'<path d="M7 24h5M7 33h5M7 42h5"/></svg>'
gbelow=('<div class="c5"><h2>Is it the right size bottle?</h2><p class="sub">His bottle tells you when it’s time for a change.</p>'
 f'<div class="cmp"><div><span class="dot"></span>{big(0)}<b>Still hungry?</b><span>Add a bit more next time.</span></div><div><span class="dot"></span>{big(.35)}<b>Leaving some?</b><span>Go smaller. Toss leftovers within an hour.</span></div></div>'
 f'<div class="lkr">How much milk at his age?{chev}</div></div>'
 '<div class="c5"><h2>Of course, he has other plans.</h2>'+row('drop','#e6f5ec','Hungry sooner than expected?','Feed him. No need to wait for the clock.')
 +row('sip','#e7effc','Sipping every hour?','He may want comfort, not milk. Try a cuddle, then a full bottle when he’s hungry.')
 +row('trend','#fff3dc','Hungrier than usual?','Growth spurts can bring a few extra-hungry days, often at 6 weeks and 3 months.')+'</div>'
 '<div class="tr"><small>A LITTLE TRICK</small><h2>Make the next bottle easier.</h2><div class="tg">'+tile('station','#fdeee6','A bottle station','All in one spot.')+tile('temp','#e7effc','Skip the warmer','No need to heat it.')+tile('bag','#fdeef2','Heading out?','Pack premixed formula.')+f'</div><div class="lkr">Making and storing formula safely{chev}</div></div>'
 '<div class="gk"><small>GOOD TO KNOW</small><b>Someone else can take a turn.</b><span>Let them take the next bottle while you rest.</span></div>')
css2='''<style>
.dt.tall{height:40px;border-radius:20px}
.dt .bm{position:absolute;top:50%;transform:translate(-50%,-50%);display:block}
.dt .bm i{display:block}.dt .bm svg{display:block;fill:#fff;stroke:#8f4a68;stroke-width:1.3;stroke-linejoin:round}
.st2{display:grid;grid-template-columns:1fr 1fr;margin:14px 6px 0;background:rgba(255,255,255,.85);border-radius:16px;padding:12px 0}
.st2 div{text-align:center;padding:0 8px}.st2 div+div{border-left:1px solid #f1d6dd}
.st2 small{display:block;font-size:12.5px;font-weight:700;color:#9b4766}
.st2 b{display:block;font-size:22px;font-weight:700;color:#8f2f5a;letter-spacing:-.3px;margin-top:2px}
.st2 span{display:block;font-size:13px;color:#6d5a62;margin-top:1px;line-height:1.3}
.cmp{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:4px 0 14px}
.cmp>div{background:#fdf0f4;border-radius:16px;padding:14px 8px 14px;text-align:center;position:relative}
.cmp .bb{width:34px;height:52px;display:block;margin:2px auto 8px;fill:none;stroke:#8f4a68;stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round}
.cmp b{display:block;font-size:15px;color:#2f2430;line-height:1.25}.cmp>div>span{display:block;font-size:13.5px;color:#7d6a72;margin-top:3px;line-height:1.35}
.cmp .dot{display:none}
</style>'''
html=page('FORMULA','Another bottle already?!','Little bottles, all around the clock.',g0,g1,gbelow).replace('</head>',css2+'</head>',1)
open('dayf_v6.html','w').write(html)
