# Sleep stage main pages, built in the Feeding main-page pattern with the Sleep (blue) palette.
import re
src=open('firstfoods_main.html').read(); head=src[:src.find('<body')]+''.join(re.findall(r'<style>.*?</style>',src[src.find('<body'):],flags=re.S))
for a,b in [('#8f2f5a','#3d5a86'),('#8f4a68','#4f6a94'),('#a04a6a','#4f6a94'),('#f9e6de','#e6edfb'),('#f1d6cf','#d7e3f8'),('#fbdbe5','#dde7fa'),('#6e3550','#3b4f73'),('#a2683f','#4f6a94'),('#3c1f2e','#25304a'),('#fdeef2','#e9effb'),('#f8f2ee','#f2f5fb'),('#eadfdd','#dfe6f3'),('#dcb6c6','#b3c4e2'),('#fbf6f2','#f6f7fb'),('#f1ebe8','#eceff5'),('#6d5a62','#5d6478'),('#7d6a72','#64708a'),('#a2593a','#4f6a94'),('#fce8de','#e6edfb'),('#c9a8b6','#a9bad8'),('#f0e6ea','#e6ebf4'),('#8f3d63','#3d5a86'),('#ecdfe3','#dbe3f1'),('#884866','#4f6a94'),('#fdeef3','#e9effb'),('#2f2430','#25304a'),('#f3ecef','#eceff5'),('#f0e2e8','#e3e9f4'),('#6d5562','#5d6478')]:
    head=head.replace(a,b)
INK='#3d5a86'; SOFT='#4f6a94'; NIGHT='#34476b'
head+='''<style>
.dstrip{margin:2px 4px 0}.dstrip .srow{margin-top:10px}
.dstrip{background:#fff;border-radius:16px;padding:10px 10px 8px;margin:0}.dstrip .srow:first-child{margin-top:0}.dstrip small{display:block;font-size:13px;font-weight:750;color:#4f6a94;margin-bottom:5px}
.dstrip svg{width:100%;display:block}.dax2{display:flex;justify-content:space-between;font-size:11.5px;color:#6f7890;margin-top:4px;padding:0 2px}
.tp8{display:flex;gap:12px;align-items:center;background:rgba(255,255,255,.78);border-radius:16px;padding:11px 13px;margin-top:12px}.tp8 b{display:block;font-size:15px;color:#2a2f3d}.tp8 span{display:block;font-size:13px;color:#5f6577;margin-top:2px;line-height:1.35}
.tp8 svg{width:24px;height:24px;fill:none;stroke:#3d5a86;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none}
.lk9{padding:10px 14px 14px}.lk9 a{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:700;color:#3d5a86}.lk9 a svg{width:18px;height:18px;fill:none;stroke:#3d5a86;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gsx{display:grid;grid-template-columns:repeat(3,1fr);background:#f3f6fc;border-radius:16px;padding:12px 4px}.gsx>div{text-align:left;padding:0 12px}.gsx>div+div{border-left:1px solid #dfe6f3}
.gsx b{display:block;font-size:21px;color:#3d5a86;white-space:nowrap}.gsx span{display:block;font-size:13px;color:#5f6577;margin-top:2px}
</style>'''
CV='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
CVg='<svg class="cv" viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:#9aa3b5;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none"><path d="M9 6l6 6-6 6"/></svg>'
def ic(p,col=INK): return f'<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:none;stroke:{col};stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round">{p}</svg>'
MOON='<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'
SUN='<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>'
HEART='<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'
CLOCK='<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'
SHIELD='<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/>'
BOOK='<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>'
WRAP='<path d="M8 4h8l1 4c2 1 3 4 3 7v3a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-3c0-3 1-6 3-7z"/>'
BOTTLE='<path d="M9.5 2.5h5M10 2.5v3l-2.2 3.2V20a1.5 1.5 0 0 0 1.5 1.5h5.4a1.5 1.5 0 0 0 1.5-1.5V8.7L14 5.5v-3"/><path d="M8 13h8"/>'
S='assets/sleep/'

