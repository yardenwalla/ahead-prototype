# Sleep v5: Yarden's Dec 8 mock ("all-five"), built with the six fixes.
exec(open('build_sleep4.py').read())
head5=head4+'''<style>
.sh{display:flex;align-items:center;justify-content:space-between;margin:2px 2px 10px}.sh b{font-size:22px;color:#25304a}
.sh a{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:700;color:#3d5a86}
.lnk{border-top:1px solid #d3def2;margin-top:12px}.lnk a{display:flex;align-items:center;gap:8px;padding:12px 2px 2px;font-size:15px;font-weight:700;color:#3d5a86}.lnk a+a{border-top:1px solid #d3def2;margin-top:10px}
.c5 .lnk{border-color:#e6ebf4}.c5 .lnk a+a{border-color:#e6ebf4}
.sub2{font-size:14px;color:#5f6577;margin:3px 0 0;line-height:1.4}
.co{display:flex;gap:12px;align-items:center;background:#e9effb;border-radius:14px;padding:12px 13px;margin-top:12px}.co>div{flex:1}.co b{display:block;font-size:15px;color:#25304a}.co span{display:block;font-size:13px;color:#5f6577;margin-top:2px;line-height:1.35}
.co.warn{background:#fdf0e6}
.wb{background:#fff;border-radius:16px;padding:12px 10px 10px;margin-top:12px}
.wb .cap2{text-align:center;font-size:12.5px;color:#7a8399;margin-top:8px}
.al2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.al2>div{background:#edf2fb;border-radius:14px;padding:12px 8px;text-align:center}.al2 small{display:block;font-size:12.5px;color:#7a8399;margin-top:6px}.al2 b{display:block;font-size:15px;color:#25304a;margin-top:2px}
.al2 svg{width:26px;height:26px;fill:none;stroke:#3d5a86;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.dbl{display:flex;justify-content:space-between;font-size:12px;color:#7a8399;margin-bottom:6px}.dbl span{display:flex;gap:4px;align-items:center}.dbl svg{width:14px;height:14px;fill:none;stroke-width:1.9;stroke-linecap:round}
.dbr{position:relative;height:28px;border-radius:9px;background:#f8ecd6}.dbr i{position:absolute;top:5px;bottom:5px;border-radius:6px;background:#8fa9d6;font-style:normal;font-size:11px;font-weight:700;color:#fff;display:grid;place-items:center}.dbr i.bd{background:#3d5a86}
.napt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px;align-items:end}.napt>div{text-align:center}.napt i{display:grid;place-items:center;border-radius:12px;background:#c9d8f2}.napt i.sm{background:#9fb8df}
.napt svg{width:22px;height:22px;fill:none;stroke:#3d5a86;stroke-width:1.9}.napt b{display:block;font-size:14px;color:#25304a;margin-top:6px}.napt span{display:block;font-size:12.5px;color:#7a8399}
.gsx.w{background:#fff}
</style>'''
CHV='<svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:#3d5a86;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;flex:none;margin-left:auto"><path d="M9 6l6 6-6 6"/></svg>'
THERM='<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 10v6"/>'
EYE2='<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/>'
PEOPLE='<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 2.7-5 6-5s6 2 6 5M16 5.5a3 3 0 0 1 0 5.5M18 15c2 .6 3 2.2 3 5"/>'
def lnks(items,icons=False): return '<div class="lnk">'+''.join(f'<a>{ic(i) if icons and i else ""}{t}{CHV}</a>' for i,t in items)+'</div>'
def co(p,b,s,warn=False,chev=False): return f'<div class="co{" warn" if warn else ""}"><span class="ib" style="background:{"#fbe1cc" if warn else "#dde7fa"}">{ic(p,"#b4682e" if warn else INK)}</span><div><b>{b}</b><span>{s}</span></div>{CVg if chev else ""}</div>'
def cd(t,sub,inner='',links=(),icons=False):
    return f'<div class="c5"><b style="display:block;font-size:19px;color:#25304a">{t}</b><p class="sub2">{sub}</p>{inner}{lnks(links,icons) if links else ""}</div>'
def numsw(tiles,cls='gsx w'): return f'<div class="{cls}" style="margin-top:12px;grid-template-columns:repeat({len(tiles)},1fr)">'+''.join(f'<div><b>{a}</b><span>{b}</span></div>' for a,b in tiles)+'</div>'
def loop(steps,cap):
    return '<div class="wb"><div class="rt" style="margin-top:0">'+'<span class="ar">→</span>'.join(f'<div><i>{svgi(p)}</i><small>{t}</small></div>' for p,t in steps)+f'</div><div class="cap2">{cap}</div></div>'
