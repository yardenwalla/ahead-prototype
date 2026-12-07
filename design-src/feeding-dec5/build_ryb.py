src=open('build_size.py').read()
exec(src[:src.index("\nbody=f'''")+1])
I.update(EYE='<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',FAST='<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',SLOW='<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/>',
TURN='<path d="M4 12a8 8 0 1 0 3-6.3"/><path d="M4 4v4h4"/>',HANDS='<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V5a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.4-1.8L8 13"/>',MOUTH='<path d="M7 13c2 2 8 2 10 0"/><circle cx="12" cy="12" r="9"/>',DROP2='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>')
ST={'away':('Wait, what was that noise?','He might be distracted, not done. Try a quiet spot, then offer again if he still seems hungry.'),
'fast':('He’s getting good at this.','Shorter feeds can be normal now. His diapers and growth tell you more than the clock.'),
'slow':('Taking a little breather?','Give him a moment. If he still seems hungry, offer more. If he’s done, that’s okay too.')}
CH=[('away','EYE','Looks away'),('fast','FAST','Finishes quickly'),('slow','SLOW','Slows down')]
css='''<style>
.rp{border-radius:16px;overflow:hidden;margin:-2px -2px 14px}.rp img{display:block;width:100%;aspect-ratio:16/8.5;object-fit:cover}
.bs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
.bs div{display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 4px;border-radius:14px;background:rgba(255,255,255,.3);font-size:13.5px;font-weight:600;color:#7a6470;border:1.5px solid transparent;text-align:center;line-height:1.2}
.bs div.on{background:#fff;box-shadow:0 2px 8px rgba(120,50,80,.1);color:#2f2430;border-color:#c88aa5}
.bs svg{width:21px;height:21px;fill:none;stroke:var(--fi);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ra{margin-top:14px;padding-top:12px;border-top:1px solid rgba(160,90,120,.18)}.ra h3{margin:0 0 4px;font-size:19px;color:#2a2430}.ra p{margin:0;font-size:15px;color:#5d5560;line-height:1.45}
.dc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:4px 0 12px}.dc div{background:#fbf6f2;border-radius:14px;padding:12px 6px;text-align:center;font-size:13.5px;font-weight:600;color:#3c2f38}
.dc svg{display:block;margin:0 auto 6px;width:22px;height:22px;fill:none;stroke:var(--fi);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.dl{margin:0;font-size:14.5px;color:#5d5560;line-height:1.45}
.lk{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid #f1ebe8;font-size:15px;font-weight:600;color:var(--fi)}
</style>'''
for st,(h,p) in ST.items():
    sel=''.join(f'<div class="{"on" if k==st else ""}"><svg viewBox="0 0 24 24">{I[i]}</svg>{t}</div>' for k,i,t in CH)
    body=f'''<div><section class="wph" id="RY">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Milk feeds</b><span></span></div>
 <div class="k">Read your baby</div>
 <h1>Apparently, everything is now fascinating.</h1>
 <p class="lead">The door, the dog, even your voice. Everything’s worth a look now. Tap what you’re noticing.</p>
 <div class="cmpc">
  <div class="rp"><img src="assets/feeding_new/ryb-{st}.png"></div>
  <div class="bs">{sel}</div>
  <div class="ra"><h3>{h}</h3><p>{p}</p></div>
 </div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:10px">And when he’s really done?</h2>
  <div class="dc"><div><svg viewBox="0 0 24 24">{I['TURN']}</svg>Turns away</div><div><svg viewBox="0 0 24 24">{I['HANDS']}</svg>Relaxes hands</div><div><svg viewBox="0 0 24 24">{I['MOUTH']}</svg>Closes mouth</div></div>
  <p class="dl">If he’s done, let him be done. No need to finish the bottle.</p>
  </div></div>
 <div class="gtk"><small>A LITTLE TRICK</small><b>Save the chat for after the feed.</b><span>A quiet, dim spot gives him less to look at. Your voice is the most interesting thing in the room.</span></div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Most feeds a struggle, or feeding much less? Call his pediatrician.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
    open(f'ryb_{st}.html','w').write(head+css+body+'</body></html>')
