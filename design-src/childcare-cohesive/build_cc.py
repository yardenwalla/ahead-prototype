#!/usr/bin/env python3
"""Childcare mocks (Dec 16): Yarden's direction, built on the Health "cohesive" pieces at 390px,
recolored to Childcare's olive and cream, with the existing Childcare photos."""
import os, shutil, re
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = HERE + '/site'; os.makedirs(OUT + '/img', exist_ok=True)
A = '/home/claude/yardenwalla/ahead-prototype/assets/childcare/'
for n in ['card-center', 'card-home', 'card-nanny', 'card-family', 'start-hero', 'stage2', 'room-center', 'room-home', 'room-nanny', 'help-helper', 'family-talk', 'card-share', 'col-center', 'help-sitter', 'help-family']:
    shutil.copy(A + n + '.jpg', OUT + '/img/' + n + '.jpg')

# Reuse the Health generator's drawings and helpers (it rebuilds the Health mock as a side effect, which is harmless).
ns = {'__file__': '/home/claude/cohesive/build.py'}
exec(open('/home/claude/cohesive/build.py').read(), ns)
ART, svg, G = ns['ART'], ns['svg'], ns['G']
CSS = open('/home/claude/cohesive/style.css').read()

ART.update({
 'clock': svg('<circle cx="46" cy="44" r="26" fill="#fff"/><path d="M46 28v17l11 7"/>' + ns['SPARK']),
 'coin': svg('<circle cx="44" cy="44" r="25" fill="#fff"/><path d="M50 34c-2-3-11-4-12 2-1 7 14 4 13 11-1 6-10 6-13 2M44 28v4M44 56v4"/>' + ns['SPARK']),
 'calendar': svg('<rect x="16" y="22" width="58" height="48" rx="8" fill="#fff"/><path d="M16 36h58M30 16v12M60 16v12M28 48h8M44 48h8M28 58h8M44 58h8"/>' + ns['SPARK']),
 'idcard': svg('<rect x="12" y="20" width="66" height="46" rx="7" fill="#fff"/><circle cx="31" cy="38" r="7"/><path d="M20 58c2-7 20-7 22 0M50 34h18M50 44h18M50 54h12"/>' + ns['SPARK']),
 'checklist': svg('<rect x="18" y="12" width="52" height="62" rx="8" fill="#fff"/><path d="M28 30l4 4 7-8M45 30h15M28 46l4 4 7-8M45 46h15M28 62l4 4 7-8M45 62h15"/>' + ns['SPARK']),
 'bag': svg('<rect x="14" y="30" width="62" height="40" rx="8" fill="#fff"/><path d="M34 30v-7a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v7M14 46h62M40 46v6h10v-6"/>' + ns['SPARK']),
 'people': svg('<circle cx="34" cy="32" r="10" fill="#fff"/><path d="M16 66c1-14 34-14 36 0z" fill="#fff"/><circle cx="60" cy="40" r="8" fill="#f4e7bd"/><path d="M48 68c1-11 24-11 26 0z" fill="#f4e7bd"/>'),
 'sun': svg('<circle cx="46" cy="42" r="14" fill="#f4dd8a"/><path d="M46 14v8M46 62v8M18 42h8M66 42h8M26 22l6 6M60 56l6 6M66 22l-6 6M32 56l-6 6"/>'),
 'phone2': svg('<path d="M30 18c4-2 8 0 9 4l3 9c1 3-1 6-4 7l-4 2c3 8 9 14 17 17l2-4c1-3 4-5 7-4l9 3c4 1 6 5 4 9-3 7-10 10-17 8-19-6-31-18-37-37-2-7 1-11 11-14z" fill="#fff"/><path d="M62 16c6 2 10 6 12 12M60 26c3 1 5 3 6 6"/>'),
})
# Childcare's colors: olive ink, cream cards (the Health mock uses green and mint).
CMAP = {'#205c45': '#6b561c', '#205b42': '#6b561c', '#225e46': '#6e5a1f', '#24684d': '#6e5a1f', '#22684c': '#6b561c', '#215d43': '#6b561c', '#316e53': '#7a6526', '#326b52': '#7a6526',
        '#226347': '#6e5a1f', '#28634b': '#7a6526', '#28684d': '#6e5a1f', '#1c2220': '#1c1a14',
        '#e5f2e9': '#f6ecc6', '#e3f0e6': '#f6ebc4', '#e7f2e9': '#f7eecd', '#e5f1e7': '#f6ecc6', '#e4f1e5': '#f6ecc6', '#e3f1e6': '#f6ebc4',
        '#dcefe1': '#efe2b0', '#d4e9da': '#efe0a8', '#8aaf96': '#cdb977', '#659278': '#9a8650', '#607c69': '#8a7a4a', '#8aa391': '#b8a774',
        '#45574b': '#57502f', '#435347': '#57502f', '#f8d3c6': '#f6dcc9'}
def recolor(s):
    for a, b in CMAP.items(): s = re.sub(a, b, s, flags=re.I)
    return s