SUNI=svgi(SUN,'" style="stroke:#e9a93a')
MOONI=svgi(MOON,'" style="stroke:#3d5a86')
def daybar(blocks,label=None):
    b=''.join(f'<i class="{"bd" if bd else ""}" style="left:{a}%;width:{w}%">{t}</i>' for a,w,t,bd in blocks)
    return (f'<div style="font-size:13px;font-weight:750;color:#3d5a86;margin:10px 2px 6px">{label}</div>' if label else '')+(
      f'<div class="wb" style="margin-top:{0 if label else 12}px"><div class="dbl"><span>{SUNI}Morning</span><span>Evening{MOONI}</span></div><div class="dbr">{b}</div>')
def top5(kick,h1,lead,artsvg,band): return f'<div class="tp6 tm"><div class="tt"><div class="tx"><div class="k">SLEEP · {kick}</div><h1>{h1}</h1><p>{lead}</p></div>{artsvg}</div><div class="band" style="padding:14px 14px 14px">{band}</div></div>'
def q(t,sub=''): return f'<h3 class="bq" style="margin:0">{t}</h3>'+(f'<p class="sub2">{sub}</p>' if sub else '')
def page5(fn,age,pills,on,top,body):
    t=''.join(f'<span class="on">{p}</span>' if p==on else f'<span>{p}</span>' for p in pills)
    html=(f'<body><div><section class="ph" id="P"><div class="top3"><span class="logo">ahead<i>.</i></span><span class="chip3">{ic("<circle cx=\'12\' cy=\'8\' r=\'3.5\'/><path d=\'M5 20c0-3.5 3-6 7-6s7 2.5 7 6\'/>",SOFT)}Leo · {age}</span></div>'
      f'<div class="sh"><b>Sleep</b><a>{ic(BOOK)}The first year{CHV}</a></div>'
      f'<div class="pl3">{t}</div>'+top+body+'<p class="nf5">Ages and times are guides, not deadlines.<br>Every baby finds his own rhythm.</p></section></div></body></html>')
    open(fn,'w').write(head5+html)
def ph3x(items): return '<div class="ph3" style="margin-top:12px">'+''.join(f'<figure><img src="{S}{p}"><figcaption><b>{b}</b><span>{l}</span></figcaption></figure>' for p,b,l in items)+'</div>'
def ph2x(items): return '<div class="ph2">'+''.join(f'<figure><img src="{S}{p}"><figcaption><b>{b}</b><span>{l}</span></figcaption></figure>' for p,b,l in items)+'</div>'

# ---------- NEWBORN
page5('sleep5_nb.html','3 weeks',['Newborn','Longer nights','Changing sleep'],'Newborn',
 top5('NEWBORN','You follow<br>his lead.','He sleeps most of the day. Just not all at once.',art4(CRIBA),
   q('No bedtime just yet.','For now, the day goes a little like this.')
   +loop([(BOTTLE,'Feed'),(SUN,'A little awake'),(MOON,'Sleep')],'And around again, day and night.')
   +numsw([('1–3 hrs','A stretch of sleep'),('45–60 min','Awake at a time'),('16–17 hrs','Sleep a day')])
   +'<p class="sub2" style="margin-top:10px">Follow his hunger and sleepy cues, not the clock.</p>'+lnks([(None,'A day of newborn sleep')])),
 cd('But what if he keeps sleeping?','For now, you may need to wake him for milk.',
    f'<div class="al2"><div>{svgi(ALARM)}<small>First weeks</small><b>You wake him.</b></div><div>{svgi(MOON)}<small>After the doctor’s okay</small><b>He may wake you.</b></div></div>'
    '<p class="sub2" style="margin-top:12px">Once he’s back to birth weight and gaining well, ask his doctor if you can stop waking him.</p>'
    +co(THERM,'Hard to wake, or 100.4°F or higher?','Call his doctor right away, day or night.',warn=True),
    [(None,'When can I let him sleep longer?')])
 +cd('Now, to get him back to sleep.','It’s okay if he needs your help.',
    ph3x([('cry-shush.jpg','Settling','Rock or cuddle'),('bassinetnap.jpg','The transfer','Into his own bed'),('hero-0.jpg','Active sleep','Is he really awake?')])
    +co(HEART,'Only sleeps on you?','Help with those tricky transfers.',chev=True)
    +rws([(MOON,'Fussy every evening?','Common, and often peaks at 6–8 weeks.'),(SHIELD,'Safe sleep, every sleep.','On his back, on a firm, flat, empty surface in your room.')]))
 +cd('And when do you sleep?','If you have help, take turns. You don’t both need to be up for every wake-up.','',[(PEOPLE,'Making nights easier')],True)
 +heads('COMING UP · AROUND 6–8 WEEKS','A little more sleep.','His nights may start looking different from his days.','hu-moon.svg'))