def strip(sleeps,label=None,night=(13,24),tall=26):
    # hours run from 6am (0) to 6am (24)
    W=330; x=lambda h: 4+h*(W-8)/24
    out=f'<svg viewBox="0 0 {W} {tall+4}"><defs><clipPath id="c{len(sleeps)}{int(sleeps[0][0]*10)}"><rect x="4" y="2" width="{W-8}" height="{tall}" rx="10"/></clipPath></defs><rect x="4" y="2" width="{W-8}" height="{tall}" rx="10" fill="#fbf5e9"/>'
    out+=f'<rect clip-path="url(#c{len(sleeps)}{int(sleeps[0][0]*10)})" x="{x(night[0]):.1f}" y="2" width="{x(night[1])-x(night[0]):.1f}" height="{tall}" fill="#cbd8f0"/>'
    out+=f'<rect x="4" y="2" width="{W-8}" height="{tall}" rx="10" fill="none" stroke="#e3e8f2"/>'
    for a,b in sleeps:
        out+=f'<rect x="{x(a)+1:.1f}" y="7" width="{max(x(b)-x(a)-2,4):.1f}" height="{tall-10}" rx="6" fill="{INK}"/>'
    out+='</svg>'
    return (f'<div class="srow"><small>{label}</small>' if label else '<div class="srow">')+out+'</div>'
AX='<div class="dax2"><span>6 am</span><span>Noon</span><span>6 pm</span><span>Midnight</span><span>6 am</span></div>'

def page(fn,age,pills,kick,h1,lead,band,skill,glance,help_,nxt):
    tabs=''.join(f'<span class="on">{p}</span>' if p==pills[1] else f'<span>{p}</span>' for p in pills[0])
    body=(f'<body><div><section class="ph" id="P"><div class="top3"><span class="logo">ahead<i>.</i></span><span class="chip3">{ic("<circle cx=\'12\' cy=\'8\' r=\'3.5\'/><path d=\'M5 20c0-3.5 3-6 7-6s7 2.5 7 6\'/>",SOFT)}Leo · {age}</span></div>'
      f'<div class="pl3">{tabs}</div>'
      f'<div class="tp6 tm"><div class="tt"><div class="tx"><div class="k">SLEEP · {kick}</div><h1>{h1}</h1><p>{lead}</p></div></div>{band}</div>'
      +skill+glance+help_
      +(f'<div class="nx5"><div><small>{nxt[0]}</small><b>{nxt[1]}</b></div>{CVg}</div>' if nxt else '')
      +'<p class="nf5">Ages are typical. Every baby moves at their own pace.</p></section></div></body></html>')
    open(fn,'w').write(head+body)

def skillcard(title,sub,photos,hardtitle,hardsub,link=None):
    ph=''.join(f'<figure><img src="{S}{p}"><figcaption><b>{b}</b><span>{l}</span></figcaption></figure>' for p,b,l in photos)
    lk=(f'<div class="an6" style="padding:12px 2px 2px"><a style="margin-top:0;gap:8px;width:100%">{ic(link[0])}{link[1]}<span style="flex:1"></span>{CVg}</a></div>' if link else '')
    return (f'<div class="c5"><div class="hd5"><div><b>{title}</b><small>{sub}</small></div>{CVg}</div><div class="ph3">{ph}</div>'
            f'<div class="pr"><span class="ib" style="background:#dde7fa">{ic(HEART)}</span><div><b>{hardtitle}</b><span>{hardsub}</span></div>{CVg}</div>{lk}</div>')

def glancecard(title,sub,tiles,line,link):
    t=''.join(f'<div><b>{a}</b><span>{b}</span></div>' for a,b in tiles)
    return (f'<div class="c5"><div class="hd5"><div><b>{title}</b><small>{sub}</small></div>{CVg}</div><div class="gsx">{t}</div>'
            f'<p class="ml7">{ic(line[0],SOFT)}{line[1]}</p>'
            f'<div class="an6" style="padding:12px 2px 2px;border-top:1px solid #e6ebf4;margin-top:10px"><a style="margin-top:0;gap:8px;width:100%">{ic(link[0])}{link[1]}<span style="flex:1"></span>{CVg}</a></div></div>')

