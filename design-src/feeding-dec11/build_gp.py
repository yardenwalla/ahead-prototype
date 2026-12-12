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
</style>'''
A='assets/'
def ic(p): return f'<svg viewBox="0 0 24 24">{p}</svg>'
I=dict(drop='<path d="M10 2.5h4v3h-4zM9.5 5.5h5v3l-1 1.5v6.5h-3V10l-1-1.5z"/><path d="M12 16.5v1.5M12 21v.01"/>',moon='<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
 cry='<circle cx="12" cy="12" r="8.5"/><path d="M9 16c1.6-1.4 4.4-1.4 6 0M8.5 10.5l2 .8M15.5 10.5l-2 .8"/>',wave='<path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/>',
 squirm='<path d="M5 15c3-6 7 2 10-4M14 7l1.5 4 4-1"/>',burp='<path d="M12 4v8M8.5 8.5 12 12l3.5-3.5"/><circle cx="12" cy="17" r="3"/>',
 hand='<path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12M16 9.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L4.5 13.5a1.5 1.5 0 0 1 2.4-1.8L7 12"/>',
 nose='<path d="M12 4c-1 4-3 7-3 10a3 3 0 0 0 6 0c0-3-2-6-3-10z"/>',arch='<path d="M4 17c3-9 13-9 16 0"/><path d="M4 17h3M17 17h3"/>',
 lean='<path d="M4 18l8-12 8 12"/><path d="M8 18h8"/>',heart='<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
 bottle='<path d="M10 2.5h4v3h-4zM9 5.5h6l1.5 3v11a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-11z"/><path d="M7.5 12h5M7.5 15.5h5"/>',slow='<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>')
phone='<span class="i"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span>'
def call(a,b): return f'<div class="call" style="margin-top:16px">{phone}<div><b>When to get help</b><span>{a}</span><span class="tier">{b}</span></div></div>'
def page(k,h1,lead,body): return head.replace('</head>',CSS+'</head>')+f'<body><section class="wph" id="G"><div class="k">{k}</div><h1>{h1}</h1><p class="lead">{lead}</p>{body}</section></body></html>'
def pr(img,t,l,link=''): 
    im=f'<img src="{A}{img}">' if img.endswith(('.jpg','.png')) else f'<span class="ph">{ic(I[img])}</span>'
    return f'<div class="pr">{im}<div><b>{t}</b><span>{l}</span>{f"<a class=\"lk\">{link} ›</a>" if link else ""}</div></div>'
# ---------- GAS ----------
def gas(nurse):
    top=f'''<div class="gtop"><h2>What’s going on in there?</h2><div class="two"><div><img src="{A}feeding_new/gr-gas.png"><b>Gas</b><span>Air trapped in his digestive system.</span></div><div><img src="{A}feeding_new/gr-reflux.png"><b>Reflux</b><span>Milk coming back up from his stomach.</span></div></div>
