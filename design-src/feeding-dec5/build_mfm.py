src=open('base15.html').read()
headp=src[:src.index('<section class="ph" id="P">')]
headp=headp.replace('Newborn · your base + new heads up','Milk feeds · main')
CV='<svg class="cv" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
SUN='<svg class="ic" viewBox="0 0 24 24" style="stroke:#e39a3a"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>'
EVE='<svg class="ic" viewBox="0 0 24 24" style="stroke:#c0705a"><path d="M3 18h18M6 21h12M7 15a5 5 0 0 1 10 0M12 5v4M4.5 11l1.5 1M19.5 11l-1.5 1"/></svg>'
MOON='<svg class="ic" viewBox="0 0 24 24" style="stroke:#8f4a68"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
SC={'day':'<svg class="sn" viewBox="0 0 120 110"><ellipse cx="96" cy="16" rx="22" ry="7" fill="#fff7ef"/><path d="M40 28l7 7M68 12v10M96 40l-6 4M18 58h8M114 52v4" stroke="#e6b768" stroke-width="3" stroke-linecap="round"/><circle cx="72" cy="66" r="30" fill="#eec57c"/><path d="M6 92 Q 60 78 120 64 V110 H6z" fill="#e8c9c5"/></svg>',
 'eve':'<svg class="sn" viewBox="0 0 120 110"><ellipse cx="30" cy="22" rx="20" ry="6" fill="#fbe9ee"/><circle cx="66" cy="84" r="30" fill="#ef9f86"/><path d="M0 88 Q 60 74 120 82 V110 H0z" fill="#e7b9c6"/><path d="M0 98 Q 60 90 120 96 V110 H0z" fill="#dca6b8"/></svg>',
 'night':'<svg class="sn" viewBox="0 0 120 110"><path d="M86 18a24 24 0 1 0 22 34 20 20 0 0 1-22-34z" fill="#f4e3b5"/><g fill="#f4e3b5"><circle cx="30" cy="22" r="2"/><circle cx="54" cy="44" r="1.6"/><circle cx="18" cy="62" r="1.8"/><circle cx="62" cy="14" r="1.4"/><circle cx="104" cy="86" r="1.6"/></g><path d="M0 96 Q 60 84 120 92 V110 H0z" fill="#3d4472"/></svg>'}
PAL={'day':('#f9e6de','#f1d6cf','#a2683f','#2f2430','#7d6a72','#8f2f5a','rgba(255,255,255,.4)','#fff','#3c1f2e'),
     'eve':('#f9e1e8','#efcdd9','#a04a6a','#2f2430','#7d6a72','#8f2f5a','rgba(255,255,255,.4)','#fff','#3c1f2e'),
     'night':('#2f3458','#3b416b','#c7b8ec','#fff','#cfd0e6','#f2c6d8','rgba(255,255,255,.1)','#fff','#e9e6f5')}
ST={'day':('A little more breathing room.','Feeds may be getting further apart.','See what a day looks like'),
    'eve':('Hungrier than yesterday?','Some days he’ll want extra feeds. It passes.','Hungrier days'),
    'night':('Finally asleep. Do I wake him?','Most babies his age can wake you for feeds.','Nights')}
M={'nurse':dict(tiles=[('7–9','Feeds'),('2–4 hrs','Apart'),('6+','Wet diapers')],note='In 24 hours · Alongside steady growth',
     hu=('COMING UP · WHEN YOU’RE READY','Ready for a first bottle?','Someone else can take a turn.','assets/feeding/pace-step-1.jpg'),
     rows=[('#fbe3ea','BOT','Packing milk for time apart'),('#e6eefa','NOTE','A cheat sheet for his caregiver'),('#fdf0dc','PUMP','Pumping &amp; bottles'),('#ece9f7','DROP','Vitamin D drops')]),
   'formula':dict(tiles=[('4–5 oz','A bottle'),('3–4 hrs','Apart'),('6+','Wet diapers')],note='A guide, not a target · Alongside steady growth',
     hu=('COMING UP · TIME APART','Heading out for a bit?','A cheat sheet for the next shift.','assets/feeding/pace-level.jpg'),
     rows=[('#fbe3ea','BOT','Bottles &amp; formula'),('#ece9f7','DROP','Vitamin D drops')])}
