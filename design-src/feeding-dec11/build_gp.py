from pathlib import Path
S=Path('../feeding-dec5')
c=(S/'cluster2.html').read_text(); head=c[:c.index('<body')]
CSS='''<style>
.k+h1{font-size:25px;line-height:1.18}
.gtop{background:linear-gradient(160deg,#f9dde7,#fcebf0 60%,#fdf0ea);border-radius:24px;padding:18px 14px 16px;margin-top:16px}
.gtop>h2{margin:0 2px 12px;font-size:20px;line-height:1.22;letter-spacing:-.3px;color:#2f2430}
.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
.two>div{background:rgba(255,255,255,.88);border-radius:16px;padding:10px 10px 12px}
.two img{width:100%;aspect-ratio:1/1;object-fit:contain;display:block;margin-bottom:6px}
.two b{display:block;font-size:15.5px;color:#2f2430}.two span{display:block;font-size:13.5px;color:#6d5a62;margin-top:2px;line-height:1.35}
.band{margin:12px 2px 0}.band b{display:block;font-size:16px;color:#2f2430}.band span{display:block;font-size:14px;color:#5d5560;margin-top:2px;line-height:1.4}
.wc{background:#fff;border-radius:22px;padding:16px;margin-top:16px;box-shadow:0 1px 2px rgba(60,30,45,.04),0 4px 14px rgba(60,30,45,.05)}
.wc>h2{font-size:20px;line-height:1.22;letter-spacing:-.3px;color:#2f2430;margin:0 0 4px}.wc>p.sub{font-size:14px;color:#6d6570;margin:0 0 6px;line-height:1.4}
.pr{display:flex;gap:12px;align-items:center;padding:10px 0}.pr+.pr{border-top:1px solid #f1ebe8}
.pr img,.pr .ph{width:88px;height:64px;object-fit:cover;border-radius:12px;flex:none}
.pr .ph{display:grid;place-items:center;background:#f3eef8}.pr .ph svg{width:26px;height:26px;fill:none;stroke:#8f4a68;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.pr b{display:block;font-size:15.5px;color:#2f2430}.pr span{display:block;font-size:13.5px;color:#7d6a72;margin-top:2px;line-height:1.4}
.pr a,.lk{display:inline-block;font-size:14px;font-weight:700;color:#8f2f5a;margin-top:4px;text-decoration:none}
.sl{display:flex;gap:10px;align-items:center;font-weight:400;border-top:1px solid #f1ebe8;padding:12px 0 0;margin-top:4px;font-size:14px;color:#5d5560;line-height:1.4}
.sl svg{flex:none;width:22px;height:22px;fill:none;stroke:#8f4a68;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.gk2{background:#e9effb;border-radius:20px;padding:14px 16px;margin-top:16px}.gk2 small{font-size:11px;font-weight:800;letter-spacing:.8px;color:#3d5a86}
.gk2 b{display:block;font-size:17px;margin-top:4px;color:#25304a}.gk2 span{display:block;font-size:14px;color:#5d6478;margin-top:2px;line-height:1.4}
.call .tier{display:block;margin-top:2px}
.ph2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin-top:6px}
.ph2 img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px;display:block}
.ph2 b{display:block;font-size:15px;color:#2f2430;margin-top:8px}.ph2 span{display:block;font-size:13.5px;color:#7d6a72;margin-top:2px;line-height:1.35}
.gtop>p.sub{font-size:14px;color:#6d5a62;margin:-8px 2px 12px;line-height:1.4}
.opt{display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.75);border:1.5px solid transparent;border-radius:16px;padding:10px 12px;margin-top:8px;cursor:pointer}
.opt.on{background:#fff;border-color:#8f2f5a}
.opt .oi{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#fbe3ea}.opt .oi svg{width:19px;height:19px;fill:none;stroke:#8f4a68;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.opt b{display:block;font-size:15px;color:#2f2430}.opt span{display:block;font-size:13px;color:#7d6a72;margin-top:1px}
.opt>div{flex:1}.opt .rd{flex:none;width:22px;height:22px;border-radius:50%;border:1.8px solid #c9a3b2}
.opt.on .rd{background:#8f2f5a;border-color:#8f2f5a;box-shadow:inset 0 0 0 4px #fff}
.ans{background:#fff;border-radius:16px;padding:14px 14px 6px;margin-top:10px}
.ans h3{font-size:17px;line-height:1.25;color:#2f2430;margin:0}.ans>p{font-size:13.5px;color:#6d5a62;margin:3px 0 4px;line-height:1.4}
.ans .rw{display:flex;gap:12px;align-items:flex-start;padding:10px 0}.ans .rw+.rw{border-top:1px solid #f1ebe8}
.ans .ib{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;flex:none}.ans .ib svg{width:18px;height:18px;fill:none;stroke:#8f4a68;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ans .rw b{display:block;font-size:15px;color:#2f2430}.ans .rw span{display:block;font-size:13.5px;color:#7d6a72;margin-top:2px;line-height:1.4}
.gtop .pfoot{font-size:13.5px;color:#6d5a62;margin:10px 2px 0}
.rows{margin-top:2px}.rows .rw{display:flex;gap:12px;align-items:flex-start;padding:10px 0}.rows .rw+.rw{border-top:1px solid #f1ebe8}
.rows .ib{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;flex:none}.rows .ib svg{width:19px;height:19px;fill:none;stroke:#8f4a68;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.rows .rw b{display:block;font-size:15.5px;color:#2f2430}.rows .rw span{display:block;font-size:13.5px;color:#7d6a72;margin-top:2px;line-height:1.4}
.two .ill{width:100%;aspect-ratio:120/110;display:block;margin-bottom:6px}
.pr .ph{background:#f6eef0}.pr .ph img{width:auto;height:52px;object-fit:contain;border-radius:0}
.opt .op{flex:none;width:46px;height:46px;border-radius:12px;object-fit:cover}
.opt .rd{display:grid;place-items:center}.opt.on .rd{background:#fff;border-color:#8f2f5a;box-shadow:none}
.opt.on .rd:after{content:'';width:6px;height:10px;border:solid #8f2f5a;border-width:0 2px 2px 0;transform:translateY(-1px) rotate(45deg)}
.ans{padding:16px 14px 14px}.ans>p.anl{padding-bottom:12px;border-bottom:1px solid #f1ebe8;margin-bottom:6px}
.ans .rw{align-items:center;padding:7px 0}.ans .rw+.rw{border-top:0}
.ans .rw img{flex:none;width:58px;height:58px;border-radius:12px;object-fit:cover}
.ans .pfoot{font-size:13.5px;color:#6d5a62;margin:8px 0 0;line-height:1.4}
</style>'''
A='assets/'
import importlib.util,os
_sp=importlib.util.spec_from_file_location('ill',os.path.join(os.path.dirname(os.path.abspath(__file__)),'ill.py'))
_ill=importlib.util.module_from_spec(_sp)
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()): _sp.loader.exec_module(_ill)
GAS=_ill.gas.replace('<svg ','<svg class="ill" ');REF=_ill.reflux.replace('<svg ','<svg class="ill" ')
def ic(p): return f'<svg viewBox="0 0 24 24">{p}</svg>'
I=dict(drop='<path d="M10 2.5h4v3h-4zM9.5 5.5h5v3l-1 1.5v6.5h-3V10l-1-1.5z"/><path d="M12 16.5v1.5M12 21v.01"/>',moon='<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
 cry='<circle cx="12" cy="12" r="8.5"/><path d="M9 16c1.6-1.4 4.4-1.4 6 0M8.5 10.5l2 .8M15.5 10.5l-2 .8"/>',wave='<path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/>',
 squirm='<path d="M5 15c3-6 7 2 10-4M14 7l1.5 4 4-1"/>',burp='<path d="M12 4v8M8.5 8.5 12 12l3.5-3.5"/><circle cx="12" cy="17" r="3"/>',
 hand='<path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12M16 9.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L4.5 13.5a1.5 1.5 0 0 1 2.4-1.8L7 12"/>',
 nose='<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"/>',arch='<path d="M12 4a8 8 0 1 0 8 8"/><path d="M16 3l4 1-1 4"/><path d="M9.5 12.5c1 1.2 2.5 1.2 3.5 0"/>',
 lean='<path d="M4 18l8-12 8 12"/><path d="M8 18h8"/>',heart='<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
 bottle='<path d="M10 2.5h4v3h-4zM9 5.5h6l1.5 3v11a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-11z"/><path d="M7.5 12h5M7.5 15.5h5"/>',slow='<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>')
