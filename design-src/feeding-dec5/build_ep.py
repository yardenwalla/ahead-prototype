src=open('build_vitd.py').read()
exec(src[:src.index("\nbody=f'''")])
I.update(MOON='<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',HAND='<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V5a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.4-1.8L8 13"/>',FREE='<path d="M4 8c2 6 5 8 8 8s6-2 8-8"/><path d="M8 6l4 3 4-3"/>',PH='<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>')
def r3b(bg,ic,b,sp): return f'<div class="r3"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
S=[('6a',56,0),('9a',46,0),('12p',38,0),('3p',28,0),('6p',44,0),('9p',28,0),('12a',50,1),('3a',62,1)]
bars=''.join(f'<div class="bc"><i style="height:{h}px" class="{"nt" if n else ""}"></i><span>{t}</span></div>' for t,h,n in S)
css='''<style>
.bars{display:flex;justify-content:space-between;align-items:flex-end;height:88px;margin:6px 4px 0;padding-bottom:4px}
.bc{display:flex;flex-direction:column;align-items:center;gap:6px;width:30px}
.bc i{display:block;width:18px;border-radius:9px 9px 5px 5px;background:#e9a9c0}.bc i.nt{background:#b98aa8}
.bc span{font-size:11.5px;color:#9a8f96;font-weight:600}
.tot{display:flex;align-items:center;justify-content:space-between;background:#fff;border-radius:14px;padding:10px 14px;margin-top:12px}
.tot span{font-size:13.5px;color:#6d6570}.tot b{font-size:15px;color:var(--fi)}
.opd{font-size:12.5px;font-weight:800;letter-spacing:.9px;text-transform:uppercase;color:var(--fi);margin:2px 4px 8px}.lgd em{margin-left:auto;font-style:normal}.lgd{display:flex;gap:14px;font-size:12px;color:#8d8590;margin:10px 4px 0}.lgd i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.eph h3{font-size:20px;margin:16px 0 4px;color:#2a2430}.eph p{margin:0;font-size:15px;color:#5d5560;line-height:1.45}
</style>'''
body=f'''<div><section class="wph" id="EP">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Exclusive pumping</div>
 <h1>Every feed, by pump. That’s a lot of pumping.</h1>
 <p class="lead">A few things that make it easier to keep going.</p>
 <div class="cmpc eph">
  <div class="opd">One possible day</div>
  <div class="bars">{bars}</div>
  <div class="lgd"><span><i style="background:#e9a9c0"></i>Day</span><span><i style="background:#b98aa8"></i>Night</span><em>Illustrative, not a schedule.</em></div>
  <h3>Some sessions are smaller, and that’s normal.</h3>
  <p>Pumping isn’t always the same. Look at your daily output over time, not just one session.</p>
 </div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">Let’s keep things flowing.</h2><div class="rows3">
  {r3b('var(--t2)','MOON','Nights count too.','Aim for 8–12 pumps a day at first, overnight included.')}
  {r3b('var(--t4)','HAND','Hands-on help.','A little breast massage before or during pumping can help with flow.')}
  {r3b('var(--t3)','FREE','Hands-free pumping.','A pumping bra makes sessions easier and frees up your hands.')}
 </div></div></div>
 <div class="gtk"><small>A LITTLE TRICK</small><b>Skip the midnight trips to the kitchen.</b><span>Keep a cooler with ice packs and a clean spare set of parts by your bed. Pump, then straight back to sleep.</span></div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Supply falling, pain, or a hot breast with fever? Get help.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
open('ep.html','w').write(head+css+body+'</body></html>')