<div class="band"><b>Not always easy to tell apart.</b><span>Both can leave him squirming or fussing during or after a feed. Reflux doesn’t always come with spit-up, either.</span></div></div>'''
    comfy='<div class="wc"><h2>Let’s get him more comfortable.</h2>'+pr('feeding/burp-sitting.jpg','Fussing mid-feed?','Pause for a burp. Once he’s settled, offer milk again in a more upright position.')+pr('feeding/burp-shoulder.jpg','Uncomfortable after eating?','Hold him upright against your chest for 20–30 minutes.')+pr('feeding_new/gr-bicycle.jpg','Squirming between feeds?','Try gently bicycling his legs or massaging his tummy.')+pr('drop','Gas drops or gripe water?','There’s little evidence they help. Ask his pediatrician first.')+'</div>'
    ease='<div class="wc"><h2>A little easier next time.</h2>'+(pr('feeding/latch-thumb.jpg','Less gulping, less air.','A deep latch helps him drink more comfortably.','See a deep latch') if nurse else pr('feeding_new/bottle-paced.png','Less gulping, less air.','A slower-flow nipple and paced feeding help him drink more comfortably.','Nipples and bottles'))+f'<div class="sl">{ic(I["moon"])}<span>Even with reflux, put him to sleep on his back on a firm, flat surface.</span></div></div>'
    gk='<div class="gk2"><small>GOOD TO KNOW</small><b>Such a noisy little digester.</b><span>Gurgling, passing gas and grunting before a soft poop can all be part of newborn digestion.</span></div>'
    return page('Gas or reflux','Oh, that little tummy.','Squirming through a feed or uncomfortable afterwards? His little digestive system is still figuring things out.',top+comfy+ease+gk+call('Often in pain after feeds or not gaining weight? Call his pediatrician.','Forceful or green vomit, a swollen tummy or a fever of 100.4°F or higher? Get care now. Struggling to breathe? Call 911.'))
(S/'gas2_n.html').write_text(gas(True)); (S/'gas2_b.html').write_text(gas(False))
# ---------- PULLING AWAY ----------
OPTS=[('cry','Before he’s even started','Won’t latch.','Won’t take the bottle.'),('wave','As soon as the milk comes','Gulps, coughs or pulls away.','Gulps, coughs or pulls away.'),('squirm','He was doing fine, then…','Starts squirming or getting upset.','Starts squirming or getting upset.')]
def ans(i,nurse):
    R=lambda k,tint,t,l: f'<div class="rw"><span class="ib" style="background:{tint}">{ic(I[k])}</span><div><b>{t}</b><span>{l}</span></div></div>'
    if i==0: return ('Maybe he’s too upset to start.','A crying baby can find it hard to latch on.' if nurse else 'A crying baby can find it hard to start.',
        R('heart','#fdeef2','Calm him first.','Rock, sway or try skin-to-skin first.')+(R('drop','#e7effc','Give him a head start.','Hand-express a few drops so milk is right there.') if nurse else R('bottle','#e7effc','Let him take it in.','Touch the nipple to his lips and wait for him to open wide.')))
    if i==1: return ('Maybe the milk is coming fast.','A strong flow can be a lot for a little mouth.',
        (R('lean','#fdeef2','Lean back to nurse.','Reclined, he’s on top and can control the flow.')+R('slow','#e7effc','Let the spray pass.','Unlatch for a moment, then offer again once it slows.')) if nurse else (R('bottle','#fdeef2','Keep the bottle more level.','Hold him upright so he sets the pace.')+R('slow','#e7effc','Try a slower nipple.','A slower flow helps him keep up.')))
    return ('Maybe he just needs a little intermission.','A trapped burp or a change in milk flow can interrupt a perfectly good feed.',
        R('burp','#fdeef2','Start with a burp.','Hold him upright for a minute or two.')+R('hand','#e7effc','Still frustrated?','If swallowing has slowed and he’s still hungry, try a gentle breast compression.' if nurse else 'Check that milk is flowing and the nipple isn’t blocked.'))
def pull(nurse,sel):
    seen=f'''<div class="wc"><h2>Does he still seem hungry?</h2><div class="ph2"><div><img src="{A}feeding/distracted.jpg" style="object-position:40% 40%"><b>Calm, turning away</b><span>He may have had enough or just need a breather.</span></div><div><img src="{A}feeding_new/pa-upset.jpg"><b>Upset, looking for milk</b><span>Something may be making it hard to eat.</span></div></div></div>'''
    opts=''.join(f'<div class="opt{" on" if i==sel else ""}"><span class="oi">{ic(I[k])}</span><div><b>{t}</b><span>{ln if nurse else lb}</span></div><span class="rd"></span></div>' for i,(k,t,ln,lb) in enumerate(OPTS))
    h,p,rows=ans(sel,nurse)
    picker=f'<div class="gtop"><h2>When does it all go sideways?</h2><p class="sub">What happens just before he pulls away can tell you a lot.</p>{opts}<div class="ans"><h3>{h}</h3><p>{p}</p>{rows}</div><p class="pfoot">Calmer and rooting again? Give it another go.</p></div>'
    luck='<div class="wc"><h2>Still no luck?</h2><div class="rows">'+f'<div class="rw"><span class="ib" style="background:#e6f5ec">{ic(I["nose"])}</span><div><b>A little stuffy?</b><span>Try plain saline drops and gentle suction before his feed.</span></div></div><div class="rw"><span class="ib" style="background:#fff3dc">{ic(I["arch"])}</span><div><b>Arching or squirming?</b><span>His tummy might be bothering him.</span><a class="lk">Gas or reflux ›</a></div></div></div></div>'
    gk='<div class="gk2"><small>GOOD TO KNOW</small><b>You can both take a break.</b><span>If he’s getting upset, pause instead of pushing more milk. Offer again once he’s calm.</span></div>'
    return page('Pulling away or refusing','Hungry, but won’t eat?','It’s frustrating when he seems to want milk but keeps pulling away. Let’s see what’s getting in the way.',seen+picker+luck+gk+call('Every feed a struggle? Ask his care team to watch one.','Fewer wet diapers or too sleepy to eat? Get care now. Can’t wake him? Call 911.'))
for sel in range(3):
    (S/f'pull2_n_{sel}.html').write_text(pull(True,sel)); (S/f'pull2_b_{sel}.html').write_text(pull(False,sel))