phone='<span class="i"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span>'
def call(a,b): return f'<div class="call" style="margin-top:16px">{phone}<div><b>When to get help</b><span>{a}</span><span class="tier">{b}</span></div></div>'
def page(k,h1,lead,body): return head.replace('</head>',CSS+'</head>')+f'<body><section class="wph" id="G"><div class="k">{k}</div><h1>{h1}</h1><p class="lead">{lead}</p>{body}</section></body></html>'
def pr(img,t,l,link=''): 
    im=f'<img src="{A}{img}">' if img.endswith(('.jpg','.png')) else f'<span class="ph">{ic(I[img])}</span>'
    return f'<div class="pr">{im}<div><b>{t}</b><span>{l}</span>{f"<a class=\"lk\">{link} ›</a>" if link else ""}</div></div>'
# ---------- GAS ----------
def pr2(img,t,l,link='',cls=''):
    im=f'<span class="ph"><img src="{A}{img}"></span>' if cls else f'<img src="{A}{img}">'
    lk=f'<a class="lk">{link} ›</a>' if link else ''
    return f'<div class="pr">{im}<div><b>{t}</b><span>{l}</span>{lk}</div></div>'
def gas(nurse):
    top=f'''<div class="gtop"><h2>What’s going on in there?</h2><div class="two"><div>{GAS}<b>Gas</b><span>Trapped air bubbles.</span></div><div>{REF}<b>Reflux</b><span>Milk coming back up.</span></div></div>
<div class="band"><b>Not always easy to tell apart.</b><span>Both can make him squirm. And reflux doesn’t always mean spit-up.</span></div></div>'''
    comfy='<div class="wc"><h2>Let’s get him more comfortable.</h2>'+pr2('feeding/burp-sitting.jpg','Fussing mid-feed?','Pause for a burp, then carry on more upright.')+pr2('feeding/burp-shoulder.jpg','Uncomfortable after eating?','Hold him upright on your chest for 20–30 minutes.')+pr2('feeding_new/gr-bicycle.jpg','Squirming between feeds?','Bicycle his legs or give his tummy a gentle rub.')+pr2('feeding_new/dropper.png','Gas drops or gripe water?','Little proof they help. Ask his pediatrician first.',cls='ph')+'</div>'
    ease='<div class="wc"><h2>A little easier next time.</h2>'+(pr2('feeding/latch-thumb.jpg','Less gulping, less air.','A deep latch keeps air out.','See a deep latch') if nurse else pr2('feeding_new/bottle-paced.png','Less gulping, less air.','A slower nipple and paced feeding help him swallow less air.','Nipples and bottles'))+f'<div class="sl">{ic(I["moon"])}<span>Reflux or not, he sleeps on his back on a firm, flat surface.</span></div></div>'
    gk='<div class="gk2"><small>GOOD TO KNOW</small><b>Such a noisy little digester.</b><span>Grunts, gurgles and toots are often just newborn digestion.</span></div>'
    return page('Gas or reflux','Oh, that little tummy.','Squirmy and uncomfortable? His tummy is still learning the ropes.',top+comfy+ease+gk+call('Often in pain after feeds or not gaining weight? Call his pediatrician.','Forceful or green vomit, a swollen tummy or a fever of 100.4°F+? Get care now. Trouble breathing? Call 911.'))