EXTRA = '''
.hero.cc{background:#f6ecc6}.hero.cc .eyebrow{color:#6b561c}
.ttl{padding:6px 2px 12px}.ttl .eyebrow{font:800 12.5px/1.2 Inter,sans-serif;letter-spacing:.6px;color:#6b561c;margin-bottom:6px}
.ttl h1{font:800 24px/1.15 'Inter Display',Inter,sans-serif;letter-spacing:-.5px;margin-bottom:6px}.ttl p{font-size:16px;color:#3c4540}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.tiles .t img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block}
.tiles .t b{display:block;font:750 16px/1.2 Inter,sans-serif;margin-top:6px}.tiles .t small{display:block;font-size:14px;color:#5d5a50;margin-top:1px}
.photo{position:relative;margin-top:12px}.photo img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:14px;display:block}
.photo .lab{position:absolute;background:#fffaf0;border:1px solid #e3d3a0;border-radius:20px;padding:3px 9px;font:750 13px Inter,sans-serif;color:#57471a;box-shadow:0 2px 6px #0002;white-space:nowrap}
.steps3{display:flex;align-items:flex-start;justify-content:space-between;margin-top:14px;text-align:center}
.steps3 .s{flex:1}.steps3 .s svg{width:56px;height:48px}.steps3 b{display:block;font:750 15px Inter,sans-serif;margin-top:4px}.steps3 small{display:block;font-size:13.5px;color:#5d5a50}
.steps3 .ar{color:#73653d;font-size:20px;margin-top:16px}
.rows .r{display:flex;align-items:center;gap:12px;padding:11px 0;border-top:1px solid var(--rule)}.rows .r:first-child{border-top:0}
.rows .ic{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;flex:none}.rows .ic svg{width:30px;height:28px}
.rows .r span.t{flex:1}.rows .r b{display:block;font:750 16px/1.25 Inter,sans-serif}.rows .r small{display:block;font-size:14px;color:#5d5a50}
.rows .chev,.xrow .chev{color:#7a6526;font:22px/1 Arial}
.qa{margin-top:12px}.qa .q{border-top:1px solid var(--rule);padding:11px 0}.qa .q:first-child{border-top:0;padding-top:2px}
.qa .bubble{display:inline-block}.qa .lf{display:flex;gap:10px;margin-top:7px;font-size:14px;color:#3c4540}
.qa .lf i{font:800 12.5px/1.9 Inter,sans-serif;letter-spacing:.5px;color:#7a6526;font-style:normal;white-space:nowrap}
.cream{background:#f6ecc6}
.update{background:#fffaf0;border:1px solid #eadcae;border-radius:14px;padding:12px 14px;margin:12px 0 10px}
.update .eyebrow{font:800 12.5px Inter,sans-serif;letter-spacing:.6px;color:#7a6526}.update h3{font:800 16px 'Inter Display',Inter,sans-serif;margin:3px 0 4px}
.alertc{background:#fbede7;border:1px solid #f0cdbf}.alertc h2{color:#8a3a27}.alertc .link{border-top-color:#efcfc3;color:#8a3a27}.alertc .link b{color:#8a3a27}
section.hero.artopen{display:grid;grid-template-columns:minmax(0,1fr) 112px;gap:0 12px;align-items:center;position:relative}.artopen>.eyebrow,.artopen>h1,.artopen .oa p{grid-column:1;padding-right:0}.artopen>.eyebrow{margin-bottom:4px}.artopen .oa{display:contents}.artopen .oa p{margin:0;align-self:start}.artopen .sd-art{position:static;transform:none;grid-column:2;grid-row:1 / span 3;width:112px;height:112px;margin:0 -6px 0 0;align-self:center;overflow:visible}.artopen>svg.spark{display:none}
.twin{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.twin div{background:#f6ecc6;border-radius:12px;padding:10px 12px}.twin b{display:block;font:750 15px Inter,sans-serif}.twin small{font-size:14px;color:#5d5a50}

.qlab{font:800 12.5px Inter,sans-serif;letter-spacing:.5px;color:#7a6526;margin:12px 0 2px}
.qrows .qr{padding:10px 0;border-top:1px solid var(--rule)}.qrows .qr:first-child{border-top:0}
.qrows b{display:block;font:750 16px/1.3 Inter,sans-serif}.qrows span{display:block;font-size:15px;color:#6b561c;margin-top:2px}
.ftiles{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.ftiles div{background:#f8f1da;border-radius:12px;padding:10px 12px}
.ftiles b{display:block;font:750 16px Inter,sans-serif;margin-bottom:2px}.ftiles span{font-size:14px;color:#3c4540;line-height:1.35}
.solo{display:flex;align-items:center;padding:4px 14px 18px;font-weight:700;font-size:16px;color:#6b561c}.solo span{flex:1}.solo b{font:22px/1 Arial}
p.more{margin-top:10px}
.card.peach{background:#fbeae0}.card.peach .eyebrow{color:#935639}.card.peach .link{border-top-color:#f0d3c2}
p.dots{margin-top:10px;font:650 15px/1.5 Inter,sans-serif;color:#2b2a24}
.cta{display:block;width:100%;margin:14px 0 3px;border:0;border-radius:24px;min-height:44px;background:#6b561c;color:#fff;font:750 16px Inter,sans-serif}

.card.gtk{background:#e2efe6}.card.gtk .eyebrow{color:#2f6a52}.card.gtk .spot svg path,.card.gtk .spot svg circle{stroke:#2f6a52}
ul.elist{list-style:none;padding:0;margin:10px 0 2px}ul.elist li{position:relative;padding:5px 0 5px 18px;font-size:16px}
ul.elist li:before{content:'';position:absolute;left:3px;top:13px;width:6px;height:6px;border-radius:50%;background:#a8935a}
p.safe{margin-top:10px;font-size:15px;color:#6b561c}

.artopen{gap:0}.artopen .eyebrow{margin-bottom:6px}.artopen .oa{display:flex;align-items:center;gap:8px;margin-top:0}.artopen .oa p{flex:1}.artopen .sd-art{width:84px;height:84px;flex:none;margin:-22px -10px -22px 0}
.say{background:#fffaf6;border-radius:12px;padding:10px 12px;margin:12px 0 0}.say .eyebrow{font:800 12.5px Inter,sans-serif;letter-spacing:.5px;color:#935639;margin-bottom:3px}.say p{font-size:16px;color:#2b2a24;font-style:italic}
.card.peach.feature:has(.say){flex-wrap:wrap}.card.peach.feature .say{flex-basis:100%}
.sched{margin-top:12px;border-radius:12px;overflow:hidden;border:1px solid #efe4c2}
.sch-h,.sch-r{display:grid;grid-template-columns:52px 1fr 1fr;gap:6px;align-items:center;padding:5px 8px}.sch-h{background:#f8f1da;font:750 14px Inter,sans-serif}.sch-h b{text-align:center}
.sch-r .tm{font:650 14px Inter,sans-serif;color:#736439}.sch-r .c{text-align:center;border-radius:8px;padding:5px 4px;font-size:14px;font-weight:600}
.c.o{background:#f1ece0}.c.p{background:#f6ebc4}.c.n{background:#e9ecf6}.c.f{background:#f8e1d6}.c.w{background:#e2efe6}
.card.gtkw{background:#e2efe6}
.explore{text-align:center;padding:6px 0 22px;font:700 16px Inter,sans-serif;color:#6b561c}
.cnote{display:flex;gap:10px;align-items:flex-start;margin-top:12px;padding-top:11px;border-top:1px solid var(--rule);font-size:15px;color:#3c4540}.cnote svg{width:26px;height:24px;flex:none}
'''
CSS2 = recolor(CSS + EXTRA).replace('font:14px/1.42 Inter,Arial,sans-serif','font:14px/1.42 Figtree,Inter,sans-serif')  # the app's body font

