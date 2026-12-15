# Sleep v11 (Dec 10): Newborn condensed to Feeding's shape + Longer nights, both on Feeding · Newborn's components.
# Shape of every Sleep stage (same as Feeding): top card with one interaction → "is he sleeping enough?" glance tiles
# → one skill card with photos (+ the hard-moments row) → one more card only if it earns its place → help/heads up + rows → next.
import json
from sleep_common import page, svg, CV

page += '''<style>
.ib{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;flex:none;margin:0}
.ib .ic{width:22px;height:22px;stroke:#5677a6;stroke-width:1.7}
.pr .ib{background:#fff}
.gs b{color:#3d5a86}
.gn a,.gn b{font-weight:600}.gn a{color:#3d5a86}
.gn{display:flex;justify-content:space-between;align-items:center}
.nzr{display:flex;gap:12px;align-items:center;margin-top:12px}
.nzr img{width:128px;height:96px;object-fit:cover;border-radius:14px;flex:none}
.nzr b{display:block;font-size:15.5px;color:#25304a;line-height:1.25}.nzr span{display:block;font-size:13.5px;color:#64708a;margin-top:3px;line-height:1.38}
.rr b small{display:block;font-size:13px;font-weight:400;color:#64708a;margin-top:1px}
.dn2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.dn2>div{border-radius:16px;padding:8px 8px 10px}
.dn2 img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:11px;display:block}
.dn2 small{display:flex;align-items:center;gap:5px;font-size:12.5px;font-weight:700;margin:0 2px 6px}
.dn2 small svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.dn2 b{display:block;font-size:14.5px;color:#25304a;margin:8px 2px 1px}.dn2 span{display:block;font-size:12.5px;color:#64708a;margin:0 2px;line-height:1.35}
.nt{position:absolute;top:-17px;font-size:11px;color:#64708a;white-space:nowrap;transform:translateX(-50%)}
.ln .trk{margin-top:4px}
.ln .you i.y{transition:left .9s cubic-bezier(.5,0,.2,1),width .9s cubic-bezier(.5,0,.2,1)}
.ln .bed{position:absolute;top:-4px;bottom:-4px;width:2px;background:#25304a;border-radius:2px;transition:left .9s cubic-bezier(.5,0,.2,1)}
.tp6 .sw5{grid-template-columns:1fr 1fr;margin:0 0 10px}
.tp6 .sw5 div{cursor:pointer}
.tc .hd5 b{white-space:nowrap}
.tcr{display:flex;gap:12px;align-items:center;margin-top:2px}.tcr>div{flex:1}
.tcr small{display:block;font-size:13.5px;color:#64708a;line-height:1.4}
.tcr img{width:76px;height:76px;border-radius:14px;object-fit:cover;flex:none}
.st{background:#f2f5fb;border-radius:16px;padding:12px 14px;margin-top:12px}
.st .h{display:flex;justify-content:space-between;font-size:12.5px;font-weight:600;color:#64708a;margin-bottom:8px}
.st .r{display:grid;grid-template-columns:86px 1fr 52px;align-items:center;gap:10px;padding:5px 0;font-size:13.5px;color:#25304a}
.st .r i{display:block;height:12px;border-radius:6px;background:#e1e8f3;position:relative;overflow:hidden}
.st .r i u{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:#a9bde0}
.st .r.now i u{background:#5677a6}.st .r.now{font-weight:700}
.st .r b{text-align:right;color:#3d5a86}
.ln .an6{min-height:78px;box-sizing:border-box}
.hu5 img{width:46px!important;height:46px!important}
.smc{background:#eef3fb;border-radius:16px;padding:14px 16px 12px;margin-top:2px}.smc>b{display:block;font-size:15.5px;color:#25304a;margin-bottom:10px}.smc small{display:block;font-size:12.5px;color:#6b7690}.smc svg.smw{display:block;width:100%;height:84px;margin:6px 0 4px}.smc .lg{display:flex;gap:18px;margin-top:8px;font-size:13.5px;color:#4d5872}.smc .lg span{display:flex;align-items:center;gap:7px}.smc .sq{width:12px;height:12px;border-radius:3px;background:#6f8fc0}.smc .dt{width:12px;height:12px;border-radius:50%;background:#e3a84a}.smc p{margin:8px 0 0;font-size:12.5px;color:#7a8399}
.dsw button svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;vertical-align:-3px;margin-right:6px}.dnp{display:flex;gap:12px;align-items:center;margin-top:12px;padding:12px;border-radius:16px;background:#fff6e6;transition:background .3s}.dnp.isn{background:linear-gradient(170deg,#2d416a,#425f8f)}.dnp>img{width:64px!important;height:64px!important;border-radius:50%!important;object-fit:cover!important;flex:none;padding:0!important;max-width:none!important}.dnp b{display:block;font-size:15.5px;color:#25304a}.dnp span{display:block;font-size:13.5px;color:#64708a;margin-top:2px;line-height:1.38}.dnp a{display:block;font-size:14px;font-weight:600;color:#3d5a86;margin-top:6px}.dnp.isn b{color:#fff}.dnp.isn span{color:#c9d6ee}.dnp.isn a{color:#f3d38a}
.rowc{padding:4px 14px 6px!important}.rowc .sfl{border-top:0;margin-top:0;padding:10px 0}.rowc .ib{width:44px;height:44px;border-radius:50%;display:grid!important;place-items:center;margin:0!important}.rowc .ib .ic{width:22px;height:22px}.rowc .sfl span.lkt{color:#3d5a86;font-weight:600;font-size:14px;margin-top:3px}.rowc .sfl>.ib{flex:0 0 44px!important}.rowc .sfl>img.ph{flex:0 0 56px!important;width:56px!important;height:56px!important;max-width:none!important;border-radius:50%!important;object-fit:cover!important;display:block!important;padding:0!important;background:none!important}.dnx>div{padding:14px 14px 16px}.dnx b{margin-top:6px}
</style>'''

# icons (outline, 24 grid)
CRIB='<path d="M4 6v14M20 6v14M4 9h16M4 17h16M8 9v8M12 9v8M16 9v8"/>'
I = dict(
 heart='<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
 eye='<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
 wrap='<path d="M8.5 5.5a3.5 3.5 0 0 1 7 0M6 9c0-1.7 2.7-3 6-3s6 1.3 6 3l-1 9a3 3 0 0 1-3 2.6h-4A3 3 0 0 1 7 18z"/><path d="M7 11l10 4"/>',
 sun='<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
 moon='<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/>',
 people='<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9.5" r="2.5"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M15 14.5c3 0 5.5 1.5 5.5 4.5"/>',
 cup='<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c0 1.2 1 1.3 1 2.5M11.5 3.5c0 1.2 1 1.3 1 2.5"/>',
)
S = '../../assets/sleep_new/'
A = '../../assets/sleep/'
pct = lambda h, span=24, start=0: f'{(h-start)/span*100:.3f}%'

def scene(mid):
    return ('<svg class="sn" viewBox="0 0 120 110"><defs><mask id="' + mid + '"><rect width="120" height="110" fill="#fff"/><circle cx="84" cy="50" r="27" fill="#000"/></mask></defs>'
            '<ellipse cx="30" cy="18" rx="22" ry="7" fill="#f6f8ff"/>'
            '<path d="M104 18v8M100 22h8M22 46v6M19 49h6M112 60v4M110 62h4" stroke="#e6b768" stroke-width="3" stroke-linecap="round"/>'
            '<circle cx="70" cy="62" r="30" fill="#eec57c" mask="url(#' + mid + ')"/>'
            '<path d="M6 92 Q 60 78 120 64 V110 H6z" fill="#c9d7ef"/></svg>')

def header(stage, age, names=('Newborn', 'Longer nights', 'Sleep matures')):
    pills = ''.join(f'<span class="{"on" if s == stage else ""}">{s}</span>' for s in names)
    return ('<body><div><section class="ph" id="P">'
            '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
            f'<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Sleep</b><small>Leo · {age}</small></div><span></span></div>'
            f'<div class="pl3">{pills}</div>')

FOOT = ('<p class="nf5">Ages are typical. Every baby moves at their own pace.</p>'
        '<div class="nav"><div><svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10H6V10M9 20v-7h6v7"/></svg>Home</div><div class="on"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m16 8-3 5-5 3 3-5Z"/></svg>Guides</div><div><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/></svg>Memories</div></div>'
        '</section></div>')