(S/'gas2_n.html').write_text(gas(True)); (S/'gas2_b.html').write_text(gas(False))
# ---------- PULLING AWAY ----------
OPTS=[('feeding/cue-3.jpg','feeding/cue-3.jpg','Before he’s even started','Won’t latch.','Won’t take the bottle.'),
      ('feeding_new/ryb-fast-n.jpg','feeding_new/flow-fast.png','As soon as the milk comes','Gulps, coughs or pulls away.','Gulps, coughs or pulls away.'),
      ('feeding_new/ryb-away-n.jpg','feeding_new/ryb-away.png','He was doing fine, then…','Starts squirming or getting upset.','Starts squirming or getting upset.')]
def R(img,t,l): return f'<div class="rw"><img src="{A}{img}"><div><b>{t}</b><span>{l}</span></div></div>'
def ans(i,nurse):
    if i==0: return ('A little cuddle first.','It’s hard to eat when you’re already worked up. Help him settle first.',
        R('feeding/nb-pause.jpg','Take a moment','Hold him close until he’s calmer.')+(R('feeding_new/tu-nurse.jpg','Offer the breast again','Hand-express a few drops so milk is right there.') if nurse else R('feeding/newborn-bottle.jpg','Offer the bottle again','Let him open his mouth and take the nipple.')))
    if i==1: return ('That might be a lot of milk at once.','The milk may be coming faster than he can comfortably swallow.',
        (R('feeding_new/ryb-slow-n.jpg','Give him a breather','Unlatch until the spray slows.')+R('feeding/laidback-feed.jpg','Slow things down','Lean back so he can set the pace.')) if nurse else (R('feeding_new/bt-pause.png','Give him a breather','Pause the milk flow.')+R('feeding/pace-level.jpg','Slow things down','Hold the bottle nearly level. A slower-flow nipple may help.')))
    return ('Maybe he just needs a little intermission.','A trapped burp or a change in milk flow can interrupt a perfectly good feed.',
        R('feeding/nb-burp.jpg','Start with a burp','Hold him upright for a moment.')+(R('feeding/fh-newborn.jpg','Still frustrated?','If his swallowing slows, try gentle breast compressions.') if nurse else R('feeding_new/flow-right.png','Still frustrated?','Check that milk is flowing and the nipple isn’t blocked.')))
