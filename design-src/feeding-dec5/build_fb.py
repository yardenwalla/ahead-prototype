src=open('build_size.py').read()
exec(src[:src.index("\nbody=f'''")+1])
I.update(BOT='<path d="M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3M8 13h8"/>',NO='<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',PUMP='<path d="M4 8h9l3 3v4l-3 3H4z"/><path d="M16 13h4"/>')
CH=gch.replace('#a8a1a6','#b07a92')
def lrow(bg,ic,b,sp): return f'<div class="lr"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div>{CH}</div>'
S=[('assets/feeding_new/ryb-slow.png','40% 40%','Calm, a little hungry'),('assets/feeding/pace-step-1.jpg','50% 40%','Let him take the nipple'),('assets/feeding/pace-level.jpg','40% 50%','Keep the bottle level')]
strip=('<span class="ar">›</span>').join(f'<figure><img src="{p}" style="object-position:{o}"><figcaption>{t}</figcaption></figure>' for p,o,t in S)
css='''<style>
.fbs{display:grid;grid-template-columns:1fr 10px 1fr 10px 1fr;align-items:center;gap:3px}.fbs figure{margin:0}.fbs img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;display:block}.fbs figcaption{text-align:center;font-size:13px;font-weight:600;color:#3c2f38;margin-top:7px;line-height:1.25}.fbs .ar{text-align:center;color:#c39aac;font-size:14px;align-self:start;margin-top:40px}.fbs{align-items:start!important}
.fbh h3{margin:16px 0 4px;font-size:19px;color:#2a2430}.fbh p{margin:0;font-size:15px;color:#5d5560;line-height:1.45}
.fbh p.ni{margin-top:10px}.lr{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid #f1ebe8}.lr:first-child{border-top:0}.lr>div{flex:1}.lr b{display:block;font-size:15.5px;color:#2a2430}.lr span:not(.i){display:block;font-size:13.5px;color:#7d7580;margin-top:1px}
.lr .i{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;flex:none}.lr .i svg{width:20px;height:20px;fill:none;stroke:var(--fi);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
</style>'''
body=f'''<div><section class="wph" id="FB">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Milk feeds</b><span></span></div>
 <div class="k">A first bottle</div>
 <h1>Someone else’s turn.</h1>
 <p class="lead">His first bottle can give you a little time to yourself.</p>
 <div class="cmpc fbh"><div class="fbs">{strip}</div>
  <h3>A little practice, no pressure.</h3><p>Let him set the pace and decide when he’s done. Not interested? Try another time.</p></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">To help you get started.</h2>
  {lrow('var(--t2)','BOT','Giving a bottle, step by step','Position, pacing and burping.')}
  {lrow('var(--t4)','NO','Won’t take a bottle yet?','Low-pressure ways to try again.')}
  {lrow('var(--t3)','PUMP','Keep your supply in the loop.','Pump around his bottle time.')}
 </div></div>
 <div class="gtk"><small>A LITTLE TRICK</small><b>You might be the distraction.</b><span>He knows you’re nearby. Step out of sight while someone else offers.</span></div>
</section></div>'''
open('fb.html','w').write(head+css+body+'</body></html>')
