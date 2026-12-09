# Sleep v4: Yarden's brief, "the little freedoms you gain". Five stages + The first year of sleep.
exec(open('build_sleep3.py').read())
head4=head3+'''<style>
.tb{display:grid;gap:6px;margin:12px 0 0}.tb span{text-align:center;padding:9px 0;border-radius:12px;background:rgba(255,255,255,.55);font-size:14px;font-weight:700;color:#25304a}.tb .on{background:#3d5a86;color:#fff}
.alm{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:12px}.alm span{height:46px;border-radius:12px;display:grid;place-items:center;background:#fff}.alm span.n{background:#c9d8f2}
.alm svg{width:22px;height:22px;fill:none;stroke:#3d5a86;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.nt{background:#2f4569;border-radius:18px;padding:14px 14px 16px;margin-top:12px;color:#fff;text-align:center}
.nt .bars{display:flex;gap:6px;margin:12px 0 10px}.nt .bars i{height:18px;border-radius:9px;background:#5f7aa6;flex:1}.nt .bars i.on{background:#cfdcf5;flex:2.4}
.nt b{display:block;font-size:34px;letter-spacing:-.01em}.nt span{display:block;font-size:13.5px;color:#cfd9ec;margin-top:2px}
.rt{display:flex;align-items:flex-start;gap:4px;margin-top:12px}.rt>div{flex:1;text-align:center}.rt i{display:grid;place-items:center;height:48px;border-radius:14px;background:#edf2fb}.rt svg.ri{width:24px;height:24px;fill:none;stroke:#3d5a86;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.rt small{display:block;font-size:13px;font-weight:650;color:#25304a;margin-top:6px}.rt .ar{flex:none;align-self:center;margin-top:-18px;color:#9aa8c2}
.wv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.wv>div{background:#fff;border-radius:14px;padding:10px 10px 8px;text-align:center}.wv b{font-size:14px;color:#25304a}.wv svg{width:100%;height:44px;display:block;margin-top:6px}
.tl3{display:flex;align-items:center;gap:6px;margin-top:14px}.tl3 em{flex:1;font-style:normal;text-align:center;font-size:13px;font-weight:750;color:#3d5a86;background:#cfdcf5;border-radius:8px;padding:6px 0}
.tl3 svg{width:26px;height:26px;flex:none;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.nb3{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;margin-top:12px}.nb3 small{display:block;text-align:center;font-size:13px;font-weight:750;color:#25304a;margin-bottom:6px}.nb3 .bk{display:flex;gap:4px}.nb3 .bk i{flex:1;height:16px;border-radius:6px;background:#9fb8df}
.fy1{display:flex;gap:12px;align-items:center;background:#fff;border-radius:22px;padding:14px 16px;margin-top:12px;box-shadow:0 1px 2px rgba(40,60,100,.04),0 4px 14px rgba(40,60,100,.05)}.fy1>div{flex:1}.fy1 b{display:block;font-size:16px;color:#25304a}.fy1 span{font-size:13.5px;color:#64708a}
.nt2{font-size:12.5px;color:#7a8399;text-align:center;margin:10px 0 0}
.ph2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.ph2 figure{margin:0}.ph2 img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px;display:block}.ph2 figcaption{text-align:center;margin-top:6px}.ph2 b{display:block;font-size:14px;color:#25304a}.ph2 span{display:block;font-size:12.5px;color:#7a8399;line-height:1.3}
</style>'''
def svgi(p,cls='ri'): return f'<svg class="{cls}" viewBox="0 0 24 24">{p}</svg>'
ALARM='<circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 1.5M5 4 2.5 6.5M19 4l2.5 2.5"/>'
SHIRT='<path d="M8 4l-5 3 2 4 2-1v10h10V10l2 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 5.5 8 4z"/>'
NOTE='<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2.2"/><circle cx="17" cy="16" r="2.2"/>'
BED='<path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.8"/>'
ROLL='<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4"/>'
NEXT='<path d="M5 12h14M13 6l6 6-6 6"/>'
STAND='<circle cx="12" cy="5" r="2"/><path d="M12 8v7M9 21l3-6 3 6M8 11h8"/>'
BOLT='<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>'

