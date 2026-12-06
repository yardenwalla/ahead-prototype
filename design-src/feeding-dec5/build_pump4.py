import re
s=open('feedwalk_bottle2.html').read(); head=s[:s.index('<body>')+6]
extra=open('/tmp/extra.css').read()
src=open('build_pump.py').read()
ftcss='\n'.join(re.findall(r'\.ftg[^{]*\{[^}]*\}',src))
head=head.replace('</style>',extra+ftcss+'''.rows3 .r3{display:flex;gap:12px;align-items:center;padding:12px 0}
.rows3 .r3+.r3{border-top:1px solid var(--line)}
.r3 .i{flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center}
.r3 .i svg{width:20px;height:20px;stroke:var(--fi);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.r3 b{display:block;font-size:15px}
.r3 span{display:block;font-size:13.5px;color:var(--muted);margin-top:1px;line-height:1.4}

.chev{width:18px;height:18px;fill:none;stroke-width:2}
.r2 .chev{stroke:#a8a1a6}.call .chev{stroke:#c9a3b2;align-self:center;flex:none}
.stepper{grid-template-columns:repeat(3,1fr)!important}
.stepper:before{left:17%!important;right:17%!important}
.sup{margin:4px 0 10px;font-size:15px;line-height:1.45;color:#4a4350}
.vis{background:linear-gradient(170deg,#fbe2eb,#fdeef3);padding:18px 14px;min-height:200px;display:flex;flex-direction:column;justify-content:center}
.ftg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.ftg div{background:#ffffffc8;border-radius:16px;padding:12px 4px 10px;text-align:center}
.ftg div.ok{background:#fff;box-shadow:0 0 0 2px #3f9a68 inset}
.ftg svg{width:70px;height:70px;display:block;margin:0 auto}
.ftg b{display:block;font-size:13px;margin-top:6px;white-space:nowrap}
.ftg span{display:block;font-size:11.5px;color:#7a6270;line-height:1.3;margin-top:2px}
.ftg i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;vertical-align:1px}
.bigw{display:flex;align-items:center;gap:12px;justify-content:center}
.bigw svg.w{width:120px;height:40px;stroke:#b96a8c;fill:none;stroke-width:3.5;stroke-linecap:round}
.bigw small{display:block;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--fi)}
.bigw b{display:block;font-size:17px}
.sb{display:flex;align-items:center;gap:10px;background:#ffffffc8;border-radius:16px;padding:34px 14px 18px}
.sgl,.sgo{font-size:13px;font-weight:700;color:#9a8d94}.sgo{color:#c4693a}
.trk{flex:1;position:relative;height:14px;display:flex}
.trk i{display:block;height:14px}
.trk .a{flex:3;background:#f0d3dd;border-radius:99px 0 0 99px}.trk .b{flex:4;background:#7cc29a}.trk .c{flex:3;background:#ef9a6a;border-radius:0 99px 99px 0}
.trk em{position:absolute;left:50%;transform:translateX(-50%);top:-32px;font-style:normal;font-size:13px;font-weight:800;color:#3f9a68}
.trk .pin{position:absolute;left:50%;transform:translateX(-50%);top:-15px;width:22px;height:22px}
.bign{text-align:center}.bign b{display:block;font-size:46px;font-weight:800;letter-spacing:-.03em;color:var(--fi);line-height:1}.bign span{font-size:14px;color:#7a6270;font-weight:600}
.md3{display:flex;gap:6px;align-items:stretch}
.md3>div:not(.ar){flex:1;background:#ffffffd0;border-radius:16px;padding:12px}
.md3 .w{width:100%;height:30px;stroke:#b96a8c;fill:none;stroke-width:3.5;stroke-linecap:round;display:block;margin-bottom:8px}
.md3 b{display:block;font-size:15px}.md3 span{display:block;font-size:12.5px;color:#6f5a66;line-height:1.35;margin-top:2px}
.md3 .ar{display:flex;align-items:center}.md3 .ar svg{width:16px;stroke:var(--fi);fill:none;stroke-width:2.2}
.fl{width:100%;display:block;font-family:inherit}
.lnk{display:flex;align-items:center;gap:6px;color:var(--fi);font-weight:700;font-size:14.5px;margin:2px 0 12px}
.lnk svg{width:16px;height:16px;stroke:var(--fi);fill:none;stroke-width:2.2}
</style>''',1)
exec(src[src.index("def tunnel("):src.index("fit=f")])
fit=f'''<div class="ftg"><div>{tunnel(21,rub=True)}<b><i style="background:#d9783f"></i>Too snug</b><span>Rubs the sides</span></div><div class="ok">{tunnel(15)}<b><i style="background:#3f9a68"></i>Just right</b><span>Moves freely</span></div><div>{tunnel(9,areola=21)}<b><i style="background:#d9783f"></i>Too roomy</b><span>Pulls in too much</span></div></div>'''
chev='<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
gch='<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
I=dict(DIAL='<circle cx="12" cy="12" r="7"/><path d="M12 12l3-3"/>',CLOCK='<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',BOT='<path d="M10 3h4M9 6h6l-1 3v10a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V9z"/>',
SUN='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
PH='<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
PHOTO='<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M20 15l-5-5-8 9"/>')
def r3(bg,ic,b,sp): return f'<div class="r3"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
def se(bg,ic,sm,b): return f'<div class="se"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><small>{sm}</small><b>{b}</b></div></div>'
labels=['Find your fit','Start pumping','Finishing up']
def stepper(on): return '<div class="stepper">'+''.join(f'<div class="sp{" done" if i<on else (" on" if i==on else "")}"><i>{i+1}</i><span>{l}</span></div>' for i,l in enumerate(labels))+'</div>'
WF='<path d="M2 20q5-14 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0"/>'
WS='<path d="M2 26q29-28 58 0t58 0"/>'
bar='<div class="sb"><span class="sgl">Gentle</span><div class="trk"><i class="a"></i><i class="b"></i><i class="c"></i><em>Comfy</em><svg class="pin" viewBox="0 0 24 24"><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z" fill="#884866"/><circle cx="12" cy="10" r="2.6" fill="#fff"/></svg></div><span class="sgo">Ouch</span></div>'
modes=f'''<div class="md3"><div><svg class="w" viewBox="0 0 122 40">{WF}</svg><b>Stimulation</b><span>Quick, light pulls to get milk flowing.</span></div><div class="ar"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div><div><svg class="w" viewBox="0 0 122 40">{WS}</svg><b>Expression</b><span>Slower pulls to collect the milk.</span></div></div>'''
flow='<svg class="fl" viewBox="0 0 300 120"><path d="M10 30 C 80 26, 120 30, 160 60 S 230 100, 290 104" stroke="#b96a8c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M10 30 C 80 26, 120 30, 160 60 S 230 100, 290 104 L290 116 L10 116Z" fill="#b96a8c" opacity=".12"/><circle cx="252" cy="101" r="6" fill="#884866"/><text x="252" y="86" text-anchor="middle" font-size="13" font-weight="800" fill="#884866">Drips? Done.</text><text x="12" y="18" font-size="12" font-weight="700" fill="#9a8d94">Steady flow</text></svg>'
V={0:dict(vis=fit,h='Turns out, size matters.',p='That little funnel is called a flange. And yes, you might need a different size on each side.',x='',nxt='Next: Start pumping'),
 1:dict(vis=modes,h='Your pump has a little warm-up act.',p='See milk flowing? That’s your cue to switch modes, if your pump has them.',x=se('#fbe9dc','DIAL','No need to go full blast','More suction doesn’t necessarily mean more milk. Find what feels comfortable for you.'),nxt='Next: Finishing up',trick=True),
 2:dict(vis=flow,h='How do you know when you’re done?',p='When the steady flow slows to drips, you’re usually done. Often 15–20 minutes with a double pump, but your body sets the pace.',x='<div class="lnk">And now for the washing up '+chev+'</div>',nxt='Done')}
