# Gas or reflux + Pulling away, design pass Dec 12: same card system as the approved Day of feeds / cluster pages
import re, importlib.util, os, io, contextlib
from pathlib import Path
S=Path(__file__).resolve().parent.parent/'feeding-dec5'
d=(S/'dayn2_0.html').read_text(); c=(S/'cluster2.html').read_text()
head=d[:d.index('<body')]
callcss=''.join(m+'\n' for m in re.findall(r'\.call[^{]*\{[^}]*\}',c[:c.index('<body')]))
_sp=importlib.util.spec_from_file_location('ill',os.path.join(os.path.dirname(os.path.abspath(__file__)),'ill.py'))
_ill=importlib.util.module_from_spec(_sp)
with contextlib.redirect_stdout(io.StringIO()): _sp.loader.exec_module(_ill)
GAS=_ill.gas.replace('<svg ','<svg class="ill" '); REF=_ill.reflux.replace('<svg ','<svg class="ill" ')
A='assets/'
CSS='<style>'+callcss+'''
.top{padding:16px 10px 14px}
.duo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin:12px 0 0}
.duo>div{background:rgba(255,255,255,.85);border-radius:16px;padding:8px 8px 12px;min-width:0}
.duo .ill{width:100%;aspect-ratio:120/110;display:block}
.duo .ph{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block}
.duo b{display:block;font-size:15px;color:#2f2430;margin:8px 2px 0;line-height:1.25}
.duo span{display:block;font-size:13.5px;color:#6d5a62;margin:2px 2px 0;line-height:1.38}
.duo small{display:block;margin-left:2px!important;font-size:10.5px;font-weight:800;letter-spacing:.7px;color:#9b4766;margin-top:10px}
.duo em{display:block;margin-left:2px!important;font-style:normal;font-size:13.5px;color:#2f2430;margin-top:2px;line-height:1.38}
.band{margin:14px 6px 0}.band b{display:block;font-size:15.5px;color:#2f2430}.band span{display:block;font-size:14px;color:#6d5a62;margin-top:2px;line-height:1.4}
.c5{padding:16px 16px 8px}
.rw img{flex:none;width:56px;height:56px;border-radius:12px;object-fit:cover}
.rw.ph2{align-items:center}
.note{display:flex;gap:10px;align-items:flex-start;background:#faf6f3;border-radius:14px;padding:11px 12px;margin:4px 0 10px;font-size:13.5px;color:#6d6570;line-height:1.4}
.note svg{flex:none;width:18px;height:18px;fill:none;stroke:#8f4a68;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;margin-top:1px}
.note b{color:#2f2430;font-weight:700}
.tr p{font-size:14px;color:#6d6570;margin:-8px 4px 0;line-height:1.4}
.sgt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;background:#f6eef1;border-radius:14px;padding:4px;margin:2px 0 14px}
.sgt .sgo{border-radius:11px;padding:9px 0;text-align:center;font-size:14px;font-weight:600;color:#7d5a6a;cursor:pointer}
.sgt .sgo.on{background:#fff;color:#2f2430;box-shadow:0 1px 3px rgba(60,30,45,.14)}
.ah{font-size:17px;font-weight:700;color:#2f2430;line-height:1.25}
.ap{font-size:14px;color:#6d6570;margin:3px 0 4px;line-height:1.4}
.foot{font-size:13.5px;color:#7d6a72;border-top:1px solid #f1ebe8;padding:12px 0 8px;margin:0}
.c5 .lkr2{display:inline-block;font-size:14px;font-weight:700;color:#8f2f5a;margin-top:4px}
.hu{position:relative;background:#fdeee6;border-radius:20px;padding:14px 16px;margin-top:14px}
.hu small{font-size:11px;font-weight:800;letter-spacing:.8px;color:#b0562e}
.hu b{display:block;font-size:17px;margin-top:4px;color:#2f2430}.hu span{display:block;font-size:14px;color:#6d6570;margin-top:2px;line-height:1.4}
.call{margin-top:14px}
</style>'''
CHEV='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
PHONE='<span class="i"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span>'
def call(a,b): return f'<div class="call">{PHONE}<div><b>When to get help</b><span>{a}</span><span>{b}</span></div></div>'
def page(k,h1,lead,body): return head.replace('</head>',CSS+'</head>')+f'<body><section id="P"><div class="k">{k}</div><h1>{h1}</h1><p class="lead">{lead}</p>{body}</section></body></html>'
def prow(img,t,l,link=''):
    lk=f'<span class="lkr2">{link} ›</span>' if link else ''
    return f'<div class="rw ph2"><img src="{A}{img}"><div><b>{t}</b><span>{l}</span>{lk}</div></div>'
