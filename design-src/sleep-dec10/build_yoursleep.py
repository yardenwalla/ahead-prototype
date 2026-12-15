# Sleep subpage: "Your turn to sleep." (the parent's own sleep), Yarden's Dec 12 concept.
# Opened from Newborn's "Ways to get more sleep" and the "Make his next stretch yours, too" heads up.
# Taking turns / sharing night duties: Mayo Clinic Press, Sydney Children's Hospitals Network, Johns Hopkins (parent rest tips).
# Sofa/armchair: AAP 2022 safe sleep. Hotline: National Maternal Mental Health Hotline 1-833-852-6262 (call or text); 988.
import build_sleep13 as B

S, svg, CV = B.S, B.svg, B.CV
nw = lambda t: f'<span style="white-space:nowrap">{t}</span>'
MOON = B.I['moon']
BABY = '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 10.5h.01M14.5 10.5h.01M9.5 14.5c1.4 1.2 3.6 1.2 5 0M11 3.6c.3 1 1.7 1 2 0"/>'
PHONE = '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>'
DROP = '<path d="M12 3.5s6 6.5 6 10.5a6 6 0 0 1-12 0c0-4 6-10.5 6-10.5z"/>'
SOLO = '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-6 7-6s7 2.1 7 6"/>'
BED = '<path d="M3 19V8M3 15h18v4M21 15v-2.5A2.5 2.5 0 0 0 18.5 10H11v5"/><circle cx="7" cy="12" r="1.8"/>'
DOWN = '<svg viewBox="0 0 24 24" class="dn"><path d="M12 5v14M6 13l6 6 6-6"/></svg>'

css = """<style>
.sg{padding:4px 0 6px}
.sg .k{font-size:13px;font-weight:700;letter-spacing:.1em;color:#4f6a94}
.sg h1{font-size:28px;line-height:1.15;margin:6px 0 6px;color:#25304a;font-weight:800}
.sg>p{font-size:16px;line-height:1.45;color:#5d6478;margin:0}
.sgc{background:#e9effb;border-radius:24px;padding:18px 16px 16px;margin-top:18px}
.sgc>b{display:block;font-size:19px;color:#25304a;margin:0 2px 12px}
.sgs{background:rgba(255,255,255,.6);margin:0 0 12px}.sgs button{font-size:14px}
.sgcap{margin:14px 2px 0}.sgcap b{display:block;font-size:16.5px;color:#25304a}.sgcap>span{display:block;font-size:14.5px;color:#5d6478;margin-top:2px;line-height:1.4}
.yt{background:rgba(255,255,255,.7);border-radius:18px;padding:12px 12px 14px}
.yt .sc{display:grid;grid-template-columns:62px 1fr;gap:6px;font-size:12.5px;color:#64708a;margin-bottom:6px}
.yt .sc>div{position:relative;height:16px}.yt .sc>div span{position:absolute;top:0;white-space:nowrap}
.yt .ln{display:grid;grid-template-columns:62px 1fr 1fr;gap:6px;align-items:center}.yt .ln+.ln{margin-top:6px}
.yt .ln>b{font-size:14px;color:#25304a}
.yt .ln>span{display:flex;align-items:center;justify-content:center;gap:6px;height:44px;border-radius:12px;font-size:13.5px;font-weight:600}
.yt .ln>span svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.yt .r{background:#5677a6;color:#fff}.yt .d{background:#f4efe6;color:#6b5d4a}
.tu{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.tu img{width:100%;aspect-ratio:1/0.85;object-fit:cover;border-radius:16px;display:block}
.tu small{display:block;font-size:12.5px;font-weight:700;color:#4f6a94;margin:8px 2px 0;letter-spacing:.04em}
.tu b{display:block;font-size:14.5px;color:#25304a;margin:1px 2px 0;line-height:1.3}
.tb{display:flex;align-items:center;justify-content:center;gap:7px;margin-top:10px;background:#fff;border-radius:12px;padding:10px;font-size:14.5px;font-weight:600;color:#3d5a86}
.tb svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8}
.sgw{background:#fff;border:1px solid #e3e8f2;border-radius:24px;padding:18px 16px 16px;margin-top:14px}
.sgw>b{display:block;font-size:19px;color:#25304a}.sgw>p{margin:4px 0 0;font-size:15px;line-height:1.45;color:#5d6478}
.sgr{display:flex;gap:12px;align-items:flex-start;margin-top:14px}
.sgr>div{flex:1}.sgr b{display:block;font-size:15.5px;color:#25304a}.sgr>div>span{display:block;font-size:14.5px;color:#64708a;line-height:1.4;margin-top:2px}
.yhu{margin-top:14px}.yhu>div>span{display:block;line-height:1.4}.yhu img{width:56px!important;height:56px!important}
.yh{border-radius:22px!important}
.ynu{display:flex;gap:12px;align-items:center;background:rgba(255,255,255,.75);border-radius:16px;margin-top:14px;padding:12px 14px}
.ynu>div{flex:1}.ynu b{display:block;font-size:15.5px;color:#25304a}.ynu>div>span{display:block;font-size:14px;color:#5d6478;line-height:1.4;margin-top:2px}
.yjc>b{margin-bottom:2px}
.yjc .sgr+.sgr{border-top:1px solid #eceff5;margin-top:14px;padding-top:14px}
.yjr{display:flex;gap:14px;align-items:center;padding:14px 0 2px}
.yjr+.yjr{border-top:1px solid #eceff5;margin-top:12px}
.yjr img{width:72px;height:72px;border-radius:50%;object-fit:cover;flex:none}
.yjr>div{flex:1}.yjr b{display:block;font-size:16px;color:#25304a}.yjr>div>span{display:block;font-size:14.5px;color:#64708a;line-height:1.4;margin-top:2px}
.ys{display:flex;gap:10px;align-items:flex-start;background:#fdf3d6;border-radius:18px;padding:14px 16px;margin-top:14px}
.ys svg{width:20px;height:20px;fill:none;stroke:#9a6b12;stroke-width:1.8;flex:none;margin-top:1px}
.ys p{margin:0;font-size:14.5px;line-height:1.42;color:#5b4a2a}.ys p b{color:#4a3a1c}
.yh{display:flex;gap:12px;align-items:flex-start;background:#fff;border:1.5px solid #c9d7ef;border-radius:20px;padding:14px 16px;margin-top:14px}
.yh>div{flex:1}.yh b{display:block;font-size:15.5px;color:#25304a}.yh>div>span{display:block;font-size:14px;color:#5d6478;line-height:1.42;margin-top:2px}
</style>"""

