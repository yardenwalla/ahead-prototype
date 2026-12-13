"""Your milk, as a story (Dec 12, from Yarden's mock "Your milk has a story, too.").
One page per milk stage (First days, Days 2-5, Weeks 2-6, Weeks 6-12), nursing and pumping versions.
Writes ms_<stage>_<n|p>.html into ../feeding-dec5. Run from this folder."""
import re
from pathlib import Path
S = Path(__file__).resolve().parent.parent / 'feeding-dec5'
base = (S / 'milk_nurse.html').read_text()
HEAD = base[:base.index('<body')]

CSS = '''<style>
.ms .k{margin-top:14px}
.ms h1{font-size:25px;letter-spacing:-.3px}
.mk2{background:#f3e4ea;border-radius:24px;padding:14px 12px 18px;margin-top:20px}
.dr4{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding-bottom:14px;border-bottom:1px solid #e2cbd4}
.dr4 a{display:flex;flex-direction:column;align-items:center;text-decoration:none;cursor:pointer}
.dr4 .bx{width:100%;height:84px;border-radius:18px;display:grid;place-items:center}
.dr4 .on .bx{background:#fffaf7}
.dr4 small{font-size:13.5px;color:#6d6570;font-weight:500;margin-top:8px;white-space:nowrap}
.dr4 .on small{color:#8f3f66;font-weight:700}
.dr4 .on small:after{content:"";display:block;width:26px;height:3px;border-radius:2px;background:#8f3f66;margin:5px auto 0}
.mk2 .tx{padding:16px 4px 0}
.mk2 .ey{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;font-weight:700;letter-spacing:.8px;color:#8f3f66;text-transform:uppercase}
.mk2 .here{display:flex;align-items:center;gap:6px;font-size:13px;letter-spacing:0;text-transform:none;font-weight:600}
.mk2 .here:before{content:"";width:9px;height:9px;border-radius:50%;background:#8f3f66}
.mk2 h3{font-size:22px;line-height:1.2;margin:8px 0 6px;letter-spacing:-.2px}
.mk2 p{margin:0;font-size:15.5px;line-height:1.45;color:#5d5560}
.sc{background:#fff;border-radius:22px;padding:18px 16px 18px;margin-top:16px}
.sc h2{font-size:19px;line-height:1.2;margin:0 0 14px;letter-spacing:-.2px}
.sc p{margin:12px 0 0;font-size:15px;line-height:1.45;color:#6d6570}
.cap{text-align:center;font-size:14px;color:#8a7466;margin-top:8px}
.spn{display:flex;align-items:center;justify-content:center;gap:16px;padding:6px 0 0}
.ph2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ph2 figure{margin:0;text-align:center}
.ph2 img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px;display:block}
.ph2 figcaption{font-size:14px;color:#4f4a55;margin-top:7px;font-weight:600}
.msg{display:grid;grid-template-columns:1fr 46px 1fr;align-items:stretch;gap:6px}
.msg div{background:#f6e9ee;border-radius:16px;padding:12px 6px 10px;text-align:center;font-size:14px;color:#8f3f66;font-weight:600}
.msg div svg{display:block;margin:0 auto 4px}
.msg>svg{align-self:center;width:46px;height:14px;fill:none;stroke:#a35a7c;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ne{display:grid;grid-template-columns:1fr 24px 1fr;align-items:center;gap:6px}
.ne div{border-radius:16px;padding:14px 8px;text-align:center}
.ne div svg{width:28px;height:28px;fill:none;stroke:#8f3f66;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block;margin:0 auto 8px}
.ne b{display:block;font-size:15.5px;font-weight:700;color:#2f2430}.ne span{display:block;font-size:14px;color:#5d5560;margin-top:4px}
.ne i{font-style:normal;text-align:center;color:#a98b97;font-size:18px}
.mtp{background:#fff;border-radius:22px;padding:18px 18px 4px;margin-top:16px}
.mtp .r{display:flex;gap:12px;align-items:flex-start}
.mtp .i{flex:none;width:40px;height:40px;border-radius:50%;background:#fff3dc;display:grid;place-items:center}
.mtp .i svg{width:21px;height:21px;fill:none;stroke:#8f3f66;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.mtp b{display:block;font-size:17px;line-height:1.3;color:#2f2430}
.mtp span{display:block;font-size:14.5px;line-height:1.45;color:#6d6570;margin-top:4px}
.sc .lk,.mtp .lk{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1ebe8;margin-top:16px;padding:14px 0;font-size:15.5px;font-weight:600;color:#8f3f66;cursor:pointer}
.sc .lk svg,.mtp .lk svg{width:18px;height:18px;fill:none;stroke:#8f3f66;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ms .cof{margin-top:16px}
.here.off{display:none}
h1.fh{font-size:25px;letter-spacing:-.3px}
.mk2 .ey .ek{text-transform:uppercase}
.msg.fx div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:12px 6px}
.msg.fx .ib{height:40px;display:flex;align-items:center;justify-content:center;margin-bottom:6px}
.msg.fx .ib svg{margin:0}
.f3 .dr4{grid-template-columns:repeat(3,1fr)}
.f3 .dr4 .bx{height:84px}
.f3 .dr4 small{white-space:normal;text-align:center;line-height:1.25}
.f3 .tx .ey{margin-bottom:2px}
.ph1.bra img{aspect-ratio:2/1;object-fit:cover;object-position:50% 50%}
.nt{display:flex;gap:10px;align-items:flex-start;margin:18px 6px 0;font-size:15px;line-height:1.45;color:#6d6570;font-style:italic}
.nt svg{flex:none;width:20px;height:20px;fill:none;stroke:#b0718f;stroke-width:1.8;stroke-linejoin:round;margin-top:2px}
.cmp2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cmp2 div{border-radius:16px;padding:14px 6px 12px;text-align:center}
.cmp2 svg{display:block;margin:0 auto 6px}
.cmp2 b{display:block;font-size:14.5px;white-space:nowrap;color:#8f3f66}
.cmp2 span{display:block;font-size:13.5px;color:#6d6570;margin-top:3px}
.bts{margin-bottom:2px;display:grid;grid-template-columns:repeat(5,1fr);gap:2px;text-align:center}
.bt svg{display:block;margin:0 auto}
.bt small{display:block;font-size:12.5px;color:#6d6570;margin-top:6px}
.sc .lk{margin:16px 0 -6px}
.sc p.why{margin:-4px 0 14px}
.fx3{display:grid;grid-template-columns:1fr 22px 1fr 22px 1fr;align-items:stretch;gap:4px}
.fx3 div{background:#f6e9ee;border-radius:16px;padding:12px 4px 10px;text-align:center;font-size:14px;line-height:1.25;color:#8f3f66;font-weight:600;min-height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
.fx3>svg{align-self:center;width:22px;height:14px;fill:none;stroke:#a35a7c;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ms .call{margin-top:16px}
.ph1 img{width:100%;aspect-ratio:2/1;object-fit:cover;border-radius:16px;display:block}
</style>'''

