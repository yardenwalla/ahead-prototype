# Sleep subpages: safe sleep ("Her bed needs surprisingly little."), Yarden's Dec 14 mock, and the
# "Her little bed grows with her." timeline it links to.
# Sources: AAP 2022 safe sleep policy + HealthyChildren.org (back to sleep; firm, flat surface with a fitted sheet only;
# room-share ideally at least 6 months; no weighted products; stop swaddling at signs of rolling; hips loose (also
# International Hip Dysplasia Institute); dress in no more than one layer more than an adult; move from car seat,
# swing or carrier to a firm flat surface as soon as possible; never sleep with baby on a sofa or armchair; pacifier
# at sleep, wait until breastfeeding is well established; smoke-free home and car). NHS: feel chest or back of neck.
import build_sleep13 as B

S, svg, CV = B.S, B.svg, B.CV
SP = '../../assets/sleep/'
nw = lambda t: f'<span style="white-space:nowrap">{t}</span>'
I = B.I
CAR = '<path d="M5 18h14M7 18V9.5a5 5 0 0 1 10 0V18"/><path d="M9 13h6"/>'
ARMS = I['heart']
PACI = '<circle cx="12" cy="12" r="3"/><path d="M5 12a7 7 0 0 1 14 0M8 18h8"/>'
AIR = '<path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3"/>'
SACK = '<path d="M9 3h6l1 4v13a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V7z"/><path d="M8 7h8"/>'
ROLL = '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>'
MAT = '<path d="M4 6v14M20 6v14M4 16h16M4 12h16"/><path d="m12 7 0 3m-2-1 2 2 2-2"/>'

css = """<style>
.sg{padding:4px 0 6px}
.sg .k{font-size:13px;font-weight:700;letter-spacing:.1em;color:#4f6a94}
.sg h1{font-size:28px;line-height:1.15;margin:6px 0 6px;color:#25304a;font-weight:800}
.sg>p{font-size:16px;line-height:1.45;color:#5d6478;margin:0}
.sgc{background:#e9effb;border-radius:24px;padding:18px 16px 16px;margin-top:18px}
.sgc>b{display:block;font-size:19px;color:#25304a;margin:0 2px 12px}
.sgcap{margin:14px 2px 0}.sgcap b{display:block;font-size:16.5px;color:#25304a}.sgcap>span{display:block;font-size:14.5px;color:#5d6478;margin-top:2px;line-height:1.4}
.sfp{position:relative}.sfp img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:18px;display:block}
.sfp span{position:absolute;background:rgba(255,255,255,.94);border-radius:999px;padding:6px 11px 6px 9px;font-size:13px;font-weight:700;color:#25304a;display:flex;align-items:center;gap:6px;white-space:nowrap}
.sfp span i{width:7px;height:7px;border-radius:50%;background:#5677a6}
.sgw{background:#fff;border:1px solid #e3e8f2;border-radius:24px;padding:18px 16px 16px;margin-top:14px}
.sgw>b{display:block;font-size:19px;color:#25304a}.sgw>p{margin:4px 0 0;font-size:15px;line-height:1.45;color:#5d6478}
.sgr{display:flex;gap:12px;align-items:flex-start;margin-top:14px}
.sgr>div{flex:1}.sgr b{display:block;font-size:15.5px;color:#25304a}.sgr>div>span{display:block;font-size:14.5px;color:#64708a;line-height:1.4;margin-top:2px}
.sgw .sgr+.sgr{border-top:1px solid #eceff5;padding-top:14px}
.sgs{background:#eef2f9;margin:14px 0 12px}.sgs button{font-size:14px}
.lay{background:#f4f7fc;border-radius:16px;padding:10px 10px 12px}
.lay img{width:100%;aspect-ratio:16/10;object-fit:contain;border-radius:12px;display:block}
.lay .lb{display:grid;grid-template-columns:1fr 1fr;text-align:center;margin-top:6px}.lay b{font-size:14px;color:#25304a}
.ftn{font-size:13.5px;color:#64708a;margin:10px 2px 0;line-height:1.4}
.hot{margin:12px 2px 0;font-size:14.5px;color:#5d6478;line-height:1.42}.hot b{color:#25304a}
.sgk{display:flex;align-items:center;gap:6px;color:#3d5a86;font-weight:700;font-size:15px;border-top:1px solid #eceff5;margin-top:14px;padding-top:14px}.sgk span{flex:1}
.grw{display:flex;align-items:center;gap:10px;background:#f8ece0;border-radius:22px;padding:16px;margin-top:14px}
.grw>div{flex:1}.grw small{display:block;text-transform:uppercase;font-size:12.5px;font-weight:700;letter-spacing:.08em;color:#9a6a3a}.grw b{display:block;font-size:17px;color:#25304a;margin-top:3px}.grw>div>span{display:block;font-size:14px;color:#6b6152;margin-top:2px}
.src{text-align:center;font-size:12.5px;color:#8a93a6;margin:18px 0 4px}
.tl .sgr small{display:block;font-size:12.5px;font-weight:700;color:#4f6a94;letter-spacing:.04em;margin-bottom:1px}
.rmt{display:flex;align-items:center;gap:12px;background:rgba(255,255,255,.75);border-radius:16px;padding:10px 12px;margin-top:12px}
.rmt img{width:52px;height:52px;border-radius:12px;object-fit:cover;flex:none}.rmt>div{flex:1}.rmt b{display:block;font-size:15px;color:#25304a}.rmt>div>span{display:block;font-size:13.5px;color:#5d6478;margin-top:1px}
.tip{display:flex;gap:10px;align-items:flex-start;background:#fdf3d6;border-radius:14px;padding:11px 12px;margin-top:12px}
.tip .ic{width:19px;height:19px;stroke:#9a6b12;flex:none;margin-top:1px}.tip p{margin:0;font-size:14px;line-height:1.4;color:#5b4a2a}.tip p b{color:#4a3a1c}
.swp{display:grid;grid-template-columns:1fr 22px 1fr;align-items:start;gap:6px;margin-top:14px}
.swp .arw{width:20px;height:20px;fill:none;stroke:#8a97b0;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;margin-top:58px}
.swp img,.mv3 img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:14px;display:block}
.swp small,.mv3 small{display:block;font-size:11.5px;font-weight:700;letter-spacing:.05em;color:#4f6a94;margin:8px 0 1px}
.swp b,.mv3 b{display:block;font-size:15px;color:#25304a;line-height:1.25}.swp div>span,.mv3 div>span{display:block;font-size:13px;color:#64708a;line-height:1.35;margin-top:2px}
.mv3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}.mv3 b{font-size:14px}.mv3 small{font-size:10.5px}
.elx{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.elx>div{background:#f6f8fc;border-radius:16px;padding:12px}.elx b{display:block;font-size:15px;color:#25304a;margin-top:8px}.elx>div>span:last-child{display:block;font-size:13.5px;color:#64708a;line-height:1.35;margin-top:2px}
</style>"""

