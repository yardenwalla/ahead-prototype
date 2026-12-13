# Sleep subpage: "Is he ready for another nap?" (sleepy signs), Yarden's Dec 12 mock.
# Opened from Newborn's "Spot his sleepy signs". Wake window: Cleveland Clinic (newborns awake ~45 minutes at a time),
# HSE Ireland (probably tired after more than 1 hour awake). Tired signs: Raising Children Network, Sleep Foundation.
import build_sleep13 as B

S, svg, CV = B.S, B.svg, B.CV
QUIET = '<path d="M9 18V6l-4 3H3v6h2l4 3z"/><path d="M15 9l5 6M20 9l-5 6"/>'
ARMS = B.I['heart']

css = """<style>
.sg{padding:4px 0 6px}
.sg .k{font-size:13px;font-weight:700;letter-spacing:.1em;color:#4f6a94}
.sg h1{font-size:28px;line-height:1.15;margin:6px 0 6px;color:#25304a;font-weight:800}
.sg>p{font-size:16px;line-height:1.45;color:#5d6478;margin:0}
.sgc{background:#e9effb;border-radius:24px;padding:18px 16px 16px;margin-top:18px}
.sgc>b{display:block;font-size:19px;color:#25304a;margin:0 2px 12px}
.sgt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.sgt img{width:100%;aspect-ratio:1/1.05;object-fit:cover;border-radius:14px;display:block}
.sgt b{display:block;font-size:14.5px;white-space:nowrap;color:#25304a;margin:8px 2px 1px;text-align:center}.sgt>div>span{display:block;font-size:13px;color:#64708a;margin:0 2px;line-height:1.35;text-align:center}
.sgc .sgcap{margin:14px 2px 0}.sgc .sgcap b{display:block;font-size:16.5px;color:#25304a}.sgc .sgcap>span{display:block;font-size:14.5px;color:#5d6478;margin-top:2px;line-height:1.4}
.sgw{background:#fff;border:1px solid #e3e8f2;border-radius:24px;padding:18px 16px 16px;margin-top:14px}
.sgw>b{display:block;font-size:19px;color:#25304a}.sgw>p{margin:4px 0 0;font-size:15px;line-height:1.45;color:#5d6478}
.sgr{display:flex;gap:12px;align-items:flex-start;margin-top:14px}
.sgr>div{flex:1}.sgr b{display:block;font-size:15.5px;color:#25304a}.sgr>div>span{display:block;font-size:14.5px;color:#64708a;line-height:1.4;margin-top:2px}
.clk{margin:14px 0 2px;background:#f2f5fb;border-radius:16px;padding:14px 14px 12px}
.clk .bar{position:relative;height:10px;border-radius:5px;background:linear-gradient(90deg,#c9d7ef,#5677a6)}
.clk .bar i{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#fff;border:3px solid #5677a6}
.clk .lb{display:flex;justify-content:space-between;margin-top:8px;font-size:13px;color:#64708a}.clk .lb b{color:#25304a;font-size:13.5px}
.clk .mid{text-align:center;font-size:14px;line-height:1.35;font-weight:700;color:#3d5a86;margin-bottom:8px}
.sgw .sep{border-top:1px solid #eceff5;margin-top:14px}
.sgl{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e3e8f2;border-radius:20px;padding:12px 14px;margin-top:14px}
.sgl img{width:52px;height:52px;border-radius:50%;object-fit:cover;flex:none}
.sgl>div{flex:1}.sgl b{display:block;font-size:15.5px;color:#25304a;line-height:1.3}.sgl>div>span{display:block;font-size:13.5px;color:#64708a;margin-top:2px}
.sgs{background:rgba(255,255,255,.6);margin:0 0 12px}.sgs button{font-size:14px}
.sgp{position:relative}.sgp img{width:100%;aspect-ratio:4/3;object-fit:cover;object-position:50% 40%;border-radius:18px;display:block}
.sgp span{position:absolute;left:10px;bottom:10px;background:rgba(255,255,255,.92);border-radius:999px;padding:6px 12px;font-size:13.5px;font-weight:600;color:#25304a}
</style>"""

head = ('<body><div><section class="ph" id="P">'
        '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
        '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Sleep</b><small>Leo · 3 weeks</small></div><span></span></div>')

nw = lambda t: f'<span style="white-space:nowrap">{t}</span>'
CRY = '<path d="M3 12h3l2.5-5 4 10 2.5-5h6"/>'
CLOCK = '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'
body = (
 '<div class="sg"><div class="k">SLEEPY SIGNS</div>'
 '<h1>Tired? He just woke up!</h1>'
 f'<p>Newborns run out of steam fast, sometimes right after {nw("a feed.")}</p></div>'
 '<div class="sgc"><b>Little signs come first.</b>'
 '<div class="sw2 s3 sgs"><button class="on" data-k="away" onclick="sgx(this.dataset.k)">Looking away</button><button data-k="stare" onclick="sgx(this.dataset.k)">Going quiet</button><button data-k="yawn" onclick="sgx(this.dataset.k)">Heavy eyes</button></div>'
 f'<div class="sgp"><img id="sgi" src="{S}sg-away.jpg"><span id="sgn">Less interested in your face</span></div>'
 f'<div class="sgcap"><b>Spot one? Time to wind down.</b><span>You don’t need to wait for him {nw("to cry.")}</span></div></div>'
 '<div class="sgw"><b>So how do I help him sleep?</b><p>Keep it calm and simple.</p>'
 f'<div class="sgr"><span class="ib" style="background:#e6edfb">{svg(QUIET)}</span><div><b>Make it quieter.</b><span>Pause play, dim the lights and lower your voice so he can {nw("settle.")}</span></div></div>'
 f'<div class="sgr"><span class="ib" style="background:#f3eafa">{svg(ARMS)}</span><div><b>Rock or cuddle him.</b><span>Feed him if he’s hungry. It’s okay if he falls asleep in {nw("your arms.")}</span></div></div>'
 f'<div class="sgr"><span class="ib" style="background:#e5f1f4">{svg(B.CRIB)}</span><div><b>Lay him on his back.</b><span>In his own firm, flat, empty sleep space. Awake or asleep {nw("is fine.")}</span></div></div></div>'
 '<div class="sgw"><b>What if I miss the signs?</b><p>Check the clock. Feeds, changes and cuddles all count as {}</p>'.format(nw('awake time.'))
 + '<div class="clk"><div class="mid">Many newborns are sleepy again after about 45–60 minutes</div><div class="bar"><i style="left:3%"></i><i style="left:97%"></i></div>'
 '<div class="lb"><span><b>Wakes up</b></span><span><b>Sleepy again</b></span></div></div>'
 '<div class="sep"></div>'
 f'<div class="sgr"><span class="ib" style="background:#fbeee6">{svg(CRY)}</span><div><b>Already crying? That’s okay.</b><span>Check what he needs, then {nw("help him settle.")}</span></div></div></div>'
 '</section></div>'
 '<script>const SG={"away":["' + S + 'sg-away.jpg","Less interested in your face"],"stare":["' + S + 'sg-stare.jpg","A faraway stare"],"yawn":["' + S + 'sg-yawn.jpg","Slow blinks or yawns"]};'
 'function sgx(k){document.querySelectorAll(".sgs button").forEach(b=>b.classList.toggle("on",b.dataset.k===k));sgi.src=SG[k][0];sgn.textContent=SG[k][1];}</script>')

open('sleep13_signs.html', 'w').write(B.page + css + head + body)
print('signs ok')