def drop(fill, stroke, sw=1.4):
    return (f'<svg width="44" height="56" viewBox="0 0 40 50"><path d="M20 3C26 14 35 22 35 32a15 15 0 0 1-30 0C5 22 14 14 20 3z" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
            '<path d="M13 27c-1.6 1.6-2 4-1.2 6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/></svg>')
DROPS = [('#d4a24a', '#c9963f'), ('#e8d3a3', '#d9c08c'), ('#fbf0d8', '#e3d3b0'), ('#fefcf8', '#ddd2c6')]
LABELS = ['First days', 'Days 2–5', 'Weeks 2–6', 'Weeks 6–12']
chev = '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
bulb = '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.2 1 2V16h5v-.1c0-.8.4-1.6 1-2A6 6 0 0 0 12 3z"/></svg>'

def pink(stage, eyebrow, title, lead, here):
    tabs = ''.join(f'<a class="{"on" if i == stage else ""}" data-tab="milk:{i}"><span class="bx">{drop(f, "#8f3f66" if i == stage else s, 2 if i == stage else 1.4)}</span><small>{l}</small></a>'
                   for i, ((f, s), l) in enumerate(zip(DROPS, LABELS)))
    tag = f'<span class="here{"" if here else " off"}" data-here="{stage}">You are here</span>'
    return f'<div class="mk2"><div class="dr4">{tabs}</div><div class="tx"><div class="ey"><span class="ek">{eyebrow}</span>{tag}</div><h3>{title}</h3><p>{lead}</p></div></div>'

