src=open('build_size.py').read()
exec(src[:src.index("\nbody=f'''")+1])
V={'breast':dict(seg=0,big='Every 2–4 hours',sm='on average',line='Some feeds bunch together, and that’s okay. Let his hunger and fullness cues lead.'),
'bm':dict(seg=1,big='About 3–4 oz',sm='a bottle of breast milk',line='About 25 oz a day in all. It stays about the same until solids.'),
'formula':dict(seg=1,big='About 4–5 oz',sm='a bottle of formula, at 2 months',line='Every 3–4 hours or so. Rarely more than 32 oz a day.')}
dia=''.join('<i></i>' for _ in range(6))
css='''<style>
.gph{border-radius:16px;overflow:hidden;margin:-2px -2px 12px}.gph img{display:block;width:100%;aspect-ratio:16/7;object-fit:cover}.sg2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.sgt{background:#fff;border-radius:18px;padding:14px 14px 13px}.sgt b{display:block;font-size:30px;line-height:1;color:var(--fi);letter-spacing:-.02em}.sgt span{display:block;font-size:14px;color:#5d5560;margin-top:4px;line-height:1.3}
.dia{display:flex;gap:4px;margin-top:10px}.dia i{width:16px;height:12px;border-radius:3px 3px 7px 7px;background:#f3c6d6}
.crv{display:block;width:100%;height:24px;margin-top:8px}
.sgn{margin:12px 2px 0;font-size:14px;color:#6d5562;line-height:1.4}
.seg{display:grid;grid-template-columns:1fr 1fr;background:#f6efeb;border-radius:12px;padding:3px;margin:2px 0 14px}.seg span{text-align:center;padding:7px 0;border-radius:10px;font-size:14px;font-weight:600;color:#8d7a84}.seg span.on{background:#fff;color:#2f2430;box-shadow:0 1px 4px rgba(0,0,0,.06)}
.amt b{display:block;font-size:28px;color:#2f2430;letter-spacing:-.02em;line-height:1.1}.amt small{display:block;font-size:14px;color:#8d8590;margin-top:2px}.amt p{margin:10px 0 0;font-size:15px;color:#5d5560;line-height:1.45}
.amn{margin:12px 0 0;padding:10px 12px;background:#fbf6f2;border-radius:12px;font-size:13.5px;color:#6d6570}
.lk2{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid #f1ebe8;font-size:15px;font-weight:600;color:var(--fi)}
</style>'''
for k,v in V.items():
    segs=''.join(f'<span class="{"on" if i==v["seg"] else ""}">{t}</span>' for i,t in enumerate(['At the breast','Bottle']))
    body=f'''<div><section class="wph" id="GE">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Milk feeds</b><span></span></div>
 <div class="k">Getting enough</div>
 <h1>A quicker feed can still be a full feed.</h1>
 <p class="lead">How long he feeds doesn’t tell you how much went in. These clues tell you more.</p>
 <div class="cmpc">
  <div class="gph"><img src="assets/feeding/g-diapers.jpg"></div>
  <div class="sg2"><div class="sgt"><b>6+</b><span>wet diapers a day</span><div class="dia">{dia}</div></div>
  <div class="sgt"><b>Steady</b><span>growth along his own curve</span><svg class="crv" viewBox="0 0 120 24"><path d="M2 22 C 30 18, 60 10, 118 3" fill="none" stroke="#c47f9b" stroke-width="2.5" stroke-linecap="round"/><circle cx="118" cy="3" r="3" fill="#8f4a68"/></svg></div></div>
  <p class="sgn">His pediatrician checks his growth at each visit. Between visits, diapers are your everyday clue.</p>
 </div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:10px">So how much milk?</h2>
  <div class="seg">{segs}</div>
  <div class="amt"><b>{v['big']}</b><small>{v['sm']}</small><p>{v['line']}</p></div>
  <div class="amn">A starting point, not a target. His pediatrician’s plan comes first.</div>
  <div class="lk2">See an example day {gch.replace('#a8a1a6','#b07a92')}</div></div></div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Fewer wet diapers, feeding much less, or weight worries? Call his pediatrician.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
    if k=='breast': body=body.replace('<div class="amn">A starting point, not a target. His pediatrician’s plan comes first.</div>','<div class="amn">Nursing time doesn’t measure milk. Some feeds take 5 minutes, some take 20.</div>')
    open(f'ge_{k}.html','w').write(head+css+body+'</body></html>')