TINTS = ['#f6ebc4', '#f8e1d6', '#e9ecf6']
def link(t): return f'<div class="link"><span>{t}</span><b>›</b></div>'
def card(h, p, inner='', corner=None, cls=''):
    c = f'<div class="corner">{ART[corner]}</div>' if corner else ''
    pp = f'<p>{p}</p>' if p else ''
    return f'<section class="card {cls}"><h2>{h}</h2>{c}{pp}{inner}</section>'
def feature(label, h, p, art, inner=''):
    lab = f'<div class="eyebrow">{label}</div>' if label else ''
    tint = 'peach' if label == 'A LITTLE HEADS UP' else 'mint'  # Dec 17: heads up is always peach
    return f'<section class="card {tint} feature"><div class="spot">{ART[art]}</div><div class="copy">{lab}<h2>{h}</h2><p>{p}</p>{inner}</div></section>'
def bubbles(items): return ns['bubbles'](items)
def rows(items):
    return '<div class="rows">' + ''.join(f'<div class="r"><span class="ic" style="background:{TINTS[i % 3]}">{ART[a]}</span><span class="t"><b>{t}</b><small>{s}</small></span><b class="chev">›</b></div>' for i, (a, t, s) in enumerate(items)) + '</div>'
def tiles(items):
    return '<div class="tiles">' + ''.join(f'<div class="t"><img src="img/{im}.jpg" alt=""><b>{t}</b><small>{s}</small></div>' for im, t, s in items) + '</div>'
def photo(im, labs, pos='50% 50%'):
    return f'<div class="photo"><img src="img/{im}.jpg" style="object-position:{pos}" alt="">' + ''.join(f'<span class="lab" style="left:{x}%;top:{y}%">{t}</span>' for t, x, y in labs) + '</div>'
def qa(items):
    return '<div class="qa">' + ''.join(f'<div class="q"><span class="bubble">{q}</span><div class="lf"><i>LISTEN FOR</i><span>{a}</span></div></div>' for q, a in items) + '</div>'
def qas(items):  # Dec 23: a question to ask, with what to agree on right under it
    return '<div class="ah-qa">' + ''.join(f'<div class="q"><span class="qicon c{i % 3}">{ART[a]}</span><div><span class="bubble">{q}</span><p>{x}</p></div></div>' for i, (a, q, x) in enumerate(items)) + '</div>'
def cnote(icon, t): return f'<div class="cnote">{ART[icon]}<span>{t}</span></div>'
def nxt(when, h, p): return f'<a class="next"><small>Next · {when}</small><strong>{h}</strong><p>{p}</p><b>›</b></a>'
def head(title='Childcare', seg=None):
    s = ''
    if seg is not None:
        s = '<nav class="tabs">' + ''.join(f'<a class="{"active" if i == seg else ""}">{t}</a>' for i, t in enumerate(['Find care', 'Get ready', 'Settle in'])) + '</nav>'
    return (f'<header><div class="brand"><div class="logo">ahead<i>.</i></div><div class="avatar">T</div></div>'
            f'<div class="head"><span class="back">‹</span><strong>{title}</strong><small>Theo · 6 months</small></div>{s}</header>')