def tip(title, line, link=None, go=None):
    lk = f'<div class="lk" data-go="{go}">{link}{chev}</div>' if link else '<div style="height:14px"></div>'
    return f'<div class="mtp"><div class="r"><span class="i">{bulb}</span><div><b>{title}</b><span>{line}</span></div></div>{lk}</div>'

def call(line):
    return ('<div class="call"><span class="i"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span>'
            f'<div><b>When to get help</b><span>{line}</span></div></div>')

COF = ('<div class="cof" data-go="food"><svg class="c" viewBox="0 0 24 24"><path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 4v2M11 4v2"/></svg>'
       '<b>And yes, you can still have coffee.</b><a><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a></div>')

SPOON = '''<div class="spn"><svg width="190" height="64" viewBox="0 0 190 64"><ellipse cx="52" cy="32" rx="48" ry="26" fill="#efebe6" stroke="#d8d1ca" stroke-width="1.5"/><ellipse cx="50" cy="32" rx="29" ry="12" fill="#d6a650"/><rect x="96" y="24" width="90" height="16" rx="8" fill="#e6e1dc"/></svg>
<svg width="40" height="58" viewBox="0 0 40 50"><path d="M20 3C26 14 35 22 35 32a15 15 0 0 1-30 0C5 22 14 14 20 3z" fill="#d6a650"/></svg><svg width="24" height="36" viewBox="0 0 40 50"><path d="M20 3C26 14 35 22 35 32a15 15 0 0 1-30 0C5 22 14 14 20 3z" fill="#e0b862"/></svg></div>'''

def dp(w=26, fill='#b0718f'):
    return f'<svg width="{w}" height="{int(w*1.25)}" viewBox="0 0 40 50"><path d="M20 3C26 14 35 22 35 32a15 15 0 0 1-30 0C5 22 14 14 20 3z" fill="{fill}"/></svg>'
MSG = (f'<div class="msg"><div>{dp()}Milk removed</div><svg viewBox="0 0 46 14"><path d="M2 7h40M36 2l6 5-6 5"/></svg>'
       f'<div><span style="display:flex;justify-content:center;gap:2px">{dp().replace("<svg", "<svg style=margin:0")}{dp().replace("<svg", "<svg style=margin:0")}</span>More milk made</div></div>')
NE = ('<div class="ne"><div style="background:#fdeef2"><svg viewBox="0 0 24 24"><path d="M12 3.5s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11z"/></svg><b>Feeling full</b></div>'
      '<i>≠</i><div style="background:#e7effc"><svg viewBox="0 0 24 24"><path d="M3.5 16.5l5-5 4 3.5 7-7.5M14.5 7.5h5v5"/></svg><b>Making enough</b></div></div>')

def ic(path): return f'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8f3f66" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{path}</svg>'
ARW = '<svg viewBox="0 0 22 14"><path d="M2 7h16M13 2l5 5-5 5"/></svg>'
SOFT = ('<div class="fx3"><div>' + ic('<path d="M12 2.5s7 7.6 7 12.5a7 7 0 0 1-14 0c0-4.9 7-12.5 7-12.5z" fill="#e7c3d3"/>') + 'Full and firm</div>' + ARW +
        '<div>' + ic('<path d="M8 6.5s3 3.4 3 5.5a3 3 0 0 1-6 0c0-2.1 3-5.5 3-5.5zM17 11s2.2 2.5 2.2 4a2.2 2.2 0 0 1-4.4 0c0-1.5 2.2-4 2.2-4z"/>') + 'Express a little</div>' + ARW +
        '<div>' + ic('<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>') + 'Easier to latch</div></div>')
PH2 = ('<div class="ph2"><figure><img src="assets/feeding_new/ms-cheek.jpg" alt=""><figcaption>Soft like your cheek</figcaption></figure>'
       '<figure><img src="assets/feeding_new/ms-forehead.jpg" alt=""><figcaption>Firm like your forehead</figcaption></figure></div>')


def gauge(angle, col):
    import math
    a = math.radians(angle); x = 32 + 20*math.cos(a); y = 36 - 20*math.sin(a)
    return (f'<svg width="64" height="44" viewBox="0 0 64 44" fill="none" stroke-linecap="round"><path d="M8 36a24 24 0 0 1 48 0" stroke="{col}" stroke-opacity=".45" stroke-width="7"/>'
            f'<path d="M32 36L{x:.1f} {y:.1f}" stroke="{col}" stroke-width="3.2"/><circle cx="32" cy="36" r="4" fill="{col}"/></svg>')
