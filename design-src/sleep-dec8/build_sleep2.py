# Sleep main pages v2: built around the parent's journey, not the Feeding template.
exec(open('build_sleep.py').read())
head2=head+'''<style>
.jy{background:#fff;border-radius:16px;padding:10px 10px 6px}
.jy svg{width:100%;display:block}
.cap{display:flex;gap:12px;align-items:center;background:rgba(255,255,255,.78);border-radius:16px;padding:11px 13px;margin-top:10px}.cap b{display:block;font-size:15px;color:#25304a}.cap span{display:block;font-size:13px;color:#5f6577;margin-top:2px;line-height:1.35}
.c5 .rw:last-child{border-bottom:0}
.rw span{display:block;font-size:13px;color:#64708a;margin-top:1px;line-height:1.35}
.fy{background:#fcecdf;border-radius:22px;padding:14px 16px;margin-top:12px;display:flex;gap:10px;align-items:center}.fy>div{flex:1}.fy small{font-size:11px;font-weight:800;letter-spacing:.8px;color:#a3601f}.fy b{display:block;font-size:19px;color:#25304a;margin:4px 0 2px}.fy span{font-size:13.5px;color:#6d5a62}
.fy img{width:64px;height:64px}
</style>'''
import math
def journey(now, label):
    # illustrative "longest sleep" over the first year; months 0-12
    pts=[(0,.12),(1.2,.14),(2,.24),(3,.48),(3.6,.58),(4.1,.40),(4.8,.44),(5.8,.66),(7.2,.76),(8.4,.78),(9.1,.58),(9.9,.60),(11,.80),(12,.86)]
    W,H=330,140; L,R,T,B=8,322,22,114
    X=lambda m:L+m*(R-L)/12; Y=lambda v:B-v*(B-T)
    P=[(X(m),Y(v)) for m,v in pts]
    def path(P):
        d=f'M{P[0][0]:.1f},{P[0][1]:.1f}'
        for i in range(len(P)-1):
            p0=P[max(i-1,0)];p1=P[i];p2=P[i+1];p3=P[min(i+2,len(P)-1)]
            c1=(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6);c2=(p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6)
            d+=f' C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}'
        return d
    # value at now (linear interp of points is close enough for the dot)
    for (m0,v0),(m1,v1) in zip(pts,pts[1:]):
        if m0<=now<=m1: vn=v0+(v1-v0)*(now-m0)/(m1-m0)
    d=path(P); xn=X(now)
    s=f'<svg viewBox="0 0 {W} {H}"><defs><clipPath id="past"><rect x="0" y="0" width="{xn:.1f}" height="{H}"/></clipPath><clipPath id="fut"><rect x="{xn:.1f}" y="0" width="{W}" height="{H}"/></clipPath></defs>'
    s+=f'<path d="{d} L{R},{B} L{L},{B}Z" fill="#e3ebfa" clip-path="url(#past)"/>'
    s+=f'<line x1="{L}" y1="{B}" x2="{R}" y2="{B}" stroke="#dfe5f0"/>'
    s+=f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round" clip-path="url(#past)"/>'
    s+=f'<path d="{d}" fill="none" stroke="#9fb3d6" stroke-width="2.4" stroke-dasharray="1 6" stroke-linecap="round" clip-path="url(#fut)"/>'
    for m,v,t in [(4.1,.40,'4-month bump'),(9.1,.58,'Separation bump')]:
        if abs(m-now)<1: continue
        s+=f'<text x="{X(m):.1f}" y="{Y(v)+16:.1f}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8a97b0" font-family="inherit">{t}</text>'
    s+=f'<circle cx="{xn:.1f}" cy="{Y(vn):.1f}" r="9" fill="{INK}" opacity=".18"/><circle cx="{xn:.1f}" cy="{Y(vn):.1f}" r="5.5" fill="{INK}" stroke="#fff" stroke-width="2"/>'
    tx=min(max(xn,30),300)
    s+=f'<g><rect x="{tx-30:.1f}" y="{Y(vn)-31:.1f}" width="60" height="19" rx="9.5" fill="{INK}"/><text x="{tx:.1f}" y="{Y(vn)-18:.1f}" text-anchor="middle" font-size="11" font-weight="750" fill="#fff" font-family="inherit">{label}</text></g>'
    for m,t in [(0,'Birth'),(2,'2 mo'),(4,'4 mo'),(6,'6 mo'),(9,'9 mo'),(12,'1 yr')]:
        s+=f'<text x="{X(m):.1f}" y="{B+16}" text-anchor="{"start" if m==0 else "end" if m==12 else "middle"}" font-size="11" fill="#7a8399" font-family="inherit">{t}</text>'
    s+='</svg>'
    return ('<div class="jy"><div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:750;color:#4f6a94;padding:0 2px 2px"><span>His longest sleep</span><span style="font-weight:600;color:#8a93a8">Every baby’s line is different</span></div>'+s+'</div>')

def top(now,label,capb,caps,capic,link,linkic):
    return ('<div class="band" style="padding:12px 12px 14px">'+journey(now,label)
            +f'<div class="cap">{ic(capic)}<div><b>{capb}</b><span>{caps}</span></div></div></div>'
            +f'<div class="lk9"><a>{ic(linkic)}{link}<span style="flex:1"></span>{CV}</a></div>')
def card(title,sub,inner):
    return f'<div class="c5"><div class="hd5"><div><b>{title}</b><small>{sub}</small></div></div>{inner}</div>'
def photos(items): return '<div class="ph3">'+''.join(f'<figure><img src="{S}{p}"><figcaption><b>{b}</b><span>{l}</span></figcaption></figure>' for p,b,l in items)+'</div>'
def rws(items):
    t=['#e6edfb','#fdeedd','#e6f5ec']
    return '<div style="margin-top:6px">'+''.join(f'<div class="rw"><span class="ib" style="background:{t[i%3]}">{ic(p)}</span><div><b>{b}</b><span>{s}</span></div>{CVg}</div>' for i,(p,b,s) in enumerate(items))+'</div>'
def foryou(k,b,s,img): return f'<div class="fy"><div><small>{k}</small><b>{b}</b><span>{s}</span></div><img src="assets/sleep_new/{img}" style="transform:scale(1.2)">{CVg}</div>'
def page2(fn,age,pills,kick,h1,lead,topcard,body,nxt):
    tabs=''.join(f'<span class="on">{p}</span>' if p==pills[1] else f'<span>{p}</span>' for p in pills[0])
    html=(f'<body><div><section class="ph" id="P"><div class="top3"><span class="logo">ahead<i>.</i></span><span class="chip3">{ic("<circle cx=\'12\' cy=\'8\' r=\'3.5\'/><path d=\'M5 20c0-3.5 3-6 7-6s7 2.5 7 6\'/>",SOFT)}Leo · {age}</span></div>'
      f'<div class="pl3">{tabs}</div>'
      f'<div class="tp6 tm"><div class="tt"><div class="tx"><div class="k">SLEEP · {kick}</div><h1>{h1}</h1><p>{lead}</p></div></div>{topcard}</div>'
      +body+f'<div class="nx5"><div><small>{nxt[0]}</small><b>{nxt[1]}</b></div>{CVg}</div><p class="nf5">Ages are typical. Every baby moves at their own pace.</p></section></div></body></html>')
    open(fn,'w').write(head2+html)
SWAP='<path d="M7 7h11l-3-3M17 17H6l3 3"/>'
EYE='<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/>'
SOUND='<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6"/>'
DOWN='<path d="M12 4v12M6 11l6 6 6-6M5 20h14"/>'
PAUSE='<circle cx="12" cy="12" r="8.5"/><path d="M10 9v6M14 9v6"/>'
CRIB='<path d="M4 5v15M20 5v15M4 9h16M4 17h16M8 9v8M12 9v8M16 9v8"/>'
HAND='<path d="M7 11V6.5a1.5 1.5 0 0 1 3 0V11M10 10V5a1.5 1.5 0 0 1 3 0v6M13 10.5V6.5a1.5 1.5 0 0 1 3 0V13M16 11a1.5 1.5 0 0 1 3 0v3a7 7 0 0 1-7 7h-.5A6.5 6.5 0 0 1 6 18l-2.5-4a1.5 1.5 0 0 1 2.5-1.6L7 14"/>'

# 1. NEWBORN: running on adrenaline
page2('sleep2_nb.html','3 weeks',(['Newborn','Longer nights','Three naps'],'Newborn'),'NEWBORN',
 'Running on<br>adrenaline.','He sleeps a lot, just never for long.',
 top(0.7,'Leo now','Longer stretches come later.','By 6–8 weeks, most babies start sleeping more at night and less by day.',MOON,'What’s normal in these first weeks',SUN),
 card('Get this one thing right.','Every nap, every night.',photos([('back.jpg','On his back','Every time'),('bare-crib.jpg','Nothing else in','Just a fitted sheet'),('room.jpg','In your room','His own bed')]))
 +card('Getting through the nights.','Survival mode is allowed.',rws([
   (SWAP,'Sleep in shifts','Take turns getting one long stretch.'),
   (SOUND,'Grunts and squeaks?','Noisy sleep is normal. Look before you pick him up.'),
   (HEART,'Only sleeps on you?','Lots of newborns do. Move him to his bed before you doze off.')]))
 +foryou('FOR YOU','The fog is real.','Feeling low for more than 2 weeks? Tell your doctor.','hu-moon.svg'),
 ('Coming up · around 6–8 weeks','A longer stretch at night'))

# 2. LONGER NIGHTS: zombie mode, then relief
page2('sleep2_ln.html','2 months',(['Newborn','Longer nights','Three naps'],'Longer nights'),'LONGER NIGHTS',
 'Running<br>on empty.','The adrenaline wore off. The wake-ups didn’t.',
 top(2,'Leo now','Nights are getting longer.','A 5–6 hour stretch counts as sleeping through the night.',MOON,'What’s normal at this age',SUN),
 card('Help his body clock along.','Small things, done most days.',rws([
   (SUN,'Keep days bright','Daylight and chatter by day. Dim and quiet at night.'),
   (EYE,'Catch the yawn','Start winding down before he’s overtired.'),
   (DOWN,'Put him down drowsy','Sleepy but awake, so he learns to drift off in bed.')]))
 +foryou('COMING UP · AROUND 4 MONTHS','Just as it gets easier…','His sleep is maturing, so he may wake more for a few weeks.','hu-sack.svg')
 +card('Before the bump.','Two things to sort out now.',rws([
   (WRAP,'Stop swaddling at the first roll','Switch to a sleep sack, arms out.'),
   (MOON,'Start a short bedtime routine','Same few steps, same order, every night.')])),
 ('Coming up · around 5 months','Three naps'))

# 3. THREE NAPS: finally some sleep, now stretch it
page2('sleep2_tn.html','6 months',(['Longer nights','Three naps','Two naps'],'Three naps'),'THREE NAPS',
 'Finally, some<br>real sleep.','Now the job is making it last.',
 top(6,'Leo now','Three naps and a longer night.','Nap times shift a little. Follow his cues.',CLOCK,'A day with three naps',SUN),
 card('Help him stretch it.','The same steps, every night.',photos([('pajamas.jpg','Pajamas','Lights down'),('feed.jpg','A feed','Then teeth'),('book.jpg','A book','Then into bed')])
   +rws([(DOWN,'Let him fall asleep in bed','So waking at 2 am feels familiar.'),
         (PAUSE,'Pause before you go in','Give him a minute. He may settle himself.'),
         (CRIB,'Thinking about sleep training?','Only if it feels right for your family.')]))
 +foryou('GOOD TO KNOW','Bumps happen.','Teeth or a cold can throw it off. Then, back to the routine.','hu-crib.svg'),
 ('Coming up · around 7 months','Two naps'))

# 4. TWO NAPS: the regression just as he figured it out
page2('sleep2_two.html','9 months',(['Three naps','Two naps','One nap'],'Two naps'),'TWO NAPS',
 'Wait, he was<br>sleeping so well!','New skills and missing you can wake him again.',
 top(9.15,'Leo now','It’s a bump, not a step back.','Keep the same routine. His good sleep comes back.',HEART,'Why he’s waking again',MOON),
 card('What’s waking him up.','And what helps, for each one.',photos([('standing.jpg','Standing up','Practice by day'),('goodbye.jpg','Missing you','Short goodbyes'),('nightwake.jpg','Up at night','Pause first')])
   +rws([(SHIELD,'Lower his crib mattress','Before he pulls to stand.'),
         (CLOCK,'Ready for two naps?','Signs it’s time to drop the catnap.')]))
 +foryou('FOR YOU','This isn’t on you.','Every family hits these bumps. Same routine, and it settles.','hu-door.svg'),
 ('Coming up · 13–18 months','One nap'))
