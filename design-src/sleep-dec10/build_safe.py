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
.ot img{width:100%;aspect-ratio:1/0.8;object-fit:cover;border-radius:14px;display:block}
.ot b{display:block;text-align:center;font-size:14px;color:#25304a;margin-top:6px}.ot i{font-style:normal;font-size:18px;color:#8a97b0;text-align:center;margin-top:-20px}
.wi{border-top:1px solid rgba(61,90,134,.14);margin-top:14px;padding-top:14px}
.wi b{display:block;font-size:16px;color:#25304a}.wi span{display:block;font-size:14.5px;color:#5d6478;line-height:1.4;margin-top:2px}.wi small{display:block;font-size:13px;color:#64708a;margin-top:6px}
.wl{display:flex;align-items:center;gap:8px}.wl>div{flex:1}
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

body = (
 '<div class="sg"><div class="k">SAFE SLEEP</div>'
 '<h1>A safe little spot to sleep.</h1>'
 '<p>The good news? He needs a lot less in his bed than you might think.</p></div>'
 # the setup photo with three marked spots
 f'<div class="sfp"><img src="{SP}back.jpg">'
 '<span style="right:12px;top:20%"><i></i>On his back</span>'
 '<span style="left:12px;top:47%"><i></i>Nothing else in his bed</span>'
 '<span style="right:12px;bottom:14%"><i></i>Firm, flat mattress</span></div>'
 '<div class="cp"><b>That’s it. Just him and a fitted sheet.</b><span>No pillows, blankets, bumpers, nests or stuffed animals, for naps or nights.</span></div>'
 + prow(SP + 'room.jpg', 'Close to you, in his own bed.', 'Keep his crib or bassinet in your room for at least 6 months.')
 + '<div class="hr"></div>'
 # warmth
 '<h2 class="h2">But won’t he get cold?</h2><p class="ld">That’s what sleep sacks are for. Keep the warmth on him, not in his bed.</p>'
 '<div class="sgc wm"><b>How warm is his room?</b>'
 '<div class="rt"><button data-k="cool" onclick="sfx(this.dataset.k)"><b>Cool</b><span>Under 68°F</span></button>'
 '<button class="on" data-k="mild" onclick="sfx(this.dataset.k)"><b>Mild</b><span>68–72°F</span></button>'
 '<button data-k="warm" onclick="sfx(this.dataset.k)"><b>Warm</b><span>Over 72°F</span></button></div>'
 f'<div class="ot"><div><img id="sfi1" src="{N}dr-mild-a.jpg"><b id="sfa">Light pajamas</b></div><i>+</i><div><img id="sfi2" src="{N}dr-mild-b.jpg"><b id="sfb">Light sleep sack</b></div></div>'
 '<p class="ftn">An example outfit. Follow his sleep sack’s temperature guide.</p>'
 '<div class="wi"><b>Cold little hands?</b><span>Feel his chest instead. Hot or sweaty? Take off a layer.</span><small>No indoor hats or weighted sleepwear.</small></div>'
 f'<div class="wi wl" data-only="young" data-anchor-y="sleep-rolling" data-go="chg:Sleep:d:swaddle"><div><b>Swaddling him instead?</b><span>How to wrap him safely.</span><small>Stop at the first signs of trying to roll.</small></div>{CV}</div>'
 f'<div class="wi wl" data-only="older" data-anchor-o="sleep-rolling" data-go="chg:Sleep:d:rolling"><div><b>Rolling or sitting up?</b><span>Swaddles are done. Here’s what changes.</span><small data-anchor-o="sleep-crib-height">Lower the mattress before he sits up.</small></div>{CV}</div>'
 '</div>'
 # elsewhere
 '<h2 class="h2">He won’t always nap there.</h2>'
 + prow(N + 'nb-close-b.jpg', 'Fast asleep on you', 'Stay awake and keep his face clear. Sleepy? Move him to his bed.')
 + prow(N + 'sf-go.jpg', 'Asleep on the go', 'Car seat, stroller or swing? Move him to his bed once you can.')
 + '<div class="hr"></div>'
 # extra protection
 '<h2 class="h2">A little extra protection.</h2>'
 + row(PACI, '#e5f1f4', 'A pacifier at sleep time', 'It can lower the risk of SIDS. Nursing? Wait until that’s going well.')
 + row(AIR, '#e6edfb', 'Smoke- and vape-free air', 'At home and in the car, even when he’s not there.')
 + f'<div class="grw" data-go="chg:Sleep:d:safegrow" data-anchor-y="sleep-crib-height"><div><small>As he grows</small><b>His little bed grows with him.</b><span>Swaddles, rolling and crib changes.</span></div>{CV}</div>'
 '<p class="src">Based on pediatricians’ safe sleep guidance.</p>'
 '</section></div>'
 '<script>const SF={"cool":["cold","Footed pajamas","Warm sleep sack"],"mild":["mild","Light pajamas","Light sleep sack"],"warm":["hot","Bodysuit","Thin sleep sack"]};'
 'function sfx(k){document.querySelectorAll(".rt button").forEach(b=>b.classList.toggle("on",b.dataset.k===k));'
 'sfi1.src="' + N + 'dr-"+SF[k][0]+"-a.jpg";sfi2.src="' + N + 'dr-"+SF[k][0]+"-b.jpg";sfa.textContent=SF[k][1];sfb.textContent=SF[k][2];}</script>')

open('sleep13_safe.html', 'w').write(B.page + css + head + body)

print('safe ok')