# ---------- GAS ----------
def gas(nurse):
    top=f'''<div class="top"><div class="h3" style="margin-top:0">What’s going on in there?</div><div class="duo">
<div>{GAS}<b>Gas</b><span>Air bubbles stuck inside his tummy.</span><small>LOOK FOR</small><em>Legs pulled up. A burp or toot helps.</em></div>
<div>{REF}<b>Reflux</b><span>Milk coming back up from his tummy.</span><small>LOOK FOR</small><em>Arching, coughing or gagging at feeds.</em></div></div>
<div class="band"><b>Not always easy to tell apart.</b><span>Both can make him fussy around feeds. And reflux doesn’t always mean spit-up.</span></div></div>'''
    drop='<svg viewBox="0 0 24 24"><path d="M10 2.5h4v3h-4zM9.5 5.5h5v3l-1 1.5v6.5h-3V10l-1-1.5z"/><path d="M12 19.5v1"/></svg>'
    comfy=('<div class="c5"><h2>Let’s get him more comfortable.</h2><p class="sub">Such a noisy little digester. If he seems uncomfortable, try these.</p>'
        +prow('feeding/burp-sitting.jpg','Fussing mid-feed?','Pause for a burp, then offer milk again with him more upright.')
        +prow('feeding/burp-shoulder.jpg','Uncomfortable after eating?','Hold him upright against your chest for 20–30 minutes.')
        +prow('feeding_new/gr-bicycle.jpg','Squirming between feeds?','Try gently bicycling his legs or massaging his tummy.')
        +f'<div class="note">{drop}<div><b>Gas drops or gripe water?</b> Popular, but there’s little proof they work. Ask his pediatrician first.</div></div></div>')
    trick=('<div class="tr"><small>A LITTLE TRICK</small><h2>Less gulping, less air.</h2>'
        +('<p>A deep latch helps him drink more comfortably.</p><div class="lkr">See a deep latch'+CHEV+'</div>' if nurse else '<p>Paced feeding and a slower nipple help him drink comfortably.</p><div class="lkr">Nipples and bottles'+CHEV+'</div>')+'</div>')
    hu='<div class="hu"><small>A LITTLE HEADS UP</small><b>Flat on his back, even with reflux.</b><span>Wedges and inclined sleepers aren’t safe. Lay him on a firm, flat surface for every sleep.</span></div>'
    return page('Gas or reflux','Oh, that little tummy.','Squirmy during or after feeds? His digestive system is still figuring things out.',top+comfy+trick+hu+call('Often in pain after feeds? Call his pediatrician.','Projectile or green vomit, a swollen belly or a 100.4°F fever? Get care now. Trouble breathing? Call 911.'))
(S/'gas3_n.html').write_text(gas(True)); (S/'gas3_b.html').write_text(gas(False))
# ---------- PULLING AWAY ----------
def R(img,t,l): return f'<div class="rw ph2"><img src="{A}{img}"><div><b>{t}</b><span>{l}</span></div></div>'
def ans(i,nurse):
    if i==0: return ('A little cuddle first.','It’s hard to eat when you’re already worked up. Help him settle before trying again.',
        R('feeding/nb-pause.jpg','Take a moment','Hold him close until he’s calmer.')+(R('feeding_new/tu-nurse.jpg','Offer the breast again','Hand-express a few drops so milk is right there.') if nurse else R('feeding/pace-level.jpg','Offer the bottle again','Let him open his mouth and take the nipple.')))
    if i==1: return ('That might be a lot of milk at once.','The milk may be coming faster than he can comfortably swallow.',
        (R('feeding_new/ryb-slow-n.jpg','Give him a breather','Unlatch for a moment and let the spray slow.')+R('feeding/laidback-feed.jpg','Slow things down','Lean back so he can set the pace.')) if nurse else (R('feeding_new/bt-pause.png','Give him a breather','Pause the milk flow.')+R('feeding/pace-level.jpg','Slow things down','Hold the bottle nearly level. A slower-flow nipple may help.')))
    return ('Maybe he just needs a little intermission.','A trapped burp or a change in milk flow can interrupt a perfectly good feed.',
        R('feeding/nb-burp.jpg','Start with a burp','Hold him upright for a moment.')+(R('feeding/fh-newborn.jpg','Still frustrated?','If his swallowing slows, try gentle breast compressions.') if nurse else R('feeding_new/flow-right.png','Still frustrated?','Check that milk is flowing and the nipple isn’t blocked.')))
def pull(nurse,sel):
    top=f'''<div class="top"><div class="h3" style="margin-top:0">Does he still seem hungry?</div><div class="duo">
<div><img class="ph" src="{A}feeding/distracted.jpg" style="object-position:40% 40%"><b>Calm, turning away</b><span>He may be full or need a breather.</span></div>
<div><img class="ph" src="{A}feeding_new/pa-upset.jpg"><b>Upset, still looking for milk</b><span>Something may be making it hard to eat.</span></div></div></div>'''
    seg=''.join(f'<span class="sgo{" on" if i==sel else ""}">{t}</span>' for i,t in enumerate(['Before','At first','Mid-feed']))
    h,p,rows=ans(sel,nurse)
    pick=f'<div class="c5"><h2>When does it all go sideways?</h2><p class="sub">What happens just before he pulls away can tell you a lot.</p><div class="sgt">{seg}</div><div class="ah">{h}</div><p class="ap">{p}</p>{rows}<p class="foot">Calmer and hungry again? Give it another go.</p></div>'
    luck='<div class="c5"><h2>Still no luck?</h2>'+R('feeding_new/pa-stuffy.jpg','A little stuffy?','Saline drops and gentle suction help him breathe and drink.')+prow('feeding_new/pa-arch.jpg','Arching or squirming?','It might be his tummy.','Gas or reflux')+'</div>'
    gk='<div class="gk"><small>GOOD TO KNOW</small><b>You can both take a break.</b><span>If he’s getting upset, pause instead of pushing more milk. Offer again once he’s calm.</span></div>'
    return page('Pulling away or refusing','Hungry, but won’t eat?','He seems to want milk but keeps pulling away? Let’s see what’s getting in the way.',top+pick+luck+gk+call('Every feed a struggle? Ask his care team to watch one.','Fewer wet diapers or too sleepy to eat? Get care now. Can’t wake him? Call 911.'))
for sel in range(3):
    (S/f'pull3_n_{sel}.html').write_text(pull(True,sel)); (S/f'pull3_b_{sel}.html').write_text(pull(False,sel))
