src=open('base15.html').read()
headp=src[:src.index('<section class="ph" id="P">')].replace('Newborn · your base + new heads up','Milk feeds · main v2')
CV='<svg class="cv" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
IC={'BOT':'<path d="M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3M8 13h8"/>','NOTE':'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>','PUMP':'<path d="M4 8h9l3 3v4l-3 3H4z"/><path d="M16 13h4"/>','DROP':'<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>','CLK':'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>','HEART':'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'}
Q=[('Was that a whole feed?','Probably! He’s getting efficient.','Shorter feeds can still be full ones. Diapers and growth tell you more than the clock.','How to read him'),
   ('Why is he suddenly starving?','Hungrier days come and go.','Extra feeds for a few days are normal, and they pass.','Hungrier days'),
   ('Do I still need to wake him?','Usually not, anymore.','Most babies his age can wake you for feeds. Ask if he’s on a feeding plan.','Nights'),
   ('How much should he drink?','About 7–9 feeds a day.','Often 2–4 hours apart. 6+ wet diapers a day says he’s getting enough.','See an example day')]
css='''<style>
.mq{background:#f9e6de;border-radius:24px;margin-top:14px;padding:16px 14px 14px}
.mq .k{font-size:11.5px;font-weight:800;letter-spacing:1px;color:#a2683f;margin-left:2px}.mq h1{font-size:22px;line-height:1.18;margin:6px 2px 12px;color:#2f2430}
.qg{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.qg div{position:relative;background:rgba(255,255,255,.55);border-radius:16px 16px 16px 5px;padding:10px 12px;font-size:14px;font-weight:700;color:#3c1f2e;line-height:1.3;border:1.5px solid transparent}
.qg div.on{background:#fff;border-color:#b0738c}
.qa{background:#fff;border-radius:18px;margin-top:10px;padding:13px 14px}.qa b{display:block;font-size:17px;color:#2f2430}.qa span{display:block;font-size:14px;color:#6d5a62;margin-top:3px;line-height:1.4}
.qa a{display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:14.5px;font-weight:600;color:#8f2f5a}
.pth{position:relative;margin-top:12px}.pth .st{position:relative;display:flex;gap:12px;padding:0 0 14px}.pth .st:last-child{padding-bottom:2px}
.pth .st:not(:last-child)::before{content:"";position:absolute;left:15px;top:32px;bottom:2px;border-left:2px dotted #e2bccb}
.pth .n{width:32px;height:32px;border-radius:50%;background:#fbe3ea;color:#8f2f5a;font-weight:800;font-size:14px;display:grid;place-items:center;flex:none}
.pth .st>div{flex:1;padding-top:5px}.pth b{display:block;font-size:15.5px;color:#3c1f2e}.pth span{display:block;font-size:13.5px;color:#7d7580;margin-top:1px}.pth .cv{margin-top:8px}
.hd5 b{font-size:17.5px}.tah{display:block;width:calc(100% + 28px);margin:0 -14px 12px;height:150px;object-fit:cover;object-position:50% 40%}
</style>'''
def page(sel):
    qs=''.join(f'<div class="{"on" if i==sel else ""}">{q[0]}</div>' for i,q in enumerate(Q))
    _,ab,al,lk=Q[sel]
    steps=[('1','A first bottle','A little practice, no pressure.'),('2','Packing milk for time apart','No freezer stash needed.'),('3','A cheat sheet for his caregiver','Everything for the next shift.')]
    path=''.join(f'<div class="st"><span class="n">{n}</span><div><b>{t}</b><span>{l}</span></div>{CV}</div>' for n,t,l in steps)
    rows=''.join(f'<div class="rr"><span class="ib" style="background:{bg}"><svg class="ic" viewBox="0 0 24 24" style="stroke:#8f4a68">{IC[ic]}</svg></span><b>{t}</b>{CV}</div>' for bg,ic,t in [('#fdf0dc','PUMP','Pumping &amp; bottles'),('#ece9f7','DROP','Vitamin D drops')])
    body=f'''<section class="ph" id="P">
 <div class="bar"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>
 <div class="hd"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 2 months</small></div><span></span></div>
 <div class="pills"><span class="pill">Newborn</span><span class="pill on">Milk feeds</span><span class="pill">Ready for solids</span><span class="pill">First</span></div>
 <div class="mq"><div class="k">PROBABLY ON YOUR MIND</div><h1>Feeding’s clicking. Now come the questions.</h1>
  <div class="qg">{qs}</div>
  <div class="qa"><b>{ab}</b><span>{al}</span><a>{lk} {CV}</a></div></div>
 <h2 class="s5">Life’s opening back up.</h2>
 <div class="c5" style="padding-top:0;overflow:hidden"><img class="tah" src="assets/feeding_new/bottle-dad.png"><div class="hd5"><div><b>Someone else can take a turn.</b><small>Time apart, one step at a time.</small></div></div>
  <div class="pth">{path}</div></div>
 <h2 class="s5">And the everyday stuff.</h2>
 <div class="c5" style="padding:6px 14px">
  <div class="pr" style="margin:8px 0 6px"><span class="ib" style="background:#fbdbe5"><svg class="ic" viewBox="0 0 24 24" style="stroke:#8f4a68">{IC['HEART']}</svg></span><div><b>Not every feed goes to plan.</b><span>Distracted, fussy or refusing?</span></div>{CV}</div>
  {rows}</div>
 <div class="nx5"><div><small>Next · from about 4 months</small><b>Ready for solids</b></div>{CV}</div>
 <p class="nf5">Ages are typical. Every baby moves at their own pace.</p>
</section></div></body></html>'''
    return headp+css+body
for i in range(4): open(f'mfm2_q{i}.html','w').write(page(i))