def art4(obj,sun=False):
    disc=('<circle cx="88" cy="34" r="13" fill="#f6cf6a"/><g stroke="#f2c14e" stroke-width="2.4" stroke-linecap="round"><path d="M88 12v5M88 51v5M66 34h5M105 34h5M73 19l3.5 3.5M100 46l3.5 3.5M73 49l3.5-3.5M100 22l3.5-3.5"/></g>' if sun else
          '<circle cx="88" cy="36" r="19" fill="#f6d98a"/><circle cx="96" cy="30" r="16" fill="#e6edfb"/>')
    return ('<svg class="sn" viewBox="0 0 120 110"><ellipse cx="100" cy="12" rx="14" ry="4.5" fill="#fff" opacity=".85"/>'+disc+
            '<g fill="#9fb8df"><path d="M30 18l1.6 3.4 3.4 1.6-3.4 1.6L30 28l-1.6-3.4L25 23l3.4-1.6z"/><circle cx="112" cy="62" r="1.8"/><circle cx="20" cy="52" r="1.6"/></g>'
            f'<g fill="none" stroke="#4f6a94" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">{obj}</g></svg>')
BASS2='<path d="M30 60h60c0 12-10 20-30 20S30 72 30 60z"/><path d="M30 60c2-12 14-18 26-18"/><path d="M60 80v10M46 100l14-10 14 10"/>'
WAVES='<path d="M24 70c6-10 12-10 18 0s12 10 18 0 12-10 18 0 12 10 18 0"/><path d="M24 90c4-7 8-7 12 0s8 7 12 0 8-7 12 0 8 7 12 0 8 7 12 0 8 7 12 0"/>'
STROLL='<path d="M30 58h44c0 14-10 22-22 22s-22-8-22-22z"/><path d="M74 58c0-14-10-22-22-22v22"/><path d="M74 58l10-14h8"/><circle cx="38" cy="92" r="6"/><circle cx="66" cy="92" r="6"/>'

def top4(kick,h1,lead,artsvg,band,links=()):
    sm='<svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:#3d5a86;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;flex:none"><path d="M9 6l6 6-6 6"/></svg>'
    lk='<span style="height:1px;background:#c9d6ee"></span>'.join(f'<a style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:700;color:#3d5a86">{ic(i)}{t}<span style="flex:1"></span>{sm}</a>' for i,t in links)
    return (f'<div class="tp6 tm"><div class="tt"><div class="tx"><div class="k">SLEEP · {kick}</div><h1>{h1}</h1><p>{lead}</p></div>{artsvg}</div>'
            f'<div class="band">{band}</div>'+(f'<div style="padding:12px 14px 14px;display:flex;flex-direction:column;gap:11px">{lk}</div>' if links else '<div style="height:6px"></div>')+'</div>')
def tabs(items,on): return f'<div class="tb" style="grid-template-columns:repeat({len(items)},1fr)">'+''.join(f'<span class="{"on" if k==on else ""}">{t}</span>' for k,t in enumerate(items))+'</div>'
def ans(b,s): return f'<div class="hw7"><div><b>{b}</b><span>{s}</span></div></div>'
def nums(t,sub,tiles,foot):
    tl=''.join(f'<div><b>{a}</b><span>{b}</span></div>' for a,b in tiles)
    return f'<div class="c5"><div class="hd5"><div><b>{t}</b>{f"<small>{sub}</small>" if sub else ""}</div>{CVg}</div><div class="gsx" style="margin-top:12px">{tl}</div><p class="nt2">{foot}</p></div>'
def hard(sub): return f'<div class="pr"><span class="ib" style="background:#dde7fa">{ic(HEART)}</span><div><b>Not every night goes to plan.</b><span>{sub}</span></div>{CVg}</div>'
def skill2(t,sub,ph,hd=''):
    f=''.join(f'<figure><img src="{S}{p}"><figcaption><b>{b}</b><span>{l}</span></figcaption></figure>' for p,b,l in ph)
    return f'<div class="c5"><div class="hd5"><div><b>{t}</b><small>{sub}</small></div>{CVg}</div><div class="ph2">{f}</div>{hd}</div>'
