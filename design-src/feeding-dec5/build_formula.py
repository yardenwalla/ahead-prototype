import sys
heap=sys.argv[1] if len(sys.argv)>1 else 'assets/feeding_new/sp-spoon.png'
level=sys.argv[2] if len(sys.argv)>2 else 'assets/feeding_new/sp-spoon.png'
head=open('bottle_head.html').read().replace('</style>','''
.seg{display:flex;background:#ffffffa8;border-radius:99px;padding:4px;gap:2px}
.seg span{flex:1;text-align:center;font-size:13px;font-weight:700;color:#7a6270;padding:8px 4px;border-radius:99px;white-space:nowrap}
.seg span.on{background:var(--fi);color:#fff}
.stp{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}
.stp div{background:#fff;border-radius:16px;padding:12px}
.stp i{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#f6dbe5;color:var(--fi);font:800 12px/1 inherit;font-style:normal}
.stp b{display:block;font-size:15px;margin-top:8px}
.stp span{display:block;font-size:13px;color:#6f6870;line-height:1.35;margin-top:2px}
.ti3.nm figcaption b,.ti3.nm figcaption span{text-align:left}
.ti3.nm img{aspect-ratio:1}
.cmpc .r3+.r3{border-top-color:#f1cbd8}
.pre2{display:flex;gap:8px;align-items:center;font-size:13.5px;color:#7a6270;margin:2px 4px 12px}
.pre2 svg{width:16px;height:16px;stroke:var(--fi);fill:none;stroke-width:1.8;flex:none}
.cmpc .ti3 figcaption span{color:#7a6270}
.fsts{margin-top:10px}
.fst{display:flex;gap:14px;align-items:center;padding:10px 2px}
.fst+.fst{border-top:1px solid #f1cbd8}
.fst img{width:72px;height:72px;border-radius:14px;object-fit:cover;flex:none}
.fst b{font-size:15.5px;color:#2a2430}
.fst span{display:block;font-size:13.5px;color:#6f5a66;line-height:1.38;margin-top:2px}
.fb{font-style:normal;display:inline-block;margin-left:6px;background:#f6d3e0;color:var(--fi);border-radius:99px;padding:1px 7px;font-size:10.5px;font-weight:800;vertical-align:2px}
.note{display:flex;gap:10px;align-items:flex-start;margin-top:12px;padding:2px 4px;font-size:14px;line-height:1.4;color:#4a4350}
.note svg{width:20px;height:20px;stroke:var(--fi);fill:none;stroke-width:1.8;flex:none;margin-top:1px}
.cmp2{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 16px}
.cmp2 .h{position:relative;border-radius:16px;overflow:hidden;aspect-ratio:1}
.cmp2 img{width:100%;height:100%;object-fit:cover;display:block}
.cmp2 .tag{left:8px;bottom:8px;font-size:12px;padding:6px 10px 6px 8px}
.cmp2 .tag.no i{background:#c4874f;box-shadow:0 0 0 3px #f6e1cc}
</style>''',1)
gch='<svg class="chev" style="color:#a8a1a6;align-self:center" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
I=dict(HAND='<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.3-2L8 14"/>',SHIELD='<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/>',DROP='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>',
SCOOP='<path d="M4 10h10a5 5 0 0 1-10 0zM14 10l6-4"/>',
CLOCK='<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
TIN='<rect x="6" y="5" width="12" height="15" rx="2"/><path d="M6 9h12"/>',
PH='<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>')
def r3(bg,ic,b,sp,top=False):
    st=' style="border-top:1px solid var(--line);margin-top:10px"' if top else ''
    return f'<div class="r3"{st}><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
def tile(src,b,sp): return f'<figure><img src="{src}"><figcaption><b>{b}</b><span>{sp}</span></figcaption></figure>'
def row(bg,ic,b,sp): return f'<div class="r2"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div>{gch}</div>'
steps=[('Wash up','Clean hands, clean bottle.'),('Water first','The amount on the label.'),('Level scoops','Flat, not packed.'),('Shake, then check','A few drops on your wrist.')]
stp=''.join(f'<div><i>{n+1}</i><b>{b}</b><span>{s}</span></div>' for n,(b,s) in enumerate(steps))
def fs(src,n,b,sp,badge=''):
    bd=f'<em class="fb">{badge}</em>' if badge else ''
    return f'<div class="fst"><img src="{src}"><div><b>{n}. {b}</b>{bd}<span>{sp}</span></div></div>'
steps=fs('assets/feeding_new/fm-wash.png',1,'First, a little prep.','Clean hands and a clean, sanitized bottle.')+fs('assets/feeding_new/fm-kettle.png',2,'Get the water ready.','Leo’s under 2 months: boil it, then let it cool about 5 minutes.')+fs('assets/feeding_new/fm-water.png',3,'Water goes in first.','Exactly the amount on the label.')+fs('assets/feeding_new/fm-level.png',4,'Level, not heaped.','Use the scoop from this tin. A little extra adds up.')+fs('assets/feeding_new/fm-wrist.png',5,'Shake, cool, check.','A few drops on your wrist before he drinks.')
body=f'''<div><section class="wph" id="F">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Making formula</div>
 <h1>Water first. Scoops second.</h1>
 <p class="lead">There’s a reason the instructions are so particular. Those little scoops make a big difference.</p>
 <div class="cmpc"><div class="seg"><span class="on">Powder</span><span>Concentrate</span><span>Ready-to-feed</span></div>
  <div class="fsts">{steps}</div></div>
 <div class="rows2" style="margin-top:16px">{row('var(--t5)','CLOCK','Can I still use this bottle?','The clock changes once he’s had a sip.')}{row('var(--t4)','TIN','Which formula?','Any standard, iron-fortified one works.')}</div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Running low, or tempted to stretch it? Never add extra water. Call his pediatrician.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
open('formula.html','w').write(head+body+'</body></html>')