SUCK = ('<div class="cmp2"><div style="background:#f6e9ee">' + gauge(30, '#8f3f66') + '<b>Maximum suction</b><span>Can be painful</span></div>'
        '<div style="background:#e7effc">' + gauge(90, '#3d6fb4') + '<b style="color:#2f5d9e">Comfortable suction</b><span>As high as feels good</span></div></div>')
def bottle(fill, label):
    h = 56*fill
    return (f'<div class="bt"><svg width="48" height="80" viewBox="0 0 48 80" fill="none"><rect x="15" y="2" width="18" height="8" rx="2" stroke="#9a6a85" stroke-width="2"/>'
            f'<path d="M15 10l-9 9v55a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V19l-9-9z" stroke="#9a6a85" stroke-width="2"/>'
            f'<rect x="10" y="{74-h:.1f}" width="28" height="{h:.1f}" rx="2" fill="#e8c9d8"/>'
            + ''.join(f'<path d="M36 {y}h6" stroke="#9a6a85" stroke-width="1.5"/>' for y in (30, 40, 50, 60)) +
            f'</svg><small>{label}</small></div>')
BOTTLES = '<div class="bts">' + ''.join(bottle(f, l) for f, l in [(.9,'Morning'),(.62,'Midday'),(.52,'Afternoon'),(.36,'Evening'),(.58,'Night')]) + '</div>'
PH2P = ('<div class="ph2"><figure><img src="assets/feeding_new/ms-pumpparts.jpg" alt=""><figcaption>Left in pump parts</figcaption></figure>'
        '<figure><img src="assets/feeding_new/ms-byhand.jpg" alt=""><figcaption>Collected by hand</figcaption></figure></div>')

def body_p(stage):
    if stage == 0:
        card = f'<div class="sc"><h2>Pumps can miss the good stuff.</h2>{PH2P}<p>Colostrum is so sticky that precious drops can stay in pump parts.</p></div>'
        t = tip('Your hands come in handy.', 'Hand-express into a small, clean cup. Those first drops are easier to catch.', 'How to hand-express', 'handdeck')
        h = call('Very sleepy and not waking to feed? Call his pediatrician.')
    elif stage == 1:
        card = f'<div class="sc"><h2>More suction ≠ more milk.</h2>{SUCK}<p>It’s tempting to crank it up when you’re this full. But pumping shouldn’t hurt.</p></div>'
        t = tip('Comfort makes a difference.', 'Check your flange fit, and try a cold pack between sessions for swelling.', 'Getting comfortable with your pump', 'hurts')
        h = call('Breasts not fuller by day 5, or a fever? Call your care team.')
    elif stage == 2:
        card = f'<div class="sc"><h2>Every pump is a little message.</h2>{MSG}<p>Regular pumping keeps your body making milk. Long gaps send the opposite message.</p></div>'
        t = tip('Night pumps count, too.', 'While building your supply, pump as often as he drinks, nights too.', 'Finding your pumping rhythm', 'day')
        h = call('Pumping hurts, or a hot, painful breast with fever? Call your care team.')
    else:
        card = f'<div class="sc"><h2>It’s the bigger picture that counts.</h2>{BOTTLES}<p>Mornings often bring more. One small session isn’t a sign of low supply.</p></div>'
        t = tip('Sisters, not twins.', 'One side often makes more milk than the other. They don’t need to match.', 'Worried about your supply?', 'supply')
        h = call('Fewer wet diapers or slower weight gain? Call his pediatrician.')
    return card, t, h

PINK_P = {
    1: ('Transitional milk', 'Hello, new bra size.', 'Your milk is coming in. Extra milk and swelling can feel surprisingly heavy.'),
    2: ('Mature milk', 'Made to order.', 'Your body is learning how much milk to make. Your pump sends the message.'),
    3: ('Regulating supply', 'Every pump looks different.', 'Softer breasts, fewer leaks, and output that changes from one session to the next.'),
}