def glance(sub, tiles, note):
    t = ''.join(f'<div><small>{l}</small><b>{a}</b></div>' for l, a, b in tiles)
    return (f'<div class="c5"><div class="hd5"><div><b>What sleep looks like now</b></div></div>'
            f'<div class="gs">{t}</div>' + (f'<p class="gn">{note}</p>' if note else '') + '</div>')

def hub(sub, title='Not every night goes to plan.'):
    return f'<div class="pr"><span class="ib">{svg(I["heart"])}</span><div><b>{title}</b><span>{sub}</span></div>{CV}</div>'

def rows(items):
    tints = ['#e6f5ec', '#e7effc', '#fff3dc', '#fdeee6', '#fdeef2']
    r = ''.join(f'<div class="rr"><span class="ib" style="background:{tints[i % 5]}">{svg(I[ic])}</span><b>{t}</b>{CV}</div>' for i, (ic, t) in enumerate(items))
    return f'<div class="c5" style="padding:6px 14px">{r}</div>'


# ---- v13 overrides ----
page += '''<style>
.pr .ib{background:#dde7fa!important}
.ib{width:36px!important;height:36px!important;border-radius:50%!important}.ib .ic{width:19px!important;height:19px!important;stroke-width:1.8!important}
.hu5 img{width:78px!important;height:78px!important}
.sw5 .ic{width:19px;height:19px}
.big2{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}
.big2 span{font-size:14px;font-weight:600;color:#25304a}
.big2 b{font-size:24px;font-weight:800;color:#3d5a86;letter-spacing:-.3px;font-variant-numeric:tabular-nums}
.trk.one{height:26px;border-radius:8px}
.trk.one i{transition:left .8s cubic-bezier(.5,0,.2,1),width .8s cubic-bezier(.5,0,.2,1),background-color .5s}
.trk.one i.h{background:#a9bde0}
.is-you .trk.one i.h{background:#dde5f2}
.trk.one i.y{background:#5677a6}
.trk.one i.lng{background:#5677a6}
.trk.one i.lng{background:linear-gradient(90deg,#5677a6,#6f8fc0)}
.trk.one i.gh{background:transparent;border:1.5px dashed #a9bde0;box-sizing:border-box}
.trk.one u.tk{position:absolute;top:5px;bottom:5px;width:2px;margin-left:-1px;background:#c4d2ea;border-radius:1px}
.gn{font-size:13.5px;line-height:1.45;color:#5d6478}
.hu5.hx{display:block;padding:14px 14px 4px 16px;margin-top:14px}.hxt{display:flex;align-items:center;gap:10px}.hxt>div{flex:1}
.hxl{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1dccb;margin-top:12px;padding:12px 0;font-size:15.5px;font-weight:700;color:#3d5a86}.hxl .cv{stroke:#3d5a86}
.gs{background:#f7f3ee!important}.gs div{padding:0 10px!important;border-left-color:#e8e1d8!important}
.gs small{display:block;font-size:12.5px;font-weight:600;color:#64708a;margin-bottom:2px}
.gs b{font-size:18px!important;white-space:nowrap}
.gs span{font-size:12px!important}
.tp6 .chart{background:transparent;padding:6px 6px 2px}.tp6 .trk.one{background:rgba(255,255,255,.55)}.tp6 .band{padding:10px 10px 8px}
.rn{display:flex;align-items:center;gap:7px;margin:12px 0 0;font-size:13px;letter-spacing:-.1px;font-weight:600;color:#3d5a86}.rn .ic{width:17px;height:17px;stroke:#5677a6;flex:none}
.gn+.lk,.c5 .lk{margin-top:8px}
.st2x{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.st2x figure{margin:0}
.st2x img{width:100%;aspect-ratio:1/0.85;object-fit:cover;border-radius:16px;display:block}
.st2x figcaption b{display:block;font-size:15px;color:#25304a;margin-top:8px}.st2x figcaption span{display:block;font-size:13.5px;color:#64708a;line-height:1.38;margin-top:1px}
.stc .stl{margin-top:12px}.stn{border-top:1px solid #eceff5;margin:12px 0 0;padding-top:12px;font-size:14px;color:#5d6478;line-height:1.42}
.pc{display:flex;gap:14px;align-items:flex-start}.pc>img{width:96px;height:112px;border-radius:14px;object-fit:cover;flex:none}.pc>div{flex:1;min-width:0}
.pc .hd5 b{font-size:16.5px}.pc small{display:block;font-size:13.5px;color:#64708a;line-height:1.4;margin-top:4px}.pc .lk{margin-top:8px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.two img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px;display:block}
.two figure{margin:0}.two figcaption{text-align:center;margin-top:7px}.two b{display:block;font-size:13.5px;color:#25304a}.two span{display:block;font-size:12px;color:#8a93a8}
.hu5 b{font-size:18px!important;letter-spacing:-.2px}.hx .hxt>div{min-width:0}.hx img{width:70px!important;height:70px!important}
.dnx{display:grid;grid-template-columns:1fr 1fr;margin-top:12px;border-radius:18px;overflow:hidden}
.dnx>div{padding:12px 12px 14px}
.dnx .d{background:linear-gradient(170deg,#fff1d2,#fff8ea)}
.dnx .n{background:linear-gradient(170deg,#2d416a,#425f8f)}
.dnx small{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;margin-bottom:8px}
.dnx small svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.dnx .d small{color:#a06b14}.dnx .n small{color:#f3d38a}
.dnx img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block}
.dnx b{display:block;font-size:14.5px;margin-top:9px}.dnx span{display:block;font-size:12.5px;margin-top:1px;line-height:1.35}
.dnx .d b{color:#25304a}.dnx .d span{color:#7a6a50}.dnx .n b{color:#fff}.dnx .n span{color:#c9d6ee}
.ib{width:38px!important;height:38px!important;border-radius:50%!important}.ib .ic{width:19px!important;height:19px!important;stroke-width:1.8!important}
.sfl{display:flex;align-items:center;gap:12px;border-top:1px solid #eceff5;margin-top:12px;padding:12px 0 2px}.sfl>div{flex:1}.sfl b{display:block;font-size:15.5px;color:#25304a}.sfl span{display:block;font-size:13px;color:#64708a;margin-top:1px}
.mini{background:#f2f5fb;border-radius:16px;padding:10px 12px 12px;margin-top:12px}
.mini .sw2{margin:0 0 10px;background:#e6edf8}
.mini .lb{display:flex;justify-content:space-between;font-size:13px;font-weight:600;color:#25304a;margin:8px 0 5px}
.mini .lb b{color:#3d5a86}
.mini .ax{margin-top:4px}
.ans2 b{display:block;font-size:15.5px;color:#25304a;margin-top:10px}.ans2 span{display:block;font-size:13.5px;color:#64708a;margin-top:2px}
</style>'''
WARM, NIGHT = '#e39a3a', '#5677a6'
I['lamp'] = '<path d="M8 3h8l3 8H5zM12 11v7M8 21h8"/>'

# ---------------- Newborn: one bar, a switch between his day and yours ----------------
HIS = [(1, 3), (4, 6), (7, 9), (10, 12), (13, 15), (16, 18), (19, 21), (22, 24)]
YOU = [1.5, 1.25, 0, 1.0, 0, 0.75, 0, 1.5]
bars = ''.join(f'<i class="h" style="left:{pct(a+.06)};width:{pct(b-a-.12)}"></i>' for a, b in HIS)
bars += ''.join(f'<i class="y" data-a="{a+.06}" data-b="{b-.06}" data-y="{y}" style="left:{pct(b-.06)};width:0"></i>' for (a, b), y in zip(HIS, YOU))
NBS = {'his': ('16 hrs', 'Little sleeps, all around the clock.', 'He feeds, then he’s sleepy again in no time.', 'Spot his sleepy signs'),
       'you': ('6 hrs', 'Turns out, you need to eat, too.', 'Meals, maybe a shower. No wonder you’re tired.', 'Ways to get more sleep')}
NOISY = {'still': ('He’s still asleep. Really.', 'Grunts and funny faces are normal. See if he settles.', A + 'bassinetnap.jpg'),
         'needs': ('Okay, now he needs you.', 'His eyes are open, he’s rooting, or the crying builds.', S + 'sl-needs.jpg')}