def hero(k, h, p, img=None, pos='50% 50%'):
    im = f'<img class="heroimage" src="img/{img}.jpg" style="object-position:{pos}" alt="">' if img else ''
    return (f'<section class="hero cc"><div class="herocopy"><div class="eyebrow">{k}</div><h1>{h}</h1><p>{p}</p></div>{im}'
            f'<svg class="spark" viewBox="0 0 30 30" fill="none" stroke="{G}" stroke-width="3" stroke-linecap="round"><path d="M5 12 8 3M13 15l8-7m-3 16 9-2"/></svg></section>')
def ttl(k, h, p): return f'<section class="ttl"><div class="eyebrow">{k}</div><h1>{h}</h1><p>{p}</p></section>'

# Dec 17: Find care's drawing (a little house, and a magnifier with a heart), in the same style as DRAW below
FIND_ART = '<svg class="sd-art" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><defs><filter id="b9" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter></defs><g filter="url(#b9)" opacity=".95"><circle cx="96" cy="110" r="60" fill="#f1dc9a"/><circle cx="128" cy="84" r="40" fill="#f6e7b6"/><circle cx="72" cy="134" r="36" fill="#ecd48a"/></g><g fill="none" stroke="#6b561c" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M40 108l36-30 36 30" fill="#fffaf6"/><rect x="48" y="106" width="56" height="44" rx="4" fill="#fffaf6"/><path d="M70 150v-16a6 6 0 0 1 12 0v16"/><circle cx="128" cy="90" r="27" fill="#fffaf6"/><path d="M147 109l18 18"/><path d="M128 102c-8-5-12-9-12-14a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 5-4 9-12 14z" fill="#f8d8cc"/></g><g stroke="#6b561c" stroke-width="2.6" stroke-linecap="round"><path d="M38 56v12M32 62h12"/><path d="M162 150v10M157 155h10"/><path d="M152 38v8M148 42h8"/></g></svg>'
P = {}
# ---------- Stage 1 · Find care ----------
P['find-care'] = (head(seg=0)
 + (f'<section class="hero cc artopen"><div class="eyebrow">FIND CARE</div><h1>Who’s going to look after him?</h1>'
   f'<div class="oa"><p>Let’s figure out what might work for your family.</p>{FIND_ART}</div>'
   f'<svg class="spark" viewBox="0 0 30 30" fill="none" stroke="{G}" stroke-width="3" stroke-linecap="round"><path d="M5 12 8 3M13 15l8-7m-3 16 9-2"/></svg></section>')  # Dec 17: every top card has a picture
 + card('Picture what his days could look like.', '', tiles([('card-center', 'Daycare center', 'Other babies, with teachers.'), ('card-home', 'Home daycare', 'A smaller group, in someone’s home.'),
        ('card-nanny', 'Nanny', 'One-on-one or shared, at home.'), ('card-family', 'Family care', 'A face he already knows.')]) + link('Not sure? Take the quick quiz'))
 + card('Now think about your days, too.', 'Your hours, budget and backup options can narrow it down.',
        bubbles([('clock', 'Will it work with my hours?'), ('coin', 'Can we afford it?'), ('heart', 'What if he gets sick?')]) + link('Compare your options') + link('Ways to help pay for care'), 'heartchat')
 + feature('A LITTLE HEADS UP', 'Still deciding? Start looking anyway.', 'Spots can fill months ahead. Ask about waitlists and fees.', 'calendar', link('When to start looking'))
 + card('Starting to find some favorites?', 'After a few visits, it’s surprisingly hard to remember who said what.', link('Your shortlist'), 'chat')
 + f'<section class="card xcard"><div class="xrow">{ART["heart"]}<span><b>Need an extra pair of hands?</b><small>Babysitters, night nannies and more</small></span><b class="chev">›</b></div></section>'
 + '<button class="complete">We’ve chosen care</button>' + nxt('once you’ve chosen care', 'His first day is coming.', 'A little practice before the big goodbye.'))
# ---------- Stage 2 · Get ready ----------
P['get-ready'] = (head(seg=1)
 + hero('GET READY', 'His first day is coming.', 'A big day for both of you. It helps if the first real goodbye isn’t the first time.', 'start-hero', '50% 40%')
 + card('Start with a little time together.', 'If you can, build up to a full day.',
        f'<div class="steps3"><div class="s">{ART["people"]}<b>Together</b><small>Meet and play</small></div><span class="ar">›</span><div class="s">{ART["sun"]}<b>A little apart</b><small>A practice day</small></div><span class="ar">›</span><div class="s">{ART["heart"]}<b>Day one</b><small>A warm goodbye</small></div></div>')
 + card('You know all his little ways.', 'His sleepy signs and how he likes to be held go in his care card.', link('Make his care card'), 'idcard', 'cream')
 + card('Now for the little logistics.', '', rows([('bag', 'What to pack or set out', 'Milk, spare clothes and the essentials'), ('calendar', 'Your countdown', 'Forms, a practice visit and day one'), ('shield', 'Who’s your backup?', 'For sick days and unexpected closures')])
        + cnote('bottle', 'Usually nurses? Try having someone else offer a bottle before day one.'))
 + feature('A LITTLE HEADS UP', 'The first goodbye might be harder for you.', 'Ask for a little update once he’s settled. You’re new to this, too.', 'heart')
 + '<button class="complete">Care has started</button>' + nxt('once care starts', 'How’s he doing without you?', 'What to look for when you’re not there.'))