IC={'BOT':'<path d="M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3M8 13h8"/>','NOTE':'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>','PUMP':'<path d="M4 8h9l3 3v4l-3 3H4z"/><path d="M16 13h4"/>','DROP':'<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>'}
def page(state,meth):
    bg,band,k,h,p,a,off,on,ont=PAL[state]; m=M[meth]; t,l,lk=ST[state]
    sw=''.join(f'<div class="{"on" if s==state else ""}">{ic}{lab}</div>' for s,ic,lab in [('day',SUN,'Day'),('eve',EVE,'Evening'),('night',MOON,'Night')])
    css=f'''<style>.tp6{{background:{bg}}}.tp6 .k{{color:{k}}}.tp6 h1{{color:{h}}}.tp6 p,.an6 span{{color:{p}}}.tp6 .band{{background:{band}}}.an6 b{{color:{h}}}.an6 a{{color:{a}}}.an6 a .cv{{stroke:{a}}}
.tp6 .sw5 div{{background:{off};color:{ont}}}.tp6 .sw5 div.on{{background:{on};color:#3c1f2e}}.ph3 img{{aspect-ratio:1}}</style>'''
    tiles=''.join(f'<div><b>{v}</b><span>{lab}</span></div>' for v,lab in m['tiles'])
    rows=''.join(f'<div class="rr"><span class="ib" style="background:{bg2}"><svg class="ic" viewBox="0 0 24 24" style="stroke:#8f4a68">{IC[ic]}</svg></span><b>{tt}</b>{CV}</div>' for bg2,ic,tt in m['rows'])
    hk,hb,hs,himg=m['hu']
    body=f'''<section class="ph" id="P">
 <div class="bar"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>
 <div class="hd"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 2 months</small></div><span></span></div>
 <div class="pills"><span class="pill">Newborn</span><span class="pill on">Milk feeds</span><span class="pill">Ready for solids</span><span class="pill">First</span></div>
 <div class="tp6"><div class="tt"><div class="tx"><div class="k">FINDING A RHYTHM</div><h1>Days and nights are taking shape.</h1><p>More rhythm, and a few surprises.</p></div>{SC[state]}</div>
  <div class="band"><div class="sw5">{sw}</div></div>
  <div class="an6"><b>{t}</b><span>{l}</span><a>{lk} {CV}</a></div></div>
 <div class="c5"><div class="hd5"><div><b>How much milk, these days?</b><small>What’s typical at 2 months</small></div></div>
  <div class="gs">{tiles}</div>
  <p class="gn">{m['note']}</p></div>
 <div class="c5"><div class="hd5"><div><b>Everything’s fascinating now.</b><small>Distracted or done? Here’s how to tell.</small></div>{CV}</div>
  <div class="ph3"><figure><img src="assets/feeding_new/ryb-away.png" style="object-position:50% 40%"><figcaption><b>Looks away</b><span>Not done yet</span></figcaption></figure><figure><img src="assets/feeding_new/ryb-fast.png" style="object-position:50% 40%"><figcaption><b>Finishes quickly</b><span>Can still be full</span></figcaption></figure><figure><img src="assets/feeding_new/ryb-slow.png" style="object-position:40% 40%"><figcaption><b>Slows down</b><span>Just pausing</span></figcaption></figure></div>
  <div class="pr"><span class="ib" style="background:#fbdbe5"><svg class="ic" viewBox="0 0 24 24" style="stroke:#8f4a68"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg></span><div><b>Not every feed goes to plan.</b><span>Distracted, fussy or refusing?</span></div>{CV}</div></div>
 <h2 class="s5">A little help for you, too.</h2>
 <div class="hu5"><div><small>{hk}</small><b>{hb}</b><span>{hs}</span></div><img src="{himg}">{CV}</div>
 <div class="c5" style="padding:6px 14px">{rows}</div>
 <div class="nx5"><div><small>Next · from about 4 months</small><b>Ready for solids</b></div>{CV}</div>
 <p class="nf5">Ages are typical. Every baby moves at their own pace.</p>
</section></div></body></html>'''
    return headp+css+body
for st in ['day','eve','night']:
    open(f'mfm_{st}.html','w').write(page(st,'nurse'))
open('mfm_formula.html','w').write(page('day','formula'))
