# Sleep v6: v5 trimmed toward Feeding's length, compact header, every tab state built.
exec(open('build_sleep5.py').read())
head6=head5+'''<style>
.top3{padding:14px 0 6px}
.seg{display:grid;grid-template-columns:repeat(3,1fr);background:#e3eaf7;border-radius:14px;padding:3px;margin:4px 0 12px}
.seg span{text-align:center;padding:8px 0;border-radius:11px;font-size:13.5px;font-weight:700;color:#5d6f92}
.seg .on{background:#fff;color:#25304a;box-shadow:0 1px 3px rgba(40,60,100,.14)}
.seg .done{color:#8b98b2}
.tm .tt{padding:14px 12px 10px 16px;align-items:center}
.tm .tx{max-width:none}
.tm h1{font-size:23px;line-height:1.15;margin:2px 0 4px}
.tm .tx p{margin:0;font-size:14px;line-height:1.38}
.tm .sn{width:76px;height:70px;margin:0 0 0 6px}
.kr{display:flex;justify-content:space-between;align-items:center}
.kr a{display:flex;align-items:center;gap:4px;font-size:12.5px;font-weight:700;color:#3d5a86;background:rgba(255,255,255,.7);border-radius:12px;padding:4px 9px}
.kr a svg{width:14px;height:14px;fill:none;stroke:#3d5a86;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.c5{margin-top:12px}
</style>'''
BOOKS='<svg viewBox="0 0 24 24"><path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/></svg>'
def top6(kick,h1,lead,artsvg,band):
    return (f'<div class="tp6 tm"><div class="kr" style="padding:12px 12px 0 16px"><div class="k">{kick}</div><a>{BOOKS}The first year</a></div>'
            f'<div class="tt" style="padding-top:2px"><div class="tx"><h1>{h1}</h1><p>{lead}</p></div>{artsvg}</div>'
            f'<div class="band" style="padding:14px">{band}</div></div>')
def page6(fn,age,stages,on,top,body):
    i=stages.index(on)
    seg=''.join(f'<span class="{"on" if k==i else ("done" if k<i else "")}">{s}</span>' for k,s in enumerate(stages))
    html=(f'<body><div><section class="ph" id="P"><div class="top3"><span class="logo">ahead<i>.</i></span><span class="chip3">{ic("<circle cx=\'12\' cy=\'8\' r=\'3.5\'/><path d=\'M5 20c0-3.5 3-6 7-6s7 2.5 7 6\'/>",SOFT)}Leo · {age}</span></div>'
      f'<div class="seg">{seg}</div>'+top+body+'<p class="nf5">Ages and times are guides, not deadlines.<br>Every baby finds his own rhythm.</p></section></div></body></html>')
    open(fn,'w').write(head6+html)

# ---------------- NEWBORN (no tabs)
def nb():
    page6('sleep6_nb.html','3 weeks',['Newborn','Longer nights','Changing'],'Newborn',
     top6('SLEEP · NEWBORN','You follow his lead.','He sleeps most of the day. Just not all at once.',art4(CRIBA),
       q('No bedtime just yet.','For now, the day goes a little like this.')
       +loop([(BOTTLE,'Feed'),(SUN,'A little awake'),(MOON,'Sleep')],'And around again, day and night.')
       +numsw([('1–3 hrs','A stretch of sleep'),('45–60 min','Awake at a time'),('16–17 hrs','Sleep a day')])
       +lnks([(None,'A day of newborn sleep')])),
     cd('But what if he keeps sleeping?','For now, you may need to wake him for milk.',
        f'<div class="al2"><div>{svgi(ALARM)}<small>First weeks</small><b>You wake him.</b></div><div>{svgi(MOON)}<small>After the doctor’s okay</small><b>He may wake you.</b></div></div>'
        +co(THERM,'Hard to wake, or 100.4°F or higher?','Call his doctor right away, day or night.',warn=True),
        [(None,'When can I let him sleep longer?')])
     +cd('Now, to get him back to sleep.','It’s okay if he needs your help.',
        ph3x([('cry-shush.jpg','Settling','Rock or cuddle'),('bassinetnap.jpg','The transfer','Into his own bed'),('hero-0.jpg','Active sleep','Is he really awake?')])
        +rws([(HEART,'Only sleeps on you?','Help with those tricky transfers.'),(MOON,'Fussy every evening?','Common, and often peaks at 6–8 weeks.'),(PEOPLE,'And when do you sleep?','Take turns if you can. You don’t both need to be up.'),(SHIELD,'Safe sleep, every sleep.','On his back, on a firm, flat, empty surface.')]))
     +heads('COMING UP · AROUND 6–8 WEEKS','A little more sleep.','His nights may start looking different from his days.','hu-moon.svg'))

# ---------------- LONGER NIGHTS (3 states)
LNS=[('First weeks',[1,1,1],'1–3 hrs','Short sleeps, all around the clock.'),
     ('Around now',[2.6,1,1],'3–5 hrs','One possible longer stretch, not a target. About 14–17 hours a day in all.'),
     ('3–6 months',[3.6,1,.7],'5–8 hrs','Some babies, by 3–6 months. Others still wake to feed.')]