head = ('<body><div><section class="ph" id="P">'
        '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
        '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Sleep</b><small>Leo · 3 weeks</small></div><span></span></div>')

lane = lambda who, a, b: (f'<div class="ln"><b>{who}</b>' + ''.join(
    f'<span class="{k}">{svg(MOON if k == "r" else BABY)}{"Rest" if k == "r" else "On duty"}</span>' for k in (a, b)) + '</div>')

turns = ('<div class="yt" id="ytt"><div class="sc"><i></i><div><span style="left:0">9 pm</span><span style="left:50%;transform:translateX(-50%)">2 am</span><span style="right:0">7 am</span></div></div>'
         + lane('You', 'r', 'd') + lane('Partner', 'd', 'r') + '</div>')
team = ('<div id="ytm" style="display:none"><div class="tu">'
        f'<div><img src="{S}sl-night.jpg" style="object-position:50% 40%"><small data-only="nurse">YOU</small><small data-only="bottle">ONE OF YOU</small><b>Feed him</b></div>'
        f'<div><img src="{S}yt-burp.jpg" style="object-position:50% 35%"><small data-only="nurse">YOUR PARTNER</small><small data-only="bottle">THE OTHER</small><b>Burp, change {nw("and settle")}</b></div></div>'
        f'<div class="tb">{svg(MOON)}Then you both go back to bed</div></div>')

body = (
 '<div class="sg"><div class="k">YOUR SLEEP</div>'
 '<h1>Your turn to sleep.</h1>'
 f'<p>You can’t change how often he wakes yet. You can change how you {nw("handle it.")}</p></div>'
 '<div class="sgc"><b>Two ways to share the night.</b>'
 '<div class="sw2 sgs"><button class="on" data-k="turns" onclick="ytx(this.dataset.k)">Take turns</button><button data-k="team" onclick="ytx(this.dataset.k)">Team up</button></div>'
 + turns + team +
 '<div class="sgcap"><b id="ytb">Fewer wake-ups for each of you.</b><span id="yts">Split the night, or let the night owl take the evening and the early bird {}</span></div>'.format(nw('the morning.'))
 + f'<div class="ynu" data-only="nurse"><span class="ib" style="background:#f3eafa">{svg(DROP)}</span><div><b>But what if I’m nursing?</b><span>Wake to feed him. Let your partner handle everything else during {nw("their shift.")}</span></div></div></div>'
 + f'<div class="sgw yjc"><b>Sleep doesn’t have to {nw("happen at night.")}</b>'
 + f'<div class="sgr"><span class="ib" style="background:#ece9f7">{svg(B.I["people"])}</span><div><b>Someone coming over?</b><span>Let them hold him while you nap. You don’t need to {nw("entertain them.")}</span></div></div>'
 + f'<div class="sgr"><span class="ib" style="background:#e6edfb">{svg(BED)}</span><div><b>Just the two of you?</b><span>Pick one of his naps to lie down yourself. The other naps can still be yours {nw("to enjoy.")}</span></div></div></div>'
 + f'<div class="hu5 yhu"><div><small>A LITTLE HEADS UP</small><b>Can’t keep your eyes open?</b><span>Lay him on his back in his bassinet. Avoid dozing off with him on a sofa {nw("or armchair.")}</span></div></div>'
 + f'<div class="yh"><span class="ib" style="background:#e6edfb">{svg(PHONE)}</span><div><b>When to get help</b><span>Feeling low for more than 2 weeks? Call or text <span style="white-space:nowrap">1-833-852-6262</span>. In a crisis, call or {nw("text 988.")}</span></div></div>'
 '</section></div>'
 '<script>const YT={"turns":["Fewer wake-ups for each of you.","Split the night, or let the night owl take the evening and the early bird the morning."],'
 '"team":["Less time awake at each wake-up.","Each of you does one part, so you’re both back asleep sooner."]};'
 'function ytx(k){document.querySelectorAll(".sgs button").forEach(b=>b.classList.toggle("on",b.dataset.k===k));'
 'ytt.style.display=k==="turns"?"":"none";document.querySelectorAll(".ynu").forEach(e=>e.style.display=k==="turns"?"":"none");ytm.style.display=k==="team"?"":"none";ytb.textContent=YT[k][0];yts.textContent=YT[k][1];}</script>')

open('sleep13_yoursleep.html', 'w').write(B.page + css + head + body)
print('yoursleep ok')