# ---------- LONGER NIGHTS
night5=('<div class="nt"><div style="display:flex;justify-content:space-between">'+svgi(MOON,'ri" style="stroke:#e9eefb;width:20px;height:20px;fill:none;stroke-width:1.9')+svgi(SUN,'ri" style="stroke:#f6cf6a;width:20px;height:20px;fill:none;stroke-width:1.9')+'</div>'
        '<div class="bars"><i class="on"></i><i></i><i></i></div><b>3–5 hrs</b><span>One possible longer stretch, not a target.</span></div>')
page5('sleep5_ln.html','2 months',['Newborn','Longer nights','Changing sleep'],'Longer nights',
 top5('LONGER NIGHTS','Day and night start<br>to feel different.','His longest stretch may now come at night. Good news for you.',art4(ZZZ),
   q('How long might he sleep?')+tabs(['First weeks','Around now','3–6 months'],1)+night5
   +ans('Bright days, quiet nights.','Daylight and everyday sounds by day. Dim lights and quiet feeds at night.')
   +lnks([(None,'How long can I safely let him sleep?'),(None,'A day at 2–3 months')])),
 cd('Bedtime is becoming a thing.','From around 6–8 weeks, try a few familiar steps in the same order.',
    '<div class="rt">'+'<span class="ar">›</span>'.join(f'<div><i>{svgi(p)}</i><small>{t}</small></div>' for p,t in [(SHIRT,'Pajamas'),(BOTTLE,'Milk'),(NOTE,'A song'),(BED,'Bed')])+'</div>'
    +co(CLOCK,'Bedtime often starts later.','An example is 8–10 pm. It may move earlier over time.'),
    [(None,'His first bedtime routine')])
 +cd('And naps? Not quite yet.','Nights may be finding a rhythm, but naps can still be all over the place.',
    ph3x([('yawn.jpg','Yawning','Wind down'),('sleepy.jpg','Rubbing eyes','Less stimulation'),('overtired.jpg','Fussing','Help him settle')])
    +numsw([('4–5','Example naps'),('1–1½ hrs','Example awake time'),('14–17 hrs','Sleep a day')],'gsx'),
    [(None,'When naps become more predictable')])
 +cd('Still up a lot at night?','He may still need several feeds. A few small changes can help you both settle again.',
    rws([(MOON,'Fussy every evening?','It often peaks now, then eases by 3–4 months.')]),
    [(MOON,'Help with nighttime wake-ups')],True)
 +onerow(SHIELD,'Bye-bye, swaddle.','Stop swaddling at the first signs he’s trying to roll.')
 +heads('COMING UP · AROUND 4 MONTHS','His sleep is changing again.','New sleep patterns may bring more wake-ups for a while.','hu-sack.svg'))

# ---------- CHANGING SLEEP
page5('sleep5_ch.html','4 months',['Longer nights','Changing sleep','Three naps'],'Changing sleep',
 top5('CHANGING SLEEP','His sleep is<br>growing up.','His sleep patterns are maturing. Getting there can be a little bumpy.',art4(WAVES),
   q('Wait, he was sleeping so well.')+tabs(['Settles again','Needs your help'],1)
   +loop([(MOON,'Sleep'),(EYE2,'Brief waking'),(HEART,'Needs help')],'Sleep cycles repeat through the night.')
   +ans('It’s not a step back.','He may wake between sleep cycles and need help getting back to sleep.')
   +numsw([('12–16 hrs','Total daily sleep, with naps'),('Varies','Nighttime stretches')])
   +lnks([(None,'Understanding the four-month change'),(None,'A day at 4 months')])),
 cd('Can he drift off on his own?','If you’d like to, give him a little room to practice.',
    ph2x([('feed-nurse.jpg','With your help','Rock, feed or cuddle'),('chair-1.jpg','A little less help','Try settling in bed')])
    +co(CRIB,'Thinking about sleep training?','An option from 4–6 months, depending on his health and readiness.'),
    [(None,'Explore ways to help him settle')])
 +cd('He may still need you at night.','Falling asleep on his own doesn’t mean he’s ready to stop feeding overnight.','',[(BOTTLE,'Does he still need night feeds?')],True)
 +cd('He’s moving in his sleep, too.','All that rolling practice brings a few changes to bedtime.',
    rws([(ROLL,'He rolled onto his tummy!','Start him on his back. If he rolls both ways, he can stay put.'),(SHIELD,'Time to lose the swaddle','Stop at the first signs of trying to roll.'),(CRIB,'Outgrowing his bassinet?','Check its weight limit, and switch if he can roll or push up.')]))
 +heads('COMING UP · AROUND 5–6 MONTHS','His days take shape.','Naps may get longer and more predictable.','hu-crib.svg'))