nb = (header('Newborn', '3 weeks') +
 f'<div class="tp6" id="nbh"><div class="tt"><div class="tx"><div class="k">SLEEP · NEWBORN</div><h1>“Sleep when the baby sleeps,” they said.</h1><p>Great in theory. Trickier in real life.</p></div>{scene("m1")}</div>'
 '<div class="band"><div class="sw5">'
 f'<div class="on" data-k="his" onclick="day(this.dataset.k)">{svg(I["moon"], "stroke:"+NIGHT)}His day</div>'
 f'<div data-k="you" onclick="day(this.dataset.k)">{svg(I["cup"], "stroke:"+WARM)}Your day</div></div>'
 '<div class="chart"><div class="big2"><span id="nbk">Asleep in 24 hours</span><b id="nbn">16 hrs</b></div>'
 f'<div class="trk one">{bars}</div><div class="ax"><span>12 am</span><span>12 pm</span><span>12 am</span></div></div></div>'
 f'<div class="an6" style="display:block"><b id="nbb">{NBS["his"][1]}</b><span id="nbs">{NBS["his"][2]}</span><a><i id="nbl" style="font-style:normal">{NBS["his"][3]}</i> {CV}</a></div></div>'
 + glance('What’s typical · Week 3', [('Total sleep', '16–17 hrs', 'Day and night'), ('Wake window', '45–60 min', 'Feed included'), ('Each sleep', '2–3 hrs', 'Then a feed')],
          '<span>Wake him to feed after 3 hours by day, 4 at night.</span>') .replace('</p></div>', f'</p><div class="lk">When can I stop waking him? {CV}</div></div>') +
 f'<div class="c5"><div class="hd5"><div><b>Asleep in your arms.<br><span style="white-space:nowrap">Wide awake in the bassinet.</span></b><small>A little trick for a gentler landing.</small></div>{CV}</div>'
 f'<div class="ph3"><figure><img src="{S}nb-close-b.jpg" style="object-position:50% 40%"><span class="n">1</span><figcaption><b>Walk with him</b><span>About 5 minutes</span></figcaption></figure>'
 f'<figure><img src="{S}sl-close.jpg" style="object-position:50% 55%"><span class="n">2</span><figcaption><b>Sit together</b><span>5–8 minutes more</span></figcaption></figure>'
 f'<figure><img src="{S}sl-bottom.jpg" style="object-position:50% 55%"><span class="n">3</span><figcaption><b>Lay him down</b><span>Gently, on his back</span></figcaption></figure></div>'
 + f'<div class="sfl"><span class="ib" style="background:#e6f5ec">{svg(CRIB)}</span><div><b>A safe little spot to sleep</b><span>On his back. Firm, flat &amp; empty.</span></div>{CV}</div>' + '</div>'
 '<div class="c5"><div class="hd5"><div><b>Goodness, he’s a noisy sleeper.</b><small>Not every grunt or wiggle means he’s awake.</small></div></div>'
 '<div class="sw2"><button class="on" data-k="still" onclick="nz(this.dataset.k)">Still asleep</button><button data-k="needs" onclick="nz(this.dataset.k)">Needs you</button></div>'
 f'<div class="nzr"><img id="nzi" src="{NOISY["still"][2]}" style="object-position:50% 45%"><div><b id="nzb">{NOISY["still"][0]}</b><span id="nzs">{NOISY["still"][1]}</span></div></div>'
 + hub('Only sleeps on you, or won’t settle?') + '</div>'
 '<div class="c5 stc"><div class="hd5"><div><b>Did he just wake himself up?</b><small>Those sudden flying arms are his startle reflex. It’s normal, but it can wake him from sleep.</small></div></div>'
 f'<div class="st2x"><figure><img src="{S}nb-startle.jpg" style="object-position:50% 45%"><figcaption><b>Those little startles</b><span>A newborn instinct.</span></figcaption></figure>'
 f'<figure><img src="../../assets/sleep/swaddle-before.jpg" style="object-position:50% 45%"><figcaption><b>Snug in a swaddle</b><span>May keep him calm.</span></figcaption></figure></div>'
 f'<div class="lk stl">How to swaddle safely and when to stop {CV}</div>'
 '<p class="stn">His startle reflex will gradually fade over the next few months. Stop swaddling as soon as he tries to roll.</p></div>'
 '<h2 class="s5">Now, let’s get you some rest.</h2>'
 f'<div class="hu5"><div><small>HAPPENING NOW · THESE FIRST WEEKS</small><b>Make his next stretch yours, too.</b><span>Take turns, say yes to help and make a little time for yourself.</span></div><img src="{S}hu-moon.svg">{CV}</div>'
 f'<div class="nx5"><div><small>Next · usually 1–3 months</small><b>Longer nights are ahead.</b><span>Little by little, sleep starts to stretch.</span></div>{CV}</div>'
 + FOOT +
 '<script>'
 f'const NZ={json.dumps(NOISY)},NBS={json.dumps(NBS)};'
 '''function nz(k){document.querySelectorAll('.sw2 button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));nzi.src=NZ[k][2];nzb.textContent=NZ[k][0];nzs.textContent=NZ[k][1];}
const P=h=>h/24*100+'%';
function day(k){document.querySelectorAll('#nbh .sw5 div').forEach(e=>e.classList.toggle('on',e.dataset.k===k));nbh.classList.toggle('is-you',k==='you');
 document.querySelectorAll('.trk.one i.y').forEach((e,i)=>{const y=+e.dataset.y,b=+e.dataset.b;e.style.transitionDelay=(k==='you'?i*0.08:0)+'s';
  if(k==='you'){e.style.left=P(b-y);e.style.width=y?P(y-.06):'0%'}else{e.style.left=P(b);e.style.width='0%'}});
 nbn.textContent=NBS[k][0];nbk.textContent=k==='you'?'Asleep in 24 hours · example':'Asleep in 24 hours';nbb.textContent=NBS[k][1];nbs.textContent=NBS[k][2];nbl.textContent=NBS[k][3];}
if(location.hash==='#you')day('you');if(location.hash==='#needs')nz('needs');
</script></body></html>''')
open('sleep13_nb.html', 'w').write(page + nb)

SUNI=svg(I['sun']).replace('class="ic"','')
DN={'day':(S+'ln-playmate.jpg','Hello, little playmate.','Daylight, chats and play tell him it’s time to be up.','See how his awake time grows'),
    'night':(S+'sl-night.jpg','Keep it beautifully boring.','Dim lights and quiet feeds tell him night is for sleeping.','Help him back to sleep at night')}
MOONI=svg(I['moon']).replace('class="ic"','')
# ---------------- Longer nights: the longest stretch grows, in the top card ----------------
N0, NS = 20, 12
lp = lambda h: pct(h, NS, N0)
lw = lambda a, b: pct(b - a + N0, NS, N0)
# Example nights, 7 pm–7 am. Each state has the same three slots so the bars can grow into each other.
LNS = {
 'now': dict(n='4 hrs', b='It often comes after a late feed.', s='Tempted to enjoy the quiet? Going to bed when he does might get you more sleep, too.', seg=[(20.1, 24)]),
 'mid': dict(n='5–6 hrs', b='Five or six hours. In a row!', s='Some babies get there around this age. Others take a little longer.', seg=[(20.1, 25.5)]),
 'six': dict(n='6–8 hrs', b='Now that’s a lovely long stretch.', s='Some babies sleep this long by 6 months. Plenty still wake at night.', seg=[(20.1, 27)]),
}
GHOST = (f'<i class="gh" style="left:{lp(20.1)};width:{lw(20.1,27.9)}"></i>'
         )