# ---------- Stage 3 · Settle in ----------
upd = ('<div class="update"><div class="eyebrow">AN EXAMPLE UPDATE</div><h3>Today with Theo</h3>'
       + rows([('heart', 'Settled after a cuddle', 'Then happily played on the mat'), ('bottle', 'Drank his milk', 'Two bottles, fed comfortably'), ('moon', 'Two naps', 'One a little shorter than usual')]).replace('<b class="chev">›</b>', '') + '</div>')
P['settle-in'] = (head(seg=2)
 + hero('SETTLE IN', 'How’s he doing without you?', 'It’s probably on your mind a lot in those first few days.', 'stage2', '50% 30%')
 + card('Tears don’t tell the whole story.', 'He might cry when you leave, then settle with a cuddle. Ask what happens next.', upd + '<p>How he’s comforted and fed through the day matters more than the goodbye.</p>')
 + card('And if something feels off…', 'A short nap is one thing. If a worry keeps coming up, talk to them early.', link('What to look for, and what to ask'), 'heartchat')
 + card('Safety concerns can’t wait.', 'Unsafe sleep, an unexplained injury or suspected harm? Keep him out of that care and get help. Call 911 in an emergency.', link('When to act right away'), None, 'alertc')
 + card('And when life gets in the way…', '', rows([('calendar', 'When care falls through', 'Sick days, closures and time off'), ('idcard', 'Update his care card', 'His routine is changing, too')])))

# ---------- Kinds of care (Dec 16, round 2: Yarden's structure) ----------
def qrows(items, label=True):
    lab = '<div class="qlab">WHAT TO ASK · WHAT TO LISTEN FOR</div>' if label else ''
    return lab + '<div class="qrows">' + ''.join(f'<div class="qr"><b>{q}</b><span>{a}</span></div>' for q, a in items) + '</div>'
def ftiles(items): return '<div class="ftiles">' + ''.join(f'<div><b>{t}</b><span>{d}</span></div>' for t, d in items) + '</div>'
def solo(t): return f'<div class="solo"><span>{t}</span><b>›</b></div>'
def para(t): return f'<p class="more">{t}</p>'
COMPARE = solo('Compare other kinds of care')
# ---------- Kinds of care · the subpage system (Yarden, Dec 16) ----------
# Opening (guide color, spark, always a picture) → a first practical step → Signature (labeled photo or diagram)
# → Discovery (the parent's questions, ends in a link) → Heads up (peach) → Good to know (mint) → Practical essentials
# (one list in a white card, ends in a link) → Action (outlined, only when there's something to save) → Next (dashed, last).
def opening(k, h, p, img, pos='50% 50%'): return hero(k, h, p, img, pos)
_ICON_PATHS = {'clock':'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
'coin':'<circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.2c-.6-1-3.9-1.4-4.3.6-.4 2.3 4.6 1.3 4.3 3.7-.3 2-3.4 2-4.5.6M12 6.5V8M12 16v1.5"/>',
'heart':'<path d="M12 19s-7-4.3-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 1.8C19 14.7 12 19 12 19z"/>',
'calendar':'<rect x="4" y="6" width="16" height="14" rx="2.5"/><path d="M4 10.5h16M8.5 4v4M15.5 4v4"/>',
'shield':'<path d="M12 3.5l7 2.6v5.4c0 4.3-3 7.2-7 8.9-4-1.7-7-4.6-7-8.9V6.1z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
'cpr':'<path d="M12 19s-7-4.3-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 1.8C19 14.7 12 19 12 19z"/><path d="M8 12.2h2l1-2 1.6 4 1-2H16"/>',
'doc':'<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M9.5 12h6M9.5 15.5h6"/>',
'card':'<rect x="3.5" y="6" width="17" height="12" rx="2.5"/><circle cx="8.5" cy="11" r="1.8"/><path d="M6 15.5c.6-1.6 4.4-1.6 5 0M13.5 10H18M13.5 13h3"/>',
'car':'<path d="M5 15l1.5-5a2 2 0 0 1 1.9-1.5h7.2a2 2 0 0 1 1.9 1.5L19 15"/><rect x="4" y="15" width="16" height="3.5" rx="1.5"/><circle cx="8" cy="19" r="1.3"/><circle cx="16" cy="19" r="1.3"/>',
'people':'<circle cx="9" cy="9" r="3"/><circle cx="16.5" cy="10" r="2.3"/><path d="M3.5 19c.6-3.3 3-5 5.5-5s4.9 1.7 5.5 5M14 14.6c2.6-.6 5.6.8 6.3 4.4"/>',
'license':'<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
'plug':'<path d="M9 3.5v4M15 3.5v4M7 7.5h10v3a5 5 0 0 1-10 0z"/><path d="M12 15.5V20"/>',
'crib':'<path d="M4 6v14M20 6v14M4 9h16M4 17h16M8 9v8M12 9v8M16 9v8"/>',
'small':'<circle cx="8" cy="15" r="2.5"/><circle cx="15" cy="12" r="2"/><circle cx="12.5" cy="18" r="1.4"/><path d="M3.5 20.5h17"/>',
'stairs':'<path d="M4 19h4v-4h4v-4h4V7h4"/>'}
ICON24 = {k: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + v + '</svg>' for k, v in _ICON_PATHS.items()}
# Dec 19 (Yarden): short lists are icon grids, not bullets (2 by 2 when every label is short, else one column).
# The live data was converted with the same markup; icons are 24-grid line drawings in the guide's ink.
def elist(items, icons=None):
    two = len(items) == 4 and all(len(t) <= 22 for t in items)
    return f'<div class="igrid{" two" if two else ""}">' + ''.join(f'<div class="ig"><span class="ic">{ICON24.get(k, "")}</span><span>{t}</span></div>' for t, k in zip(items, icons or [''] * len(items))) + '</div>'
