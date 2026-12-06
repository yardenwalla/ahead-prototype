import sys,re
photo=sys.argv[1] if len(sys.argv)>1 else 'assets/feeding_new/pump-flat-sm.png'
src=open('build_pump.py').read()
# reuse head, icons, helpers by exec'ing up to body
pre=src[:src.index("body=f'''")]
exec(pre)
I['SPK']='<path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z"/>'
head2=head.replace('</style>','''
.hero{position:relative;border-radius:18px;overflow:hidden;height:190px;margin:-2px -2px 14px}
.hero img{width:100%;height:100%;object-fit:cover;display:block}
.hero .tag{position:absolute}
.stat{display:flex;align-items:baseline;gap:10px;background:#f7f1f8;border-radius:16px;padding:12px 14px;margin:6px 0 4px}
.stat b{font-size:28px;font-weight:800;letter-spacing:-.02em;color:var(--fi);white-space:nowrap}
.stat span{font-size:13.5px;color:#5d5560;line-height:1.35}
.md2{display:flex;align-items:stretch;gap:6px;margin-top:6px}
.md2>div:not(.arw){flex:1;background:#f7f2ee;border-radius:16px;padding:12px}
.md2 b{display:block;font-size:14.5px}
.md2 span{display:block;font-size:12.5px;color:#6f5a66;line-height:1.35;margin-top:2px}
.md2 .wv{width:64px;height:18px;display:block;stroke:#c98aa3;fill:none;stroke-width:2.4;stroke-linecap:round;margin-bottom:4px}
</style>''',1)
fitc=fit
def page(rows,stat_sub,pid):
    return f'''<div><section class="wph" id="{pid}">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Pumping</div>
 <h1>Let’s get you comfortable first.</h1>
 <p class="lead">Pumping shouldn’t hurt. A few little tweaks can make a big difference.</p>
 <div class="cmpc"><div class="hero"><img src="{photo}" style="object-position:50% 40%"><span class="tag" style="left:56%;top:16%"><i></i>Flange</span></div>
  <h3 class="fh" style="margin-bottom:2px">Turns out, size matters.</h3><p class="fsub">That little funnel is called a flange.</p>{fitc}
  <div class="fitn"><b>And yes,</b> you might need a different size on each side.</div></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:6px">Your pump has a little warm-up act.</h2>
  <div class="md2"><div><svg class="wv" viewBox="0 0 80 20"><path d="M2 10q4-8 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0"/></svg><b>1 · Stimulation</b><span>Quick, light pulls to get milk flowing.</span></div><div class="arw"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg><small>milk<br>flows</small></div><div><svg class="wv" viewBox="0 0 80 20"><path d="M2 14q19-16 38 0t38 0"/></svg><b>2 · Expression</b><span>Slower pulls once milk starts flowing.</span></div></div>
  <div class="fitn" style="margin:12px 0 4px"><b>No need to go full blast.</b> Start low and increase only while it feels comfortable.</div></div></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">So when do you actually pump?</h2>
  <div class="stat"><b>15–20 min</b><span>{stat_sub}</span></div>
  <div class="rows3">{rows}</div></div></div>
 <div class="trick" style="margin-top:16px"><small>A LITTLE TRICK</small><b>Scroll through his baby photos.</b><span>Believe it or not, looking at a photo of him can help get your milk flowing.</span></div>
 <div class="rows2" style="margin-top:12px">{row('var(--t2)','SPK','And now for the washing up.','Cleaning your pump parts.')}</div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Pain that won’t ease, nipple damage, or a hot, painful breast with fever? Get help.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
nurse=r3('var(--t2)','CLOCK','Just getting started?','No rush if nursing is going well.')+r3('var(--t4)','BOT','Someone else taking a feed?','Pump around then. Your body still needs the memo.')+r3('var(--t5)','SUN','Want a little milk for later?','A morning pump is a great place to start.')
ep=r3('var(--t4)','BOT','Your pump is taking his feeds.','Start soon after birth, 8–12 times a day, nights too.')+r3('var(--t5)','SUN','Not every pump will look the same.','Look at the whole day, not one session.')
open('pump2.html','w').write(head2+page(nurse,'per session, often, with a double pump. Follow your flow and comfort.','P')+'</body></html>')
open('pump2_ep.html','w').write(head2+page(ep,'per session, often, with a double pump. Flow and comfort matter more than the clock.','PE')+'</body></html>')
