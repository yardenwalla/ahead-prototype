# Sleep main pages v3: Feeding's flow and voice, one interaction per stage, the year curve only on Longer nights.
exec(open('build_sleep2.py').read())
head3=head2+'''<style>
.sw9{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:12px 0 0}.sw9 span{text-align:center;padding:9px 0;border-radius:12px;background:rgba(255,255,255,.55);font-size:14px;font-weight:700;color:#25304a}.sw9 .on{background:#fff;box-shadow:0 2px 8px rgba(60,80,130,.1);color:#3d5a86}
.gsx.two{grid-template-columns:repeat(2,1fr)}
.bq{font-size:17px;line-height:1.25;margin:2px 2px 0;color:#25304a}
</style>'''
def art(obj):
    return ('<svg class="sn" viewBox="0 0 120 110"><defs><radialGradient id="mg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fbe7a6"/><stop offset="1" stop-color="#f4d27e"/></radialGradient></defs>'
            '<ellipse cx="100" cy="14" rx="14" ry="4.5" fill="#fff" opacity=".85"/><circle cx="88" cy="36" r="19" fill="url(#mg)"/><circle cx="96" cy="30" r="16" fill="#e6edfb"/>'
            '<g fill="#9fb8df"><path d="M30 18l1.6 3.4 3.4 1.6-3.4 1.6L30 28l-1.6-3.4L25 23l3.4-1.6z"/><circle cx="110" cy="60" r="1.8"/><circle cx="20" cy="50" r="1.6"/></g>'
            f'<g fill="none" stroke="#4f6a94" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">{obj}</g></svg>')
BASS='<path d="M30 62h62a6 6 0 0 1-6 18H36a6 6 0 0 1-6-18z"/><path d="M36 80l-4 18M86 80l4 18M34 92h54"/><ellipse cx="52" cy="62" rx="9" ry="5"/><path d="M61 61c6-2 14-2 20 1"/>'
ZZZ='<path d="M44 58h12l-12 14h12M64 48h9l-9 10h9M80 40h6l-6 7h6"/>'
BOOKA='<path d="M30 74c10-6 20-6 30 0 10-6 20-6 30 0v22c-10-6-20-6-30 0-10-6-20-6-30 0z"/><path d="M60 74v22"/>'
CRIBA='<path d="M28 60v40M92 60v40M28 68h64M28 92h64M40 68v24M52 68v24M68 68v24M80 68v24"/>'

def topcard(kick,h1,lead,artobj,band,links):
    sm='<svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:#3d5a86;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;flex:none"><path d="M9 6l6 6-6 6"/></svg>'
    lk='<span style="width:1px;align-self:stretch;background:#c9d6ee"></span>'.join(f'<a style="display:flex;align-items:center;gap:6px;font-size:15px;font-weight:700;color:#3d5a86;white-space:nowrap">{ic(i)}{t}{sm}</a>' for i,t in links)
    return (f'<div class="tp6 tm"><div class="tt"><div class="tx"><div class="k">SLEEP · {kick}</div><h1>{h1}</h1><p>{lead}</p></div>{art(artobj)}</div>'
            f'<div class="band">{band}</div><div style="padding:12px 14px 14px;display:flex;gap:12px;align-items:center">{lk}</div></div>')
def picker(q,items,on,ab,as_):
    f=''.join(f'<figure class="{"on" if k==on else ""}"><div class="im"><img src="{S}{p}">'+(f'<span class="tk7"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span>' if k==on else '')+f'</div><figcaption>{c}</figcaption></figure>' for k,(p,c) in enumerate(items))
    return f'<h3 class="bq">{q}</h3><div class="sg">{f}</div><div class="hw7"><div><b>{ab}</b><span>{as_}</span></div></div>'
def glance(t,sub,tiles,line):
    cls='gsx two' if len(tiles)==2 else 'gsx'
    tl=''.join(f'<div><b>{a}</b><span>{b}</span></div>' for a,b in tiles)
    return f'<div class="c5"><div class="hd5"><div><b>{t}</b><small>{sub}</small></div>{CVg}</div><div class="{cls}" style="margin-top:12px">{tl}</div><p class="ml7">{ic(line[0],SOFT)}{line[1]}</p></div>'