def headsup(h, p, art): return f'<section class="card peach feature"><div class="spot">{ART[art]}</div><div class="copy"><div class="eyebrow">A LITTLE HEADS UP</div><h2>{h}</h2><p>{p}</p></div></section>'
def gtk(h, p): return f'<section class="card gtk feature"><div class="spot">{ART["sun"]}</div><div class="copy"><div class="eyebrow">GOOD TO KNOW</div><h2>{h}</h2><p>{p}</p></div></section>'
def action(t='Save to your shortlist'): return f'<button class="complete">{t}</button>'
def nxt2(lab, h, p): return f'<a class="next"><small>{lab}</small><strong>{h}</strong><p>{p}</p><b>›</b></a>'
def ask(items): return bubbles(items)
SAFE = lambda t: f'<p class="safe">{t}</p>'

# ---------- Round 3 (Yarden, Dec 16): drawings in the openings, one photo that teaches, personality back ----------
INK = '#6b561c'
def gart(inner, uid):
    return (f'<svg class="sd-art" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><defs><filter id="b{uid}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter></defs>'
            f'<g filter="url(#b{uid})" opacity=".95"><circle cx="96" cy="110" r="60" fill="#f1dc9a"/><circle cx="128" cy="84" r="40" fill="#f6e7b6"/><circle cx="72" cy="134" r="36" fill="#ecd48a"/></g>'
            f'<g fill="none" stroke="{INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">{inner}</g>'
            f'<g stroke="{INK}" stroke-width="2.6" stroke-linecap="round"><path d="M38 56v12M32 62h12"/><path d="M162 130v10M157 135h10"/><path d="M152 38v8M148 42h8"/></g></svg>')
DRAW = {
 'center': gart('<path d="M52 92l48-34 48 34" fill="#fffaf6"/><rect x="60" y="90" width="80" height="58" rx="4" fill="#fffaf6"/><path d="M90 148v-24a10 10 0 0 1 20 0v24"/><rect x="68" y="100" width="16" height="14" rx="2"/><rect x="116" y="100" width="16" height="14" rx="2"/><circle cx="100" cy="78" r="6" fill="#f2c3b4" stroke="none"/><rect x="40" y="132" width="16" height="16" rx="2" fill="#f6e7b6"/><rect x="146" y="132" width="16" height="16" rx="2" fill="#f8d8cc"/>', 1),
 'home': gart('<path d="M50 98l50-38 50 38" fill="#fffaf6"/><rect x="60" y="96" width="80" height="54" rx="4" fill="#fffaf6"/><path d="M128 74V58h10v24"/><path d="M100 134c-10-7-16-12-16-19a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 7-6 12-16 19z" fill="#f8d8cc"/>', 2),
 # Dec 23: two people, the same drawing the nanny pages use (it used to read as an animal)
 'nanny': gart('<g transform="translate(100 104) scale(1.5) translate(-%g -%g)" stroke-width="2.1">' % (48.0, 41.0) + '<circle cx="34" cy="32" r="10" fill="#fff"/><path d="M16 66c1-14 34-14 36 0z" fill="#fff"/><circle cx="60" cy="40" r="8" fill="#f6ebc4"/><path d="M48 68c1-11 24-11 26 0z" fill="#f6ebc4"/>' + '</g>', 3),
 'family': gart('<rect x="56" y="56" width="88" height="88" rx="8" fill="#fffaf6"/><rect x="66" y="66" width="68" height="68" rx="4"/><circle cx="88" cy="92" r="9"/><circle cx="114" cy="98" r="6"/><path d="M74 128c2-14 26-14 28 0M104 128c1-9 18-9 20 0"/><path d="M100 50l-6-8M100 50l6-8"/>', 4),
 'sitter': gart('<path d="M118 54a40 40 0 1 0 28 56 32 32 0 0 1-28-56z" fill="#fffaf6"/><path d="M58 150h84"/><path d="M76 150v-24h20v24M86 126v-8" /><path d="M72 112h28l-4 6H76z" fill="#f6e7b6"/><path d="M150 70l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fffaf6"/>', 5),
 'share': gart('<rect x="40" y="96" width="52" height="44" rx="6" fill="#fffaf6"/><rect x="108" y="96" width="52" height="44" rx="6" fill="#fffaf6"/><path d="M40 112h52M108 112h52M48 96v44M84 96v44M116 96v44M152 96v44"/><circle cx="100" cy="66" r="16" fill="#fffaf6"/><path d="M76 92c4-10 44-10 48 0"/><path d="M66 140v8M146 140v8"/>', 6),
}
def opening2(k, h, p, art):
    sp = f'<svg class="spark" viewBox="0 0 30 30" fill="none" stroke="{G}" stroke-width="3" stroke-linecap="round"><path d="M5 12 8 3M13 15l8-7m-3 16 9-2"/></svg>'
    return (f'<section class="hero cc artopen"><div class="eyebrow">{k}</div><h1>{h}</h1><div class="oa"><p>{p}</p>{DRAW[art]}</div>{sp}</section>')
