# Sleep subpage: sleep challenges hub ("What's happening today?"), Yarden's Dec 15 mock.
# Opened from "Not every night goes to plan." (route d:rough). This build covers Newborn and Longer nights;
# later stages keep the older page until their lists are built.
# Sources: crying peaks around 6–8 weeks and eases by 3–4 months (AAP HealthyChildren, CDC); newborns sleep in short
# stretches and wake to feed (AAP, Cleveland Clinic); day-night rhythm develops over the first months, daylight and
# activity by day, dim and quiet at night (NHS, Raising Children Network); helping a young baby fall asleep is fine
# (AAP HealthyChildren); a sofa or armchair is never safe for sleep (AAP 2022); fever under 3 months: 100.4°F or
# higher, call right away (AAP); never shake a baby; it's okay to lay her down safely and take a break (AAP, CDC).
import build_sleep13 as B

S, svg, CV = B.S, B.svg, B.CV
SP = '../../assets/sleep/'
I = B.I
HEART = I['heart']
FACE = '<circle cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01M9 14.5c1.6 1.3 4.4 1.3 6 0"/>'
MOON = I['moon']
RISE = '<path d="M4 18h16M7 14a5 5 0 0 1 10 0M12 4v3M5.6 8.6l1.6 1.6M18.4 8.6l-1.6 1.6"/>'
PLANE = '<path d="M21 3 3 10.5l7 2.5 2.5 7z"/><path d="m10 13 4-4"/>'
BED = '<path d="M3 19V8M3 15h18v4M21 15v-2.5A2.5 2.5 0 0 0 18.5 10H11v5"/><circle cx="7" cy="12" r="1.8"/>'
EAR = '<path d="M5 10v4M9 7v10M13 9v6M17 6v12M21 10v4"/>'
CUP = I['cup'] if 'cup' in I else '<path d="M6 8h12l-1 11H7z"/>'
PHONE = '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>'
CHEV = '<svg viewBox="0 0 24 24" class="acv"><path d="m6 9 6 6 6-6"/></svg>'

