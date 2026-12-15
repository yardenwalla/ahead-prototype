# Sleep subpage: "Asleep in your arms. Wide awake in the bassinet?" (gentler landing), Yarden's Dec 15 mock.
# Opened from Newborn's "Asleep in your arms" card (route d:transfer).
# Sources: Ohmura et al., Current Biology 2022 (after a baby falls asleep, waiting about 5–8 minutes before laying
# them down made waking less likely); active (light) vs quiet (deep) sleep signs: Raising Children Network,
# Cleveland Clinic. AAP 2022: back to sleep in a firm, flat, empty sleep space; never fall asleep with baby on a
# sofa or armchair. Helping a young baby fall asleep is fine: AAP HealthyChildren (no need to self-settle yet).
import build_sleep13 as B

S, svg, CV = B.S, B.svg, B.CV
SP = '../../assets/sleep/'
nw = lambda t: f'<span style="white-space:nowrap">{t}</span>'
CLOCK = '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'
WIGGLE = '<path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/>'
CRY = '<path d="M3 12h3l2.5-5 4 10 2.5-5h6"/>'
CRIB = B.CRIB
CHECK = '<path d="m5 12.5 4.5 4.5L19 7.5"/>'

css = """<style>
.sg{padding:4px 0 6px}
.sg .k{font-size:13px;font-weight:700;letter-spacing:.1em;color:#4f6a94}
.sg h1{font-size:28px;line-height:1.15;margin:6px 0 6px;color:#25304a;font-weight:800}
.sg>p{font-size:16px;line-height:1.45;color:#5d6478;margin:0}
.h2{font-size:22px;font-weight:800;color:#25304a;margin:28px 0 4px;line-height:1.2}
.ld{font-size:15.5px;color:#5d6478;line-height:1.45;margin:0}
.ra{background:#e9effb;border-radius:24px;padding:18px 16px 16px;margin-top:18px}
.ra>b{display:block;font-size:19px;color:#25304a}.ra>p{margin:3px 0 0;font-size:14.5px;color:#5d6478;line-height:1.4}
.vs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.vs>div{background:#fff;border-radius:18px;overflow:hidden}
.vs .ph{position:relative}.vs img{width:100%;aspect-ratio:1/0.85;object-fit:cover;display:block}
.vs .chip{position:absolute;left:8px;top:8px;background:rgba(255,255,255,.92);border-radius:999px;padding:4px 10px 4px 8px;font-size:12px;font-weight:700;color:#25304a;display:flex;align-items:center;gap:6px}
.vs .chip i{width:8px;height:8px;border-radius:50%}
.vs .ok{position:absolute;right:8px;bottom:8px;width:28px;height:28px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 2px 6px rgba(30,40,70,.15)}
.vs .ok .ic{width:17px;height:17px;stroke:#2f8a5b;stroke-width:2.4}
.vs b{display:block;font-size:15px;color:#25304a;margin:10px 12px 0}.vs>div>span{display:block;font-size:13.5px;color:#64708a;line-height:1.38;margin:2px 12px 12px}
.vs .pick{box-shadow:0 0 0 2px #5677a6}
.tm{display:flex;align-items:center;gap:14px;background:#fff;border-radius:18px;padding:12px 14px;margin-top:12px}
.tm .rg{position:relative;width:62px;height:62px;flex:none}
.tm .rg svg{width:62px;height:62px;transform:rotate(-90deg)}
.tm .rg circle{fill:none;stroke-width:6}.tm .rg .rgb{stroke:#e3e9f5}.tm .rg .rgf{stroke:#5677a6;stroke-linecap:round;stroke-dasharray:157;stroke-dashoffset:40;animation:tmfill 2.4s ease-out .3s backwards}
.tm .rg b{position:absolute;inset:0;display:grid;place-content:center;text-align:center;font-size:15px;color:#25304a;line-height:1}.tm .rg b small{font-size:10px;color:#64708a;font-weight:700}
@keyframes tmfill{from{stroke-dashoffset:157}to{stroke-dashoffset:40}}
.tm p{margin:0;font-size:14.5px;line-height:1.42;color:#5d6478}.tm p b{color:#25304a}
.st2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.st2>div{background:#fff;border:1px solid #e3e8f2;border-radius:20px;overflow:hidden}
.st2 .ph{position:relative}.st2 img{width:100%;aspect-ratio:1/0.85;object-fit:cover;display:block}
.st2 .n{position:absolute;left:8px;top:8px;width:26px;height:26px;border-radius:50%;background:#25304a;color:#fff;font-size:13px;font-weight:800;display:grid;place-items:center}
.st2 b{display:block;font-size:15.5px;color:#25304a;margin:10px 12px 0}.st2>div>span{display:block;font-size:13.5px;color:#64708a;line-height:1.38;margin:2px 12px 12px}
.sgw{background:#fff;border:1px solid #e3e8f2;border-radius:24px;padding:4px 16px 16px;margin-top:12px}
.sgr{display:flex;gap:12px;align-items:flex-start;margin-top:14px}
.sgr>div{flex:1}.sgr b{display:block;font-size:15.5px;color:#25304a}.sgr>div>span{display:block;font-size:14.5px;color:#64708a;line-height:1.4;margin-top:2px}
.sgw .sgr+.sgr{border-top:1px solid #eceff5;padding-top:14px}
.gk{background:#e9effb;border-radius:22px;padding:14px 16px;margin-top:14px}
.gk small{display:block;font-size:11.5px;font-weight:700;letter-spacing:.08em;color:#4f6a94}.gk b{display:block;font-size:16px;color:#25304a;margin-top:3px}.gk>span{display:block;font-size:14.5px;color:#5d6478;line-height:1.42;margin-top:2px}
.yhu{margin-top:12px}.yhu>div>span{display:block;line-height:1.4}.yhu img{width:56px!important;height:56px!important}
.clue{margin:10px 2px 0;font-size:13.5px;color:#64708a;line-height:1.4}
</style>"""

