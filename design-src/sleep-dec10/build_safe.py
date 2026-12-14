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
</style>"""

head = ('<body><div><section class="ph" id="P">'
        '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
        '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Sleep</b><small>Leo · 3 weeks</small></div><span></span></div>')

def row(icon, tint, title, line, cls=''):
    return f'<div class="sgr"{cls}><span class="ib" style="background:{tint}">{svg(icon)}</span><div><b>{title}</b><span>{line}</span></div></div>'

LAYERS = {'cool': ['Footed pajamas', 'Warmer sleep sack'], 'ok': ['Footed pajamas', 'Light sleep sack'], 'warm': ['A short-sleeve bodysuit', 'Light sleep sack']}

body = (
 '<div class="sg"><div class="k">SAFE SLEEP</div>'
 '<h1>His bed needs <span style="white-space:nowrap">surprisingly little.</span></h1>'
 f'<p>No blankets, bumpers or cute extras. Less really {nw("is safer.")}</p></div>'
 '<div class="sgc"><b>The safest setup is simple.</b>'
 f'<div class="sfp"><img src="{SP}crib.jpg">'
 '<span style="left:10px;top:12px"><i></i>On his back</span>'
 '<span style="right:10px;top:46%"><i></i>Firm, flat mattress</span>'
 '<span style="left:10px;bottom:12px"><i></i>Just a fitted sheet</span></div>'
 '<div class="sgcap"><b>No pillows, toys, bumpers or <span style="white-space:nowrap">loose blankets.</span></b>'
 f'<span>In his own crib, bassinet or play yard, in your room for at least {nw("6 months.")}</span></div></div>'
 # dressing for the room
 '<div class="sgw"><b>But won’t he get cold?</b><p>Dress him in one more layer than you’d wear to bed. A sleep sack is that layer, so no blanket {}</p>'.format(nw('is needed.'))
 + '<div class="sw2 s3 sgs"><button data-k="cool" onclick="sfx(this.dataset.k)">Cool</button><button class="on" data-k="ok" onclick="sfx(this.dataset.k)">Comfortable</button><button data-k="warm" onclick="sfx(this.dataset.k)">Warm</button></div>'
 f'<div class="lay"><img id="sfi" src="{SP}dress-mild.jpg"><div class="lb"><b id="sfa">Light pajamas</b><b id="sfb">Sleep sack</b></div></div>'
 '<p class="ftn">Your sleep sack’s label shows the room temperatures it’s made for.</p>'
 f'<p class="hot"><b>Not sure if he’s too warm?</b> Feel his chest or back. Hot or sweaty? Take a {nw("layer off.")}</p></div>'
 # swaddling (young) / moving (older)
 '<div class="sgw" data-only="young"><b>To swaddle or not?</b><p>Swaddling is optional. It can help calm his startle {}</p>'.format(nw('reflex.'))
 + row(SACK, '#e6edfb', 'For now, a swaddle is fine.', f'Snug at his chest, loose at his hips. No weighted {nw("swaddles.")}')
 + row(ROLL, '#f3eafa', 'Trying to roll?', f'Stop swaddling. Switch to a sleep sack that leaves his {nw("arms free.")}', ' data-anchor-y="sleep-rolling"')
 + f'<div class="sgk" data-go="chg:Sleep:d:swaddle"><span>How to swaddle safely</span>{CV}</div></div>'
 '<div class="sgw" data-only="older"><b>As he starts to move</b><p>The basics stay the same. A few <span style="white-space:nowrap">things change.</span></p>'
 + row(SACK, '#e6edfb', 'Swaddle off, sleep sack on.', f'It keeps him warm and leaves his {nw("arms free.")}')
 + row(ROLL, '#f3eafa', 'Rolling both ways?', f'Still put him down on his back. He can stay however {nw("he rolls.")}', ' data-anchor-o="sleep-rolling"')
 + row(MAT, '#e5f1f4', 'Sitting up soon?', f'Lower it before he can sit up, and all the way down before {nw("he stands.")}', ' data-anchor-o="sleep-crib-height"')
 + '</div>'
 # falls asleep elsewhere
 '<div class="sgw"><b>What if he falls asleep elsewhere?</b>'
 + row(CAR, '#fbeee6', 'In the car seat or swing?', f'Move him onto his back in his own bed as soon as {nw("you can.")}')
 + row(ARMS, '#f3eafa', 'Sleepy while holding him?', f'Put him down before you doze off. Sofas and chairs {nw("aren’t safe.")}')
 + '</div>'
 # little things
 '<div class="sgw"><b>A couple more little things.</b>'
 + row(PACI, '#e5f1f4', 'A pacifier, if he likes one.', f'Offer it at naps and bedtime. Nursing? Wait until that’s {nw("going well.")}')
 + row(AIR, '#e6edfb', 'Keep the air smoke-free.', f'No smoking or vaping in the home or car, even when he’s {nw("not there.")}')
 + '</div>'
 f'<div class="grw" data-go="chg:Sleep:d:safegrow" data-anchor-y="sleep-crib-height"><div><small>As he grows</small><b>His little bed grows with him.</b><span>Swaddles, rolling and crib changes.</span></div>{CV}</div>'
 '<p class="src">Based on pediatricians’ safe sleep guidance.</p>'
 '</section></div>'
 '<script>const SF={"cool":["dress-cold","Footed pajamas","Warmer sleep sack"],"ok":["dress-mild","Light pajamas","Sleep sack"],"warm":["dress-hot","Bodysuit","Light sleep sack"]};'
 'function sfx(k){document.querySelectorAll(".sgs button").forEach(b=>b.classList.toggle("on",b.dataset.k===k));sfi.src="' + SP + '"+SF[k][0]+".jpg";sfa.textContent=SF[k][1];sfb.textContent=SF[k][2];}</script>')

open('sleep13_safe.html', 'w').write(B.page + css + head + body)

print('safe ok')