def onerow(p,b,s,tint='#e6edfb'): return f'<div class="c5" style="padding:4px 14px">{rws([(p,b,s)])}</div>'.replace('#e6edfb',tint,1)
def rowscard(rows,hd=''): return f'<div class="c5" style="padding:4px 14px'+(';padding-bottom:14px' if hd else '')+f'">{rws(rows)}{hd}</div>'
def fyr(nxt): return f'<div class="fy1"><span class="ib" style="background:#e6edfb">{ic(BOOK)}</span><div><b>The first year of sleep</b><span>{nxt}</span></div>{CVg}</div>'
def page4(fn,age,pills,on,top,body):
    t=''.join(f'<span class="on">{p}</span>' if p==on else f'<span>{p}</span>' for p in pills)
    html=(f'<body><div><section class="ph" id="P"><div class="top3"><span class="logo">ahead<i>.</i></span><span class="chip3">{ic("<circle cx=\'12\' cy=\'8\' r=\'3.5\'/><path d=\'M5 20c0-3.5 3-6 7-6s7 2.5 7 6\'/>",SOFT)}Leo · {age}</span></div>'
      f'<div class="pl3">{t}</div>'+top+body+'<p class="nf5">Ages are typical. Every baby moves at their own pace.</p></section></div></body></html>')
    open(fn,'w').write(head4+html)

# ---------- 1. NEWBORN: "I won't always have to set an alarm to feed him."
alm='<div class="alm">'+''.join(f'<span class="n">{svgi(MOON)}</span>' if k%2==0 else f'<span>{svgi(ALARM)}</span>' for k in range(5))+'</div>'
page4('sleep4_nb.html','3 weeks',['Newborn','Longer nights','Changing'],'Newborn',
 top4('NEWBORN','You follow<br>his lead.','Lots of little sleeps, lots of little feeds. Day or night, it’s all the same to him.',art4(BASS2),
   '<h3 class="bq">When can you ditch the alarm?</h3>'+tabs(['First weeks','After the doctor’s okay'],0)+alm
   +ans('For now, you wake him.','Until he’s back to birth weight and gaining well, wake him if he sleeps more than 4 hours.'),
   [(CLOCK,'When can I let him sleep longer?'),(SUN,'A day of newborn sleep')]),
 nums('No bedtime just yet.','',[('1–3 hrs','Sleep stretches'),('45–60 min','Awake at a time'),('14–17 hrs','Total in a day')],'Typical at this stage, not a target.')
 +skill('Now, to get him back to sleep.','A few tricks for the middle of the night.',[('cry-shush.jpg','Settling','Calm and soothe'),('bassinetnap.jpg','The transfer','Down drowsy'),('hero-0.jpg','Active sleep','Twitchy is normal')],
        ('Not every night goes to plan.','Only naps on you, or seems unwell?'))
 +rowscard([(MOON,'Fussy every evening?','Common, and it peaks around 6–8 weeks.'),(HEART,'You need sleep, too.','Take turns if you can. You don’t both need to be up.'),(SHIELD,'Safe sleep, every sleep.','On his back, on a firm, flat surface, with nothing else in.')])
 +heads('COMING UP · LONGER NIGHTS','Day and night start to feel different.','A little more sleep for you, too.','hu-moon.svg')
 +fyr('Next: Longer nights'))

# ---------- 2. LONGER NIGHTS: "I might finally get several hours of uninterrupted sleep."
night=('<div class="nt"><div style="display:flex;justify-content:space-between">'+svgi(MOON,'ri" style="stroke:#e9eefb;width:22px;height:22px;fill:none;stroke-width:1.9')+svgi(SUN,'ri" style="stroke:#f6cf6a;width:22px;height:22px;fill:none;stroke-width:1.9')+'</div>'
       '<div class="bars"><i></i><i class="on"></i><i></i></div><b>4–5 hrs</b><span>Some babies manage this much in one go by around 3 months.</span></div>')