def ln(st):
    t,bars,big,cap=LNS[st]
    bh=''.join(f'<i style="flex:{f}" class="{"on" if (st>0 and k==0) else ""}"></i>' for k,f in enumerate(bars))
    night=('<div class="nt"><div style="display:flex;justify-content:space-between">'+svgi(MOON,'ri" style="stroke:#e9eefb;width:20px;height:20px;fill:none;stroke-width:1.9')+svgi(SUN,'ri" style="stroke:#f6cf6a;width:20px;height:20px;fill:none;stroke-width:1.9')+'</div>'
           f'<div class="bars">{bh}</div><b>{big}</b><span>{cap}</span></div>')
    page6(f'sleep6_ln{"" if st==1 else "_s"+str(st)}.html','2 months',['Newborn','Longer nights','Changing'],'Longer nights',
     top6('SLEEP · LONGER NIGHTS','Day and night start to feel different.','His longest stretch may now come at night. Good news for you.',art4(ZZZ),
       q('How long might he sleep?')+tabs([x[0] for x in LNS],st)+night
       +ans('Bright days, quiet nights.','Daylight and everyday sounds by day. Dim lights and quiet feeds at night.')
       +lnks([(None,'How long can I safely let him sleep?')])),
     cd('Bedtime is becoming a thing.','From around 6–8 weeks, try a few familiar steps in the same order.',
        '<div class="rt">'+'<span class="ar">›</span>'.join(f'<div><i>{svgi(p)}</i><small>{t}</small></div>' for p,t in [(SHIRT,'Pajamas'),(BOTTLE,'Milk'),(NOTE,'A song'),(BED,'Bed')])+'</div>'
        +'<p class="sub2" style="margin-top:12px">Bedtime often starts later, around 8–10 pm, then moves earlier.</p>',
        [(None,'His first bedtime routine')])
     +cd('And naps? Not quite yet.','Nights may be finding a rhythm, but naps can still be all over the place.',
        ph3x([('yawn.jpg','Yawning','Wind down'),('sleepy.jpg','Rubbing eyes','Less stimulation'),('overtired.jpg','Fussing','Help him settle')]),
        [(None,'A day at 2–3 months')])
     +cd('Still up a lot at night?','He may still need several feeds. That’s normal for now.',
        rws([(MOON,'Fussy every evening?','It often peaks now, then eases by 3–4 months.'),(SHIELD,'Bye-bye, swaddle.','Stop at the first signs he’s trying to roll.')]),
        [(MOON,'Help with nighttime wake-ups')],True)
     +heads('COMING UP · AROUND 4 MONTHS','His sleep is changing again.','New sleep patterns may bring more wake-ups for a while.','hu-sack.svg'))

# ---------------- CHANGING SLEEP (2 states)
CHS=[('Settles again',[(MOON,'Sleep'),(EYE2,'Brief waking'),(MOON,'Back to sleep')],'Sometimes he settles himself.','A quick stir between cycles, then back to sleep. Give him a moment before you go in.'),
     ('Needs your help',[(MOON,'Sleep'),(EYE2,'Brief waking'),(HEART,'Needs help')],'It’s not a step back.','He may wake between sleep cycles and need help getting back to sleep.')]
def ch(st):
    t,steps,b,s=CHS[st]
    page6(f'sleep6_ch{"" if st==1 else "_s"+str(st)}.html','4 months',['Longer nights','Changing','Three naps'],'Changing',
     top6('SLEEP · CHANGING SLEEP','His sleep is<br>growing up.','His sleep patterns are maturing. Getting there can be a little bumpy.',art4(WAVES),
       q('Wait, he was sleeping so well.')+tabs([x[0] for x in CHS],st)
       +loop(steps,'This repeats through the night.')+ans(b,s)
       +numsw([('12–16 hrs','Total daily sleep, with naps'),('Varies','Nighttime stretches')])
       +lnks([(None,'The four-month change')])),
     cd('Can he drift off on his own?','If you’d like to, give him a little room to practice.',
        ph2x([('feed-nurse.jpg','With your help','Rock, feed or cuddle'),('chair-1.jpg','A little less help','Try settling in bed')])
        +co(CRIB,'Thinking about sleep training?','An option from 4–6 months, depending on his health and readiness.')
        +rws([(BOTTLE,'He may still need you at night.','Settling himself doesn’t mean he’s ready to drop feeds.')]),
        [(None,'Explore ways to help him settle')])
     +cd('He’s moving in his sleep, too.','Rolling practice brings a few changes.',
        rws([(ROLL,'He rolled onto his tummy!','Start him on his back. If he rolls both ways, he can stay put.'),(SHIELD,'Time to lose the swaddle','Stop at the first signs of trying to roll.'),(CRIB,'Outgrowing his bassinet?','Check its weight limit, and switch if he can roll or push up.')]))
     +heads('COMING UP · AROUND 5–6 MONTHS','His days take shape.','Naps may get longer and more predictable.','hu-crib.svg'))

