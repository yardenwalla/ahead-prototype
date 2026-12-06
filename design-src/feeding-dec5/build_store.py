head=open('bottle_head.html').read().replace('</style>','''
.pick{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.pick div{background:#ffffffa8;border-radius:14px;padding:10px 2px 8px;text-align:center}
.pick svg{width:22px;height:22px;stroke:#7a6270;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block;margin:0 auto}
.pick small{display:block;font-size:12px;white-space:nowrap;font-weight:700;color:#7a6270;margin-top:4px}
.pick div.on{background:var(--fi)}.pick div.on svg{stroke:#fff}.pick div.on small{color:#fff}
.res{background:#fff;border-radius:18px;padding:16px;margin-top:10px}
.pre{display:flex;gap:8px;align-items:flex-start;font-size:13px;color:#7a6270;margin:12px 4px 2px;line-height:1.4}
.pre svg{width:16px;height:16px;stroke:var(--fi);fill:none;stroke-width:1.8;flex:none;margin-top:1px}
.pick.p2{grid-template-columns:1fr 1fr}
.seg{display:flex;background:#ffffffa8;border-radius:99px;padding:4px;gap:2px}
.seg span{flex:1;text-align:center;font-size:13.5px;font-weight:700;color:#7a6270;padding:8px 4px;border-radius:99px}
.seg span.on{background:var(--fi);color:#fff}
.mad{font-size:21px;font-weight:700;line-height:1.75;color:#2a2430;margin:4px 4px 12px;letter-spacing:-.01em}
.ch{display:inline-flex;align-items:center;gap:2px;background:#fff;color:var(--fi);border-radius:12px;padding:1px 6px 1px 10px;box-shadow:0 1px 0 #eac4d2;white-space:nowrap}
.ch svg{width:16px;height:16px;stroke:var(--fi);fill:none;stroke-width:2.4}
.gl{display:flex;justify-content:space-between;font-size:13.5px;color:#8d8590;padding:7px 0;border-top:1px solid #f3e6ea}
.res .gl:nth-of-type(1){margin-top:14px}
.gl b{color:#5d5560;font-weight:700}
.gl.on span,.gl.on b{color:var(--fi)}
.fl{display:block;font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--fi);margin-bottom:6px}
.wh{font-size:14px;font-weight:700;color:#7a6270;margin:0 4px 10px}
.res .big{font-size:34px;font-weight:800;letter-spacing:-.02em;color:#2a2430;line-height:1}
.res .big em{font-style:normal;font-size:16px;font-weight:700;color:#7a6270;margin-left:6px;letter-spacing:0}
.res p{margin:6px 0 0;font-size:14.5px;color:#5d5560;line-height:1.4}
.bar{display:flex;gap:4px;margin-top:14px}
.bar i{flex:1;height:10px;border-radius:5px;background:#f3c9d7}
.bar i.l{background:#efe9ea}
.bl{display:flex;justify-content:space-between;font-size:11.5px;color:#8d8590;margin-top:6px;font-weight:600}
</style>''',1)
gch='<svg class="chev" style="color:#a8a1a6;align-self:center" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
I=dict(THW0='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>',CTR='<path d="M3 12h18M5 12v7M19 12v7M8 12V8a4 4 0 0 1 8 0v4"/>',
FRG='<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 10h12M9 6v2M9 13v3"/>',
FRZ='<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',
WRM='<path d="M8 20c-2-3 2-5 0-8s2-5 0-8M12 20c-2-3 2-5 0-8s2-5 0-8M16 20c-2-3 2-5 0-8s2-5 0-8"/>',
LFT='<path d="M10 3h4M9 6h6l-1 3v10a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V9z"/><path d="M10 14h4"/>',
THW='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/><path d="M12 10v5M10 13l2 2 2-2"/>',
TAG='<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
BAG='<path d="M7 4h10l-1 16H8z"/><path d="M7 8h10"/>',
CLOCK='<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
SWIRL='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>')
def r3(bg,ic,b,sp,top=False):
    st=' style="border-top:1px solid var(--line);margin-top:10px"' if top else ''
    return f'<div class="r3"{st}><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
states=[('THW0','Freshly pumped',True),('THW','Thawed',False),('WRM','Warmed',False),('LFT','Left from a feed',False)]
places=[('Counter',False),('Fridge',True),('Freezer',False)]
st=''.join(f'<div class="{"on" if on else ""}"><svg viewBox="0 0 24 24">{I[ic]}</svg><small>{l}</small></div>' for ic,l,on in states)
pl=''.join(f'<span class="{"on" if on else ""}">{l}</span>' for l,on in places)
body=f'''<div><section class="wph" id="S">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Storing breast milk</div>
 <h1>Can I still use this milk?</h1>
 <p class="lead">You worked hard for those ounces. Let’s see how long they’ll keep.</p>
 <div class="cmpc"><div class="mad">My milk is <span class="ch">freshly pumped<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span> and it’s been in the <span class="ch">fridge<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span>.</div>
  <div class="res"><div class="big">Up to 4 days</div><p>From when you pumped it, at 40°F or colder. Back of the fridge, not the door.</p>
   <div class="gl"><span>Counter</span><b>4 hrs</b></div><div class="gl on"><span>Fridge</span><b>4 days</b></div><div class="gl"><span>Freezer</span><b>6–12 mo</b></div></div>
  <div class="pre"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg><span>Born early or in the NICU? Follow your care team’s storage plan.</span></div></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">Let’s save every little drop.</h2><div class="rows3">
  {r3('var(--t2)','TAG','Future you will thank you.','Date every bag and use the oldest first.')}
  {r3('var(--t3)','FRZ','Think little bags, not big ones.','Freeze 2–4 oz at a time. You can always thaw more.')}
 </div></div></div>
 <div class="rows2" style="margin-top:12px"><div class="r2"><span class="i" style="background:var(--t5)"><svg viewBox="0 0 24 24">{I['SWIRL']}</svg></span><div><b>That creamy layer? Totally normal.</b><span>Getting milk ready for a feed.</span></div>{gch}</div></div>
 <div class="cof" style="display:flex;align-items:center;gap:10px;background:#fdf3d9;border-radius:16px;padding:12px 14px;margin-top:12px;font-size:14.5px"><svg viewBox="0 0 24 24" style="width:20px;height:20px;stroke:#a0712a;fill:none;stroke-width:1.8;stroke-linecap:round;flex:none"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/></svg><b style="flex:1">Trust the clock, not your nose.</b></div>
</section></div>'''
open('store.html','w').write(head+body+'</body></html>')
