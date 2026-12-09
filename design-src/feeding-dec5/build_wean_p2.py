exec(open('build_wean.py').read())
BOT='<path d="M9.5 2.5h5M10 2.5v3l-2.2 3.2V20a1.5 1.5 0 0 0 1.5 1.5h5.4a1.5 1.5 0 0 0 1.5-1.5V8.7L14 5.5v-3"/>'
def bot(fill=.55,state=''):
    y=21.5-13*fill
    return (f'<svg class="bt {state}" viewBox="0 0 24 24"><defs><clipPath id="cb"><path d="M10 2.5v3l-2.2 3.2V20a1.5 1.5 0 0 0 1.5 1.5h5.4a1.5 1.5 0 0 0 1.5-1.5V8.7L14 5.5v-3z"/></clipPath></defs>'
            +(f'<rect x="7" y="{y:.1f}" width="10" height="{22-y:.1f}" clip-path="url(#cb)" class="mf"/>' if fill else '')+BOT+'</svg>')
AR='<i class="ar"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 7l5 5-5 5"/></svg></i>'
HEAD_S+='''<style>
.wo{border-radius:20px;padding:16px;margin-top:12px;background:#fbe9ef}.wo.l{background:#efe9f7}
.wo em{display:inline-block;font-style:normal;font-size:11.5px;font-weight:800;letter-spacing:.06em;color:#8f2f5a;background:#fff;border-radius:99px;padding:4px 10px}
.wo h3{margin:10px 0 2px;font-size:19px;color:#2a2430}.wo p{margin:0;font-size:14px;color:#5d5560}
.wv{display:flex;align-items:flex-end;justify-content:space-between;margin:14px -4px 4px}.wv .wst{display:flex;flex-direction:column;align-items:center;gap:6px}
.wv small{font-size:11.5px;font-weight:700;color:#8f2f5a;background:rgba(255,255,255,.75);border-radius:99px;padding:3px 9px}
.wv b{font-size:12px;color:#3c3346;font-weight:650}.wv .wgp{display:flex;gap:0}
.bt{width:38px;height:38px;fill:none;stroke:#8f2f5a;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.wgp .bt{width:15px;height:22px;stroke-width:1.9}
.bt .mf{fill:#f0b6c8;stroke:none}.bt.half .mf{fill:#d97f9e}.bt.gone{stroke:#c9a3b2;stroke-dasharray:2 2}
.ar svg{width:14px;height:14px;fill:none;stroke:#b58a9c;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;margin-bottom:22px}
.wo .wcp{margin-top:10px;font-size:13.5px;color:#3c3346;background:rgba(255,255,255,.7);border-radius:12px;padding:9px 12px}
.tp4{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}.tp4>div{background:#fff;border-radius:16px;padding:14px;box-shadow:0 2px 10px rgba(143,47,90,.06)}
.tp4 span{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#fbe9ef}.tp4 svg{width:18px;height:18px;fill:none;stroke:#8f2f5a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.tp4 b{display:block;margin-top:8px;font-size:15px;color:#2a2430;line-height:1.25}.tp4 i{display:block;font-style:normal;margin-top:4px;font-size:13px;color:#5d5560;line-height:1.35}
</style>'''
def stp(top,inner,lab=''): return f'<div class="wst"><small>{top}</small>{inner}'+(f'<b>{lab}</b>' if lab else '')+'</div>'
def grp(states): return '<div class="wgp">'+''.join(bot(.55 if s=='p' else .3 if s=='h' else 0, {'p':'','h':'half','x':'gone'}[s]) for s in states)+'</div>'
o1=('<div class="wo"><em>OPTION 1</em><h3>Pump for less time</h3><p>Keep your routine, but shorten each session.</p>'
   +'<div class="wv">'+stp('20 min',bot(.6))+AR+stp('17 min',bot(.5))+AR+stp('14 min',bot(.4))+AR+stp('11 min',bot(.3))+'</div>'
   +'<div class="wcp">Take a few minutes off each pump every few days until sessions feel short, then drop them.</div></div>')
o2=('<div class="wo"><em>OPTION 2</em><h3>Drop half a pump</h3><p>Cut one session in half, then drop it.</p>'
   +'<div class="wv">'+stp('Usual day',grp('ppppp'),'5 pumps')+AR+stp('Next 3–4 days',grp('pphpp'),'1 half pump')+AR+stp('Then',grp('ppppx'),'4 pumps')+'</div>'
   +'<div class="wcp">After a few days, if you feel comfortable, drop it. Then do the same with another.</div></div>')
o3=('<div class="wo l"><em>OPTION 3</em><h3>Pump less often</h3><p>Get a little more time back in your day.</p>'
   +'<div class="wv">'+stp('Now',grp('ppppp'),'5 pumps')+AR+stp('Next',grp('pppp'),'4 pumps')+AR+stp('Then',grp('ppp'),'3 pumps')+'</div>'
   +'<div class="wcp">Drop one, space the rest out, and give your body a few days before dropping another.</div></div>')
CAL='<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>'
SNOW='<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>'
HRT='<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'
LOT='<path d="M12 20c-4 0-8-2-8-6 3 0 6 2 8 6zM12 20c4 0 8-2 8-6-3 0-6 2-8 6zM12 20c-2-3-2-8 0-12 2 4 2 9 0 12z"/>'
def tips(bottle_line): return ('<h2 style="margin:22px 0 0;font-size:20px">A few helpful tips along the way.</h2><div class="tp4">'
   +''.join(f'<div><span><svg viewBox="0 0 24 24">{ic}</svg></span><b>{t}</b><i>{d}</i></div>' for ic,t,d in [
     (CAL,'Which pump goes first?','One that’s hard to fit in, or gives the least milk.'),
     (SNOW,'Feeling too full?','Express just enough for relief, and try a cold compress.'),
     (HRT,'What about his bottles?',bottle_line),
     (LOT,'Feeling a little off?','Hormone changes can affect your mood for a short time.')])+'</div>')
for a,bl in (('f','Fill the gap with your stored milk or formula.'),('c','Fill the gap with your stored milk or whole milk.')):
    fpage(f'wean_pump_{a}.html','Weaning','Ready to stop pumping?','Cutting back or stopping, the trick is to give your body time to make less milk.',
      '<h2 style="margin:22px 0 0;font-size:20px">Choose a method that works for you.</h2>'+o1+o2+o3+tips(bl)+UPD
      +CALL.format('A hard, red or painful spot, a fever, or low mood that won’t lift? Call your doctor.'))
