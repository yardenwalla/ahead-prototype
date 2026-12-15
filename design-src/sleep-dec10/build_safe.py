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
.sg>p{margin-bottom:2px}
.sfp{margin-top:16px}.sfp img{aspect-ratio:1/0.82;border-radius:22px}
.sfp span{padding:8px 14px 8px 10px;font-size:14px;box-shadow:0 2px 8px rgba(40,50,80,.12)}
.sfp span i{width:9px;height:9px;box-shadow:0 0 0 3px rgba(86,119,166,.25)}
.cp{margin:14px 2px 0}.cp b{display:block;font-size:17px;color:#25304a}.cp>span{display:block;font-size:15px;color:#5d6478;line-height:1.42;margin-top:3px}
.phr{display:flex;gap:14px;align-items:center;margin-top:16px}
.phr img{width:76px;height:76px;border-radius:16px;object-fit:cover;flex:none}
.phr>div{flex:1}.phr b{display:block;font-size:16px;color:#25304a}.phr>div>span{display:block;font-size:14.5px;color:#64708a;line-height:1.4;margin-top:2px}
.hr{border-top:1px solid #e6e2da;margin:22px 0 4px}
.h2{font-size:22px;font-weight:800;color:#25304a;margin:18px 0 4px;line-height:1.2}
.ld{font-size:15.5px;color:#5d6478;line-height:1.45;margin:0}
.wm{margin-top:14px}
.rt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.rt button{background:#fff;border:1.5px solid #fff;border-radius:14px;padding:9px 4px;font:inherit;cursor:pointer}
.rt button b{display:block;font-size:15px;color:#25304a}.rt button span{display:block;font-size:12.5px;color:#64708a;margin-top:1px}
.rt button.on{background:#dbe5f6;border-color:#5677a6}
.ot{display:grid;grid-template-columns:1fr 18px 1fr;gap:6px;align-items:center;margin-top:12px}
.ot img{width:100%;aspect-ratio:1/0.85;object-fit:cover;border-radius:14px;display:block;border:4px solid #fff;box-sizing:border-box;box-shadow:0 1px 4px rgba(30,40,70,.08)}
.ot b{display:block;text-align:center;font-size:14px;color:#25304a;margin-top:6px}.ot i{font-style:normal;font-size:18px;color:#8a97b0;text-align:center;margin-top:-20px}
.wi{border-top:1px solid rgba(61,90,134,.14);margin-top:14px;padding-top:14px}
.wi b{display:block;font-size:16px;color:#25304a}.wi span{display:block;font-size:14.5px;color:#5d6478;line-height:1.4;margin-top:2px}.wi small{display:block;font-size:13px;color:#64708a;margin-top:6px}
.wl{display:flex;align-items:center;gap:8px}.wl>div{flex:1}
.ssbed{position:relative;margin-top:16px}.ssbed img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:24px;display:block}
.hs{position:absolute;display:flex;align-items:center;gap:7px;background:rgba(255,255,255,.88);border:0;border-radius:999px;padding:8px 14px 8px 9px;font:inherit;font-size:14px;font-weight:700;color:#25304a;box-shadow:0 3px 10px rgba(30,40,70,.14);cursor:pointer;transition:transform .2s,background .2s}
.hs i{width:12px;height:12px;border-radius:50%;background:#fff;border:3px solid #5677a6;flex:none}
.hs.on{background:#25304a;color:#fff;transform:scale(1.04)}.hs.on i{border-color:#9fb8e0;background:#25304a}
.hs:not(.on) i{animation:sspulse 2.2s ease-out infinite}
@keyframes sspulse{0%{box-shadow:0 0 0 0 rgba(86,119,166,.45)}70%{box-shadow:0 0 0 9px rgba(86,119,166,0)}100%{box-shadow:0 0 0 0 rgba(86,119,166,0)}}
.sswhy{background:#fff;border-radius:20px;margin:-26px 14px 0;position:relative;padding:14px 16px;box-shadow:0 6px 18px rgba(30,40,70,.09)}
.sswhy small{display:block;font-size:11.5px;font-weight:700;letter-spacing:.08em;color:#8a97b0}.sswhy b{display:block;font-size:17px;color:#25304a;margin-top:4px}.sswhy>span{display:block;font-size:14.5px;color:#5d6478;line-height:1.42;margin-top:2px}
.ssout{background:#e9effb;border-radius:24px;padding:18px 16px 16px;margin-top:16px}
.ssout>b{display:block;font-size:18px;color:#25304a}.ssout p{margin:12px 2px 0;font-size:14px;color:#5d6478}
.sslos{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:14px}
.sslo{text-align:center}.sslo>span{position:relative;display:grid;place-items:center;width:50px;height:50px;margin:0 auto;border-radius:50%;background:#fff}
.sslo .ic{width:21px;height:21px;stroke:#9aa5ba}
.sslo>span::after{content:"";position:absolute;width:38px;height:2.5px;background:#d98f8f;border-radius:2px;transform:rotate(-45deg)}
.sslo small{display:block;font-size:12.5px;font-weight:600;color:#5d6478;margin-top:6px}
.sssix{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid #e3e8f2;border-radius:24px;padding:16px;margin-top:14px}
.sssix .n{width:72px;height:72px;border-radius:20px;background:#f3eafa;display:grid;place-content:center;text-align:center;flex:none}
.sssix .n b{font-size:30px;line-height:1;color:#6b4b8f}.sssix .n span{font-size:11.5px;font-weight:700;color:#6b4b8f;letter-spacing:.04em}
.sssix .t{flex:1}.sssix .t b{display:block;font-size:16px;color:#25304a}.sssix .t>span{display:block;font-size:14.5px;color:#5d6478;line-height:1.4;margin-top:2px}
.h2{margin-top:28px}
.wm{transition:background .35s}.wm[data-t=cool]{background:#e1ecfa}.wm[data-t=mild]{background:#ecedf9}.wm[data-t=warm]{background:#fbeee3}
.rt button .ic{width:20px;height:20px;stroke:#5677a6;display:block;margin:0 auto 3px}
.wm[data-t=warm] .rt button.on{border-color:#c98a55;background:#fde3cf}.wm[data-t=warm] .rt button.on .ic{stroke:#c98a55}
.sstk{background:#fdf3d6;border-radius:22px;padding:14px 16px;margin-top:12px}
.sstk small{display:block;font-size:11.5px;font-weight:700;letter-spacing:.08em;color:#9a6b12}.sstk b{display:block;font-size:16px;color:#4a3a1c;margin-top:3px}.sstk>span{display:block;font-size:14.5px;color:#5b4a2a;line-height:1.42;margin-top:2px}
.sselw{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.sselw>div{background:#fff;border:1px solid #e3e8f2;border-radius:20px;overflow:hidden}
.sselw img{width:100%;aspect-ratio:1/0.85;object-fit:cover;display:block}
.sselw b{display:block;font-size:15.5px;color:#25304a;margin:10px 12px 0}.sselw>div>span{display:block;font-size:13.5px;color:#64708a;line-height:1.38;margin:2px 12px 12px}
.nb{font-size:14.5px;color:#5d6478;line-height:1.42;margin:12px 2px 0}
.ssxp{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.ssxp>div{background:#fff;border:1px solid #e3e8f2;border-radius:20px;padding:14px}
.ssxp b{display:block;font-size:15px;color:#25304a;margin-top:10px}.ssxp>div>span:last-child{display:block;font-size:13.5px;color:#64708a;line-height:1.38;margin-top:2px}
</style>"""

head = ('<body><div><section class="ph" id="P">'
        '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
        '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Sleep</b><small>Leo · 3 weeks</small></div><span></span></div>')

def row(icon, tint, title, line, cls=''):
    return f'<div class="sgr"{cls}><span class="ib" style="background:{tint}">{svg(icon)}</span><div><b>{title}</b><span>{line}</span></div></div>'

LAYERS = {'cool': ['Footed pajamas', 'Warmer sleep sack'], 'ok': ['Footed pajamas', 'Light sleep sack'], 'warm': ['A short-sleeve bodysuit', 'Light sleep sack']}

THERMO = '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 11v5"/>'
N = '../../assets/sleep_new/'

def prow(img, title, line, extra=''):
    return f'<div class="phr"{extra}><img src="{img}"><div><b>{title}</b><span>{line}</span></div></div>'

PILLOW = '<path d="M4 9c0-2 1-3 3-3h10c2 0 3 1 3 3v6c0 2-1 3-3 3H7c-2 0-3-1-3-3z"/><path d="M4 9c2 1 2 5 0 6M20 9c-2 1-2 5 0 6"/>'
BLANKET = '<path d="M4 5h16v14H4z"/><path d="M4 14h16M14 14l6 5"/>'
BUMPER = '<path d="M3 8h18M3 12h18M3 16h18"/><path d="M3 6v12M21 6v12"/>'
TEDDY = '<circle cx="12" cy="13" r="5"/><circle cx="7.5" cy="7.5" r="2"/><circle cx="16.5" cy="7.5" r="2"/><path d="M10.5 14.5c.8.6 2.2.6 3 0"/>'
NEST = '<ellipse cx="12" cy="13" rx="8" ry="5"/><ellipse cx="12" cy="13" rx="4.5" ry="2.4"/>'
SNOW = '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>'
LEAF = '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>'
SUN = '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>'
N = '../../assets/sleep_new/'

def hs(k, x, y, label, on=''):
    return f'<button class="hs{on}" data-k="{k}" style="{x};{y}" onclick="ssh(this.dataset.k)"><i></i>{label}</button>'

def out(icon, label):
    return f'<div class="sslo"><span>{svg(icon)}</span><small>{label}</small></div>'

body = (
 '<div class="sg"><div class="k">SAFE SLEEP</div>'
 '<h1>A safe little spot to sleep.</h1>'
 '<p>The good news? He needs a lot less in his bed than you might think.</p></div>'
 # 1 · the bed: tap a spot on the photo to see why
 f'<div class="ssbed"><img src="{SP}back.jpg">'
 + hs('back', 'right:12px', 'top:10%', 'On his back', ' on')
 + hs('empty', 'left:12px', 'top:38%', 'Nothing else in his bed')
 + hs('flat', 'right:12px', 'bottom:24%', 'Firm, flat mattress')
 + '</div>'
 '<div class="sswhy"><small>TAP A SPOT TO SEE WHY</small><b id="ssb">Every sleep, naps too.</b><span id="sst">It’s the position with the lowest risk of SIDS, until his first birthday.</span></div>'
 # 2 · what stays out
 '<div class="ssout"><b>That’s it. Just him and a fitted sheet.</b><div class="sslos">'
 + out(PILLOW, 'Pillows') + out(BLANKET, 'Blankets') + out(BUMPER, 'Bumpers') + out(TEDDY, 'Toys') + out(NEST, 'Nests')
 + '</div><p>For naps and nights. Not even the cute ones.</p></div>'
 # 3 · close to you: a glance number
 f'<div class="sssix"><div class="n"><b>6</b><span>months</span></div><div class="t"><b>Close to you, in his own bed.</b><span>Keep his crib or bassinet in your room for at least that long.</span></div></div>'
 # 4 · warmth: the card shifts from cool to warm with the room
 '<h2 class="h2">But won’t he get cold?</h2><p class="ld">That’s what sleep sacks are for. Keep the warmth on him, not in his bed.</p>'
 '<div class="sgc wm" id="ssw" data-t="mild"><b>How warm is his room?</b>'
 f'<div class="rt"><button data-k="cool" onclick="sfx(this.dataset.k)">{svg(SNOW)}<b>Cool</b><span>Under 68°F</span></button>'
 f'<button class="on" data-k="mild" onclick="sfx(this.dataset.k)">{svg(LEAF)}<b>Mild</b><span>68–72°F</span></button>'
 f'<button data-k="warm" onclick="sfx(this.dataset.k)">{svg(SUN)}<b>Warm</b><span>Over 72°F</span></button></div>'
 f'<div class="ot"><div><img id="sfi1" src="{N}dr-mild-a.jpg"><b id="sfa">Light pajamas</b></div><i>+</i><div><img id="sfi2" src="{N}dr-mild-b.jpg"><b id="sfb">Light sleep sack</b></div></div>'
 '<p class="ftn">An example outfit. Follow his sleep sack’s temperature guide.</p>'
 f'<div class="wi wl" data-only="young" data-anchor-y="sleep-rolling" data-go="chg:Sleep:d:swaddle"><div><b>Swaddling him instead?</b><span>It can calm his startle reflex. Here’s how, and when to stop.</span></div>{CV}</div>'
 f'<div class="wi wl" data-only="older" data-anchor-o="sleep-rolling" data-go="chg:Sleep:d:rolling"><div><b>Rolling or sitting up?</b><span data-anchor-o="sleep-crib-height">Swaddles are done. Here’s what changes.</span></div>{CV}</div>'
 '</div>'
 f'<div class="sstk"><small>A LITTLE TRICK</small><b>Cold little hands are normal.</b><span>Feel his chest instead. Hot or sweaty? Take off a layer. Skip hats indoors.</span></div>'
 # 5 · elsewhere: sselw photo cards side by side
 '<h2 class="h2">He won’t always nap there.</h2>'
 '<div class="sselw">'
 f'<div><img src="{N}nb-close-b.jpg" style="object-position:50% 22%"><b>Asleep on you?</b><span>Stay awake, and keep his face clear.</span></div>'
 f'<div><img src="{N}sf-go.jpg" style="object-position:50% 45%"><b>Asleep on the go?</b><span>Move him to his bed once you can.</span></div></div>'
 f'<p class="nb">Getting sleepy yourself? Lay him down first. Sofas and armchairs aren’t safe for sleep.</p>'
 # 6 · extra protection: sselw soft tiles
 '<h2 class="h2">A little extra protection.</h2><div class="ssxp">'
 f'<div><span class="ib" style="background:#e5f1f4">{svg(PACI)}</span><b>A pacifier at sleep</b><span>It can lower SIDS risk. Nursing? Wait 3–4 weeks.</span></div>'
 f'<div><span class="ib" style="background:#e6edfb">{svg(AIR)}</span><b>Smoke-free air</b><span>No smoking or vaping at home or in the car.</span></div></div>'
 + f'<div class="grw" data-go="chg:Sleep:d:safegrow" data-anchor-y="sleep-crib-height"><div><small>As he grows</small><b>His little bed grows with him.</b><span>Swaddles, rolling and crib changes.</span></div>{CV}</div>'
 '<p class="src">Based on pediatricians’ safe sleep guidance.</p>'
 '</section></div>'
 '<script>const SH={"back":["Every sleep, naps too.","It’s the position with the lowest risk of SIDS, until his first birthday."],'
 '"empty":["Soft things stay out.","They can block his nose and mouth, and he can’t push them away yet."],'
 '"flat":["Firm, flat and level.","His face can sink into a soft bed and block his breathing. A tilt can too."]};'
 'function ssh(k){document.querySelectorAll(".hs").forEach(b=>b.classList.toggle("on",b.dataset.k===k));ssb.textContent=SH[k][0];sst.textContent=SH[k][1];}'
 'const SF={"cool":["cold","Footed pajamas","Warm sleep sack"],"mild":["mild","Light pajamas","Light sleep sack"],"warm":["hot","Bodysuit","Thin sleep sack"]};'
 'function sfx(k){document.querySelectorAll(".rt button").forEach(b=>b.classList.toggle("on",b.dataset.k===k));ssw.dataset.t=k;'
 'sfi1.src="' + N + 'dr-"+SF[k][0]+"-a.jpg";sfi2.src="' + N + 'dr-"+SF[k][0]+"-b.jpg";sfa.textContent=SF[k][1];sfb.textContent=SF[k][2];}</script>')

open('sleep13_safe.html', 'w').write(B.page + css + head + body)

print('safe ok')