css = """<style>
.sg{padding:4px 0 6px}
.sg .k{font-size:13px;font-weight:700;letter-spacing:.1em;color:#4f6a94;text-transform:uppercase}
.sg h1{font-size:27px;letter-spacing:-.01em;line-height:1.15;margin:6px 0 6px;color:#25304a;font-weight:800}
.sg>p{font-size:16px;line-height:1.45;color:#5d6478;margin:0}
.h2{font-size:20px;font-weight:800;color:#25304a;margin:24px 0 10px;line-height:1.2}
.acc{background:#fff;border:1px solid #e3e8f2;border-radius:22px;overflow:hidden;margin-top:14px}
.it+.it{border-top:1px solid #eceff5}
.it>button{display:flex;align-items:center;gap:12px;width:100%;background:none;border:0;padding:12px 14px;font:inherit;text-align:left!important;cursor:pointer}
.it>button .ib{flex:none}
.it>button b{flex:1;font-size:15.5px;color:#25304a}
.it>button .acv{width:20px;height:20px;fill:none;stroke:#5677a6;stroke-width:2;flex:none;transition:transform .2s}
.it .bd{display:none;padding:2px 16px 16px}
.it.open{background:#eef2fa}.it.open>button .acv{transform:rotate(180deg)}.it.open .bd{display:block}
.bd>b{display:block;font-size:17px;color:#25304a;border-top:1px solid rgba(61,90,134,.14);padding-top:14px}
.bd>p{margin:3px 0 0;font-size:14.5px;color:#5d6478;line-height:1.42}
.t3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
.t3 img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px;display:block}
.t3 b{display:block;font-size:14px;color:#25304a;margin-top:6px;line-height:1.25}.t3 div>span{display:block;font-size:12.5px;color:#64708a;margin-top:1px;line-height:1.3}
.dn{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.dn>div{border-radius:16px;padding:8px 8px 12px}.dn .d{background:#fbf1e3}.dn .n{background:#dde6f6}
.dn img{width:100%;aspect-ratio:1/0.75;object-fit:cover;border-radius:12px;display:block}
.dn b{display:block;font-size:15px;color:#25304a;margin:8px 4px 0}.dn div>span{display:block;font-size:13px;color:#5d6478;margin:2px 4px 0;line-height:1.35}
.rr{display:flex;gap:12px;align-items:center;margin-top:12px}
.rr img{width:60px;height:60px;border-radius:14px;object-fit:cover;flex:none}
.rr>.ib{flex:none;background:#fff!important}
.rr>div{flex:1}.rr b{display:block;font-size:15px;color:#25304a}.rr>div>span{display:block;font-size:14px;color:#5d6478;line-height:1.4;margin-top:1px}
.ft{border-top:1px solid rgba(61,90,134,.14);margin:14px 0 0;padding-top:12px;font-size:14px;color:#5d6478;line-height:1.42}
.lkr{display:flex;align-items:center;gap:6px;color:#3d5a86;font-weight:700;font-size:14.5px;margin-top:12px}.lkr span{flex:1}
.rr.lk{background:#fff;border-radius:16px;padding:10px 12px 10px 10px}.rr.lk>svg{flex:none}
.tv{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid #e3e8f2;border-radius:22px;padding:14px 16px;margin-top:14px}
.tv>div,.brk>div{flex:1}.tv b,.brk b{display:block;font-size:15.5px;color:#25304a}.tv>div>span,.brk>div>span{display:block;font-size:14px;color:#5d6478;line-height:1.4;margin-top:2px}
.brk{display:flex;gap:12px;align-items:flex-start;background:#f3eafa;border-radius:22px;padding:14px 16px;margin-top:14px}
.brk small{display:block;font-size:11.5px;font-weight:700;letter-spacing:.08em;color:#7a5a94;text-transform:uppercase;margin-bottom:2px}
.hr{display:flex;gap:12px;align-items:center;margin-top:10px}.hr>.ib{flex:none}.hr>span:last-child{font-size:14px;color:#5d6478;line-height:1.4}.hr b{color:#25304a}
.gk{background:#e9effb;border-radius:22px;padding:14px 16px;margin-top:14px}
.gk small{display:block;font-size:11.5px;font-weight:700;letter-spacing:.08em;color:#4f6a94;text-transform:uppercase}.gk b{display:block;font-size:16px;color:#25304a;margin-top:3px}.gk>span{display:block;font-size:14.5px;color:#5d6478;line-height:1.42;margin-top:2px}
.nw{font-size:20px;font-weight:800;color:#25304a;margin:26px 0 4px}
.nwp{font-size:15px;color:#5d6478;line-height:1.45;margin:0}
.yh{display:block;background:#fff;border:1.5px solid #c9d7ef;border-radius:22px;padding:14px 16px;margin-top:14px}
.yh>div{flex:1}.yh b{display:block;font-size:15.5px;color:#25304a}.yh>div>span{display:block;font-size:14px;color:#5d6478;line-height:1.42;margin-top:2px}
.yh .e{border-top:1px solid #eceff5;margin-top:12px;padding-top:10px;font-size:14px;color:#5d6478;line-height:1.4}.yh .e b{display:inline;font-size:14px}
</style>"""

head = ('<body><div><section class="ph" id="P">'
        '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
        '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Sleep</b><small>Leo · 3 weeks</small></div><span></span></div>')

def item(k, icon, tint, title, body, stages='01', open_=False):
    return (f'<div class="it{" open" if open_ else ""}" data-k="{k}" data-s="{stages}"><button onclick="rgx(this.parentNode.dataset.k)">'
            f'<span class="ib" style="background:{tint}">{svg(icon)}</span><b>{title}</b>{CHEV}</button><div class="bd">{body}</div></div>')

def rr_img(img, title, line):
    return f'<div class="rr"><img src="{img}"><div><b>{title}</b><span>{line}</span></div></div>'

def rr_ic(icon, tint, title, line):
    return f'<div class="rr"><span class="ib" style="background:{tint}">{svg(icon)}</span><div><b>{title}</b><span>{line}</span></div></div>'

CRY = '<circle cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01M9.2 16c1.5-1.4 4.1-1.4 5.6 0"/>'
EYE = I['eye']
CLOCK = '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'
SUN = I['sun']
PAUSE = '<circle cx="12" cy="12" r="8.5"/><path d="M10 9v6M14 9v6"/>'
THERM = '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a3.5 3.5 0 1 1-4 0z"/><path d="M12 9v7"/>'

