src=open('build_ready2.py').read()
exec(src[:src.index("body=f'''")])
head=head.replace('</style>','''
.vd{background:linear-gradient(170deg,#fbe2eb,#fdeef3);border-radius:26px;padding:18px 18px 16px;margin-top:20px}
.vdt{display:flex;align-items:center;gap:14px}
.vdt svg.dr{width:64px;height:84px;flex:none}
.vdt small{display:block;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--fi)}
.vdt b{display:block;font-size:34px;font-weight:800;letter-spacing:-.02em;color:#2a2430;line-height:1.05}
.vdt span{display:block;font-size:15px;font-weight:700;color:var(--fi)}
.vd p{margin:12px 0 0;font-size:14.5px;line-height:1.45;color:#4a4350}
.cau{display:flex;gap:8px;align-items:flex-start;background:#fff;border-radius:14px;padding:10px 12px;margin-top:12px;font-size:13.5px;line-height:1.4;color:#3a3240}
.cau svg{width:17px;height:17px;stroke:var(--fi);fill:none;stroke-width:2;flex:none;margin-top:1px}
.hsub{margin:0 0 4px;font-size:13.5px;color:#7a6270}
</style>''',1)
I=dict(MILK='<path d="M10 3h4M9 6h6l-1 3v10a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V9z"/>',HEART='<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
DROPPER='<path d="M14 4l6 6M16 6l-9 9-3 1 1-3 9-9M6 18l-2 2"/>',LABEL='<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>')
def r3(bg,ic,b,sp): return f'<div class="r3"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
dropper='<svg class="dr" viewBox="0 0 64 84"><rect x="24" y="2" width="16" height="16" rx="6" fill="#c98aa3"/><rect x="27" y="16" width="10" height="34" rx="3" fill="#fff" stroke="#e2b9c8" stroke-width="2"/><path d="M27 40h10v10h-10z" fill="#f7e3b0"/><path d="M32 50v6" stroke="#e2b9c8" stroke-width="3"/><path d="M32 60c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z" fill="#f3c96a"/><ellipse cx="29.5" cy="72" rx="1.6" ry="2.6" fill="#fff" opacity=".7"/></svg>'
body=f'''<div><section class="wph" id="V">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Vitamin D</div>
 <h1>Tiny drops, big job.</h1>
 <p class="lead">Breast milk does a lot, but it needs a little help with vitamin D. That’s what these drops are for.</p>
 <div class="vd"><div class="vdt">{dropper}<div><small>For Leo</small><b>400 IU</b><span>Every day, starting now.</span></div></div>
  <p>Helps him absorb calcium and build strong bones.</p>
  <div class="cau"><svg viewBox="0 0 24 24">{I['LABEL']}</svg><span><b>Check your bottle.</b> With some brands, 400 IU is one drop. With others, it’s ½ or 1 mL.</span></div></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:2px">A few ways to give it.</h2><p class="hsub">Follow the instructions on your bottle.</p><div class="rows3">
  {r3('var(--t2)','MILK','In a little milk.','Not a full bottle, in case he doesn’t finish it.')}
  {r3('var(--t4)','HEART','Before he latches.','On your nipple, if using a single-drop product that allows it.')}
  {r3('var(--t3)','DROPPER','Inside his cheek.','Give it slowly using the supplied dispenser.')}
 </div></div></div>
 <div class="gtk"><small>A LITTLE TRICK</small><b>One less thing to remember.</b><span>Pair his drops with his first morning feed.</span></div>
</section></div>'''
open('vitd.html','w').write(head+body+'</body></html>')