head = ('<body><div><section class="ph" id="P">'
        '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
        '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Sleep</b><small>Leo · 3 weeks</small></div><span></span></div>')

def row(icon, tint, title, line, cls=''):
    return f'<div class="sgr"{cls}><span class="ib" style="background:{tint}">{svg(icon)}</span><div><b>{title}</b><span>{line}</span></div></div>'

LAYERS = {'cool': ['Footed pajamas', 'Warmer sleep sack'], 'ok': ['Footed pajamas', 'Light sleep sack'], 'warm': ['A short-sleeve bodysuit', 'Light sleep sack']}

THERMO = '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 11v5"/>'
ARROW = '<svg viewBox="0 0 24 24" class="arw"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'

body = (
 '<div class="sg"><div class="k">SAFE SLEEP</div>'
 '<h1>His bed needs <span style="white-space:nowrap">surprisingly little.</span></h1>'
 f'<p>No blankets, bumpers or cute extras. Less really {nw("is safer.")}</p></div>'
 # 1 · the setup: labeled photo, one caption, then the room-share tile
 '<div class="sgc"><b>The safest setup is simple.</b>'
 f'<div class="sfp"><img src="{SP}back.jpg">'
 '<span style="left:10px;top:12px"><i></i>On his back</span>'
 '<span style="right:10px;top:44%"><i></i>Firm, flat mattress</span>'
 '<span style="left:10px;bottom:12px"><i></i>Just a fitted sheet</span></div>'
 f'<div class="sgcap"><b>No pillows, toys, bumpers or {nw("loose blankets.")}</b></div>'
 f'<div class="rmt"><img src="{SP}room.jpg"><div><b>In your room, not your bed</b><span>Ideally for at least 6 months</span></div></div></div>'
 # 2 · dressing: switch + picture + one tip row
 '<div class="sgw"><b>But won’t he get cold?</b><p>One more layer than you’d wear. His sleep sack {}</p>'.format(nw('counts.'))
 + '<div class="sw2 s3 sgs"><button data-k="cool" onclick="sfx(this.dataset.k)">Cool</button><button class="on" data-k="ok" onclick="sfx(this.dataset.k)">Comfortable</button><button data-k="warm" onclick="sfx(this.dataset.k)">Warm</button></div>'
 f'<div class="lay"><img id="sfi" src="{SP}dress-mild.jpg"><div class="lb"><b id="sfa">Light pajamas</b><b id="sfb">Sleep sack</b></div></div>'
 f'<div class="tip">{svg(THERMO)}<p><b>Too warm?</b> Feel his chest. Hot or sweaty means one {nw("layer less.")}</p></div></div>'
 # 3a · swaddling (Newborn, Longer nights): now → then, as two photos
 '<div class="sgw" data-only="young"><b>To swaddle or not?</b><p>It’s optional, and it can calm his {}</p>'.format(nw('startle reflex.'))
 + '<div class="swp">'
 f'<div><img src="{SP}swaddle-before.jpg"><small>FOR NOW</small><b>A swaddle</b><span>Loose at the hips, never weighted</span></div>{ARROW}'
 f'<div data-anchor-y="sleep-rolling"><img src="{SP}swaddle-after.jpg"><small>FIRST TRY TO ROLL</small><b>A sleep sack</b><span>Arms out, from {nw("that night")}</span></div></div>'
 f'<div class="sgk" data-go="chg:Sleep:d:swaddle"><span>How to swaddle safely</span>{CV}</div></div>'
 # 3b · from Sleep matures on: three moves, three photos
 '<div class="sgw" data-only="older"><b>As he starts to move</b><p>Same safe basics. A few {}</p>'.format(nw('new steps.'))
 + '<div class="mv3">'
 f'<div data-anchor-o="sleep-rolling"><img src="{SP}tummy.jpg"><small>ROLLING</small><b>Let him stay</b></div>'
 f'<div data-anchor-o="sleep-crib-height"><img src="{SP}mattress.jpg"><small>SITTING UP</small><b>Lower it</b></div>'
 f'<div><img src="{SP}standing.jpg"><small>PULLING UP</small><b>Lowest</b></div></div>'
 f'<p class="ftn">Still lay him down on his back. Lower the crib mattress before each {nw("new move.")}</p></div>'
 # 4 · falls asleep elsewhere: two side-by-side situation tiles
 '<div class="sgw"><b>What if he falls asleep elsewhere?</b><div class="elx">'
 f'<div><span class="ib" style="background:#fbeee6">{svg(CAR)}</span><b>Car seat or swing?</b><span>Move him to his bed when {nw("you can.")}</span></div>'
 f'<div><span class="ib" style="background:#f3eafa">{svg(ARMS)}</span><b>Sleepy holding him?</b><span>Put him down before you {nw("doze off.")}</span></div></div>'
 f'<p class="ftn">Sofas and armchairs are never safe {nw("for sleep.")}</p></div>'
 # 5 · two small rows
 '<div class="sgw"><b>A couple more little things.</b>'
 + row(PACI, '#e5f1f4', 'A pacifier, if he likes one.', f'At naps and bedtime. Nursing? Wait until {nw("that’s going well.")}')
 + row(AIR, '#e6edfb', 'Keep the air smoke-free.', f'No smoking or vaping in the home {nw("or car.")}')
 + '</div>'
 f'<div class="grw" data-go="chg:Sleep:d:safegrow" data-anchor-y="sleep-crib-height"><div><small>As he grows</small><b>His little bed grows with him.</b><span>Swaddles, rolling and crib changes.</span></div>{CV}</div>'
 '<p class="src">Based on pediatricians’ safe sleep guidance.</p>'
 '</section></div>'
 '<script>const SF={"cool":["dress-cold","Footed pajamas","Warmer sleep sack"],"ok":["dress-mild","Light pajamas","Sleep sack"],"warm":["dress-hot","Bodysuit","Light sleep sack"]};'
 'function sfx(k){document.querySelectorAll(".sgs button").forEach(b=>b.classList.toggle("on",b.dataset.k===k));sfi.src="' + SP + '"+SF[k][0]+".jpg";sfa.textContent=SF[k][1];sfb.textContent=SF[k][2];}</script>')

open('sleep13_safe.html', 'w').write(B.page + css + head + body)

print('safe ok')