segs = GHOST + ''.join(f'<i class="{"lng" if i == 0 else "h"}" id="s{i}" style="left:{lp(a+.06)};width:{lw(a, max(a, b-.12))}"></i>' for i, (a, b) in enumerate(LNS['now']['seg']))
# Stay up vs bed (his first stretch 8 pm–12 am; your share of it)
SU = {'up': ('45 min', 'You catch 45 minutes of it.', (23.25, 24)), 'early': ('3½ hrs', 'You catch 3½ hours of it.', (20.5, 24))}
ln = (header('Longer nights', '7 weeks') +
 f'<div class="tp6" id="lnh"><div class="tt"><div class="tx"><div class="k">SLEEP · LONGER NIGHTS</div><h1>Wait… was that<br>four hours?!</h1><p>Those little stretches are finally getting longer.</p></div>{scene("m2")}</div>'
 '<div class="band"><div class="sw5" style="grid-template-columns:repeat(3,minmax(0,1fr))">'
 '<div class="on" data-k="now" onclick="gr(this.dataset.k)">Now</div><div data-k="mid" onclick="gr(this.dataset.k)">3–4 months</div><div data-k="six" onclick="gr(this.dataset.k)">6 months+</div></div>'
 '<div class="chart"><div class="big2"><span>His longest stretch <em style="font-style:normal;font-weight:500;color:#7a8399;font-size:12.5px">· example</em></span><b id="lnn">4 hrs</b></div>'
 f'<div class="trk one">{segs}</div><div class="ax"><span>8 pm · bedtime</span><span>2 am</span><span>8 am</span></div></div></div>'
 '<div class="an6" style="display:block"><b id="lnb">It often comes after a late feed.</b><span id="lns">Tempted to enjoy the quiet? Going to bed when he does might get you more sleep, too.</span>'
 f'<a>When will he sleep through the night? {CV}</a></div></div>'
 + glance('What’s typical · 7 weeks', [('Total sleep', '14–17 hrs', 'Naps + night'), ('Wake window', '1–1½ hrs', 'Between sleeps'), ('A “full night”', '5–6 hrs', '')], '') +
 # day and night
 f'<div class="c5"><div class="hd5"><div><b>Day and night. It’s finally clicking.</b><small>A few simple cues help it stick.</small></div>{CV}</div>'
 f'<div class="sw2 dsw"><button class="on" data-k="day" onclick="dn(this.dataset.k)">{SUNI}Day</button><button data-k="night" onclick="dn(this.dataset.k)">{MOONI}Night</button></div>'
 f'<div class="dnp" id="dnp"><img id="dni" src="{DN["day"][0]}"><div><b id="dnb">{DN["day"][1]}</b><span id="dns">{DN["day"][2]}</span><a id="dnl">{DN["day"][3]}</a></div></div></div>'
 # ritual + hub
 f'<div class="c5"><div class="hd5"><div><b>Bedtime can have a rhythm, too.</b><small>A few steps tell him night is coming.</small></div>{CV}</div>'
 f'<div class="ph3"><figure><img src="{S}sl-bed-pajamas.jpg" style="object-position:50% 40%"><span class="n">1</span><figcaption><b>Pajamas</b><span>Lights low</span></figcaption></figure>'
 f'<figure><img src="{S}sl-bed-feed.jpg" style="object-position:50% 40%"><span class="n">2</span><figcaption><b>A calm feed</b><span>No playing</span></figcaption></figure>'
 f'<figure><img src="{S}sl-bed-crib.jpg" style="object-position:50% 40%"><span class="n">3</span><figcaption><b>Song &amp; bed</b><span>Drowsy, not asleep</span></figcaption></figure></div>'
 f'<p class="rn">{svg("<circle cx=\'12\' cy=\'12\' r=\'8.5\'/><path d=\'M12 7.5V12l3 2\'/>")}Same steps each night, even if the time changes.</p>'
 + hub('Fussy evenings, or up again already?') + '</div>'
 f'<div class="hu5 hx"><div class="hxt"><div><small>A LITTLE HEADS UP</small><b>Time to free those arms?</b><span>Stop swaddling once he tries to roll, so his arms are free to push up.</span></div><img src="{S}hu-sack.svg"></div><div class="hxl">Keeping his sleep safe as he rolls {CV}</div></div>'
 f'<div class="nx5"><div><small>Next · around 4 months</small><b>Sleep matures</b><span>Nights may get bumpier as his sleep grows up.</span></div>{CV}</div>'
 + FOOT +
 '<script>'
 f'const LNS={json.dumps(LNS)},DN={json.dumps(DN)},SU={json.dumps(SU)},N0={N0},NS={NS};'
 '''const Lp=h=>(h-N0)/NS*100+'%',Lw=(a,b)=>Math.max(0,b-a)/NS*100+'%';
function dn(k){document.querySelectorAll('.dsw button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));dnp.classList.toggle('isn',k==='night');dni.src=DN[k][0];dnb.textContent=DN[k][1];dns.textContent=DN[k][2];dnl.textContent=DN[k][3];}
function gr(k){const d=LNS[k];document.querySelectorAll('#lnh .sw5 div').forEach(e=>e.classList.toggle('on',e.dataset.k===k));
 d.seg.forEach(([a,b],i)=>{const e=document.getElementById('s'+i);e.style.left=Lp(a+.06);e.style.width=Lw(a,b-.12)});
 lnn.textContent=d.n;lnb.textContent=d.b;lns.textContent=d.s;}
function su(k){return;const d=SU[k];document.querySelectorAll('.mini .sw2 button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 suy.style.left=Lp(d[2][0]);suy.style.width=Lw(d[2][0],d[2][1]-.06);sun.textContent=d[0];sub.textContent=d[1];}
const h=location.hash.slice(1);if(LNS[h])gr(h);if(h==='early')su('early');
</script></body></html>''')
open('sleep13_ln.html', 'w').write(page + ln)
print('ok')

# ---------------- Sleep matures (4-month sleep regression): before vs around now, in the top card ----------------
SM_BEFORE = [(20.1, 25.6), (26.0, 31.8)]
SM_NOW = [(20.1, 22.0), (22.3, 24.1), (24.4, 26.2), (26.5, 28.6), (28.9, 31.8)]
smt = lambda segs, cid: (f'<div class="trk one" id="{cid}">' + ''.join(
    f'<i class="h" style="left:{lp(a+.06)};width:{lw(a, b-.12)}"></i>' for a, b in segs) + '</div>')
def wave(sep):
    L, D = 12, 90
    gid = 'smg1' if sep else 'smg0'
    top = L if sep else 30
    out = [f'<svg viewBox="0 0 300 100" class="smw" preserveAspectRatio="none"><defs><linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4ebf7"/><stop offset="1" stop-color="#c3d1eb"/></linearGradient></defs>',
           f'<path d="M0 {L}H300M0 {D}H300" stroke="#cfd9ea" stroke-width="1.2" stroke-dasharray="4 4" fill="none"/>']
    w, gap = (67, 10) if sep else (75, 0)
    xs = [i * (w + gap) + (2 if sep else 0) for i in range(4)]
    line = ''
    for i, x in enumerate(xs):
        seg = f'C{x+14} {top} {x+16} {D} {x+w/2} {D}C{x+w-16} {D} {x+w-14} {top} {x+w} {top}'
        out.append(f'<path d="M{x} {top}{seg}V100H{x}Z" fill="url(#{gid})"' + (f' class="smf" style="animation-delay:{i*.75:.2f}s"' if sep else '') + '/>')
        line += (f'M{x} {top}' if (sep or i == 0) else '') + seg
    if sep:
        out += [f'<path d="M{x} {top}C{x+14} {top} {x+16} {D} {x+w/2} {D}C{x+w-16} {D} {x+w-14} {top} {x+w} {top}" stroke="#6f8fc0" stroke-width="3" fill="none" stroke-linecap="round" pathLength="1" class="sml" style="animation-delay:{i*.75:.2f}s"/>' for i, x in enumerate(xs)]
    else:
        out.append(f'<path d="{line}" stroke="#6f8fc0" stroke-width="3" fill="none" stroke-linecap="round"/>')
    if sep:
        out += [f'<circle cx="{x + w + gap/2}" cy="8" r="5.5" fill="#e3a84a" class="smd2" style="animation-delay:{i*.75+.45:.2f}s"/>' for i, x in enumerate(xs[:3])]
    return ''.join(out) + '</svg>'
SMS = {
 'before': ('Drifting from cycle to cycle', 'Sleep was a little simpler.', 'He drifted from one sleep cycle to the next without fully waking.'),
 'now': ('More chances to wake up', 'Going backward? Not really.', 'His sleep is becoming more like yours, with lighter moments between cycles.'),
}
INFO = "<circle cx='12' cy='12' r='8.5'/><path d='M12 11v5M12 8h.01'/>"
TRAIN = "<path d='M5 7h14M5 12h14M5 17h14'/><circle cx='9' cy='7' r='1.8'/><circle cx='15' cy='12' r='1.8'/><circle cx='8' cy='17' r='1.8'/>"
SU2 = {'night': (S+'sm-up.jpg', 'Another night wake-up?', 'When to wait, feed or help him settle.', 'What to do when he wakes'),
       'nap': (S+'sm-nap.jpg', 'Naps over in 45 minutes?', 'He may be waking after just one sleep cycle.', 'Helping him nap a little longer')}
