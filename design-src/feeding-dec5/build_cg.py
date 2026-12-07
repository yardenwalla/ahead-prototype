src=open('build_size.py').read()
exec(src[:src.index("\nbody=f'''")+1])
I.update(DRP='<path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z"/>',BOT='<path d="M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3M8 13h8"/>',WARM='<path d="M7 4c-1 2 1 3 0 5M12 4c-1 2 1 3 0 5M17 4c-1 2 1 3 0 5"/><path d="M4 12h16l-1.5 7a2 2 0 0 1-2 1.5h-9A2 2 0 0 1 5.5 19z"/>',CLK='<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',FRG='<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 10h12M9 6v2M9 13v3"/>',SHR='<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>')
DD='<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>'
def lrow(bg,ic,b,sp): return f'<div class="lr"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
S=[('assets/feeding_new/hungry-root.png','50% 40%','Hungry','Hands to mouth'),('assets/feeding/pace-level.jpg','40% 50%','Drinking','At his pace'),('assets/feeding_new/ryb-slow.png','40% 40%','Full','Turns away')]
strip=('<span class="ar">›</span>').join(f'<figure><img src="{p}" style="object-position:{o}"><figcaption><b>{t}</b>{c}</figcaption></figure>' for p,o,t,c in S)
css='''<style>
.cgs{display:grid;grid-template-columns:1fr 10px 1fr 10px 1fr;gap:3px;align-items:start}.cgs figure{margin:0}.cgs img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;display:block}
.cgs figcaption{text-align:center;font-size:12.5px;color:#6c6470;margin-top:7px;line-height:1.3}.cgs figcaption b{display:block;font-size:13.5px;color:#3c2f38}
.cgs .ar{text-align:center;color:#c39aac;font-size:14px;margin-top:40px}
.cgh .who{font-size:12.5px;font-weight:700;letter-spacing:.8px;color:var(--fi);text-transform:uppercase;margin:0 4px 6px}
.mad{font-size:21px;font-weight:700;line-height:1.75;color:#2a2430;margin:0 4px 14px;letter-spacing:-.01em}
.ch{display:inline-flex;align-items:center;gap:2px;background:#fff;color:var(--fi);border-radius:12px;padding:1px 6px 1px 10px;box-shadow:0 1px 0 #eac4d2;white-space:nowrap}.ch svg{width:16px;height:16px;stroke:var(--fi);fill:none;stroke-width:2.4}
.cgh p{margin:14px 4px 0;font-size:15px;color:#4f4a55;line-height:1.45}.cgh p b{color:#2a2430}
.shr{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:16px;background:var(--fi);color:#fff;border-radius:16px;padding:13px;font-weight:700;font-size:15.5px}.shr svg{width:19px;height:19px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sec{border-top:1px solid #efc9d7;margin-top:14px;padding-top:12px}.sec>small{display:block;font-size:12px;font-weight:700;letter-spacing:.7px;text-transform:uppercase;color:var(--fi);margin:0 4px 8px}.sec .lr{border-top:1px solid #f3d7e1;padding:10px 4px}.sec .lr:first-of-type{border-top:0;padding-top:2px}.sec .lr .i{background:#fff!important}.sec p{margin-top:2px!important}
.lr{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid #f1ebe8}.lr:first-of-type{border-top:0}.lr>div{flex:1}.lr b{display:block;font-size:15.5px;color:#2a2430}.lr span:not(.i){display:block;font-size:13.5px;color:#7d7580;margin-top:1px}
.lr .i{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;flex:none}.lr .i svg{width:20px;height:20px;fill:none;stroke:var(--fi);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
</style>'''
V={'bm':dict(milk='Breast milk',oz='4 oz',hrs='3 hrs',temp='warm',rows=[('var(--t2)','WARM','Warm it, but never in the microwave.','Use a bottle warmer or warm water.'),('var(--t3)','CLK','Use it within 2 hours.','Once warmed or at room temperature.'),('var(--t4)','FRG','Thawed milk keeps 24 hours.','In the fridge, from when it’s fully thawed. Never refreeze.')],trick=True),
   'fm':dict(milk='Formula',oz='4 oz',hrs='3 hrs',temp='room temp',rows=[('var(--t2)','DRP','Water first, then powder.','Use the exact amounts on the tin.'),('var(--t3)','CLK','Use a fresh bottle within 2 hours.','Or put it straight in the fridge.'),('var(--t4)','BOT','Toss leftovers after 1 hour.','Counting from his first sip.')],trick=False)}
V['bmrt']=dict(milk='Breast milk',oz='4 oz',hrs='3 hrs',temp='room temp',rows=[('var(--t3)','CLK','Use it within 2 hours.','Once warmed or at room temperature.'),('var(--t4)','FRG','Thawed milk keeps 24 hours.','In the fridge, from when it’s fully thawed. Never refreeze.')],trick=True)
for k,v in V.items():
    rows=''.join(lrow(*r) for r in v['rows'])
    trick='<div class="gtk"><small>A LITTLE TRICK</small><b>Coming home soon?</b><span>Ask for a smaller last bottle, so he’s ready to nurse when you’re back.</span></div>' if v['trick'] else ''
    body=f'''<div><section class="wph" id="CG">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Milk feeds</b><span></span></div>
 <div class="k">For his caregiver</div>
 <h1>How Leo likes to eat.</h1>
 <p class="lead">A cheat sheet for whoever’s taking the next shift.</p>
 <div class="cmpc cgh"><div class="who">Leo · 2 months · {v["milk"]}</div>
  <div class="mad">Usually <span class="ch">{v['oz']}{DD}</span> every <span class="ch">{v['hrs']}{DD}</span><br>He likes it <span class="ch">{v['temp']}{DD}</span></div>
  <div class="sec"><small>1 · Getting the bottle ready</small>{rows}</div>
  <div class="sec"><small>2 · During the feed</small>
  <p><b>Follow his lead, not the line on the bottle.</b> Pauses are fine. When he’s done, he’s done.</p></div>
  <div class="shr"><svg viewBox="0 0 24 24">{I['SHR']}</svg>Share feeding instructions</div></div>
 {trick}
</section></div>'''
    open(f'cg_{k}.html','w').write(head+css+body+'</body></html>')
