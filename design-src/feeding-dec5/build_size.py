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
body=f'''<div><section class="wph" id="SZ">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Flange size</div>
 <h1>The one in the box might not be yours.</h1>
 <p class="lead">Pumps often come with bigger sizes. A few millimeters can make pumping a lot comfier.</p>
 <div class="cmpc">
  <div class="szp"><img src="assets/feeding_new/fl-sizes.png"><span class="lb">Flanges and a sizing ruler</span></div>
  <div class="mad">My nipple measures <span class="ch">17 mm<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span>.</div>
  <div class="res"><div class="big">Try 19 mm</div><p>A little bigger than your nipple is a good place to start. Comfort has the final say.</p>
   <div class="szs">{strip}</div></div>
 </div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">Let’s get a good measurement.</h2><div class="rows3">
  {r3b('var(--t2)','RUL','Just the nipple.','Measure across the base, not the darker area around it.')}
  {r3b('var(--t4)','TWO','Both sides, please.','Each side can need its own size.')}
  {r3b('var(--t3)','CAL','Check again in a few weeks.','Your size can change as things settle.')}
 </div></div></div>
 <div class="mo" style="margin-top:12px"><div class="mi"><h2 style="margin-bottom:2px">Hard, soft, inserts? So many shapes.</h2><p class="shp">Whatever the shape, find your size first.</p>
  <div class="shs"><div><div class="sv"><svg viewBox="0 0 80 60"><path d="M8 10 L72 10 L48 36 L48 54 L32 54 L32 36 Z" fill="#ffffff" stroke="#b9a7b0" stroke-width="2.4" stroke-linejoin="round"/></svg></div><b>Classic</b><span>The usual hard plastic.</span></div>
  <div><div class="sv"><svg viewBox="0 0 80 60"><path d="M8 10 Q60 8 72 10 Q56 30 48 36 L48 54 L32 54 L32 36 Z" fill="#f8dbe6" stroke="#c47f9b" stroke-width="2.4" stroke-linejoin="round"/></svg></div><b>Soft</b><span>Bendy, and some find it comfier.</span></div>
  <div><div class="sv"><svg viewBox="0 0 80 60"><path d="M8 10 L72 10 L48 36 L48 54 L32 54 L32 36 Z" fill="#ffffff" stroke="#b9a7b0" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 18 L56 18 L45 34 L45 50 L35 50 L35 34 Z" fill="#f8dbe6" stroke="#c47f9b" stroke-width="2.2" stroke-linejoin="round"/></svg></div><b>Insert</b><span>Sizes yours down.</span></div></div></div></div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Still pinching or rubbing with a new size? A lactation consultant can fit you.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
open('size.html','w').write(head+css+body+'</body></html>')