sm = (css_sm := '<style>\n.hx+.hu5{margin-top:16px}.smr .hd5{margin-bottom:2px}.smr .sflt:first-of-type{border-top:0;margin-top:4px}\n.smr .sflt{display:flex;align-items:center;gap:12px;padding:14px 0 2px;border-top:1px solid #eceff5;margin-top:14px}.smr .sflt>div{flex:1}.smr .sflt b{display:block;font-size:15.5px;color:#25304a}.smr .sflt span{display:block;font-size:14.5px;color:#64708a;line-height:1.4;margin-top:2px}.smr .sflt img{width:56px;height:56px;border-radius:50%;object-fit:cover;flex:none}\n.smw .sml{stroke-dasharray:1 1}\n#smw.smplay .sml{animation:wDraw .45s linear both}\n#smw.smplay .smf{animation:wFill .6s ease-out both}\n#smw.smplay .smd2{animation:wDot .35s ease-out both;transform-box:fill-box;transform-origin:center}\n@keyframes wDraw{0%{stroke-dashoffset:1;opacity:0}2%{opacity:1}100%{stroke-dashoffset:0;opacity:1}}\n@keyframes wFill{from{opacity:0}to{opacity:1}}\n@keyframes wDot{0%{opacity:0;transform:scale(.3)}70%{transform:scale(1.15)}100%{opacity:1;transform:scale(1)}}\n@media (prefers-reduced-motion:reduce){#smw.smplay .sml,#smw.smplay .smf,#smw.smplay .smd2{animation:none}}\n</style>') + (header('Sleep matures', '4 months') +
 f'<div class="tp6" id="smh"><div class="tt"><div class="tx"><div class="k">SLEEP · SLEEP MATURES</div><h1>Wait… weren’t we sleeping better?</h1><p>Hello, 4-month sleep regression.</p></div>{scene("m3")}</div>'
 '<div class="band"><div class="sw5">'
 '<div data-k="before" onclick="smx(this.dataset.k)">Before</div><div class="on" data-k="now" onclick="smx(this.dataset.k)">Around now</div></div>'
 f'<div class="smc"><b id="smn">{SMS["now"][0]}</b><small>Lighter sleep</small>'
 f'<div id="smb" style="display:none">{wave(False)}</div><div id="smw">{wave(True)}</div>'
 '<small>Deeper sleep</small><div class="lg"><span><i class="sq"></i>Sleep cycle</span><span id="smd"><i class="dt"></i>Might wake up</span></div>'
 '<p>Illustration · one stretch of sleep</p></div></div>'
 f'<div class="an6" style="display:block"><b id="smbb">{SMS["now"][1]}</b><span id="smss">{SMS["now"][2]}</span><a>What’s changing and how to help {CV}</a></div></div>'
 + glance('', [('Total sleep', '12–16 hrs', ''), ('Wake window', '1¼–2½ hrs', ''), ('Naps', '3–4 a day', '')], '') +
 f'<div class="c5"><div class="hd5"><div><b>Up again. And again.</b><small>Those lighter moments can wake him, day and night.</small></div></div>'
 '<div class="sw2 smu"><button class="on" data-k="night" onclick="su2(this.dataset.k)">At night</button><button data-k="nap" onclick="su2(this.dataset.k)">At nap time</button></div>'
 f'<div class="nzr"><img id="sui" src="{SU2["night"][0]}" style="object-position:50% 35%"><div><b id="sub">{SU2["night"][1]}</b><span id="sus">{SU2["night"][2]}</span></div></div>'
 f'<div class="lk" id="sul">{SU2["night"][3]} {CV}</div></div>'
 f'<div class="c5"><div class="hd5"><div><b>Could he fall back asleep <span style="white-space:nowrap">on his own?</span></b><small>Learning to fall back asleep starts with falling asleep. <span style="white-space:nowrap">Bedtime is a good place to practice.</span></small></div>{CV}</div>'
 f'<div class="ph3"><figure><img src="{S}sm-wind.jpg" style="object-position:50% 45%"><span class="n">1</span><figcaption><b>Wind him down</b><span>Same each night</span></figcaption></figure>'
 f'<figure><img src="{S}sm-drowsy.jpg" style="object-position:50% 45%"><span class="n">2</span><figcaption><b>Lay him down</b><span>Drowsy but awake</span></figcaption></figure>'
 f'<figure><img src="{S}sm-moment.jpg" style="object-position:50% 45%"><span class="n">3</span><figcaption><b>Give him time</b><span>Help if needed</span></figcaption></figure></div>'
 f'<p class="rn">{svg(INFO)}<span>Practice when you can. It’s okay if <span style="white-space:nowrap">he needs you.</span></span></p>'
 f'<div class="sfl"><span class="ib" style="background:#ece9f7">{svg(TRAIN)}</span><div><b>Thinking about sleep training?</b><span>Your options and when to start.</span></div>{CV}</div></div>'
 f'<div class="hu5 hx"><div class="hxt"><div><small>A LITTLE HEADS UP</small><b>Rolling over in his sleep?</b><span>Lay him on his back. Once he rolls both ways, you don’t need to flip him.</span></div><img src="{S}hu-crib.svg"></div><div class="hxl">Keeping his sleep safe as he rolls {CV}</div></div>'
 f'<div class="nx5"><div><small>Next · often from 4 months</small><b>Three naps</b><span>A more predictable day may be ahead.</span></div>{CV}</div>'
 + FOOT +
 '<script>'
 f'const SMS={json.dumps(SMS)};const SU2={json.dumps(SU2)};'
 'function su2(k){document.querySelectorAll(".smu button").forEach(b=>b.classList.toggle("on",b.dataset.k===k));sui.src=SU2[k][0];sub.textContent=SU2[k][1];sus.textContent=SU2[k][2];sul.firstChild.textContent=SU2[k][3]+" ";}'
 '''function smx(k){document.querySelectorAll('#smh .sw5 div').forEach(e=>e.classList.toggle('on',e.dataset.k===k));
 smb.style.display=k==='before'?'':'none';smw.style.display=k==='now'?'':'none';smn.textContent=SMS[k][0];smd.style.visibility=k==='now'?'visible':'hidden';smbb.textContent=SMS[k][1];smss.textContent=SMS[k][2];if(k==='now')smgo();}
function smgo(){smw.classList.remove('smplay');void smw.offsetWidth;smw.classList.add('smplay');}
if(location.hash==='#before')smx('before');else smgo();if(location.hash==='#nap')su2('nap');
</script></body></html>''')
open('sleep13_sm.html', 'w').write(page + sm)


# ---------------- Three naps (built Dec 10 from Yarden's mock) ----------------
page += """<style>
.tnc{background:#f4f7fc;border-radius:16px;padding:12px 12px 10px;margin-top:2px}
.tnb{position:relative;height:118px}
.tnb .tr{position:absolute;left:0;right:0;top:44px;height:26px;border-radius:9px;background:#e2e9f4}
.tnb .np{position:absolute;top:44px;height:26px;border-radius:7px;background:#5677a6}
.tnb .np.n2{background:#8aa3cc}.tnb .np.n3{background:#a9bde0}
.tnb .bd{position:absolute;top:44px;height:26px;width:22px;margin-left:-22px;border-radius:7px;background:#25304a}
.tnb .nl{position:absolute;top:0;transform:translateX(-50%);text-align:center;white-space:nowrap}
.tnb .nl b{display:block;font-size:12.5px;color:#25304a}.tnb .nl small{display:block;font-size:11.5px;color:#64708a}
.tnb .gp{position:absolute;top:76px;height:7px;border:1.5px solid #a9bde0;border-top:0;border-radius:0 0 3px 3px;box-sizing:border-box}
.tnb .gp span{position:absolute;top:9px;left:50%;transform:translateX(-50%);font-size:11.5px;font-weight:700;color:#3d5a86;white-space:nowrap}
.tne{display:flex;justify-content:space-between;font-size:12px;color:#64708a;margin-top:2px}
.tng{display:flex;gap:14px;justify-content:center;font-size:12px;color:#64708a;margin-top:8px}.tng i{display:inline-block;width:10px;height:10px;border-radius:3px;background:#5677a6;margin-right:5px;vertical-align:-1px}.tng i.a{background:#e2e9f4}
.cnb{background:#e8eef8;border-radius:16px;padding:12px 14px;margin-top:12px}
.cnb .t{position:relative;height:26px;border-radius:8px;background:rgba(255,255,255,.7)}
.cnb .t i{position:absolute;top:0;bottom:0;border-radius:8px}
.cnb .t .c{left:0;width:16%;background:#5677a6;border-radius:7px}.cnb .t .m{right:0;width:13%;background:#25304a;border-radius:7px 8px 8px 7px;display:grid;place-items:center}
.cnb .t .m svg{width:15px;height:15px;fill:#fff}
.cnb .l{display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;color:#3d5a86;margin-top:7px}
.gn:empty{display:none}.sfl span.lkt{color:#3d5a86;font-weight:600;font-size:14px}.pc>img{width:88px!important;height:104px!important}
.tp6 .tnx{display:none}.tp6 .tnx.on{display:block}
</style>"""
T0, TS = 7.0, 12.75   # axis 7 am – 7:45 pm
tq = lambda h: f'{(h-T0)/TS*100:.2f}%'
def hm(h):
    H = int(h); M = round((h-H)*60); H12 = H if H <= 12 else H-12
    return f'{H12}' + (f':{M:02d}' if M else '')