# ---------- THREE NAPS
page5('sleep5_tn.html','6 months',['Changing sleep','Three naps','Two naps'],'Three naps',
 top5('THREE NAPS','His days<br>take shape.','You might finally be able to make plans around his naps.',art4(BOOKA,sun=True),
   q('A little routine starts to work.')+tabs(['Before','Around now','Coming up'],1)
   +daybar([(17,14,'Nap 1',0),(45,14,'Nap 2',0),(72,9,'',0),(93,5,'',1)])+'<div class="cap2">One possible day · a last short nap before bedtime</div></div>'
   +numsw([('2–2½ hrs','Example awake time'),('7–8 pm','Example bedtime'),('12–16 hrs','Daily sleep, with naps')])
   +ans('A little wiggle room.','Sleepy times may start falling around the same times each day. Build a flexible routine around them.')
   +lnks([(None,'How his day fits together')])),
 cd('Not all naps are the same.','His first two may start getting longer. The last one has a different job.',
    '<div class="napt">'+''.join(f'<div><i class="{c}" style="height:{h}px">{svgi(MOON,"")}</i><b>{t}</b><span>{s}</span></div>' for t,s,h,c in [('Nap 1','Often 1–1½ hrs',54,''),('Nap 2','Often 1–1½ hrs',54,''),('Catnap','About 30 min',30,'sm')])+'</div>'
    +co(CLOCK,'Small nap. Big job.','That little catnap helps him get comfortably to bedtime.'),
    [(None,'How long should his naps be?')])
 +cd('Wait, that’s all he slept?','A short nap doesn’t have to throw off the day.',
    ph3x([('nap.jpg','Short nap','Try again?'),('older-yawn.jpg','Late catnap','Nap or early bed?'),('older-overtired.jpg','Fighting naps','Too tired?')]),
    [(None,'Help when naps go off plan')])
 +cd('A good day can help the night.','Awake time, naps and bedtime all play a part. Night wakes can still be normal.','',
    [(MOON,'Still waking a lot at night?'),(BOTTLE,'Night feeds and settling')],True)
 +rowscard([(SHIELD,'Time to lower his mattress?','Do it before he can sit up on his own.'),(BED,'Moving to his own room?','Room-share for at least 6 months. Then it’s your call.')])
 +heads('COMING UP · TWO NAPS','That last nap won’t be around forever.','As he stays awake longer, it may start getting in the way of bedtime.','hu-door.svg'))

# ---------- TWO NAPS
page5('sleep5_two.html','9 months',['Changing sleep','Three naps','Two naps'],'Two naps',
 top5('TWO NAPS','One less nap<br>to fit in.','Longer stretches to play. A little more time to get out together.',art4(STROLL,sun=True),
   picker('Is that last nap getting tricky?',[('pickup.jpg','Fighting it'),('older-yawn.jpg','Late bedtime'),('hero-2.jpg','Up for longer')],0,
          'Fighting the nap.','He keeps taking a long time to fall asleep for that third nap. Look for a pattern, not just one day.')
   +lnks([(None,'How to tell if he’s ready')])),
 cd('So what happens to bedtime?','Without the catnap, bedtime may need to come a little earlier.',
    daybar([(16,13,'',0),(42,13,'',0),(68,6,'',0),(92,6,'',1)],'Three naps')+'</div>'
    +daybar([(22,14,'',0),(56,14,'',0),(88,10,'',1)],'Two naps')+'</div>'
    +numsw([('2½–3 hrs','Example awake time'),('7–8 pm','Example bedtime'),('12–16 hrs','Daily sleep, with naps')],'gsx')
    +'<p class="sub2" style="margin-top:10px">Some days may still need three naps.</p>',
    [(None,'Making two naps work')])
 +cd('Just when you had him figured out.','He’s learning so much right now. Sometimes he brings it all to bed.',
    ph2x([('standing.jpg','Look, I can stand!','Practicing in his crib'),('nightwake.jpg','Where did you go?','Missing you at bedtime')])
    +co(HEART,'Nights getting bumpy again?','Early mornings or long wake-ups?'),
    [(None,'Getting those nights back')])
 +onerow(SHIELD,'Keep his crib ready.','Lowest mattress before he stands. Keep it empty.')
 +heads('AFTER HIS FIRST BIRTHDAY','One nap? Not quite yet.','Most babies still need two naps at their first birthday.','hu-crib.svg'))