# ---------------- THREE NAPS (3 states)
TNS=[('Before',[(8,6,'',0),(26,8,'',0),(44,5,'',0),(58,7,'',0),(76,5,'',0),(94,4,'',1)],'Before: naps all over the place, at different times each day.'),
     ('Around now',[(17,14,'Nap 1',0),(45,14,'Nap 2',0),(72,9,'',0),(93,5,'',1)],'One possible day · a last short nap before bedtime'),
     ('Coming up',[(20,15,'Nap 1',0),(54,15,'Nap 2',0),(90,8,'',1)],'Coming up: two longer naps, and the catnap drops.')]
def tn(st):
    t,blocks,cap=TNS[st]
    page6(f'sleep6_tn{"" if st==1 else "_s"+str(st)}.html','6 months',['Changing','Three naps','Two naps'],'Three naps',
     top6('SLEEP · THREE NAPS','His days take shape.','You might finally be able to make plans around his naps.',art4(BOOKA,sun=True),
       q('A little routine starts to work.')+tabs([x[0] for x in TNS],st)
       +daybar(blocks)+f'<div class="cap2">{cap}</div></div>'
       +numsw([('2–2½ hrs','Example awake time'),('7–8 pm','Example bedtime'),('12–16 hrs','Daily sleep, with naps')])
       +ans('A little wiggle room.','Sleepy times may start falling around the same times each day. Build a flexible routine around them.')
       +lnks([(None,'How his day fits together')])),
     cd('Not all naps are the same.','His first two may start getting longer. The last one has a different job.',
        '<div class="napt">'+''.join(f'<div><i class="{c}" style="height:{h}px">{svgi(MOON,"")}</i><b>{tt}</b><span>{s}</span></div>' for tt,s,h,c in [('Nap 1','Often 1–1½ hrs',54,''),('Nap 2','Often 1–1½ hrs',54,''),('Catnap','About 30 min',30,'sm')])+'</div>'
        +co(CLOCK,'Small nap. Big job.','That little catnap helps him get comfortably to bedtime.'),
        [(None,'How long should his naps be?')])
     +cd('Wait, that’s all he slept?','A short nap doesn’t have to throw off the day.',
        ph3x([('nap.jpg','Short nap','Try again?'),('older-yawn.jpg','Late catnap','Nap or early bed?'),('older-overtired.jpg','Fighting naps','Too tired?')]),
        [(None,'Help when naps go off plan'),(MOON,'Still waking a lot at night?')],True)
     +onerow(SHIELD,'His sleep space grows up.','Lower the mattress before he sits. His own room is fine after 6 months.')
     +heads('COMING UP · TWO NAPS','That last nap won’t be around forever.','As he stays awake longer, it may get in the way of bedtime.','hu-door.svg'))

# ---------------- TWO NAPS (3 states)
TWS=[('Fighting the nap.','He keeps taking a long time to fall asleep for that third nap. Look for a pattern, not just one day.'),
     ('Bedtime keeps creeping later.','The catnap ends late, so he isn’t tired until well after his usual bedtime.'),
     ('Happy for longer.','He stays content between naps for longer than he used to.')]
def two(st):
    b,s=TWS[st]
    page6(f'sleep6_two{"" if st==0 else "_s"+str(st)}.html','9 months',['Changing','Three naps','Two naps'],'Two naps',
     top6('SLEEP · TWO NAPS','One less nap<br>to fit in.','Longer stretches to play. A little more time to get out together.',art4(STROLL,sun=True),
       picker('Is that last nap getting tricky?',[('pickup.jpg','Fighting it'),('older-yawn.jpg','Late bedtime'),('hero-2.jpg','Up for longer')],st,b,s)
       +lnks([(None,'How to tell if he’s ready')])),
     cd('So what happens to bedtime?','Without the catnap, bedtime may need to come a little earlier.',
        daybar([(16,13,'',0),(42,13,'',0),(68,6,'',0),(92,6,'',1)],'Three naps')+'</div>'
        +daybar([(22,14,'',0),(56,14,'',0),(88,10,'',1)],'Two naps')+'</div>'
        +numsw([('2½–3 hrs','Example awake time'),('7–8 pm','Example bedtime'),('12–16 hrs','Daily sleep, with naps')],'gsx'),
        [(None,'Making two naps work')])
     +cd('Just when you had him figured out.','He’s learning so much right now. Sometimes he brings it all to bed.',
        ph2x([('standing.jpg','Look, I can stand!','Practicing in his crib'),('nightwake.jpg','Where did you go?','Missing you at bedtime')])
        +rws([(SHIELD,'Keep his crib ready.','Lowest mattress before he stands. Keep it empty.')]),
        [(None,'Getting those nights back')])
     +heads('AFTER HIS FIRST BIRTHDAY','One nap? Not quite yet.','Most babies still need two naps at their first birthday.','hu-crib.svg'))

nb()
for k in range(3): ln(k); tn(k); two(k)
for k in range(2): ch(k)