NAPS = [('Morning', 9.0, 10.5), ('Afternoon', 12.75, 14.25), ('Catnap', 16.5, 17.0)]
KEYS = {'Morning': 'am', 'Afternoon': 'pm', 'Catnap': 'cat'}
bar = ''.join(f'<i class="nap{" cn" if n == "Catnap" else ""}" style="left:{tq(x)};width:calc({tq(y)} - {tq(x)});animation-delay:{.25+i*.45:.2f}s"></i><u class="tl" style="left:{tq((x+y)/2)};animation-delay:{.25+i*.45:.2f}s"><b>{n}</b>{hm(x)}–{hm(y)}</u>' for i, (n, x, y) in enumerate(NAPS))
TNP = {'all': ('Two main naps and a little top-up.', 'A familiar rhythm, even if the times change from day to day.'),
       'am':  ('Usually the first to settle.', 'Often the most predictable nap, not long after he wakes up.'),
       'pm':  ('The nap that sticks around.', 'It comes a few hours after the morning nap. Many kids keep it until about age 3.'),
       'cat': ('A short top-up before bed.', 'Often late afternoon. It’s the first nap to go, usually between 6 and 9 months.')}
bar += f'<i class="bed" style="left:{tq(19.5)};animation-delay:1.6s"></i>'
# naps that don't go to plan: one switch, three situations (noisy-sleeper pattern)
NP = {'up':    (S+'tn-happy.jpg', 'Not done just yet?', 'Wait a few minutes. If he’s calm, he may fall back asleep.', 'What to do after a short nap'),
      'long':  (S+'tn-long.jpg', 'Two hours and counting?', 'It’s okay to wake him if long naps make bedtime hard.', 'When to wake him from a nap'),
      'none':  (S+'tn-tired.jpg', 'Nap? Apparently not.', 'Check what he needs and take a little break. Then aim for the next nap.', 'What to do when he won’t nap')}
# catnap: pick a bedtime, see when the catnap ends (about 2½ hrs awake before bed)
CB = {'7':   ('7 pm', '4:30 pm'), '730': ('7:30 pm', '5 pm'), '8': ('8 pm', '5:30 pm')}
page += """<style>
#tnh .trk.one{margin-top:40px;overflow:visible;position:relative}
#tnh .trk.one i.nap{position:absolute;top:0;bottom:0;border-radius:7px;background:#5677a6}
#tnh .trk.one i.bed{position:absolute;top:0;bottom:0;border-radius:4px 8px 8px 4px;background:#25304a}
#tnh .trk.one u.tl{position:absolute;transform:translateX(-50%);font-size:11.5px;text-decoration:none;white-space:nowrap;text-align:center}
#tnh .trk.one i.nap.cn{background:#8aa3cc}
#tnh .trk.one i.bed{width:14px;margin-left:-14px;padding:0}
#tnh .trk.one u.tl{top:-36px;line-height:1.25;font-weight:500;color:#5d6a85}
#tnh .trk.one u.tl b{display:block;font-weight:700;color:#3d5a86}
#tnh .ax span{line-height:1.3}
.sw2.s3{grid-template-columns:repeat(3,1fr)}
#tnh .sw5.tnw{grid-template-columns:repeat(4,1fr);gap:4px}#tnh .sw5.tnw div{font-size:14px;padding-left:0;padding-right:0}
@keyframes tnIn{from{opacity:0;transform:scaleX(.2)}to{opacity:1;transform:none}}@keyframes tnFade{from{opacity:0;transform:translate(-50%,6px)}to{opacity:1;transform:translateX(-50%)}}
#tnh .trk.one i.nap,#tnh .trk.one i.bed{animation:tnIn .55s cubic-bezier(.3,.7,.3,1) both;transform-origin:left center}
#tnh .trk.one u.tl{animation:tnFade .55s ease-out both}
@media (prefers-reduced-motion:reduce){#tnh .trk.one i,#tnh .trk.one u{animation:none!important}}
.cnb .l{align-items:flex-start}.cnb .l span{display:block;line-height:1.3}.cnb .l span small{display:block;font-weight:500;color:#64708a;font-size:12px}
.cnb .l span:nth-child(2){text-align:center}.cnb .l span:last-child{text-align:right}
.cna{font-size:15px;color:#4d5872;line-height:1.45;margin-top:10px}.cna b{color:#25304a}
.sflt{display:flex;align-items:center;gap:12px;padding:14px 0 2px;border-top:1px solid #eceff5;margin-top:14px}
.sflt>div{flex:1}.sflt b{display:block;font-size:15.5px;color:#25304a}.sflt span{display:block;font-size:14.5px;color:#64708a;line-height:1.4;margin-top:2px}
</style>"""
tn = (header('Three naps', '6 months', ('Sleep matures', 'Three naps', 'Two naps')) +
 f'<div class="tp6" id="tnh"><div class="tt"><div class="tx"><div class="k">SLEEP · THREE NAPS</div><h1>A routine? Finally. Sort of.</h1><p>He’s awake longer now, so three naps may be all he needs.</p></div>{scene("m4")}</div>'
 '<div class="band">'
 '<div class="chart"><div class="big2"><span>His day <em style="font-style:normal;font-weight:500;color:#7a8399;font-size:12.5px">· example</em></span></div>'
 f'<div class="trk one">{bar}</div><div class="ax"><span>7 am<br>Wake</span><span>12 pm</span><span style="text-align:right">7:30 pm<br>Bedtime</span></div></div></div>'
 f'<div class="an6" style="display:block"><b id="tpb">Two main naps and a little top-up.</b><span id="tps">A familiar rhythm, even if the times change from day to day.</span><a>Can we put naps on the calendar yet? {CV}</a></div></div>'
 + glance('', [('Total sleep', '12–16 hrs', ''), ('Wake window', '2–3 hrs', ''), ('Naps', '3 a day', '')], 'Typical guides, not rules.') +
 f'<div class="c5"><div class="hd5"><div><b>Naps don’t always go to plan.</b><small>Too short, too long or no nap at all. Now what?</small></div></div>'
 '<div class="sw2 s3 npw"><button class="on" data-k="up" onclick="np(this.dataset.k)">Up already</button><button data-k="long" onclick="np(this.dataset.k)">Still asleep</button><button data-k="none" onclick="np(this.dataset.k)">No nap</button></div>'
 f'<div class="nzr"><img id="npi" src="{NP["up"][0]}" style="object-position:50% 35%"><div><b id="npb">{NP["up"][1]}</b><span id="nps">{NP["up"][2]}</span></div></div>'
 f'<div class="lk" id="npl">{NP["up"][3]} {CV}</div></div>'
 f'<div class="c5"><div class="hd5"><div><b>That last little nap has a big job.</b><small>Just enough to get him to bedtime, without leaving him wide awake for it.</small></div>{CV}</div>'
 '<style>.cbs{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:14px 0 12px;padding:10px 10px 10px 14px;background:#f6f3ee;border-radius:14px}.cbq{font-size:14.5px;font-weight:600;color:#25304a;line-height:1.3}.stp{display:flex;align-items:center;gap:4px;flex:none}.stp button{width:32px;height:32px;border-radius:50%;border:0;background:#fff;box-shadow:0 1px 4px rgba(50,70,120,.14);font:600 18px Figtree;color:#3d5a86;cursor:pointer;line-height:1}.stp b{min-width:72px;text-align:center;font-size:16px;color:#25304a}</style>'
 '<div class="cbs"><span class="cbq">When are you aiming for bedtime?</span><div class="stp"><button onclick="cb(-30)" aria-label="Earlier">−</button><b id="cbv">7:30 pm</b><button onclick="cb(30)" aria-label="Later">+</button></div></div>'
 
 '<div class="cnb"><div class="t"><i class="c"></i><i class="m"><svg viewBox="0 0 24 24"><path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/></svg></i></div>'
 '<div class="l"><span>Catnap<small id="cbe">Ends by 5 pm</small></span><span>About 2½ hours<small>awake</small></span><span>Bedtime<small id="cbt">7:30 pm</small></span></div></div>'
  f'<div class="sflt"><img src="{S}tn-catnap.jpg" style="width:56px;height:56px;border-radius:50%;object-fit:cover;flex:none"><div><b>And if he skips it?</b><span>Bedtime can come <span style="white-space:nowrap">earlier tonight.</span></span></div>{CV}</div></div>'
 f'<div class="hu5 hx"><div class="hxt"><div><small>A LITTLE HEADS UP</small><b>Ready for his own room?</b><span>Room-share for at least 6 months. Safe-sleep rules move with him.</span></div><img src="{S}hu-crib.svg"></div><div class="hxl">Moving him to his own room {CV}</div></div>'
 f'<div class="nx5"><div><small>Next · usually 6–9 months</small><b>Two naps</b><span>Once that catnap fades, his day stretches out.</span></div>{CV}</div>'
 + FOOT +
 '<script>'
 f'const NP={json.dumps(NP)},CB={json.dumps(CB)},TNP={json.dumps(TNP)};'
 """function tnp_unused(k){document.querySelectorAll('#tnh .trk [data-k]').forEach(e=>e.classList.toggle('on',e.dataset.k===k));document.querySelectorAll('.tnw div').forEach(e=>e.classList.toggle('on',e.dataset.t===k));tnh.classList.toggle('pk',k!=='all');tpb.textContent=TNP[k][0];tps.textContent=TNP[k][1];}
function np(k){document.querySelectorAll('.npw button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));npi.src=NP[k][0];npb.textContent=NP[k][1];nps.textContent=NP[k][2];npl.firstChild.textContent=NP[k][3]+' ';}
let BT=19.5*60;const fm=m=>{let h=Math.floor(m/60),n=m%60;return (h>12?h-12:h)+(n?':'+String(n).padStart(2,'0'):'')+' pm'};function cb(d){BT=Math.min(22*60,Math.max(18*60,BT+d));cbv.textContent=cbt.textContent=fm(BT);cbe.textContent='Ends by '+fm(BT-150);}
if(location.hash==='#long')np('long');if(location.hash==='#none')np('none');if(location.hash==='#bed8')cb(30);
</script></body></html>""")
open('sleep13_tn.html', 'w').write(page + tn)


