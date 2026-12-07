head=open('bottle_head.html').read().replace('</style>','''
.ftg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:4px}
.ftg div{background:#ffffffb8;border-radius:16px;padding:12px 6px 10px;text-align:center}
.ftg i{display:none}
.ftg div.ok{background:#fff;box-shadow:0 0 0 2px #3f9a68 inset}
.ftg svg{width:74px;height:74px;display:block;margin:0 auto}
.ftg b{display:block;font-size:13px;margin-top:6px;white-space:nowrap}
.ftg span{display:block;font-size:11.5px;color:#7a6270;line-height:1.3;margin-top:2px}
.ftg i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;vertical-align:1px}
.fh{font-size:18px;font-weight:800;margin:2px 4px 10px}
.sb{display:flex;align-items:center;gap:10px;background:#ffffffb8;border-radius:16px;padding:30px 14px 16px}
.sgl,.sgo{font-size:13px;font-weight:700;color:#9a8d94}.sgo{color:#c4693a}
.trk{flex:1;position:relative;height:14px;display:flex;border-radius:99px;overflow:visible}
.trk i{display:block;height:14px}
.trk .a{flex:3;background:#f0d3dd;border-radius:99px 0 0 99px}.trk .b{flex:4;background:#7cc29a}.trk .c{flex:3;background:#ef9a6a;border-radius:0 99px 99px 0}
.trk em{position:absolute;left:50%;transform:translateX(-50%);top:-30px;font-style:normal;font-size:13px;font-weight:800;color:#3f9a68}
.trk .pin{position:absolute;left:50%;transform:translateX(-50%);top:-14px;width:22px;height:22px}
.fsub{margin:0 4px 12px;font-size:14px;color:#5d5560;line-height:1.4}
.md{display:flex;align-items:stretch;gap:6px}
.md>div:not(.arw){flex:1;background:#ffffffb8;border-radius:16px;padding:12px}
.md .wv{width:64px;height:18px;display:block;stroke:#c98aa3;fill:none;stroke-width:2.4;stroke-linecap:round;margin-bottom:2px}
.arw{display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none;width:38px}
.arw svg{width:18px;stroke:var(--fi);fill:none;stroke-width:2}
.arw small{font-size:10.5px;font-weight:800;color:var(--fi);text-align:center;line-height:1.1;margin-top:2px}
.md em{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#f6d3e0;color:var(--fi);font:800 12px/1 inherit;font-style:normal}
.md b{display:block;font-size:14.5px;margin-top:8px}
.md span{display:block;font-size:12.5px;color:#6f5a66;line-height:1.35;margin-top:2px}
.md .ar{width:18px;align-self:center;stroke:var(--fi);fill:none;stroke-width:2;flex:none}
.dv{border-top:1px solid #f1cbd8;margin:16px 0 14px}
.dw{background:#ffffffb8;border-radius:16px;padding:14px 10px 10px;text-align:center}
.dial{width:220px;display:block;margin:0 auto;font-family:inherit}
.dl{display:flex;justify-content:space-between;width:230px;margin:2px auto 0;font-size:13px;font-weight:700;color:#9a8d94}
.dl .g{color:#3f9a68}.dl .o{color:#c4693a}
.trick{background:#fff6e2;border-radius:20px;padding:16px 18px}
.trick small{display:block;font-size:11.5px;font-weight:800;letter-spacing:.08em;color:#b07a2c}
.trick b{display:block;font-size:17px;margin-top:6px}
.trick span{display:block;font-size:14px;color:#5d5560;margin-top:3px;line-height:1.45}
.fith{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--fi);margin:2px 4px 10px}
.fitn{font-size:14px;color:#5d5560;line-height:1.45;margin:10px 4px 2px}
.fitn b{color:#2a2430}
</style>''',1)
gch='<svg class="chev" style="color:#a8a1a6;align-self:center" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
I=dict(DIAL='<circle cx="12" cy="12" r="7"/><path d="M12 12l3-3"/>',UP='<path d="M12 19V5M6 11l6-6 6 6"/>',
HAND='<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.3-2L8 14"/>',
BOT='<path d="M10 3h4M9 6h6l-1 3v10a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V9z"/>',SUN='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
CLOCK='<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',PH='<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>')
def r3(bg,ic,b,sp): return f'<div class="r3"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
def row(bg,ic,b,sp): return f'<div class="r2"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div>{gch}</div>'
def tunnel(nip,areola=0,rub=False):
    a=f'<circle cx="40" cy="40" r="{areola}" fill="#f2c7b6"/>' if areola else ''
    r=('<path d="M20 30a22 22 0 0 0 0 20M60 30a22 22 0 0 1 0 20" stroke="#d9783f" stroke-width="3" fill="none" stroke-linecap="round"/>' if rub else '')
    return f'<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" fill="#fbf1ec" stroke="#e7c9bd" stroke-width="2"/><circle cx="40" cy="40" r="22" fill="#fff" stroke="#d8b3a6" stroke-width="2"/>{a}<circle cx="40" cy="40" r="{nip}" fill="#e7a690"/>{r}</svg>'
