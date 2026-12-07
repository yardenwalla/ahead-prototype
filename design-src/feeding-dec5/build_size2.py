src=open('build_vitd.py').read()
exec(src[:src.index("\nbody=f'''")])
I.update(RUL='<path d="M3 15l12-12 6 6-12 12z"/><path d="M7 11l2 2M10 8l2 2M13 5l2 2"/>',TWO='<circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4"/>',CAL='<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',PH='<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>')
def r3b(bg,ic,b,sp): return f'<div class="r3"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
sizes=[(15,''),(17,''),(19,'on'),(21,''),(24,'box'),(27,'')]
strip=''.join(f'<div class="sz {c}"><i style="width:{8+n-14}px;height:{8+n-14}px"></i><b>{n}</b>{"<em>Often in the box</em>" if c=="box" else ""}</div>' for n,c in sizes)
css='''<style>
.chev{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2.2;flex:none}
.res{background:#fff;border-radius:18px;padding:16px;margin-top:10px}
.mad{font-size:21px;font-weight:700;line-height:1.75;color:#2a2430;margin:4px 4px 12px;letter-spacing:-.01em}
.ch{display:inline-flex;align-items:center;gap:2px;background:#fff;color:var(--fi);border-radius:12px;padding:1px 6px 1px 10px;box-shadow:0 1px 0 #eac4d2;white-space:nowrap}
.ch svg{width:16px;height:16px;stroke:var(--fi);fill:none;stroke-width:2.4}
.gl{display:flex;justify-content:space-between;font-size:13.5px;color:#8d8590;padding:7px 0;border-top:1px solid #f3e6ea}
.res .gl:nth-of-type(1){margin-top:14px}
.gl b{color:#5d5560;font-weight:700}
.gl.on span,.gl.on b{color:var(--fi)}
.res .big{font-size:34px;font-weight:800;letter-spacing:-.02em;color:#2a2430;line-height:1}
.res .big em{font-style:normal;font-size:16px;font-weight:700;color:#7a6270;margin-left:6px;letter-spacing:0}
.res p{margin:6px 0 0;font-size:14.5px;color:#5d5560;line-height:1.4}
.big{font-family:Nunito;font-weight:800;font-size:46px;color:#3d5f9e;line-height:1}
.big small{display:block;font-family:Figtree;font-size:13px;font-weight:700;letter-spacing:.8px;color:#6f8fc8;margin-top:6px;text-transform:uppercase}
.bigq{font-size:22px;font-weight:700;line-height:1.25;margin:10px 0 14px}

.cmpc .big{color:#2a2430}.shp{margin:0 0 12px;font-size:14.5px;color:#6d6570}.shs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.shs>div{text-align:center}.sv{background:#fbf6f2;border-radius:14px;padding:12px 8px 8px}.sv svg{width:100%;height:52px}.shs b{display:block;font-size:14.5px;margin-top:8px;color:#2a2430}.shs span{display:block;font-size:12.5px;color:#7d7580;line-height:1.35;margin-top:2px}.szp{border-radius:16px;overflow:hidden;position:relative;margin:-2px -2px 14px}.szp img{width:100%;display:block;aspect-ratio:16/8;object-fit:cover}
.szp .lb{position:absolute;left:12px;bottom:10px;background:rgba(255,255,255,.92);border-radius:10px;padding:4px 9px;font-size:12.5px;font-weight:700;color:#5b3a4a}
.szs{display:flex;justify-content:space-between;align-items:flex-end;margin-top:14px;padding-top:12px;border-top:1px solid #f3e6ea}
.sz{display:flex;flex-direction:column;align-items:center;gap:5px;width:44px;position:relative}
.sz i{border-radius:50%;border:2px solid #e3cbd5;display:block}.sz b{font-size:12.5px;color:#9a8f96;font-weight:600}
.sz.on i{border-color:var(--fi);background:#f8dbe6}.sz.on b{color:#fff;background:var(--fi);border-radius:9px;padding:0 7px}
.sz em{position:absolute;top:-18px;white-space:nowrap;font-style:normal;font-size:10.5px;color:#a0712a;font-weight:700}
</style>'''
CHK='<path d="M5 12l5 5 9-10"/>'
def ck(bg,t): return f'<div class="ckr"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{CHK}</svg></span><b>{t}</b></div>'
def fl(fill,stroke,extra=''):
    return f'<svg viewBox="0 0 80 60"><path d="M8 10 L72 10 L48 36 L48 54 L32 54 L32 36 Z" fill="{fill}" stroke="{stroke}" stroke-width="2.4" stroke-linejoin="round"/>{extra}</svg>'
classic=fl('#ffffff','#b9a7b0'); soft=fl('#f8dbe6','#c47f9b')
angled='<svg viewBox="0 0 80 60"><path d="M2 18 L78 18 L48 34 L48 54 L32 54 L32 34 Z" fill="#ffffff" stroke="#b9a7b0" stroke-width="2.4" stroke-linejoin="round"/></svg>'
def mini(x,fill,stroke,top=10,w=24):
    return f'<path d="M{x-w} {top} L{x+w} {top} L{x+7} 34 L{x+7} 54 L{x-7} 54 L{x-7} 34 Z" fill="{fill}" stroke="{stroke}" stroke-width="2.2" stroke-linejoin="round"/>'