page4('sleep4_ln.html','2 months',['Newborn','Longer nights','Changing'],'Longer nights',
 top4('LONGER NIGHTS','Day and night start<br>to feel different.','His longest stretch now comes at night. More sleep for you, too.',art4(ZZZ),
   '<h3 class="bq">How long might he sleep?</h3>'+tabs(['First weeks','2–3 months','3–6 months'],1)+night
   +ans('That first longer stretch.','A possible stretch, not a target. He may still wake a few times to feed.')+'<p class="nt2" style="text-align:left;margin:8px 4px 0">About 14–17 hours of sleep a day, naps included.</p>',
   [(SHIELD,'How long can I safely let him sleep?'),(SUN,'A day at 2–3 months')]),
 '<div class="c5"><div class="hd5"><div><b>Bedtime is becoming a thing.</b><small>Around 3 months is a nice time to start.</small></div>'+CVg+'</div>'
 '<div class="rt">'+'<span class="ar">›</span>'.join(f'<div><i>{svgi(p)}</i><small>{t}</small></div>' for p,t in [(SHIRT,'Pajamas'),(BOTTLE,'Milk'),(NOTE,'Song'),(BED,'Bed')])+'</div>'
 '<p class="ml7" style="margin-top:12px">Nothing fancy. A few familiar steps that say his longest sleep is next.</p></div>'
 +rowscard([(SUN,'Naps are still on his terms.','Follow his sleepy cues for now.'),(MOON,'Fussy every evening?','It often peaks around now and eases by 3–4 months.'),(HEART,'Still up a lot at night?','Normal for now. Take turns at night.'),(WRAP,'Bye-bye, swaddle.','At the first signs of rolling, switch to a sleep sack.')],hard('Short naps, or seems unwell?'))
 +heads('JUST A LITTLE HEADS-UP…','The four-month sleep change.','His sleep cycles are maturing, so a few weeks may get bumpy.','hu-sack.svg')
 +fyr('Next: Changing sleep'))

# ---------- 3. CHANGING SLEEP (around 4 months): "I can start helping him fall asleep on his own."
def wave(n,amp):
    W=140;pts=[]
    d=f'M4,22'
    step=(W-8)/n
    for k in range(n):
        x0=4+k*step
        d+=f' Q{x0+step/4:.1f},{22-amp} {x0+step/2:.1f},22 T{x0+step:.1f},22'
    return f'<svg viewBox="0 0 {W} 44"><path d="{d}" fill="none" stroke="#3d5a86" stroke-width="2.6" stroke-linecap="round"/></svg>'
page4('sleep4_ch.html','4 months',['Longer nights','Changing sleep','Three naps'],'Changing sleep',
 top4('CHANGING SLEEP','His sleep is<br>growing up.','He’s learning to sleep a little more like you do. It can be bumpy for a bit.',art4(WAVES),
   '<h3 class="bq">Wait, he was sleeping so well?</h3><div class="wv"><div><b>Before</b>'+wave(2,14)+'</div><div><b>Around now</b>'+wave(4,14)+'</div></div>'
   +ans('It’s not a step back.','His sleep now runs in shorter cycles, like yours. More wake-ups for a few weeks is normal.')+'<p class="nt2" style="text-align:left;margin:8px 4px 0">Still about 12–16 hours a day, naps included.</p>',
   [(CLOCK,'Why sleep changes around 4 months'),(SUN,'A day at 4 months')]),
 skill2('Can he drift off on his own?','A new skill you can start practicing.',[('feed-nurse.jpg','With your help','Rock, feed or hold to sleep'),('chair-1.jpg','A little less help','You stay close')],hard('More wake-ups, or seems unwell?'))
 +rowscard([(CRIB,'Thinking about sleep training?','An option from 4–6 months, not a must.'),(BOTTLE,'What about night feeds?','Many babies still need them. Ask before dropping one.'),(ROLL,'He rolled onto his tummy!','Start him on his back. If he rolls both ways, let him be.'),(CRIB,'Outgrowing the bassinet?','Move him to a crib once he can roll or push up.')])
 +heads('COMING UP · THREE NAPS','His days take shape.','Longer naps and a more predictable rhythm.','hu-crib.svg')
 +fyr('Next: Three naps'))