def helpsec(kicker,hb,hs,img,rows):
    hu=(f'<div class="hu5w" style="margin-top:12px;background:#fcecdf;border-radius:22px"><div class="hu5" style="padding:12px 14px 12px 16px"><div><small>{kicker}</small><b>{hb}</b><span>{hs}</span></div>'
        f'<img src="assets/sleep_new/{img}" style="width:64px;height:64px;transform:scale(1.25)">{CVg}</div></div>')
    tints=['#e6edfb','#fdeedd','#e6f5ec']
    rw=''.join(f'<div class="rw"><span class="ib" style="background:{tints[i%3]}">{ic(p)}</span><div><b>{b}</b><span>{s}</span></div>{CVg}</div>' for i,(p,b,s) in enumerate(rows))
    return f'<h2 class="s5">A little help for you, too.</h2>'+hu+f'<div class="c5" style="padding:4px 14px 6px;margin-top:12px">{rw}</div>'

def tip(b,s,p=MOON): return f'<div class="tp8">{ic(p)}<div><b>{b}</b><span>{s}</span></div></div>'

# ---------------- 1. NEWBORN (birth–6 weeks)
nb_sleeps=[(0.3,1.8),(3.2,5.0),(6.3,7.8),(9.0,10.8),(12.2,13.8),(15.0,17.0),(18.2,20.0),(21.2,23.2)]
band=('<div class="band" style="padding:12px 12px 14px"><div class="dstrip">'+strip(nb_sleeps,'One possible day')+AX+'</div>'
      +tip('Day or night, it’s all the same to him.','Little sleeps and feeds around the clock. A pattern comes later.')+'</div>'
      +f'<div class="lk9"><a>{ic(CLOCK)}A day of newborn sleep<span style="flex:1"></span>{CV}</a></div>')
page('sleep_nb.html','3 weeks',(['Newborn','Longer nights','Three naps'],'Newborn'),'NEWBORN',
  'Asleep, awake,<br>asleep again.','Lots of sleep, just in little pieces.',band,
  skillcard('Safe sleep, every sleep.','Naps and nights, the same three steps.',[('back.jpg','On his back','Every time'),('bare-crib.jpg','Nothing else in','Just a fitted sheet'),('room.jpg','In your room','His own bed')],
            'Not every night goes to plan.','Hard to settle, or only sleeps on you?'),
  glancecard('But is he sleeping enough?','He’ll take what he needs.',[('16–17','Hours a day'),('1–2','Hours a stretch'),('8–12','Feeds a day')],
             (BOTTLE,'Wake him to feed until his doctor says not to.'),(SUN,'Day, night, and everything in between')),
  helpsec('HAPPENING NOW · THESE FIRST WEEKS','Sleep in shifts.','Take turns so you both rest.','hu-moon.svg',
          [(WRAP,'Swaddling, step by step','Snug at the chest, loose at the hips.'),(SHIELD,'Set up his safe sleep space','What goes in, and what stays out.')]),
  ('Next · from about 6 weeks','Longer nights'))

# ---------------- 2. LONGER NIGHTS (6 weeks–5 months)
early=[(0.3,1.8),(3.2,5.0),(6.3,7.8),(9.0,10.8),(12.2,13.8),(15.0,17.0),(18.2,20.0),(21.2,23.2)]
now=[(1.0,2.5),(4.0,5.5),(7.0,8.2),(10.2,11.0),(14.0,19.6),(20.4,23.6)]
band=('<div class="band" style="padding:12px 12px 14px"><div class="dstrip">'+strip(early,'First weeks')+strip(now,'Now: one longer stretch')+AX+'</div>'
      +tip('Days bright, nights dim.','Daylight and chatter by day. Low light and quiet feeds at night.',SUN)+'</div>'
      +f'<div class="lk9"><a>{ic(MOON)}His nights, then and now<span style="flex:1"></span>{CV}</a></div>')
page('sleep_ln.html','2 months',(['Newborn','Longer nights','Three naps'],'Longer nights'),'LONGER NIGHTS',
  'Wait, was that<br>a longer stretch?','His body clock is switching on.',band,
  skillcard('Catch the yawn.','Sleepy is easier than overtired.',[('yawn.jpg','Yawning','Wind down'),('sleepy.jpg','Rubbing eyes','Lights low'),('overtired.jpg','Fussing','Help him settle')],
            'Not every night goes to plan.','Short naps, or waking up more?'),
  glancecard('Sleeping through the night?','Not yet, and that’s normal.',[('14–17','Hours a day'),('5–6','Hours is a “night”'),('Back','Every sleep')],
             (BOTTLE,'Night feeds are still part of it.'),(MOON,'A short bedtime routine')),
  helpsec('COMING UP · ROLLING','Bye-bye, swaddle.','At his first try to roll, it’s time for a sleep sack.','hu-sack.svg',
          [(CLOCK,'Around 4 months, sleep shifts','More wake-ups for a while. It passes.'),(HEART,'Protect your own sleep','Small ways to rest more.')]),
  ('Next · around 5 months','Three naps'))