settle = ('<b>Fed, changed and still crying?</b><p>Evenings are often the hardest. Try a different way to soothe him.</p>'
          '<div class="t3">'
          f'<div><img src="{S}sl-close.jpg" style="object-position:40% 30%"><b>Hold him close</b><span>Chest to chest</span></div>'
          f'<div><img src="{S}nb-close-b.jpg" style="object-position:50% 30%"><b>Move gently</b><span>Walk or sway</span></div>'
          f'<div><img src="{S}sl-night.jpg" style="object-position:55% 40%"><b>Turn it down</b><span>Dim and quiet</span></div></div>'
          '<p class="ft" data-s="0">Crying often peaks around 6–8 weeks, then slowly gets easier.</p>'
          '<p class="ft" data-s="1">Crying usually eases by 3–4 months. You’re nearly there.</p>')

onme = ('<b>You’re his favorite place to sleep.</b><p>It’s very common right now, and helping him drift off in your arms is okay.</p>'
        f'<div class="rr lk" data-go="chg:Sleep:d:transfer"><img src="{S}tr-deep.jpg"><div><b>Try the bassinet again</b><span>Wait for deep sleep, then lay him down bottom first.</span></div>{CV}</div>'
        '<p class="ft">Getting sleepy? Lay him in his own sleep space first, so you don’t doze off together.</p>')

again = ('<b>Didn’t he just fall asleep?</b><p data-s="0">His tummy is tiny, so he wakes often to feed. That’s normal.</p>'
         '<p data-s="1">Waking at night is still normal at this age, often to feed.</p>'
         + rr_ic(EAR, '#e6edfb', 'Just making noises?', 'Babies are noisy sleepers. Wait a moment first.')
         + rr_ic(EYE, '#fbeee6', 'Definitely awake?', 'Check for hunger or a wet diaper, then help him settle.'))

awake = ('<b>His body clock hasn’t caught up yet.</b><p>You can help him learn day from night.</p>'
         '<div class="dn">'
         f'<div class="d"><img src="{S}ln-playmate.jpg" style="object-position:50% 40%"><b>By day</b><span>Daylight, everyday noise and play.</span></div>'
         f'<div class="n"><img src="{SP}room.jpg" style="object-position:60% 50%"><b>By night</b><span>Low light, quiet feeds, back to bed.</span></div></div>'
         '<p class="ft">No need to keep him awake by day. His rhythm comes with time.</p>')

bedtime = ('<b>Too tired, or not tired enough?</b>'
           + rr_ic(CLOCK, '#ece9f7', 'Rubbing his eyes early?', 'Start bedtime sooner. Overtired babies fight sleep harder.')
           + rr_ic(SUN, '#fbf1e3', 'Still happily playing?', 'Give him a little longer awake.'))

body = (
 '<div class="sg"><div class="k">sleep challenges</div>'
 '<h1>What’s happening today?</h1>'
 '<p>Some days and nights are trickier than others. Let’s see what might help.</p></div>'
 '<div class="acc">'
 + item('settle', CRY, '#f3eafa', 'He just won’t settle', settle, open_=True)
 + item('onme', HEART, '#fbeee6', 'He only sleeps on me', onme)
 + item('again', MOON, '#e6edfb', 'He’s up again already', again)
 + item('awake', EYE, '#e5f1f4', 'He’s wide awake at night', awake)
 + item('bedtime', CLOCK, '#ece9f7', 'He’s fighting bedtime', bedtime, '1')
 + '</div>'
 f'<div class="tv"><span class="ib" style="background:#e6edfb">{svg(PLANE)}</span><div><b>Traveling, or the clocks changed?</b><span>Bring his sleep sack and keep your usual routine, then follow his cues.</span></div></div>'
 '<div class="gk"><small>good to know</small><b>It’s okay to step away.</b><span>Lay him on his back in his sleep space. A few minutes away helps you both reset.</span></div>'
 '<div class="yh"><b>When to get help</b>'
 f'<div class="hr"><span class="ib" style="background:#fbeee6">{svg(THERM)}</span><span><b>100.4°F or higher?</b> Under 3 months, call his pediatrician right away.</span></div>'
 f'<div class="hr"><span class="ib" style="background:#e6edfb">{svg(PHONE)}</span><span><b>Seems unwell or won’t calm?</b> Call his pediatrician.</span></div>'
 '<div class="e"><b>Call 911</b> for trouble breathing, blue lips, or if he won’t wake.</div></div>'
 '</section></div>'
 '<script>function rgx(k){document.querySelectorAll(".it").forEach(e=>{const on=e.dataset.k===k&&!e.classList.contains("open");e.classList.toggle("open",on);});}</script>')

open('sleep13_rough.html', 'w').write(B.page + css + head + body)
print('rough ok')
