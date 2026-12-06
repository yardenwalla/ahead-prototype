src=open('build_size.py').read()
exec(src[:src.index("\nbody=f'''")+1])
I.update(MOVE='<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>',NOP='<circle cx="12" cy="12" r="8"/><path d="M8 12h8"/>',FLOW='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>',
FUN='<path d="M4 6h16l-6 7v6h-4v-6z"/>',FUN2='<path d="M4 6c4-1 12-1 16 0l-6 7v6h-4v-6z"/>',INS='<path d="M4 6h16l-6 7v6h-4v-6z"/><path d="M9 9h6l-2 3v5"/>',WEAR='<path d="M5 9a7 7 0 0 1 14 0v3a7 7 0 0 1-14 0z"/><path d="M12 6v3"/>')
sizes=[15,17,19,21,24,27]
row=''.join(f'<div class="hz{" on" if n==17 else ""}"><i style="width:{n+6}px;height:{n+6}px"></i><span>{n}</span></div>' for n in sizes)
css3=css+'''<style>
.mk .drops .dr{opacity:1}
.mk .drops .dr.on:after{display:none}
.mk .drops .dr small{white-space:nowrap;color:#5d5560;font-weight:600;font-size:12px;margin-top:8px;padding:3px 0}
.mk .drops .dr.on small{background:var(--fi);color:#fff;border-radius:99px;padding:3px 10px}
.mk .mkb2 h3{font-size:22px;margin:0 0 6px}
.mk .mkb2 p{margin:0;font-size:15px;line-height:1.45;color:#4a4350}
.mk{background:linear-gradient(170deg,#fbe2eb,#fdeef3);border-radius:26px;padding:16px;margin-top:20px}
.mkb{background:#fff;border-radius:18px;padding:14px 14px 6px;margin-top:12px}
.mkb h3{font-size:18px;margin:0 0 6px}
.mkb2{border-top:1px solid #f1cbd8;margin-top:14px;padding-top:14px}
.mkb2 h3{font-size:18px;margin:0 0 2px}
.mkb2 .r3+.r3{border-top-color:#f1cbd8}

.hzs{display:flex;justify-content:space-between;align-items:flex-end;padding:6px 2px 0}
.hz{display:flex;flex-direction:column;align-items:center;gap:8px}
.hz i{display:block;border-radius:50%;border:2.4px solid #e2b9ca;background:#fff}
.hz span{font-size:12.5px;color:#8d8590;font-weight:600;padding:1px 8px;border-radius:10px}
.hz.on i{border-color:var(--fi);background:#f3c6d6}.hz.on span{background:var(--fi);color:#fff}
.cap{font-size:12.5px;color:#8d8590;margin:12px 2px 0;text-align:center}
.szph{border-radius:16px;overflow:hidden;margin:-4px -4px 16px}.szph img{display:block;width:100%;aspect-ratio:16/7;object-fit:cover}
.mkb2 h3{margin:16px 0 4px}
</style>'''
body=f'''<div><section class="wph" id="SZ">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Flange size</div>
 <h1>The one in the box might not be yours.</h1>
 <p class="lead">A few millimeters can make a surprisingly big difference.</p>
 <div class="mk">
  <div class="szph"><img src="assets/feeding_new/fl-sizes.png"></div>
  <div class="hzs">{row}</div>
  <p class="cap">Your nipple, in mm, measured across the base</p>
  <div class="mkb2"><h3>Start with a 19 mm flange.</h3><p>A little bigger than your nipple. Measure each side before pumping, just the nipple.</p></div>
 </div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">The real test? How it feels.</h2><div class="rows3">
  {r3b('var(--t2)','MOVE','Moves freely.','No rubbing along the sides of the tunnel.')}
  {r3b('var(--t4)','NOP','No pinching.','A gentle pull is fine. Pain isn’t.')}
  {r3b('var(--t3)','FLOW','Milk flows well.','If not, try the next size up or down.')}
 </div></div></div>
 <div class="rows2" style="margin-top:12px"><div class="r2"><span class="i" style="background:var(--t1)"><svg viewBox="0 0 24 24">{I['FUN']}</svg></span><div><b>Hard, soft, angled or an insert?</b><span>Size comes first. Shape is about comfort.</span></div>{gch}</div></div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Still not comfy? A lactation consultant can help you find your fit.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
open('size.html','w').write(head+css3+body+'</body></html>')
