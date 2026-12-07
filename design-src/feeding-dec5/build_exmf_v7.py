import re
src=open('exday.html').read()
X=lambda h: 4+((h-6)%24)/24*92
CH='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
V={
 'nurse':dict(feeds=[7,9.5,11.5,14.5,17,19.5,22.5,3],gap=(22.5,3),parts=[3,2,2,1],
   often='Often every 2–4 hours, from the start of one feed to the next.'),
 'bottle':dict(feeds=[7,10.5,14,17.5,21,3],gap=(21,3),parts=[2,2,1,1],
   often='Often every 3–4 hours, from the start of one feed to the next.'),
}
for k,v in V.items():
    s=src
    s=s.replace('<b>Feeding · Newborn</b>','<b>Feeding · Milk feeds</b>').replace('<div class="k">Example day</div>','<div class="k">A day of feeds</div>')
    s=s.replace('<h1>What does a day with a newborn actually look like?</h1>','<h1>A day with a little shape.</h1>')
    s=s.replace('<p class="lead">Spoiler: feeds, around the clock.</p>','<p class="lead">Feeds may be spreading out, and a loose rhythm might be starting to show.</p>')
    a,b=v['gap']; L,R=X(a),X(b)
    dots=''.join(f'<i style="left:{X(h):.1f}%"></i>' for h in v['feeds'])
    band=(f'<span class="ic" style="left:4%"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg></span>'
      f'<em class="ls" style="left:{L:.1f}%;width:{R-L:.1f}%"></em>'
      f'<span class="ic" style="left:{(L+R)/2:.1f}%"><svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg></span>'
      f'<span class="bunch" style="left:{(L+R)/2:.1f}%">Longer stretch</span>'+dots)
    s=re.sub(r'(<div class="band" style="margin-top:40px">).*?(</div>)',lambda m:m.group(1)+band+m.group(2),s,flags=re.S)
    p=v['parts']
    s=re.sub(r'<div class="parts">.*?</div></div>',f'<div class="parts"><div><b>{p[0]}</b><span>Morning</span></div><div><b>{p[1]}</b><span>Afternoon</span></div><div><b>{p[2]}</b><span>Evening</span></div><div><b>{p[3]}</b><span>Overnight</span></div></div>',s,flags=re.S)
    i=s.index('<div class="rows3">'); j=s.index('</div></div></div>\n</section>')
    rows=(f'<div class="rows3"><div class="r3" style="align-items:flex-start"><span class="i" style="background:var(--t3)"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg></span><div><b>A little time between feeds.</b><span>{v["often"]}</span></div></div>'
      f'<div class="r3" style="align-items:flex-start"><span class="i" style="background:#eef1fb"><svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg></span><div><b>Wait, did he just sleep longer?</b><span>Some nights, yes. Others, not so much.</span><a>Nights {CH}</a></div></div>'
      f'<div class="r3" style="align-items:flex-start"><span class="i" style="background:var(--t5)"><svg viewBox="0 0 24 24"><path d="M3 17l5-6 4 4 4-7 5 9"/></svg></span><div><b>And suddenly, he’s hungry again.</b><span>Extra-hungry days can be normal, too.</span><a>Hungrier days {CH}</a></div></div>')
    s=s[:i]+rows+s[j:]
    s=s.replace("<h2 style=\"margin-bottom:4px\">What you'll notice</h2>","<h2 style=\"margin-bottom:4px\">What’s changing now.</h2>")
    s=s.replace("<b>An example, not a schedule.</b> Follow his cues. Your day will look different, and that's fine.","<b>An example, not a schedule.</b> Follow his cues.")
    s=s.replace('</style>','.band .bunch{top:-34px}.band .ls{position:absolute;top:7px;bottom:7px;border-radius:10px;background:#f6dc9a;opacity:.75}</style>',1)
    IC4={'w':('#fdf0d6','#e39a3a','<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>','Wake'),
     'f':('#fbe3ea','#b14d76','<path d="M9.5 2.5h5M10 2.5v3l-2.2 3.2V20a1.5 1.5 0 0 0 1.5 1.5h5.4a1.5 1.5 0 0 0 1.5-1.5V8.7L14 5.5v-3"/><path d="M8 13h8"/>','Feed'),
     'p':('#fde6da','#d07a3e','<circle cx="12" cy="12" r="8"/><path d="M9 14.5c1.6 1.4 4.4 1.4 6 0"/><path d="M9.3 10h.01M14.7 10h.01"/>','Play'),
     's':('#e9e4f6','#7a5aa8','<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>','Sleep')}
    lp='<span class="ar4">→</span>'.join(f'<div class="t4" style="background:{bg}"><svg viewBox="0 0 24 24" style="stroke:{st}">{pa}</svg><b>{lb}</b></div>' for bg,st,pa,lb in IC4.values())
    RH=f'<div class="mo" style="margin-top:16px"><div class="mi"><div class="lp4">{lp}</div><div class="bk4"><svg viewBox="0 0 300 26" preserveAspectRatio="none"><path d="M266 0 V8 Q266 16 258 16 H212 M88 16 H42 Q34 16 34 8 V2" fill="none" stroke="#a98bc4" stroke-width="1.6"/><path d="M29 7 L34 1 L39 7" fill="none" stroke="#a98bc4" stroke-width="1.6"/></svg><i>And around again</i></div>'
    RH+='<h2 style="margin:16px 0 4px">Why feed after waking?</h2><p class="rp">He’s usually hungriest when he wakes, so feeding first often makes the rest of the cycle a little smoother.</p>'
    for bg,icn,t,l in [('#fbe3ea','<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>','Hungry sooner? Feed him.',''),('#fdf0d6','<path d="M4 15h4l-4 4h4M11 9h3.5L11 12.5h3.5M17 4h3l-3 3h3"/>','Fell asleep feeding? That’s okay.',''),('#e9e4f6','<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>','At night? Feed, then back to sleep.','')]:
        RH+=f'<div class="rr2"><span class="ri" style="background:{bg}"><svg viewBox="0 0 24 24">{icn}</svg></span><div><b>{t}</b>'+(f'<span>{l}</span>' if l else '')+'</div></div>'
    RH+='</div></div>\n <div class="gk4"><small>GOOD TO KNOW</small><b>Some days still go off-script.</b><span>Growth spurts, short naps and sleepy feeds can shuffle the rhythm for a day or two.</span></div>\n '
    s=s.replace('<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">What’s changing now',RH+'<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">What’s changing now',1)
    s=s.replace('</style>','.lp4{display:flex;align-items:center;justify-content:space-between}.t4{flex:1;max-width:66px;border-radius:16px;padding:10px 0 8px;display:flex;flex-direction:column;align-items:center}.t4 svg{width:26px;height:26px;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.t4 b{font-size:14px;color:#2a2430;margin-top:4px}.ar4{color:#8d7a9a;font-size:17px}.bk4{position:relative;height:26px;margin-top:4px}.bk4 svg{position:absolute;inset:0;width:100%;height:100%}.bk4 i{position:absolute;left:50%;top:6px;transform:translateX(-50%);font-size:13px;color:#6d5a72;white-space:nowrap}.gk4{background:#fdf0dc;border-radius:20px;padding:15px 16px;margin-top:14px}.gk4 small{font-size:12px;font-weight:800;letter-spacing:.8px;color:#a3601f}.gk4 b{display:block;font-size:17px;color:#2a2430;margin:4px 0 3px}.gk4 span{font-size:14.5px;color:#5d5560;line-height:1.45}.rp{margin:0 0 6px;font-size:14.5px;color:#4f4a55;line-height:1.45}.rr2{display:flex;align-items:center;gap:12px;padding:7px 0}.rr2>div{flex:1}.rr2 b{display:block;font-size:15.5px;color:#2a2430}.rr2 span{display:block;font-size:13.5px;color:#7d7580;margin-top:1px}.rr2 .ri{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none}.rr2 .ri svg{width:21px;height:21px;fill:none;stroke:#8f4a68;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.ry{background:#fbf1d8;border-radius:16px;padding:13px 14px;margin-top:10px}.ry b{display:block;font-size:15.5px;color:#2a2430}.ry span{display:block;font-size:14px;color:#4f4a55;margin-top:3px;line-height:1.45}</style>',1)
    i=s.index('<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">What’s changing now'); j=s.index('</section>',i)
    s=s[:i]+s[j:]
    s=s.replace('<b>An example, not a schedule.</b> Follow his cues.','<b>An example, not a schedule.</b> Count from the start of one feed to the next.').replace('One possible day of feeds','One possible day')
    open(f'exmf_{k}.html','w').write(s)