mat='<svg viewBox="0 0 80 60">'+mini(22,'#ffffff','#b9a7b0',14,18)+mini(58,'#f8dbe6','#c47f9b',14,18)+'</svg>'
ang='<svg viewBox="0 0 80 60">'+mini(22,'#ffffff','#b9a7b0',12,16)+mini(58,'#ffffff','#b9a7b0',24,22)+'</svg>'
insert=fl('#ffffff','#b9a7b0','<path d="M24 18 L56 18 L45 34 L45 50 L35 50 L35 34 Z" fill="#f8dbe6" stroke="#c47f9b" stroke-width="2.2" stroke-linejoin="round"/>')
css2=css.replace('</style>','.mth{display:flex;gap:14px;align-items:center;margin:2px 0 14px}.mth img{width:112px;height:76px;object-fit:cover;border-radius:14px;flex:none}.mth b{display:block;font-size:16px;color:#2a2430}.mth span{font-size:14px;color:#6d6570}.cmpc h2{margin:2px 0 12px}.res small{display:block;font-size:13px;font-weight:700;color:#6d6570;margin-bottom:4px}.res .big{color:var(--fi)}.wr{margin-top:12px;padding-top:10px;border-top:1px solid #f3e6ea;font-size:13.5px;color:#7d7580;line-height:1.4}.ckr{display:flex;align-items:center;gap:12px;padding:9px 0;border-top:1px solid #f1ece8}.mi h2+.ckr{border-top:0}.shs{grid-template-columns:repeat(4,1fr)!important;gap:8px!important}.shs span{font-size:12px!important}.ckr .i{width:36px;height:36px;border-radius:11px;display:flex;align-items:center;justify-content:center;flex:none}.ckr svg{width:18px;height:18px;stroke:var(--fi);fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.ckr b{font-weight:500;font-size:15.5px;color:#2a2430}.shf{margin:10px 0 0;font-size:13.5px;color:#7d7580}.tph{position:relative;border-radius:16px;overflow:hidden;margin:-2px -2px 14px}.tph img{display:block;width:100%;aspect-ratio:16/8;object-fit:cover}.tph .lb{position:absolute;left:12px;top:10px;background:rgba(255,255,255,.93);border-radius:10px;padding:5px 10px;font-size:13px;font-weight:700;color:#5b3a4a}.hlp{margin:-6px 4px 12px;font-size:14px;color:#7d6a74}.ans{display:flex;align-items:center;gap:14px;background:#fff;border-radius:18px;padding:16px}.at{flex:1}.at small{display:block;font-size:13px;font-weight:700;color:#8d7a84;margin-bottom:2px}.at .big{font-size:38px;font-weight:800;color:var(--fi);line-height:1;letter-spacing:-.02em}.at p{margin:8px 0 0;font-size:14px;color:#5d5560;line-height:1.4}.big2{font-size:22px;font-weight:800;color:#2a2430;line-height:1.2;letter-spacing:-.01em}.big2 em{font-style:normal;color:var(--fi)}.mad{margin-bottom:10px!important}.step1{margin:0 4px 2px;font-size:14.5px;color:#7d6a74}.ring{width:76px;height:76px;flex:none}.wear{margin:12px 4px 2px;font-size:13px;color:#8d7a84}</style>')
body=f"""<div><section class="wph" id="SZ">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Flange size</div>
 <h1>The one in the box might not be yours.</h1>
 <p class="lead">A few millimeters can make a surprisingly big difference.</p>
 <div class="cmpc">
  <div class="tph"><img src="assets/feeding_new/fl-sizes.png"></div>
  <p class="step1">Measure just the nipple, before pumping.</p>
  <div class="mad">My nipple measures <span class="ch">17 mm<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span>.</div>
  <div class="ans"><div class="at"><div class="big2">Try a <em>19 mm</em> flange.</div><p>A starting point. Check both sides, then see how it feels.</p></div>
   <svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#fff" stroke="#c47f9b" stroke-width="3" stroke-dasharray="6 5"/><circle cx="50" cy="50" r="36" fill="#f3c6d6" stroke="#b46a8a" stroke-width="2.5"/><text x="50" y="55" text-anchor="middle" font-size="15" font-weight="700" fill="#7a3d58" font-family="Figtree">17</text></svg></div>
  <p class="wear">Brands size differently. Check your pump’s guide, too.</p>
 </div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:6px">The real test? How it feels.</h2>
  {ck('var(--t2)','Moves freely without rubbing.')}{ck('var(--t4)','No pinching or pain.')}{ck('var(--t3)','Milk flows well.')}
 </div></div>
 <div class="mo" style="margin-top:12px"><div class="mi"><h2 style="margin-bottom:2px">So many shapes out there.</h2><p class="shp" style="margin:0 0 12px;font-size:14.5px;color:#6d6570">Get your size right first. Then, if something’s off:</p>
  <div class="shs" style="grid-template-columns:repeat(3,1fr)!important"><div><div class="sv">{mat}</div><b>Soft</b><span>Rubbing or sore? Try softer.</span></div>
  <div><div class="sv">{ang}</div><b>Wider</b><span>Rim pressing in? Try wider.</span></div>
  <div><div class="sv">{insert}</div><b>Insert</b><span>Between sizes? Try an insert.</span></div></div>
  <p class="shf">One change at a time. And check it fits your pump.</p></div></div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Still not comfy? A lactation consultant can help you find your fit.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>"""
open('size.html','w').write(head+css2+body+'</body></html>')