def page(stage, how, here):
    n = how == 'n'
    if stage == 0:
        top = pink(0, 'Colostrum', 'Liquid gold. Literally.', 'Your first milk is thick and golden. And yes, it really does come in tiny amounts.', here)
        card = f'<div class="sc"><h2>A few drops go a long way.</h2><div class="ph1"><img src="assets/feeding_new/ms-spoon.jpg" alt=""></div><div class="cap">Small amounts. Concentrated nutrition.</div><p>Those first little feeds also tell your body to start making more milk.</p></div>'
        t = tip('Get a pro to watch a feed.', 'Before you leave the hospital, ask for a lactation consultant.')
        help_ = call('Very sleepy and not waking to feed? Call his pediatrician.')
    elif stage == 1:
        top = pink(1, 'Transitional milk', 'Hello, new bra size.', 'Your milk is coming in. Extra milk and swelling can feel surprisingly heavy.', here)
        if n:
            card = f'<div class="sc"><h2>Too full for him to latch?</h2><p class="why">Very full breasts can flatten your nipple, so it’s harder for him to get a deep mouthful.</p>{SOFT}<div class="lk" data-go="handdeck">How to hand-express{chev}</div></div>'
            t = tip('A little relief goes a long way.', 'A cold pack between feeds eases swelling. No need to pump to empty.')
        else:
            card = ('<div class="sc"><h2>Flange feeling tight?</h2><div class="ph1"><img src="assets/feeding_new/fl-sizes.png" alt=""></div>'
                    '<p>Swelling can change your size for a few days. With a good fit, more suction isn’t better.</p></div>')
            t = tip('A little relief goes a long way.', 'Pump as often as he eats, not extra. A cold pack helps in between.', 'Find your flange size', 'size')
        help_ = call('Breasts not fuller by day 5, or a fever? Call your care team.')
    elif stage == 2:
        top = pink(2, 'Mature milk', 'Made to order.', 'Your body is learning how much milk he needs. He’s placing the orders.', here)
        card = (f'<div class="sc"><h2>Every {"feed" if n else "pump"} is a little message.</h2>{MSG}'
                f"<p>Regular {'feeds tell' if n else 'pumps tell'} your body to keep making milk. That’s why they matter so much now.</p></div>")
        t = (tip('Someone else can feed him.', 'If he has a bottle, pump around then to keep the message going.', 'Getting started with pumping', 'pumpdeck') if n else
             tip('Nights still count.', 'Pumping overnight helps protect your supply in these early weeks.', 'When can I drop the night pump?', 'nights'))
        help_ = call(('Pain all feed long' if n else 'Pumping hurts') + ', or a hot, painful breast with fever? Call your care team.')
    else:
        top = pink(3, 'Regulating supply', 'Where did that fullness go?',
                   'Softer breasts, fewer leaks? Your supply may just be settling in, not disappearing.', here)
        card = f'<div class="sc"><h2>Softer doesn’t mean empty.</h2>{NE}<p>Your breasts keep making milk, even when they don’t feel particularly full.</p></div>'
        t = tip('There’s a better way to tell.', 'His wet diapers and weight gain tell you much more than how full you feel.', 'Signs he’s getting enough', 'enough')
        help_ = call('Fewer wet diapers or slower weight gain? Call his pediatrician.')
    if not n:
        card, t, help_ = body_p(stage)
        if stage in PINK_P:
            top = pink(stage, *PINK_P[stage], here)
    return (HEAD.replace('</head>', CSS + '</head>', 1) +
            f'<body><section class="wph ms" id="M"><div class="k">The first 12 weeks</div><h1>Your milk has a story, too.</h1><p class="lead">And it’s a pretty clever one.</p>'
            f'{top}{card}{t}{COF}{help_}</section></body></html>')

# ---------------- Formula families: "Your body's adjusting, too." (Yarden's mock, Dec 12) ----------------
F_LABELS = ['Days 2–5', 'Next week', 'Gradually settles']
F_DROPS = [('#e8d3a3', '#d9c08c', 56), ('#f3e6c6', '#e0d0ac', 44), ('#fbf3e3', '#e3d8c4', 32)]
def fdrop(fill, stroke, sw, h):
    w = int(h*0.8)
    return (f'<svg width="{w}" height="{h}" viewBox="0 0 40 50"><path d="M20 3C26 14 35 22 35 32a15 15 0 0 1-30 0C5 22 14 14 20 3z" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
            '<path d="M13 27c-1.6 1.6-2 4-1.2 6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/></svg>')