def say(quote): return f'<div class="say"><div class="eyebrow">SOMETHING YOU COULD SAY</div><p>{quote}</p></div>'
def sched(rows):
    head_ = '<div class="sch-h"><span></span><b>Theo</b><b>Mia</b></div>'
    return '<div class="sched">' + head_ + ''.join(f'<div class="sch-r"><span class="tm">{t}</span><span class="c {ca}">{a}</span><span class="c {cb}">{b}</span></div>' for t, a, ca, b, cb in rows) + '</div>'

EXPLORE = '<div class="explore">Explore other care options ›</div>'
P['daycare-center'] = (head()
 + opening2('DAYCARE CENTER', 'A whole little world of his own.', 'Familiar teachers, little friends and stories to hear about later.', 'center')
 + card('First, you’ll need a spot.', 'Start earlier than you think. In some areas, waitlists run for months.', link('When and where to start looking'), 'calendar')
 + card('Look beyond the cute little cubbies.', 'On the tour, watch the teachers too.', photo('room-center', [('Bare cribs', 4, 8), ('Small group', 64, 46), ('Down on the floor with them', 16, 82)])
        + para('Do they notice the little things? A sleepy baby, a hungry one, one who wants a cuddle?'))
 + card('But with all those other babies…', 'It’s natural to wonder how he’ll get the attention he needs.', ask([('people', 'How many babies does each teacher watch?'), ('heart', 'Will he have the same teachers?'), ('moon', 'What if he’s tired before nap time?')]) + link('Tour questions &amp; what to listen for'))
 + headsup('Little friends, lots of germs.', 'Expect more colds at first. Have a plan for the days he stays home.', 'therm')
 + card('Got a good feeling about a place?', 'Now check what you couldn’t see on the tour.', elist(['Licensing &amp; inspection history', 'Staff checks, infant CPR &amp; safety', 'Fees, hours &amp; days off']) + link('Before you sign'))
 + action() + nxt2('Next · another option', 'A little home away from home.', 'Smaller groups and one familiar grown-up.')
 + EXPLORE)

P['nanny'] = (head()
 + opening2('NANNY', 'Could this be his special person?', 'Someone who’ll learn his sleepy face and little ways.', 'nanny')
 + card('Start with a little matchmaking.', 'Before you get attached, make sure the everyday stuff lines up.', elist(['Hours and days', 'Pay', 'Experience with babies', 'Start date']) + link('Where to find a nanny'))
 + card('The interview is for him, too.', 'Have him there when you meet.', photo('room-nanny', [('Down at his level', 4, 8), ('Face to face', 56, 56), ('You nearby', 64, 10)])
        + para('Do they give him time to warm up, and notice his little cues?'))
 + card('Imagine you’re not in the room.', 'Ask what they’d actually do, not just about experience.', ask([('bottle', 'He keeps pushing his bottle away.'), ('moon', 'He won’t go down for his nap.'), ('heart', 'He’s been crying for a while.')])
        + SAFE('Listen for: on his back in an empty crib, and a calm break, never shaking.') + link('Interview questions &amp; good answers'))
 + gtk('Then, try an ordinary morning together.', 'A paid trial can tell you things an interview can’t.')
 + card('Before you say yes…', 'Less exciting, but it makes for a happier relationship later.', elist(['References &amp; background checks', 'Infant CPR', 'A written agreement, pay &amp; taxes']) + link('Hiring &amp; paying a nanny'))
 + headsup('Who’s on when they’re off?', 'Nannies get sick and take vacations, too. Have a backup plan.', 'calendar')
 + action() + nxt2('Love the idea, not the price tag?', 'One nanny and two little sidekicks.', 'Nannies usually cost the most. Sharing one can bring the cost down.')
 + EXPLORE)

P['home-daycare'] = (head()
 + opening2('HOME DAYCARE', 'A little home away from home.', 'A smaller, mixed-age group with one familiar grown-up.', 'home')
 + card('First, find the good ones.', 'Good spots often fill by word of mouth. Start earlier than you think.', link('Where to find a home daycare'), 'phone2')
 + card('See it through his eyes.', 'On the visit, picture his whole day.', photo('room-home2', [('A crib for naps', 56, 4), ('Mixed ages', 3, 86), ('One grown-up', 3, 4)])
        + para('How are babies kept safe around older kids, pets and stairs?'))
 + card('But it’s someone’s home…', 'It’s natural to wonder what his day would really look like.', ask([('people', 'Who else will be here?'), ('moon', 'Where will he nap?'), ('calendar', 'What happens if you’re sick?')]) + link('Questions &amp; what to listen for'))
 + headsup('Ask who fills in.', 'With one caregiver, a sick day can mean no care at all.', 'calendar')
 + card('Got a good feeling about a home?', 'Now check what you couldn’t see on the visit.', elist(['Checks for every adult in the home', 'Infant CPR &amp; safety', 'Fees, hours &amp; written policies']) + link('Your home daycare checklist'))
 + action()
 + EXPLORE)