fit=f'''<div class="ftg"><div>{tunnel(21,rub=True)}<b><i style="background:#d9783f"></i>Too snug</b><span>Rubs the sides</span></div><div class="ok">{tunnel(15)}<b><i style="background:#3f9a68"></i>Just right</b><span>Moves freely</span></div><div>{tunnel(9,areola=21)}<b><i style="background:#d9783f"></i>Too roomy</b><span>Pulls in too much tissue</span></div></div>'''
import math
def arc(a0,a1,r=58,cx=90,cy=84):
    x0=cx+r*math.cos(math.radians(180-a0)); y0=cy-r*math.sin(math.radians(180-a0))
    x1=cx+r*math.cos(math.radians(180-a1)); y1=cy-r*math.sin(math.radians(180-a1))
    return f'M{x0:.1f} {y0:.1f} A{r} {r} 0 0 1 {x1:.1f} {y1:.1f}'
na=104; nx=90+42*math.cos(math.radians(180-na)); ny=84-42*math.sin(math.radians(180-na))
dial=f'''<svg viewBox="0 0 180 104" class="dial"><path d="{arc(8,56)}" stroke="#f0d3dd" stroke-width="16" fill="none" stroke-linecap="round"/><path d="{arc(70,124)}" stroke="#7cc29a" stroke-width="16" fill="none" stroke-linecap="round"/><path d="{arc(138,172)}" stroke="#ef9a6a" stroke-width="16" fill="none" stroke-linecap="round"/><line x1="90" y1="84" x2="{nx:.1f}" y2="{ny:.1f}" stroke="#884866" stroke-width="4" stroke-linecap="round"/><circle cx="90" cy="84" r="7" fill="#884866"/><text x="24" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#9a8d94">Gentle</text><text x="90" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="#3f9a68">Comfy</text><text x="157" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#c4693a">Ouch</text></svg>'''
I['SOCK']='<path d="M9 3h6v9l3 4a3 3 0 0 1-2 5h-2a4 4 0 0 1-3-1.5L8 16a2 2 0 0 1 1-3z"/>'
I['PUMP']='<path d="M9 3h6v4l2 3v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l2-3z"/><path d="M7 12h10"/>'
I['SPK']='<path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z"/>'
body=f'''<div><section class="wph" id="P">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Pumping</div>
 <h1>Let’s get you comfortable first.</h1>
 <p class="lead">Pumping shouldn’t hurt. A few little tweaks can make a big difference.</p>
 <div class="cmpc"><h3 class="fh" style="margin-bottom:2px">Turns out, size matters.</h3><p class="fsub">That little funnel is called a flange.</p>{fit}
  <div class="fitn"><b>And yes,</b> you might need a different size on each side.</div>
  <div class="dv"></div>
  <h3 class="fh">Your pump has a little warm-up act.</h3>
  <div class="md"><div><svg class="wv" viewBox="0 0 80 20"><path d="M2 10q4-8 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0" /></svg><b>1 · Stimulation</b><span>Quick, light pulls to get milk flowing.</span></div><div class="arw"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg><small>milk<br>flows</small></div><div><svg class="wv" viewBox="0 0 80 20"><path d="M2 14q19-16 38 0t38 0"/></svg><b>2 · Expression</b><span>Slower pulls once milk starts flowing.</span></div></div>
    <div class="fitn" style="margin-top:12px"><b>No need to go full blast.</b> Start low and increase only while it feels comfortable.</div></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">{{TT}}</h2><div class="rows3">
  {r3('var(--t2)','CLOCK','Just getting started?','If nursing is going well, there’s no rush. You can wait until you’ve found your rhythm.')}
  {r3('var(--t4)','BOT','Someone else taking a feed?','Pump around the time he’d usually nurse. Your body still needs the memo.')}
  {r3('var(--t3)','CLOCK','How long are we talking?','Often 15–20 minutes with a double pump, but follow your milk flow and comfort.')}
  {r3('var(--t5)','SUN','Want a little milk for later?','Try a morning pump once nursing is established. No need to fill an entire freezer.')}
 </div></div></div>
 <div class="trick" style="margin-top:16px"><small>A LITTLE TRICK</small><b>Time to scroll through those baby photos.</b><span>Believe it or not, looking at a photo of him can help get your milk flowing.</span></div>
 <div class="rows2" style="margin-top:12px">{row('var(--t2)','SPK','And now for the washing up.','Cleaning your pump parts.')}</div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Pain that won’t ease, nipple damage, or a hot, painful breast with fever? Get help.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
open('pump.html','w').write(head+body.replace('{TT}','So when do you actually pump?')+'</body></html>')
ep_old=body[body.index("  "+r3('var(--t2)','CLOCK','Just getting started?','If nursing is going well, there’s no rush. You can wait until you’ve found your rhythm.')):body.index(' </div></div></div>',body.index('Just getting started?'))]
ep_new="  "+r3('var(--t4)','BOT','Your pump is taking the place of his feeds.','Start expressing soon after birth. Aim to pump as often as he eats, usually 8–12 times a day at first, including overnight.')+"\n  "+r3('var(--t3)','CLOCK','How long are we talking?','Often 15–20 minutes with a double pump. Your milk flow, comfort and supply matter more than the clock.')+"\n  "+r3('var(--t5)','SUN','Not every pump will look the same.','More milk in the morning, less later? Look at your overall daily output, not just one session.')+"\n"
assert ep_old in body
open('pump_ep.html','w').write(head+body.replace(ep_old,ep_new).replace('{TT}','So when do you actually pump?').replace('id="P"','id="PE"')+'</body></html>')