def skill(t,sub,ph,hard=None):
    h=(f'<div class="pr"><span class="ib" style="background:#dde7fa">{ic(HEART)}</span><div><b>{hard[0]}</b><span>{hard[1]}</span></div>{CVg}</div>' if hard else '')
    return f'<div class="c5"><div class="hd5"><div><b>{t}</b><small>{sub}</small></div>{CVg}</div>{photos(ph)}{h}</div>'
def section(t,rows): return f'<h2 class="s5">{t}</h2><div class="c5" style="padding:4px 14px 4px">{rws(rows)}</div>'
def heads(k,b,s,img): return f'<div style="margin-top:14px">'+foryou(k,b,s,img)+'</div>'
def page3(fn,age,pills,top,body,nxt):
    tabs=''.join(f'<span class="on">{p}</span>' if p==pills[1] else f'<span>{p}</span>' for p in pills[0])
    html=(f'<body><div><section class="ph" id="P"><div class="top3"><span class="logo">ahead<i>.</i></span><span class="chip3">{ic("<circle cx=\'12\' cy=\'8\' r=\'3.5\'/><path d=\'M5 20c0-3.5 3-6 7-6s7 2.5 7 6\'/>",SOFT)}Leo · {age}</span></div>'
      f'<div class="pl3">{tabs}</div>'+top+body
      +(f'<div class="nx5"><div><small>{nxt[0]}</small><b>{nxt[1]}</b></div>{CVg}</div>' if nxt else '')
      +'<p class="nf5">Ages are typical. Every baby moves at their own pace.</p></section></div></body></html>')
    open(fn,'w').write(head3+html)
PAC='<circle cx="12" cy="13" r="4"/><path d="M5 9h14M12 9V5"/>'

# 1. NEWBORN
page3('sleep3_nb.html','3 weeks',(['Newborn','Longer nights','Three naps'],'Newborn'),
 topcard('NEWBORN','Welcome to<br>the night shift.','He sleeps most of the day. Just never for long.',BASS,
   picker('Bassinet, crib or play yard?<br>Any of them works.',[('bassinetnap.jpg','Bassinet'),('crib.jpg','Crib'),('playyard.jpg','Play yard')],0,
          'Small and cozy for now.','Keep it in your room. A firm, flat mattress and a fitted sheet, nothing else.'),
   [(SHIELD,'Safe sleep setup'),(WRAP,'Swaddling')]),
 glance('But is he sleeping enough?','He’ll take what he needs.',[('16–17','Hours a day'),('1–2','Hours at a time')],(BOTTLE,'He’ll wake to feed. That’s exactly right.'))
 +skill('Shh, shh, shh.','Every baby has a favorite way to settle.',[('cry-shush.jpg','Snuggle','Close and calm'),('cry-walk.jpg','Sway','Small and slow'),('cry-pacifier.jpg','Pacifier','Offer it at sleep')],
        ('Not every night goes to plan.','Only sleeps on you, or up at 2 am?'))
 +section('Someone else can take a turn.',[(SWAP,'Sleep in shifts','Take turns getting one long stretch.'),(MOON,'Night feeds, the easy way','Dim light, quiet voice, back to bed.'),(HEART,'The fog is real','Low for 2+ weeks? Tell your doctor.')])
 +heads('COMING UP · AROUND 6–8 WEEKS','Is that… a longer stretch?','His body clock is switching on.','hu-moon.svg'),
 ('Next · from about 6 weeks','Longer nights'))

# 2. LONGER NIGHTS: the one place the year curve lives, as an interaction
band=('<div class="sw9"><span class="on">Now</span><span>4 months</span><span>9 months</span></div><div style="margin-top:10px">'+journey(2,'Leo now')+'</div>'
      '<div class="hw7"><div><b>Little by little, nights get longer.</b><span>Night wakes still happen. Each week, the longest stretch tends to grow.</span></div></div>')