def pull(nurse,sel):
    seen=f'''<div class="wc"><h2>Does he still seem hungry?</h2><div class="ph2"><div><img src="{A}feeding/distracted.jpg" style="object-position:40% 40%"><b>Calm, turning away</b><span>He may be full or just need a breather.</span></div><div><img src="{A}feeding_new/pa-upset.jpg"><b>Upset, looking for milk</b><span>Something may be getting in the way.</span></div></div></div>'''
    opts=''.join(f'<div class="opt{" on" if i==sel else ""}"><img class="op" src="{A}{imn if nurse else imb}"><div><b>{t}</b><span>{ln if nurse else lb}</span></div><span class="rd"></span></div>' for i,(imn,imb,t,ln,lb) in enumerate(OPTS))
    h,p,rows=ans(sel,nurse)
    picker=f'<div class="gtop"><h2>When does it all go sideways?</h2><p class="sub">What happens just before he pulls away can tell you a lot.</p>{opts}<div class="ans"><h3>{h}</h3><p class="anl">{p}</p>{rows}<p class="pfoot">Calmer and looking for milk again? Give it another go.</p></div></div>'
    luck='<div class="wc"><h2>Still no luck?</h2><div class="rows">'+f'<div class="rw"><span class="ib" style="background:#e6f5ec">{ic(I["nose"])}</span><div><b>A little stuffy?</b><span>Saline drops and gentle suction before feeds can help.</span></div></div><div class="rw"><span class="ib" style="background:#fff3dc">{ic(I["arch"])}</span><div><b>Arching or squirming?</b><span>His tummy might be bothering him.</span><a class="lk">Gas or reflux ›</a></div></div></div></div>'
    gk='<div class="gk2"><small>GOOD TO KNOW</small><b>You can both take a break.</b><span>Upset? Pause instead of pushing. Try again once he’s calm.</span></div>'
    return page('Pulling away or refusing','Hungry, but won’t eat?','He seems hungry, but keeps pulling away.',seen+picker+luck+gk+call('Every feed a struggle? Ask his care team to watch one.','Fewer wet diapers or too sleepy to eat? Get care now. Can’t wake him? Call 911.'))
for sel in range(3):
    (S/f'pull2_n_{sel}.html').write_text(pull(True,sel)); (S/f'pull2_b_{sel}.html').write_text(pull(False,sel))