# ---------- 4. THREE NAPS: "I can start planning my day and evenings."
tl=('<div class="tl3">'+svgi(SUN,'" style="stroke:#e9a93a')+'<em>Nap 1</em><em>Nap 2</em><em>Nap 3</em>'+svgi(MOON,'" style="stroke:#3d5a86')+'</div>'
    '<div class="gsx" style="margin-top:12px;background:#fff">'+''.join(f'<div><b>{a}</b><span>{b}</span></div>' for a,b in [('2–2½ hrs','Awake at a time'),('7–8 pm','Example bedtime'),('12–16 hrs','Total, with naps')])+'</div>')
page4('sleep4_tn.html','6 months',['Changing sleep','Three naps','Two naps'],'Three naps',
 top4('THREE NAPS','His days<br>take shape.','Naps are more predictable now. You might even make a few plans.',art4(BOOKA,sun=True),
   '<h3 class="bq">From sleepy cues to a routine.</h3>'+tabs(['Before','Around now','Coming up'],1)+tl
   +ans('A little more predictable.','His sleepy times start landing around the same times each day. Build a flexible routine around them.'),
   [(SUN,'How his day fits together')]),
 onerow(CLOCK,'Small nap. Big job.','The catnap is short, but it carries him to bedtime.')
 +skill('Wait, that’s all he slept?','Short naps happen. Here’s what to do.',[('nap.jpg','Short nap','Stay flexible'),('older-yawn.jpg','Late catnap','Bedtime may slide'),('older-overtired.jpg','Fighting naps','Try a quiet break')],
        ('Not every night goes to plan.','Fighting bedtime, or seems unwell?'))
 +rowscard([(MOON,'And those nights?','Up soon after bedtime? What helps.'),(SHIELD,'His sleep space grows up.','Lower the mattress before he sits. His own room is fine after 6 months.')])
 +heads('COMING UP · TWO NAPS','One less nap to fit in.','More time awake, and a little more freedom.','hu-door.svg')
 +fyr('Next: Two naps'))

# ---------- 5. TWO NAPS: "I have more freedom to do things during the day."
blk=lambda n:'<div class="bk">'+'<i></i>'*n+'</div>'
page4('sleep4_two.html','9 months',['Three naps','Two naps'],'Two naps',
 top4('TWO NAPS','One less nap<br>to fit in.','Longer stretches to play, and more freedom to get out together.',art4(STROLL,sun=True),
   picker('Is that last nap<br>getting tricky?',[('pickup.jpg','Fighting it'),('older-yawn.jpg','Late bedtime'),('standing.jpg','Up for longer')],0,
          'Fighting the nap.','He takes a long time to fall asleep for that third nap. Look for a pattern over a few days.'),
   [(SWAP,'Making the switch to two naps'),(SUN,'A day with two naps')]),
 '<div class="c5"><div class="hd5"><div><b>A little more room in his day.</b><small>A common two-nap rhythm. Adjust as needed.</small></div>'+CVg+'</div>'
 '<div class="nb3"><div><small>3 naps</small>'+blk(3)+'</div>'+svgi(NEXT,'" style="width:22px;height:22px;fill:none;stroke:#3d5a86;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round')+'<div><small>2 naps</small>'+blk(2)+'</div></div>'
 '<div class="gsx" style="margin-top:12px">'+''.join(f'<div><b>{a}</b><span>{b}</span></div>' for a,b in [('2½–3 hrs','Awake at a time'),('7–8 pm','Example bedtime'),('12–16 hrs','Total, with naps')])+'</div></div>'
 +'<h2 class="s5">Just when you had him figured out.</h2>'+rowscard([(STAND,'Practicing his new tricks','Standing in the crib? Practice sitting down by day.'),(HEART,'Missing you','Separation can mean extra wake-ups for a while.'),(SUN,'Up before the sun','Keep the room dark and mornings calm.'),(BOLT,'Wide awake at 3 am','What helps, and how to share the nights.')],hard('Up early, or seems unwell?'))
 +heads('AFTER HIS FIRST BIRTHDAY','One nap? Not quite yet.','Most babies move to one nap sometime after 12 months.','hu-crib.svg')
 +fyr('After 12 months: One nap'))