# ---------------- 3. THREE NAPS (5–7 months)
three=[(0,0),(2.5,4.0),(6.5,8.0),(10.5,11.0),(13.3,24)]
three=[(2.6,4.0),(6.6,8.0),(10.3,11.3),(13.3,23.9)]
band=('<div class="band" style="padding:12px 12px 14px"><div class="dstrip">'+strip(three,'One possible day')+AX
      +'</div>'
      +tip('Watch him, not the clock.','Nap times shift a little. Follow his cues.',CLOCK)+'</div>'
      +f'<div class="lk9"><a>{ic(SUN)}A day with three naps<span style="flex:1"></span>{CV}</a></div>')
page('sleep_tn.html','6 months',(['Longer nights','Three naps','Two naps'],'Three naps'),'THREE NAPS',
  'Naps with a<br>little rhythm.','Three naps, at about the same times most days.',band,
  skillcard('Same steps, every night.','A short routine tells him sleep is coming.',[('pajamas.jpg','Pajamas','Lights down'),('feed.jpg','A feed','Then teeth'),('book.jpg','A book','Then into bed')],
            'Not every night goes to plan.','Short naps, or up too early?'),
  glancecard('Is he getting enough sleep?','Look at the whole day, not one nap.',[('12–16','Hours a day'),('3','Naps a day'),('Back','Every sleep')],
             (BOTTLE,'Some babies still feed at night. That’s okay.'),(CLOCK,'Short naps, and what helps')),
  helpsec('AROUND NOW','Thinking about sleep training?','It’s optional. Here’s what the options look like.','hu-crib.svg',
          [(BOTTLE,'Night feeds','When to ask about dropping one.'),(HEART,'Protect your own sleep','Small ways to rest more.')]),
  ('Next · around 7 months','Two naps'))

# ---------------- 4. TWO NAPS (from 7 months)
before=[(2.6,4.0),(6.6,8.0),(10.3,11.3),(14.0,23.9)]
after=[(3.0,4.5),(8.0,9.5),(13.0,23.9)]
band=('<div class="band" style="padding:12px 12px 14px"><div class="dstrip">'+strip(before,'Three naps')+strip(after,'Two naps, earlier bedtime')+AX+'</div>'
      +tip('An earlier bedtime helps.','Fewer naps can mean a longer day, so he’s tired sooner.',MOON)+'</div>'
      +f'<div class="lk9"><a>{ic(SUN)}A day with two naps<span style="flex:1"></span>{CV}</a></div>')
page('sleep_two.html','8 months',(['Three naps','Two naps','One nap'],'Two naps'),'TWO NAPS',
  'Bye-bye,<br>catnap.','Two longer naps and an earlier bedtime.',band,
  skillcard('New tricks in the crib.','Big skills can mean busy nights.',[('standing.jpg','Standing up','Practice by day'),('goodbye.jpg','Missing you','Short goodbyes'),('nightwake.jpg','Up at night','Pause first')],
            'Not every night goes to plan.','Up early, or standing in his crib?'),
  glancecard('Is he getting enough sleep?','Look at the whole day, not one nap.',[('12–16','Hours a day'),('2','Naps a day'),('Back','Every sleep')],
             (BOTTLE,'Some babies still feed at night. That’s okay.'),(CLOCK,'Signs he’s ready for two naps')),
  helpsec('COMING UP · AROUND 8–10 MONTHS','Where did you go?','Missing you at bedtime means he loves you.','hu-door.svg',
          [(SHIELD,'Lower his crib mattress','Before he pulls to stand.'),(HEART,'Protect your own sleep','Small ways to rest more.')]),
  ('Next · 13–18 months','One nap'))