# ---------------- Two naps (built Dec 11 from Yarden's mock) ----------------
def sun(mid):
    return ('<svg class="sn" viewBox="0 0 120 110">'
            '<ellipse cx="28" cy="20" rx="20" ry="6.5" fill="#f6f8ff"/>'
            '<path d="M59.0 46.0L52.0 46.0M66.3 28.3L61.4 23.4M84.0 21.0L84.0 14.0M101.7 28.3L106.6 23.4M109.0 46.0L116.0 46.0" stroke="#e6b768" stroke-width="3" stroke-linecap="round"/>'
            '<path d="M22 50v6M19 53h6" stroke="#e6b768" stroke-width="3" stroke-linecap="round"/>'
            '<circle cx="84" cy="46" r="17" fill="#eec57c"/>'
            '<path d="M6 92 Q 60 78 120 64 V110 H6z" fill="#c9d7ef"/></svg>')
NAPS2 = [('Morning', 9.5, 11.0), ('Afternoon', 14.0, 15.5)]
def bars(naps, gaps=()):
    b = ''.join(f'<i class="nap{" cn" if n == "Catnap" else ""}" style="left:{tq(x)};width:calc({tq(y)} - {tq(x)});animation-delay:{.25+i*.45:.2f}s"></i><u class="tl" style="left:{tq((x+y)/2)};animation-delay:{.25+i*.45:.2f}s"><b>{n}</b>{hm(x)}–{hm(y)}</u>' for i, (n, x, y) in enumerate(naps))
    for a, z, lab in gaps:
        b += f'<i class="gp" style="left:{tq(a)};width:calc({tq(z)} - {tq(a)});animation-delay:{.25+len(naps)*.45:.2f}s">{lab}</i>'
    return b + f'<i class="bed" style="left:{tq(19.5)};animation-delay:{.25+len(naps)*.45+.3:.2f}s"></i>'
TW_HDR = {'three': ('Three naps, short gaps.', 'A short catnap gets him to bedtime.'),
          'two':   ('Lunch with a friend? Why not.', 'There’s a little more room for life between naps.')}
TW = {'early': (S+'tw-early.jpg', 'Up with the sun?', 'Try his first nap a little earlier, before he gets fussy.', 'When he wakes up too early'),
      'short': (S+'tw-short.jpg', 'Nap cut short?', 'Wait a few minutes. Then try the next nap earlier.', 'What to do after a short nap'),
      'missed': (S+'tw-missed.jpg', 'Now that’s a long afternoon.', 'Try again after a break, or bring bedtime forward.', 'What if he misses his second nap?')}