WH={'n':r3('var(--t2)','CLOCK','Just getting started?','If nursing is going well, there’s no rush. You can wait until you’ve found your rhythm.')+r3('var(--t4)','BOT','Someone else taking a feed?','Pump around the time he’d usually nurse. Your body still needs the memo.')+r3('var(--t5)','SUN','Want a little milk for later?','Try a morning pump once nursing is established. No need to fill an entire freezer.'),
'e':r3('var(--t4)','BOT','Your pump is taking the place of his feeds.','Start expressing soon after birth. Aim to pump as often as he eats, usually 8–12 times a day at first, including overnight.')+r3('var(--t5)','SUN','Not every pump will look the same.','More milk in the morning, less later? Look at your overall daily output, not just one session.')}
TRICK='<div class="trick"><svg class="spark" viewBox="0 0 28 28"><path d="M8 4l3 6M16 3v7M22 8l-5 4"/></svg><small>A LITTLE TRICK</small><b>Time to scroll through those baby photos.</b><span>Looking at him may help get your milk flowing.</span></div>'
for fam in ['n','e']:
 for on,v in V.items():
  when=WH[fam]
  body=f'''<div><section class="wph" id="Q{fam}{on}">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Pumping</div>
 <h1>Let’s get you comfortable first.</h1>
 <p class="lead">Pumping shouldn’t hurt. A few little tweaks can make a big difference.</p>
 {stepper(on)}
 <div class="mo"><div class="vis">{v['vis']}</div><div class="mi"><h2>{v['h']}</h2><p class="sup">{v['p']}</p>{('<div class="sense">'+v['x']+'</div>') if v['x'].startswith('<div class="se"') else v['x']}<div class="nextb">{v['nxt']}<span>{chev}</span></div></div></div>
 {TRICK if v.get('trick') else ''}
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">So when do you actually pump?</h2><div class="rows3">{when}</div></div></div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Pain that won’t ease, nipple damage, or a hot, painful breast with fever? Get help.</span></div>{gch}</div>
</section></div>'''
  open(f'pump4{fam}_s{on}.html','w').write(head+body+'</body></html>')