# ---------- THE FIRST YEAR OF SLEEP (overview, opened from the row at the bottom of every page)
steps=[('First weeks','You follow his lead.','Frequent feeds and little sleeps.','Soon: no alarm to wake him for feeds.'),
       ('Around 6–8 weeks','Day and night start to feel different.','A little bedtime routine can start.','A few hours of sleep in a row.'),
       ('Around 4 months','His sleep cycles mature.','Bumpy for a bit. He can start learning to settle himself.','He can start falling asleep on his own.'),
       ('Around 5–6 months','His days take shape.','Naps get longer. A flexible routine starts to work.','You can plan your day, and your evenings.'),
       ('Around 6–9 months','One less nap.','More time awake. Two naps for many babies.','More time to get out together.'),
       ('After his first birthday','Eventually, just one nap.','Usually sometime after 12 months.','Another little bit of freedom.')]
NOW=1
items=''
for k,(a,t,s,f) in enumerate(steps):
    dot=('#3d5a86' if k<=NOW else '#c9d6ee')
    items+=(f'<div style="display:flex;gap:14px;position:relative;padding-bottom:18px">'
            f'<div style="flex:none;width:18px;display:flex;flex-direction:column;align-items:center"><span style="width:14px;height:14px;border-radius:50%;background:{dot};{"box-shadow:0 0 0 5px #d7e3f8;" if k==NOW else ""}margin-top:3px"></span>'
            +('<span style="flex:1;width:2px;background:#dbe3f1;margin-top:4px"></span>' if k<len(steps)-1 else '')+'</div>'
            f'<div style="flex:1"><small style="font-size:12px;font-weight:800;letter-spacing:.6px;color:#4f6a94">{a.upper()}{"  ·  LEO NOW" if k==NOW else ""}</small>'
            f'<b style="display:block;font-size:16.5px;color:#25304a;margin-top:2px">{t}</b><span style="display:block;font-size:13.5px;color:#64708a;margin-top:2px">{s}</span>'
            f'<span style="display:inline-flex;gap:6px;align-items:center;margin-top:8px;background:#fcecdf;border-radius:10px;padding:5px 10px;font-size:13px;font-weight:650;color:#7a4a1f">{ic(HEART,"#b4682e")}{f}</span></div></div>')
html=(f'<body><div><section class="ph" id="P"><div class="top3"><span class="logo">ahead<i>.</i></span><span class="chip3">{ic("<circle cx=\'12\' cy=\'8\' r=\'3.5\'/><path d=\'M5 20c0-3.5 3-6 7-6s7 2.5 7 6\'/>",SOFT)}Leo · 2 months</span></div>'
      '<div style="display:flex;align-items:center;gap:6px;font-size:14px;font-weight:700;color:#3d5a86;margin:4px 2px 10px"><svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:none;stroke:#3d5a86;stroke-width:2.4;stroke-linecap:round"><path d="M15 6l-6 6 6 6"/></svg>Sleep</div>'
      f'<div class="tp6 tm"><div class="tt"><div class="tx"><div class="k">THE FIRST YEAR OF SLEEP</div><h1>It won’t always<br>be like this.</h1><p>Little by little, his sleep starts to look more like yours.</p></div>{art4(ZZZ)}</div><div style="height:6px"></div></div>'
      f'<div class="c5" style="padding:18px 16px 4px">{items}</div>'
      '<p class="nf5">Typical changes, not deadlines. Every baby develops differently.</p></section></div></body></html>')
open('sleep4_year.html','w').write(head4+html)
