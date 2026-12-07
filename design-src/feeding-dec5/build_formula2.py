s=open('feedwalk_bottle2.html').read(); head=s[:s.index('<body>')+6]
extra=open('/tmp/extra.css').read()+'''
.chev{width:18px;height:18px;fill:none;stroke-width:2}
.r2 .chev{stroke:#a8a1a6}.call .chev{stroke:#c9a3b2;align-self:center;flex:none}
.stepper{grid-template-columns:repeat(5,1fr)!important}
.stepper:before{left:10%!important;right:10%!important}
.sp i{width:40px!important;height:40px!important}
.stepper:before{top:19px!important}
.strip{display:flex;align-items:center;gap:10px;background:#fdf3d9;border-radius:16px;padding:12px 14px;margin-top:12px;font-size:14.5px;line-height:1.4}
.strip svg{width:20px;height:20px;stroke:#a0712a;fill:none;stroke-width:1.8;stroke-linecap:round;flex:none}
.strip b{flex:1}
.sup{margin:4px 0 10px;font-size:15px;line-height:1.45;color:#4a4350}
.seg{display:flex;background:#fff;border:1px solid var(--line);border-radius:99px;padding:4px;gap:2px;margin-top:18px}
.seg span{flex:1;text-align:center;font-size:13px;font-weight:700;color:#7a6270;padding:8px 4px;border-radius:99px;white-space:nowrap}
.seg span.on{background:var(--fi);color:#fff}
'''
head=head.replace('</style>',extra+'</style>',1)
chev='<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
I=dict(CLOCK='<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',TIN='<rect x="6" y="5" width="12" height="15" rx="2"/><path d="M6 9h12"/>',
PH='<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
SCOOP='<path d="M4 10h10a5 5 0 0 1-10 0zM14 10l6-4"/>',SHIELD='<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/>',
CHK='<path d="M5 12.5l4.5 4.5L19 7.5"/>',FIRE='<path d="M12 3c3 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 3 3 3 3s-1-4 0-7z"/>')
labels=['Prep','Water','Pour','Scoop','Check']
def stepper(on):
    return '<div class="stepper">'+''.join(f'<div class="sp{" done" if i<on else (" on" if i==on else "")}"><i>{i+1}</i><span>{l}</span></div>' for i,l in enumerate(labels))+'</div>'
def se(bg,ic,sm,b): return f'<div class="se"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><small>{sm}</small><b>{b}</b></div></div>'
def tag(x,y,t,c=None):
    st=f' style="background:{c[0]};box-shadow:0 0 0 3px {c[1]}"' if c else ''
    return f'<span class="tag" style="left:{x};top:{y}"><i{st}></i>{t}</span>'
G=('#3f9a68','#cdeedb'); O=('#d9783f','#fbdcc8')
COOL=('#5b8fc9','#d6e6f7')
views={
 0:dict(pic=f'<div class="pic"><img src="assets/feeding_new/fm-wash.png" style="object-position:40% 50%">{tag("6%","18%","Soap and warm water")}</div>',
        h='First, a little prep.',p='Clean hands, a clean surface and a sanitized bottle.',sense='',nxt='Next: Water'),
 1:dict(pic=f'<div class="pic"><img src="assets/feeding_new/fm-kettle.png" style="object-position:50% 60%">{tag("6%","18%","Still hot when you mix")}</div>',
        h='A little extra care while he’s little.',p='Powdered formula isn’t sterile. That’s why the water temperature matters.',
        sense=se('#fbe4ec','FIRE','Leo’s under 2 months','Boil the water, let it cool about 5 minutes, then mix while it’s still hot')+se('#e8f0fb','SHIELD','Then cool the bottle','Under cold running water, before he drinks'),nxt='Next: Pour'),
 2:dict(pic=f'<div class="pic"><img src="assets/feeding_new/fm-water.png" style="object-position:50% 50%">{tag("6%","18%","Eye level with the line")}</div>',
        h='Water always goes in first.',p='Measure exactly what the label says before adding any powder.',sense='',nxt='Next: Scoop'),
 3:dict(pic=f'<div class="pic split"><div class="half"><img src="assets/feeding_new/fm-heap.png" style="object-position:50% 40%">{tag("10px","auto","Heaped",O).replace("top:auto","bottom:12px;top:auto")}</div><div class="half"><img src="assets/feeding_new/fm-level.png" style="object-position:50% 45%">{tag("10px","auto","Level",G).replace("top:auto","bottom:12px;top:auto")}</div></div>',
        h='Level, not heaped.',p='That little bit extra adds up. Use the scoop that came with this tin.',sense='',nxt='Next: Check'),
 4:dict(pic=f'<div class="pic"><img src="assets/feeding_new/fm-wrist.png" style="object-position:50% 50%">{tag("6%","18%","Lukewarm, not hot")}</div>',
        h='Almost ready for his little diner.',p='Shake, cool and check the temperature on your wrist.',sense='',nxt='Done',trick=True),
}
TRICK='<div class="trick"><svg class="spark" viewBox="0 0 28 28"><path d="M8 4l3 6M16 3v7M22 8l-5 4"/></svg><small>A LITTLE TRICK</small><b>Warm milk is optional.</b><span>Happy drinking it at room temperature? You’ve just saved yourself a step.</span></div>'
for on,v in views.items():
    body=f'''<div><section class="wph" id="F{on}">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Making formula</div>
 <h1>Water first. Scoops second.</h1>
 <p class="lead">There’s a reason the instructions are so particular. Those little scoops make a big difference.</p>
 <div class="seg"><span class="on">Powder</span><span>Concentrate</span><span>Ready-to-feed</span></div>
 {stepper(on)}
 <div class="mo">{v['pic']}<div class="mi"><h2>{v['h']}</h2><p class="sup">{v['p']}</p>{('<div class="sense">'+v['sense']+'</div>') if v['sense'] else ''}<div class="nextb">{v['nxt']}<span>{chev}</span></div></div></div>
 {TRICK if v.get('trick') else ''}
 <div class="rows2" style="margin-top:16px"><div class="r2"><span class="i" style="background:var(--t5)"><svg viewBox="0 0 24 24">{I['CLOCK']}</svg></span><div><b>Can I still use this bottle?</b><span>The clock changes once he’s had a sip.</span></div>{chev}</div><div class="r2"><span class="i" style="background:var(--t4)"><svg viewBox="0 0 24 24">{I['TIN']}</svg></span><div><b>Which formula?</b><span>Any standard, iron-fortified one works.</span></div>{chev}</div></div>
 <div class="strip"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/></svg><b>Running low? Never stretch it with extra water. His pediatrician can help.</b></div>
</section></div>'''
    open(f'formula_s{on}.html','w').write(head+body+'</body></html>')