SG_CLOUD = "<path d='M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5 4.25 4.25 0 0 0 7 18z'/>"
SG_MOON = "<path d='M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z'/>"
SG_SUN = "<circle cx='12' cy='12' r='4'/><path d='M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4'/>"
SG_CAL = "<rect x='4' y='5.5' width='16' height='14' rx='2.5'/><path d='M4 10h16M8.5 3.5v4M15.5 3.5v4'/>"
DAYS = [('Mon', 9.5, 11.0, 14.0, 15.5), ('Tue', 9.25, 10.75, 14.0, 15.25), ('Wed', 9.5, 11.0, 13.75, 15.25), ('Thu', 9.75, 11.0, 14.25, 15.5), ('Fri', 9.5, 11.25, 14.0, 15.5)]
def wq(h): return f'{(h-7)/12.5*100:.1f}%'
WEEK = '<div class="cwk">' + ''.join(f'<div class="cwr"><span>{d}</span><div class="cwt"><i style="left:{wq(a)};width:calc({wq(b)} - {wq(a)})"></i><i style="left:{wq(c)};width:calc({wq(e)} - {wq(c)})"></i></div></div>' for d, a, b, c, e in DAYS) + '<div class="cwr cwx"><span></span><div><em style="left:0">7 am</em><em style="left:40%;transform:translateX(-50%)">12 pm</em><em style="right:0">7:30 pm</em></div></div></div>'
tw = ("""<style>
.cbs{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:14px 0 12px;padding:10px 10px 10px 14px;background:#f6f3ee;border-radius:14px}.cbq{font-size:14.5px;font-weight:600;color:#25304a;line-height:1.3}.stp{display:flex;align-items:center;gap:4px;flex:none}.stp button{width:32px;height:32px;border-radius:50%;border:0;background:#fff;box-shadow:0 1px 4px rgba(50,70,120,.14);font:600 18px Figtree;color:#3d5a86;cursor:pointer;line-height:1}.stp b{min-width:72px;text-align:center;font-size:16px;color:#25304a}
.wkr{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:2px}.wkr>div{background:#eef3fb;border-radius:14px;padding:11px 13px}.wkr small{display:block;font-size:12.5px;font-weight:600;color:#5677a6;letter-spacing:.02em}.wkr b{display:block;font-size:16px;color:#25304a;margin-top:3px}.wkr span{display:block;font-size:12.5px;color:#7a8399;margin-top:1px}
.cwk{background:#eef3fb;border-radius:14px;padding:12px 14px 10px;margin:12px 0 4px}
.cwr{display:flex;align-items:center;gap:10px;margin-bottom:5px}.cwr>span{width:30px;font-size:12px;font-weight:600;color:#64708a}
.cwt{flex:1;height:10px;border-radius:5px;background:#fff;position:relative}.cwt i{position:absolute;top:0;bottom:0;border-radius:5px;background:#5677a6}
.cwx{margin:2px 0 0}.cwx>div{flex:1;position:relative;height:16px}.cwx em{position:absolute;top:0}.cwx em{font-style:normal;font-size:11.5px;color:#7a8399}
#tnh .trk.one i.gp{position:absolute;top:0;bottom:0;background:#f3dfae;color:#7a5a1c;font-size:11.5px;font-weight:700;display:grid;place-items:center;animation:tnIn .55s cubic-bezier(.3,.7,.3,1) both;transform-origin:left center}
#tnh .tvw{display:none}#tnh .tvw.on{display:block}
.sg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;margin-top:14px}.sg>div{display:flex;flex-direction:column;align-items:center;gap:8px}
.sg span.ib{width:48px!important;height:48px!important;border-radius:10px!important;display:grid!important;place-items:center;margin:0!important;background:#e7effc}
.sg b{display:block;text-wrap:balance;font-size:13.5px;line-height:1.3;color:#25304a;font-weight:600}
.cgy{display:flex;gap:12px;align-items:center}.cgy img{width:92px;height:112px;border-radius:14px;object-fit:cover;flex:none}
.cgy b{display:block;font-size:17px;color:#25304a;line-height:1.25}.cgy span{display:block;font-size:13.5px;color:#64708a;line-height:1.4;margin-top:4px}
.c5 .pr{margin-top:14px}.age9{font-style:normal;font-weight:700;font-size:19px;color:#3d5a86}.calt{display:block;font-size:17px;color:#25304a;line-height:1.25;margin-bottom:4px;white-space:nowrap}.cal{display:flex;gap:12px;align-items:flex-start}.cal>div{flex:1}.cal b{display:block;font-size:17px;color:#25304a;line-height:1.25}.cal span{display:block;font-size:13.5px;color:#64708a;line-height:1.4;margin-top:4px}.cal span.ib{width:48px!important;height:48px!important;border-radius:12px!important;display:grid!important;place-items:center;flex:none;margin:2px 0 0!important}
</style>""" + header('Two naps', '8 months', ('Sleep matures', 'Three naps', 'Two naps')) +
 f'<div class="tp6" id="tnh"><div class="tt"><div class="tx"><div class="k">SLEEP · TWO NAPS</div><h1>Finally, a day you can <span style="white-space:nowrap">plan around.</span></h1><p>He’s staying awake longer, so that last little nap may not fit.</p></div>{sun("s5")}</div>'
 '<div class="band"><div class="sw5"><div data-k="three" onclick="twx(this.dataset.k)">Three naps</div><div class="on" data-k="two" onclick="twx(this.dataset.k)">Two naps</div></div>'
 '<div class="chart"><div class="big2"><span>His day <em style="font-style:normal;font-weight:500;color:#7a8399;font-size:12.5px">· example</em></span></div>'
 f'<div class="tvw" data-k="three"><div class="trk one">{bars(NAPS, [(10.5, 12.75, "~2¼ hrs"), (14.25, 16.5, "~2¼ hrs")])}</div></div>'
 f'<div class="tvw on" data-k="two"><div class="trk one">{bars(NAPS2, [(11.0, 14.0, "~3 hrs")])}</div></div>'
 '<div class="ax"><span>7 am<br>Wake</span><span>12 pm</span><span style="text-align:right">7:30 pm<br>Bedtime</span></div></div></div>'
 f'<div class="an6" style="display:block"><b id="twb">{TW_HDR["two"][0]}</b><span id="tws">{TW_HDR["two"][1]}</span></div></div>'
 + glance('', [('Total sleep', '12–16 hrs', ''), ('Wake window', '2½–4½ hrs', ''), ('Naps', '2 a day', '')], 'Typical guides, not rules.') +
 f'<div class="c5"><div class="hd5"><div><b>Is that last nap on its way out?</b><small>Look for a pattern, not just one difficult day.</small></div>{CV}</div>'
 f'<div class="sg"><div><span class="ib" style="background:#ece9f7">{svg(SG_CLOUD)}</span><b>Often skipping<br>the catnap</b></div><div><span class="ib" style="background:#fff3dc">{svg(SG_SUN)}</span><b>Happy awake<br>for longer</b></div><div><span class="ib">{svg(SG_MOON)}</span><b>Bedtime<br>creeping later</b></div></div>'
 f'<div class="sflt"><div><b>Two naps today, three tomorrow?</b><span>That’s okay. Here’s how to make the switch.</span></div>{CV}</div></div>'
 f'<div class="c5"><b class="calt">Can we put naps on the calendar now?</b><div class="cal"><span>Once his naps settle, yes. Regular times help his body expect sleep.</span></div>'
 '<div class="cbs"><span class="cbq">Usually up at</span><div class="stp"><button onclick="wk(-30)" aria-label="Earlier">−</button><b id="wkv">7 am</b><button onclick="wk(30)" aria-label="Later">+</button></div></div>'
 '<div class="wkr"><div><small>First nap, around</small><b id="wk1">9–9:30 am</b></div><div><small>Second nap, around</small><b id="wk2">1:30–2 pm</b></div></div>'
 f'<div class="lk">How to set his regular nap times {CV}</div></div>'
 '<div class="c5"><div class="hd5"><div><b>Well, so much for the schedule.</b><small>Some days you’ll stick to it. Other days you’ll need a little wiggle room.</small></div></div>'
 '<div class="sw2 s3 tww"><button data-k="early" onclick="twn(this.dataset.k)">Early wake</button><button data-k="short" onclick="twn(this.dataset.k)">Short nap</button><button class="on" data-k="missed" onclick="twn(this.dataset.k)">Missed nap</button></div>'
 f'<div class="nzr"><img id="twi" src="{TW["missed"][0]}" style="object-position:50% 35%"><div><b id="twt">{TW["missed"][1]}</b><span id="twd">{TW["missed"][2]}</span></div></div>'
 f'<div class="lk" id="twl">{TW["missed"][3]} {CV}</div></div>'
 f'<div class="c5"><div class="cgy"><img src="{S}tw-gym.jpg" style="object-position:50% 25%"><div><b>Apparently,<br>the crib is a gym.</b><span>Sometimes it’s not the timing at all. He’s just practicing his new moves.</span></div></div>'
 + hub('When goodnight gets a little harder.', 'Don’t go!') + '</div>'
 f'<div class="hu5 hx"><div class="hxt"><div><small>A LITTLE HEADS UP</small><b>Those new moves mean a lower mattress.</b><span>Lower it before he can sit up, and all the way down before he can stand.</span></div><img src="{S}hu-crib.svg"></div><div class="hxl">Lowering his crib mattress {CV}</div></div>'
 f'<div class="nx5"><div><small>Next · often 12–18 months</small><b>One nap</b><span>More time for morning outings together.</span></div></div>'
 + FOOT +
 '<script>'
 f'const TW={json.dumps(TW)},TWH={json.dumps(TW_HDR)};'
 """function twx(k){document.querySelectorAll('#tnh .sw5 div').forEach(e=>e.classList.toggle('on',e.dataset.k===k));document.querySelectorAll('#tnh .tvw').forEach(e=>e.classList.toggle('on',e.dataset.k===k));twb.textContent=TWH[k][0];tws.textContent=TWH[k][1];}
let WK=7*60;const fa=m=>{let h=Math.floor(m/60),n=m%60,ap=h>=12?'pm':'am';h=h>12?h-12:h;return h+(n?':'+String(n).padStart(2,'0'):'')},fp=m=>(Math.floor(m/60)>=12?'pm':'am');
function rg(a,b){return fa(a)+(fp(a)===fp(b)?'':' '+fp(a))+'–'+fa(b)+' '+fp(b)}
function wk(d){WK=Math.min(8.5*60,Math.max(5.5*60,WK+d));wkv.textContent=fa(WK)+' '+fp(WK);wk1.textContent=rg(WK+120,WK+150);wk2.textContent=rg(WK+390,WK+420);}
function twn(k){document.querySelectorAll('.tww button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));twi.src=TW[k][0];twt.textContent=TW[k][1];twd.textContent=TW[k][2];twl.firstChild.textContent=TW[k][3]+' ';}
if(location.hash==='#three')twx('three');if(location.hash==='#early')twn('early');if(location.hash==='#short')twn('short');
</script></body></html>""")
open('sleep13_tw.html', 'w').write(page + tw)
print('tw ok')