P['family-care'] = (head()
 + opening2('FAMILY CARE', 'They already love him so much.', 'Now to figure out together what caring for him looks like.', 'family')
 + card('Start with the easy stuff.', 'Before day one, agree on hours, money and check-ins. Either of you can speak up.')
 + card('A few things to get on the same page about.', '', ftiles([
        ('Sleep', 'On his back, in an empty crib.'), ('Car rides', 'Rear-facing, buckled in snugly.'),
        ('Feeds &amp; crying', 'Follow his cues. Take a safe break. Never shake.'), ('Emergencies', 'Infant CPR, allergies and who to call.')]) + link('Talk through safety and routines'))
 + f'<section class="card peach feature"><div class="spot">{ART["heartchat"]}</div><div class="copy"><div class="eyebrow">A LITTLE HEADS UP</div><h2>“But that’s how we did it with you!”</h2><p>You might hear this one. A lot has changed since we were babies.</p></div>'
   + say('“I know! It’s amazing how much the advice has changed. Let me show you what we’re doing with him now.”') + '</section>'
 + card('It can feel awkward to bring up…', 'Start with a question, not a rule.', qas([('moon', 'Can I show you our nap routine?', 'Do one nap together, so nobody has to guess.'), ('heart', 'What would make this easier?', 'They may want shorter days, or a crib at their place.'), ('calendar', 'How should we handle sick days?', 'Plan for his sick days and your caregiver’s. Agree who you’d both call.')]))
 + gtk('Try a little time together first.', 'A practice visit helps everyone get comfortable.')
 + card('Before the first day…', 'A few things to have in place.', elist(['His care card, with feeds and naps', 'Infant CPR', 'A car seat that fits their car']) + link('Make his care card'))
 + EXPLORE)

P['babysitter'] = (head()
 + opening2('BABYSITTER', 'Remember date night? It’s back.', 'Or dinner with friends, or time alone. Nice to have that again.', 'sitter')
 + card('Start with a quick chat.', 'Book a week or two ahead. Ask about babies, rates and infant CPR.', link('Where to find a sitter'), 'phone2')
 + card('Imagine you’re out for the night.', 'Ask what they’d actually do.', ask([('heart', 'He’s been crying for a while.'), ('moon', 'He wakes up and won’t settle.'), ('therm', 'He feels warm.')])
        + SAFE('Listen for: a calm break, never shaking, and 911 first in an emergency.') + link('Babysitter questions &amp; good answers'))
 + card('Meet before you leave.', 'Let him warm up to your sitter with you nearby.', photo('sitter-meet', [('Meet and play', 3, 85), ('You nearby', 58, 3)])
        + para('Share his usual feeds, naps and bedtime routine.'))
 + card('Before you head out…', 'Give your sitter a little cheat sheet on all things Theo.', SAFE('Include safe sleep: on his back, in a bare crib, every time.') + link('Make his care card'), 'idcard')
 + f'<section class="card gtk feature"><div class="spot">{ART["heart"]}</div><div class="copy"><h2>And go enjoy yourself.</h2><p>Keep the first outing short. No need to check your phone all night.</p></div></section>'
 + action('Save this sitter to your shortlist')
 + EXPLORE)

P['nanny-share'] = (head()
 + opening2('NANNY SHARE', 'One nanny and two little sidekicks.', 'Close to one-on-one care, with the cost split two ways.', 'share')
 + card('Two babies, two little body clocks.', 'An example morning together.', sched([
        ('7:30', 'Drop-off', 'o', 'Drop-off', 'o'), ('8:00', 'Playtime', 'p', 'Bottle', 'f'), ('9:00', 'Nap', 'n', 'Playtime', 'p'),
        ('10:00', 'Nap', 'n', 'Nap', 'n'), ('11:00', 'Bottle', 'f', 'Nap', 'n'), ('11:30', 'Walk together', 'w', 'Walk together', 'w')])
        + para('Their routines won’t always line up. Look for a nanny who’s happy juggling two different babies.'))
 + card('Then, find a family.', 'Ask local parent groups. A baby close in age and nearby homes help.', '', 'heartchat')
 + card('Talk through the what-ifs.', 'Before you hire, and again as schedules change.', qa([('Whose home will we use?', 'One home every day, or take turns. Settle it before you hire.'), ('What if one baby is sick?', 'Agree whether the share still goes ahead that day, and at whose home.'), ('What if a family leaves?', 'Agree how much notice each family gives, so the nanny isn’t left short.')]))
 + headsup('Put it all in writing.', 'Duties, pay, leave and notice. Both families are employers.', 'idcard')
 + card('Then find your nanny together.', 'Check references and background first, then try a paid trial.', elist(['References &amp; background checks', 'Infant CPR', 'A written agreement for both families']) + link('Hiring &amp; paying a nanny'))
 + action()
 + EXPLORE)

ORDER = ['find-care', 'get-ready', 'settle-in', 'daycare-center', 'nanny', 'home-daycare', 'family-care', 'babysitter', 'nanny-share']
for k in ORDER:
    html = (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ahead · Childcare · {k}</title>'
            f'<style>{CSS2}</style></head><body><main class="phone">' + recolor(P[k]) + '</main></body></html>')
    open(f'{OUT}/{k}.html', 'w').write(html)
print('built', len(ORDER))