def fpink(stage, title, lead, here):
    tabs = ''.join(f'<a class="{"on" if i == stage else ""}" data-tab="milk:{i}"><span class="bx">{fdrop(f, "#8f3f66" if i == stage else s, 2 if i == stage else 1.4, h)}</span><small>{l}</small></a>'
                   for i, ((f, s, h), l) in enumerate(zip(F_DROPS, F_LABELS)))
    tag = f'<div class="ey"><span class="here{"" if here else " off"}" data-here="{stage}">You are here</span></div>'
    return f'<div class="mk2 f3"><div class="dr4">{tabs}</div><div class="tx">{tag}<h3>{title}</h3><p>{lead}</p></div></div>'
snow = '<svg viewBox="0 0 24 24"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/></svg>'
heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg>'
def ftip(icon, title, line, link=None, go=None):
    return tip(title, line, link, go).replace(bulb, icon)
def note(t):
    return f'<p class="nt">{heart}<span>{t}</span></p>'
LESS = (f'<div class="msg fx"><div><span class="ib">{dp(30)}</span>Milk stays in</div><svg viewBox="0 0 46 14"><path d="M2 7h40M36 2l6 5-6 5"/></svg>'
        f'<div><span class="ib">{dp(18)}</span>Body makes less</div></div>')
LEAK = ('<div class="ph2"><figure><img src="assets/feeding_new/ms-cry.jpg" alt=""><figcaption>Hearing him cry</figcaption></figure>'
        '<figure><img src="assets/feeding_new/ms-shower.jpg" alt=""><figcaption>A warm shower</figcaption></figure></div>')
HELP_F = 'A hot, painful breast, worsening pain, fever or chills? Call your doctor today.'

def fpage(stage, here):
    if stage == 0:
        top = fpink(0, 'Surprise. Your milk came in.', 'Even if you never breastfeed, hormones after birth can tell your body to make milk.', here)
        card = '<div class="sc"><h2>Hello, heavy boobs.</h2><div class="ph1"><img src="assets/feeding_new/ms-heavy.jpg" alt=""></div><p>That sudden fullness? It’s a mix of milk, extra blood flow and swelling.</p></div>'
        t = ftip(snow, 'Let’s get you comfortable.', 'A supportive bra (not tight) and a wrapped cold pack help a lot.')
        end = note('The good news? You shouldn’t feel this full for long.') + call(HELP_F)
    elif stage == 1:
        top = fpink(1, 'Your body gets the message.', 'Without nursing or pumping, your body learns it doesn’t need to keep making milk.', here)
        card = f'<div class="sc"><h2>Your milk slows down on its own.</h2>{LESS}<p>It’s the same system that builds a milk supply, just working in reverse.</p></div>'
        t = ftip(dp(20).replace('fill="#b0718f"', 'fill="none" stroke="#8f3f66" stroke-width="3"'), 'Just take the edge off.',
                 'Still painfully full? Hand-express until you feel comfortable, no more.', 'How to hand-express', 'handdeck')
        end = note('As it does, that heavy feeling should ease.') + call(HELP_F)
    else:
        top = fpink(2, 'Almost back to yourself.', 'Your breasts may feel softer and comfier, even if a drop of milk still shows up.', here)
        card = f'<div class="sc"><h2>Leaks can catch you by surprise.</h2>{LEAK}<p>Both can trigger a letdown, the reflex that releases milk, even if you never breastfed.</p></div>'
        t = ftip(heart, 'Breast pads save your shirts.', 'Wear them in your bra until leaking stops. It can take a few weeks.')
        end = note('Your body’s done a lot. Give it time.')
    return (HEAD.replace('</head>', CSS + '</head>', 1) +
            f'<body><section class="wph ms" id="M"><div class="k">A little about you</div><h1 class="fh">Your body’s adjusting, too.</h1><p class="lead">Even if milk isn’t on your to-do list.</p>'
            f'{top}{card}{t}{end}</section></body></html>')

if __name__ == '__main__':
    for st in range(4):
        for how in 'np':
            (S / f'ms_{st}_{how}.html').write_text(page(st, how, here=(st == 1)))
    for st in range(3):
        (S / f'ms_f{st}.html').write_text(fpage(st, here=(st == 0)))
    print('ok')