head = ('<body><div><section class="ph" id="P">'
        '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
        '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Sleep</b><small>Leo · 3 weeks</small></div><span></span></div>')

def row(icon, tint, title, line):
    return f'<div class="sgr"><span class="ib" style="background:{tint}">{svg(icon)}</span><div><b>{title}</b><span>{line}</span></div></div>'

body = (
 '<div class="sg"><div class="k">SETTLING TO SLEEP</div>'
 '<h1>The trick is in the timing.</h1>'
 '<p>When Leo first falls asleep, he may wake at the slightest movement. Give him a few more minutes to settle into sleep before moving him.</p></div>'
 # 1 · active vs quiet sleep, side by side
 '<div class="ra"><b>How to know when he’s ready.</b>'
 '<div class="vs">'
 f'<div><div class="ph"><img src="{S}sl-close.jpg" style="object-position:40% 30%"><span class="chip"><i style="background:#e0a458"></i>Active sleep</span></div>'
 '<b>Just drifting off</b><span>Fluttering eyelids, little twitches and funny faces.</span></div>'
 f'<div class="pick"><div class="ph"><img src="{S}tr-deep.jpg" style="object-position:50% 35%"><span class="chip"><i style="background:#5677a6"></i>Quiet sleep</span><span class="ok">{svg(CHECK)}</span></div>'
 '<b>More settled</b><span>A relaxed face, still body and steadier breathing.</span></div></div>'
 '<div class="tm"><div class="rg"><svg viewBox="0 0 62 62"><circle class="rgb" cx="31" cy="31" r="25"/><circle class="rgf" cx="31" cy="31" r="25"/></svg><b>5–8<small>MIN</small></b></div>'
 '<p><b>Already asleep in your arms?</b> Skip the walking. Try waiting 5–8 minutes from when he fell asleep.</p></div>'
 '<p class="clue">These are clues, not a test. You don’t need to time it perfectly.</p></div>'
 # 2 · the move: two numbered photo steps
 '<h2 class="h2">Make the move a gentle one.</h2>'
 '<div class="st2">'
 f'<div><div class="ph"><img src="{S}sl-bottom.jpg" style="object-position:40% 50%"><span class="n">1</span></div><b>Keep him close</b><span>Support his head and neck as you lower him onto his back.</span></div>'
 f'<div><div class="ph"><img src="{SP}down.jpg" style="object-position:50% 40%"><span class="n">2</span></div><b>Leave a little touch</b><span>Rest your hand gently on his chest, then slowly lift it away.</span></div></div>'
 # 3 · stirring
 '<h2 class="h2">Oh no. He’s stirring.</h2>'
 '<div class="sgw">'
 + row(WIGGLE, '#e6edfb', 'A little wiggle or grunt?', 'Give him a moment. He may still be asleep.')
 + row(CRY, '#fbeee6', 'Waking up and getting upset?', 'Try soothing him where he is first. If he’s crying, pick him up and comfort him.')
 + '</div>'
 '<div class="gk"><small>GOOD TO KNOW</small><b>Some transfers just won’t work.</b><span>It’s normal for him to want to fall asleep on you right now. You don’t need to teach him to fall asleep on his own yet.</span></div>'
 f'<div class="hu5 yhu"><div><small>A LITTLE HEADS UP</small><b>Getting sleepy yourself?</b><span>Skip the wait. Lay him on his back in his own firm, flat, empty bassinet.</span></div><img src="{S}hu-crib.svg"></div>'
 '</section></div>')

open('sleep13_transfer.html', 'w').write(B.page + css + head + body)
print('transfer ok')