page3('sleep3_ln.html','2 months',(['Newborn','Longer nights','Three naps'],'Longer nights'),
 topcard('LONGER NIGHTS','Hang in there.<br>It’s getting better.','The adrenaline wore off. The longer nights are on their way.',ZZZ,band,
   [(MOON,'His nights'),(CLOCK,'The 4-month shift')]),
 glance('Sleeping through the night?','Not yet, and that’s normal.',[('14–17','Hours a day'),('5–6','Hours is a “night”')],(BOTTLE,'Night feeds are still part of it.'))
 +skill('Catch the yawn.','Sleepy is easier than overtired.',[('yawn.jpg','Yawning','Wind down'),('sleepy.jpg','Rubbing eyes','Lights low'),('overtired.jpg','Fussing','Soothe him')],
        ('Not every night goes to plan.','Short naps, or up a lot at night?'))
 +section('Help his body clock along.',[(SUN,'Keep days bright','Daylight and chatter by day. Dim and quiet at night.'),(DOWN,'Put him down drowsy','Sleepy but awake, so he learns to settle.'),(BOOK,'Start a bedtime routine','A few steps, same order, every night.')])
 +heads('COMING UP · ROLLING','Bye-bye, swaddle.','At his first try to roll, switch to a sleep sack.','hu-sack.svg'),
 ('Next · around 5 months','Three naps'))

# 3. THREE NAPS
page3('sleep3_tn.html','6 months',(['Longer nights','Three naps','Two naps'],'Three naps'),
 topcard('THREE NAPS','Finally, some<br>real sleep.','Now let’s make it last.',BOOKA,
   picker('Same steps, every night.<br>Let’s build his routine.',[('pajamas.jpg','Pajamas'),('feed.jpg','A feed'),('book.jpg','A book')],2,
          'A story, then into bed.','Short and sweet. After a few weeks, the book alone says “sleep is next.”'),
   [(SUN,'A day of naps'),(MOON,'Bedtime routine')]),
 glance('Is he getting enough sleep?','Look at the whole day, not one nap.',[('12–16','Hours a day'),('3','Naps a day')],(BOTTLE,'Some babies still feed at night. That’s okay.'))
 +skill('Can he drift off on his own?','It’s a skill. It takes practice.',[('down.jpg','Down awake','Sleepy, not asleep'),('pickup.jpg','Check in','Calm and quick'),('night.jpg','Keep it boring','Dim and quiet')],
        ('Not every night goes to plan.','Short naps or early mornings?'))
 +section('Just when you had him figured out.',[(HEART,'Teeth, colds and trips','Sleep slips for a bit, then comes back.'),(CLOCK,'Short naps?','The next one may just come sooner.'),(CRIB,'Thinking about sleep training?','Only if it feels right for your family.')])
 +heads('COMING UP · PULLING UP','Lower his crib mattress.','Do it before he can pull to stand.','hu-crib.svg'),
 ('Next · around 7 months','Two naps'))

# 4. TWO NAPS
page3('sleep3_two.html','9 months',(['Three naps','Two naps','One nap'],'Two naps'),
 topcard('TWO NAPS','Wait, he was<br>sleeping so well!','A new skill or missing you can wake him again. It passes.',CRIBA,
   picker('Up again?<br>Let’s figure out why.',[('standing.jpg','Standing up'),('goodbye.jpg','Missing you'),('nightwake.jpg','Just awake')],0,
          'Look who’s standing!','Practice sitting back down by day. At night, lay him down once, then let him work it out.'),
   [(MOON,'Why he’s waking again')]),
 glance('How much sleep now?','About the same, in fewer naps.',[('12–16','Hours a day'),('2','Naps a day')],(SUN,'Most drop the third nap around 7–9 months.'))
 +section('Bye-bye, catnap.',[(CLOCK,'Ready for two naps?','He fights the catnap or stays up late.'),(MOON,'Move bedtime earlier','Just while he gets used to a longer day.'),(SUN,'Up before the sun?','Keep the room dark and mornings boring.')])
 +heads('FOR YOU','This isn’t on you.','Every family hits these bumps. Same routine, and it settles.','hu-door.svg'),
 ('Next · 13–18 months','One nap'))
