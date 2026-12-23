#!/usr/bin/env python3
"""Outings and travel mocks (Dec 16): Yarden's direction, rebuilt in the subpage system at 390px with the app's
Outings colors (rust ink, peach) and the existing Outings photos. Reuses the Childcare/Health mock pieces."""
import os, re, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = HERE + '/site'; os.makedirs(OUT + '/img', exist_ok=True)
A = '/home/claude/yardenwalla/ahead-prototype/assets/outings/'
PHOTOS = ['bag-flatlay', 'hero-cart', 'seat-own', 'seat-lap', 'hotel-before', 'hotel-after', 'away-room', 'beach-setup', 'shade-before', 'shade-after', 'cold-before', 'cold-after']
for n in PHOTOS: shutil.copy(A + n + '.jpg', OUT + '/img/' + n + '.jpg')

ns = {'__file__': '/home/claude/childcare/build_cc.py'}
exec(open('/home/claude/childcare/build_cc.py').read(), ns)   # builds Childcare too, harmlessly
g = ns
card, link, rows, photo, para, elist, ask, gtk, ftiles, cnote, nxt2, SAFE = (g[k] for k in ['card', 'link', 'rows', 'photo', 'para', 'elist', 'ask', 'gtk', 'ftiles', 'cnote', 'nxt2', 'SAFE'])
ART, svg, gart, CSS2 = g['ART'], g['svg'], g['gart'], g['CSS2']
g['TINTS'][:] = ['#e2efe6', '#e7effc', '#fff3dc']   # a different soft tint on each row (the app's icon rule)

# Childcare olive → Outings rust; cream → peach (the app's Outings palette: bg #fde3d3, pale #fef2ea, ink #8a4a2c).
OMAP = {'#6b561c': '#8a4a2c', '#6e5a1f': '#8a4a2c', '#7a6526': '#9a5636', '#f6ecc6': '#fde3d3', '#f6ebc4': '#fde3d3', '#f7eecd': '#fde8db',
        '#efe2b0': '#f8d3bf', '#efe0a8': '#f6cdb6', '#cdb977': '#e8b096', '#9a8650': '#b07a5c', '#8a7a4a': '#8f6a55', '#b8a774': '#d7a58a',
        '#57502f': '#5c3f30', '#a8935a': '#c98a68', '#f8f1da': '#fef2ea', '#f1dc9a': '#f7c9ae', '#f6e7b6': '#fbdccb', '#ecd48a': '#f2b998',
        '#fffaf0': '#fff8f3', '#e3d3a0': '#f0c8b2', '#eadcae': '#f3d2c0', '#f4e7bd': '#fbdccb', '#f4dd8a': '#f6c39e', '#f1ece0': '#f6ebe4'}
def orec(s):
    for a, b in OMAP.items(): s = re.sub(a, b, s, flags=re.I)
    return s

EXTRA = '''
.card.gtk{box-shadow:none}
.feature .link{border-top-width:0;padding-top:0;margin-top:10px}
.feature .link+.link{border-top-width:1px;border-top-style:solid;padding-top:10px;margin-top:10px}
.card.hu{background:#fbeae0;border:1px solid #f3cdb9}.card.hu .eyebrow{color:#9c512e}.card.hu .spot svg path,.card.hu .spot svg circle,.card.hu .spot svg rect{stroke:#a0532f}
.card.act{background:#fdeceb;border:1px solid #f1c3bd}.card.act h2{color:#a23b2c}.card.act .eyebrow{color:#a23b2c}
.agecard .eyebrow{font:800 12.5px Inter,sans-serif;letter-spacing:.6px;color:#8a4a2c;margin-bottom:4px}
.agecard .photo img{aspect-ratio:16/10}.agecard .soon{margin-top:10px;font-size:14px;color:#6b5a50}.agecard .soon b{color:#8a4a2c}
.dest{display:grid;grid-template-columns:1fr 1fr;gap:6px 10px;margin-top:10px}.dest div{display:flex;gap:10px;align-items:center;padding:7px 0}
.dest .ic{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;flex:none}.dest .ic svg{width:30px;height:28px}
.dest b{display:block;font:750 16px/1.2 Inter,sans-serif}.dest small{display:block;font-size:13.5px;color:#6b5a50;line-height:1.3}
.drive{margin-top:12px;border-radius:14px;background:#fef2ea;padding:4px 12px}
.drive .d{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid #f6d9c9}.drive .d:first-child{border-top:0}
.drive .d .ic{width:34px;height:34px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none}.drive .d .ic svg{width:24px;height:22px}
.drive .d span.t{flex:1}.drive b{display:block;font:750 16px Inter,sans-serif}.drive small{font-size:14px;color:#6b5a50}.drive i{font:650 14px Inter,sans-serif;font-style:normal;color:#8a4a2c}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.pair figure{margin:0}
.pair .tag{display:block;text-align:center;font:800 12.5px Inter,sans-serif;letter-spacing:.5px;border-radius:8px;padding:4px 0;margin-bottom:6px}
.pair .no .tag{background:#fdeceb;color:#a23b2c}.pair .ok .tag{background:#e2efe6;color:#2f6a52}.pair .mid .tag{background:#f6ebe4;color:#7f5e4b}
.pair img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px;display:block}
.pair b{display:block;font:750 16px Inter,sans-serif;margin-top:7px}.pair small{display:block;font-size:14px;color:#5d5a50;line-height:1.35}
.clock{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.clock div{border-radius:12px;padding:12px}
.clock div:first-child{background:#fde3d3}.clock div:last-child{background:#e9ecf6}.clock b{display:block;font:800 28px 'Inter Display',Inter,sans-serif}.clock small{font-size:14px;color:#4b4540}
.when{margin-top:10px}.when .w{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--rule)}.when .w:first-child{border-top:0}
.when .t{flex:1}.when b{display:block;font:750 16px Inter,sans-serif}.when small{display:block;font-size:14px;color:#5d5a50}.when i{font:700 14px Inter,sans-serif;font-style:normal;color:#8a4a2c;white-space:nowrap}

.dgrid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:12px}.dgrid div{text-align:center}
.dgrid .tile{height:64px;border-radius:14px;display:grid;place-items:center}.dgrid .tile svg{width:46px;height:40px}
.dgrid b{display:block;font:700 14px/1.2 Inter,sans-serif;margin-top:6px}
.scene{position:relative;margin-top:12px;border-radius:14px;background:#fff8f3;height:178px;overflow:hidden}.scene svg.big{position:absolute;inset:0;width:100%;height:100%}
.scene .lab{position:absolute;background:#fffaf6;border:1px solid #f0c8b2;border-radius:20px;padding:3px 9px;font:750 13px Inter,sans-serif;color:#5c3f30;box-shadow:0 2px 6px #0001;white-space:nowrap}
.kits{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.kits div{background:#fef2ea;border-radius:14px;padding:12px}
.kits .ic{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#fff;margin-bottom:6px}.kits .ic svg{width:28px;height:26px}
.kits b{display:block;font:750 16px Inter,sans-serif}.kits small{display:block;font-size:14px;color:#5d5a50;line-height:1.4;margin-top:2px}
.drive .d i.k{display:block;font:700 13px Inter,sans-serif;color:#8a4a2c;margin-bottom:1px}
'''
CSSO = orec(CSS2 + EXTRA)
INK = '#8a4a2c'
SP = g['ns']['SPARK']
ART['plane'] = svg('<path d="M14 50l66-24-24 50-10-20z" fill="#fff"/><path d="M46 56l34-30"/>' + SP)
ART['car'] = svg('<path d="M18 56V44l8-14h40l8 14v12z" fill="#fff"/><path d="M18 56h56M26 44h40"/><circle cx="30" cy="60" r="6" fill="#fff"/><circle cx="62" cy="60" r="6" fill="#fff"/>' + SP)
ART['cart'] = svg('<path d="M12 22h10l8 34h40l6-24H26" fill="none"/><circle cx="34" cy="66" r="5" fill="#fff"/><circle cx="64" cy="66" r="5" fill="#fff"/>' + SP)
ART['crib'] = svg('<rect x="16" y="30" width="60" height="34" rx="4" fill="#fff"/><path d="M28 30v34M40 30v34M52 30v34M64 30v34M16 64v8M76 64v8"/>' + SP)
ART['globe'] = svg('<circle cx="46" cy="44" r="26" fill="#fff"/><path d="M20 44h52M46 18c9 8 12 17 12 26s-3 18-12 26c-9-8-12-17-12-26s3-18 12-26z"/>' + SP)
ART['waves'] = svg('<path d="M14 36c6 0 6-6 12-6s6 6 12 6 6-6 12-6 6 6 12 6 6-6 12-6M14 52c6 0 6-6 12-6s6 6 12 6 6-6 12-6 6 6 12 6 6-6 12-6"/>' + SP)
ART['cupx'] = svg('<path d="M22 30h40v18a20 20 0 0 1-40 0z" fill="#fff"/><path d="M62 36h6a8 8 0 0 1 0 16h-8"/><path d="M34 18c-3 4 3 6 0 10M46 18c-3 4 3 6 0 10"/>' + SP)
ART['pump'] = svg('<path d="M30 20h26l-4 16H34z" fill="#fff"/><rect x="28" y="36" width="30" height="34" rx="6" fill="#fff"/><path d="M36 50h14M36 58h14"/>' + SP)
ART['passport'] = svg('<rect x="24" y="14" width="44" height="60" rx="6" fill="#fff"/><circle cx="46" cy="40" r="11"/><path d="M35 40h22M46 29c4 4 4 18 0 22M46 29c-4 4-4 18 0 22M36 62h20"/>' + SP)
ART['snow'] = svg('<path d="M46 16v56M22 30l48 28M22 58l48-28M40 20l6 6 6-6M40 68l6-6 6 6"/>' + SP)
ART['shirt'] = svg('<path d="M30 18l-16 10 8 14 8-4v32h32V38l8 4 8-14-16-10c-2 6-8 10-16 10s-14-4-16-10z" fill="#fff"/>' + SP)
ART['house'] = svg('<path d="M18 42l28-24 28 24" fill="#fff"/><path d="M24 38v32h44V38"/><path d="M40 70V54h12v16"/>' + SP)
ART['clock'] = g['ART']['clock']

def gart2(inner, uid): return orec(gart(inner, 'o' + str(uid)))
DRAW = {
 'main': gart2('<path d="M60 112h70l-8 34H70z" fill="#fffaf6"/><circle cx="76" cy="156" r="7" fill="#fffaf6"/><circle cx="116" cy="156" r="7" fill="#fffaf6"/><path d="M60 112l-8-26h-12"/><path d="M100 112c0-20 10-30 26-30" /><circle cx="130" cy="72" r="12" fill="#f8d8cc"/>', 1),
 'town': gart2('<path d="M66 92h58v34a29 29 0 0 1-58 0z" fill="#fffaf6"/><path d="M124 100h8a12 12 0 0 1 0 24h-10"/><path d="M84 70c-4 6 4 9 0 15M100 70c-4 6 4 9 0 15"/><path d="M60 158h80"/>', 2),
 'feed': gart2('<rect x="80" y="74" width="40" height="80" rx="12" fill="#fffaf6"/><path d="M88 74V62h24v12M80 100h40M80 118h40"/><path d="M92 54h16"/><path d="M124 64c8 2 12 8 12 16"/>', 3),
 'road': gart2('<path d="M50 128v-22l14-26h72l14 26v22z" fill="#fffaf6"/><path d="M50 128h100M64 106h72"/><circle cx="74" cy="132" r="10" fill="#fffaf6"/><circle cx="126" cy="132" r="10" fill="#fffaf6"/><path d="M40 160h120" stroke-dasharray="10 10"/>', 4),
 'fly': gart2('<path d="M44 112l112-42-40 86-18-34z" fill="#fffaf6"/><path d="M98 122l58-52"/><path d="M50 150c12 0 18-8 30-8"/>', 5),
 'away': gart2('<rect x="48" y="92" width="104" height="54" rx="6" fill="#fffaf6"/><path d="M48 112h104M66 92v54M84 92v54M102 92v54M120 92v54M138 92v54M54 146v12M146 146v12"/><path d="M116 74a14 14 0 1 0 16 18 11 11 0 0 1-16-18z" fill="#f8d8cc"/>', 6),
 'abroad': gart2('<rect x="66" y="50" width="68" height="96" rx="8" fill="#fffaf6"/><circle cx="100" cy="92" r="18"/><path d="M82 92h36M100 74c7 6 7 30 0 36M100 74c-7 6-7 30 0 36M82 126h36"/>', 7),
 'water': gart2('<path d="M50 120c10 0 10-8 20-8s10 8 20 8 10-8 20-8 10 8 20 8 10-8 20-8M50 142c10 0 10-8 20-8s10 8 20 8 10-8 20-8 10 8 20 8 10-8 20-8"/><circle cx="128" cy="72" r="16" fill="#f8d8cc"/><path d="M128 44v8M128 92v8M100 72h8M148 72h8"/>', 8),
 'hot': gart2('<circle cx="100" cy="100" r="24" fill="#f8d8cc"/><path d="M100 56v14M100 130v14M56 100h14M130 100h14M70 70l10 10M120 120l10 10M130 70l-10 10M80 120l-10 10"/>', 9),
 'cold': gart2('<path d="M100 54v92M60 78l80 46M60 124l80-46M88 60l12 12 12-12M88 140l12-12 12 12"/>', 10),
}
def opening(k, h, p, art):
    sp = f'<svg class="spark" viewBox="0 0 30 30" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round"><path d="M5 12 8 3M13 15l8-7m-3 16 9-2"/></svg>'
    return f'<section class="hero cc artopen"><div class="eyebrow">{k}</div><h1>{h}</h1><div class="oa"><p>{p}</p>{DRAW[art]}</div>{sp}</section>'
def head(seg=None, segs=()):
    s = ('<nav class="tabs">' + ''.join(f'<a class="{"active" if i == seg else ""}">{t}</a>' for i, t in enumerate(segs)) + '</nav>') if segs else ''
    return (f'<header><div class="brand"><div class="logo">ahead<i>.</i></div><div class="avatar">T</div></div>'
            f'<div class="head"><span class="back">‹</span><strong>Outings and travel</strong><small>Theo · 6 months</small></div>{s}</header>')
def hu(h, p, art, inner=''): return f'<section class="card hu feature"><div class="spot">{ART[art]}</div><div class="copy"><div class="eyebrow">A LITTLE HEADS UP</div><h2>{h}</h2><p>{p}</p>{inner}</div></section>'
def act(h, p, art='shield'): return f'<section class="card act feature"><div class="spot">{ART[art]}</div><div class="copy"><div class="eyebrow">WHEN TO ACT</div><h2>{h}</h2><p>{p}</p></div></section>'
def gk(h, p, art='heart'): return f'<section class="card gtk feature"><div class="spot">{ART[art]}</div><div class="copy"><div class="eyebrow">GOOD TO KNOW</div><h2>{h}</h2><p>{p}</p></div></section>'
def mint(h, p, art='heart', label=''):
    eb = f'<div class="eyebrow">{label}</div>' if label else ''
    return f'<section class="card gtk feature"><div class="spot">{ART[art]}</div><div class="copy">{eb}<h2>{h}</h2><p>{p}</p></div></section>'
def vopening(k, h, p, vis):  # Dec 23: the visual that teaches sits in the top card (css: gt-top gt-vis)
    return f'<section class="hero cc gt-top gt-vis"><div class="eyebrow">{k}</div><h1>{h}</h1><p class="lead">{p}</p>{vis}</section>'
def qas(items):  # Dec 23: a parent's question with its answer right under it
    return '<div class="ah-qa">' + ''.join(f'<div class="q"><span class="qicon c{i % 3}">{ART[a]}</span><div><span class="bubble">{q}</span><p>{x}</p></div></div>' for i, (a, q, x) in enumerate(items)) + '</div>'
def pair(items): return '<div class="pair">' + ''.join(f'<figure class="{c}"><span class="tag">{tag}</span><img src="img/{im}.jpg" alt=""><b>{t}</b><small>{s}</small></figure>' for c, tag, im, t, s in items) + '</div>'
def drive(items):
    return '<div class="drive">' + ''.join(f'<div class="d"><span class="ic">{ART[a]}</span><span class="t"><b>{t}</b><small>{s}</small></span><i>{tm}</i></div>' for a, t, s, tm in items) + '</div>'
def when(items): return '<div class="when">' + ''.join(f'<div class="w"><span class="t"><b>{a}</b><small>{b}</small></span><i>{c}</i></div>' for a, b, c in items) + '</div>'
TINT = ['#fde3d3', '#e2efe6', '#e9ecf6']
def dest(items):
    return '<div class="dest">' + ''.join(f'<div><span class="ic" style="background:{TINT[i % 3] if i % 2 == 0 else TINT[(i + 1) % 3]}">{ART[a]}</span><span><b>{t}</b><small>{s}</small></span></div>' for i, (a, t, s) in enumerate(items)) + '</div>'
EXPLORE = '<div class="explore">Explore other outings ›</div>'
DT = ['#fef2ea'] * 6   # one tint, like Childcare
def dgrid(items): return '<div class="dgrid">' + ''.join(f'<div><span class="tile" style="display:grid;background:{DT[i]}">{ART[a]}</span><b>{t}</b></div>' for i, (a, t) in enumerate(items)) + '</div>'
def kits(items): return '<div class="kits">' + ''.join(f'<div><span class="ic">{ART[a]}</span><b>{t}</b><small>{d}</small></div>' for a, t, d in items) + '</div>'
def path(items):  # a little timeline: kicker time, title, line. Dec 20 (Yarden): a connecting line, not icons, "so it feels like a timeline"
    return '<ol class="oa-when">' + ''.join(f'<li><i class="k">{k}</i><b>{t}</b><small>{d}</small></li>' for a, k, t, d in items) + '</ol>'
def scene(inner, labs): return '<div class="scene">' + inner + ''.join(f'<span class="lab" style="left:{x}%;top:{y}%">{t}</span>' for t, x, y in labs) + '</div>'
CAFE = ('<svg class="big" viewBox="0 0 340 178" fill="none" stroke="#8a4a2c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'
        '<circle cx="250" cy="70" r="60" fill="#fde3d3" stroke="none" opacity=".7"/><circle cx="90" cy="120" r="44" fill="#fbe6da" stroke="none"/>'
        '<path d="M60 150V96a10 10 0 0 1 10-10h40v64M60 120h50" fill="#fff"/>'
        '<circle cx="150" cy="62" r="16" fill="#fff"/><path d="M122 150c0-40 12-62 28-62s30 18 30 50" fill="#fff"/>'
        '<path d="M148 112c10-6 26-4 32 6" fill="#fff"/><circle cx="168" cy="108" r="9" fill="#f8d8cc"/>'
        '<path d="M196 150V118h104v32M190 118h116" fill="#fff"/><path d="M262 104h22v12a11 11 0 0 1-22 0z" fill="#fff"/><path d="M284 108h5a5 5 0 0 1 0 10h-5"/>'
        '<path d="M226 96v18M220 96h12" /><path d="M30 160h290"/></svg>')

def nx(lab, h, p): return nxt2(lab, h, p)
# Age versions (Dec 16): <!--Aa:lo-hi-->…<!--/A--> shows from month lo up to (not incl.) hi, by birthday age;
# Ac uses the care age (Feeding's, adjusted for babies born early) for food and sitting. The app picks at runtime.
MOCKAGE = float(os.environ.get('MOCKAGE', '6'))
def ag(*vs, by='a'): return ''.join(f'<!--A{by}:{lo}-{hi}-->{h}<!--/A-->' for lo, hi, h in vs)
def agc(*vs): return ag(*vs, by='c')
def agepick(h, m=None):
    m = MOCKAGE if m is None else m
    return re.sub(r'<!--A[ac]:(\d+)-(\d+)-->(.*?)<!--/A-->', lambda x: x.group(3) if int(x.group(1)) <= m < int(x.group(2)) else '', h, flags=re.S)

P = {}
P['main'] = (head()
 + opening(ag((0, 2, 'FIRST OUTINGS'), (2, 6, 'GETTING OUT MORE'), (6, 99, 'ON THE GO')), 'Ready to get out of the house?', 'Even a quick coffee can feel like a little expedition at first.', 'main')
 + card('Where are we headed?', '', dgrid([('cupx', 'Around town'), ('car', 'Road trips'), ('plane', 'Flying'), ('crib', 'Staying away'), ('passport', 'Going abroad'), ('waves', 'Pool or beach')]))
 + card('It’s the little logistics, isn’t it?', 'Get them ready once, then use them again and again.', rows([('kit', 'His everyday diaper bag', 'The bag that’s always ready'), ('bottle', 'Feeding away from home', 'Nursing, pumping and bottles'), ('checklist', 'Trip packing list', 'For a little longer away')]))
 + card('And before you head out…', '', ptiles([  # Dec 20 (Yarden: vary the main page's formats): two photo tiles
   # was rows([('cart', 'Your gear', ag((0, 4, 'Car seat, stroller and carrier'), (4, 6, 'Ready to face out? Check your carrier'), (6, 9, 'Car seat, stroller and carrier'), (9, 12, 'Head near the top? Check his car seat'), (12, 99, 'Still rear-facing after his birthday'))), ('sun', 'Hot and cold days', 'What to wear and bring')]))
 + mint('A little outing counts.', 'Try a short walk or coffee after a feed. You can always head back.', label='GOOD TO KNOW'))

P['town'] = (head()
 + opening('AROUND TOWN', 'Remember just popping out?', 'A coffee, a walk, a change of scenery. Let’s get you there.', 'town')
 + card('Just fed? Now’s a good time.', 'Start close to home. Keep a little bag by the door.', photo('bag-flatlay', [('Diapers', 3, 6), ('Burp cloth', 68, 26), ('Spare outfit', 50, 62), ('Changing pad', 6, 74)])
        + para('Add his next feed on the way out.') + link('His everyday diaper bag'))
 + card('And if he gets hungry?', 'You don’t have to race home for every feed.', link('Feeding away from home'), 'bottle')
 + card('What about when you get there?', '', rows([('cart', 'At the store', agc((0, 6, 'Carrier or stroller. Never a car seat on a cart.'), (6, 99, 'Sitting steadily? The cart’s own seat, buckled. Never a car seat on top.'))), ('cupx', 'At a café', 'Hot drinks and food to the middle of the table.'), ('sun', 'On a walk', 'Stroller or carrier, with shade.')]).replace('<b class="chev">›</b>', ''))
 + card('But babies have their own plans.', '', qas([('car', 'Crying in the car?', 'Pull over first. Then you can both take a minute.'), ('heart', 'Crying in the café?', 'Try a lap outside. Your coffee will still be there.'), ('moon', 'Getting sleepy?', 'Let him nap, then move him somewhere flat as soon as you can.')]))
 + mint('Half a coffee is still a coffee.', 'You got out. It doesn’t have to go perfectly to count.')
 + EXPLORE)

FSEG = ('Nursing', 'Pumping', 'Formula')
P['feed-nursing'] = (head(0, FSEG)
 + opening('FEEDING AWAY · NURSING', 'There’s no need to rush home.', 'Feeding away from your usual chair can feel strange at first.', 'feed')
 + card('One less thing to pack.', 'His milk comes too. Bring a burp cloth and an easy-access top.', '', 'kit')
 + card('A café feed might look like this.', 'You don’t need a special spot.', scene(CAFE, [('A supportive seat', 3, 8), ('Easy-access top', 30, 26), ('Water for you', 66, 40), ('Cover only if you like', 46, 84)])
        + para('From across the table, it can look like you’re just holding him close.'))
 + card('And when he’s hungry…', '', ask([('heart', 'What if people look?'), ('moon', 'Too distracted to nurse?'), ('clock', 'Not his usual feeding time?')])
        + para('You’re allowed to feed him anywhere. Turn toward a quieter spot, and follow his cues.'))
 + mint('One feed out. You’ve done it.', 'Next time, you’ll already know what works for you.')
 + EXPLORE)
P['feed-pumping'] = (head(1, FSEG)
 + opening('FEEDING AWAY · PUMPING', 'There’s no need to race home.', 'His bottle and your pump might not line up. Plan for both.', 'feed')
 + card('Two little kits, one outing.', '', kits([('bottle', 'His feeds', 'Clean bottles, his milk and a spare, in a cooler with ice packs.'), ('pump', 'Your pump', 'Charged pump, clean spare parts, milk containers and a bag.')]))
 + card('Suppose your next pump is at noon.', 'An example of a morning out.', path([('kit', '10:30 am', 'Head out', 'His milk is packed and chilled.'), ('bottle', '11:30 am', 'He’s hungry', 'Give him his bottle when he needs it.'),
        ('pump', '12 pm', 'Your usual pump', 'A private spot or a nursing room.'), ('house', 'After', 'Back to your plans', 'Milk into the cooler, parts put away.')])
        + para('With frozen ice packs, milk keeps up to 24 hours. Then refrigerate, freeze or use it.'))
 + card('Okay, but what if…', '', qas([('house', 'There’s nowhere to pump?', 'A nursing room works. So does your car, safely parked.'), ('heart', 'He needs me mid-pump?', 'Turn it off and pick him up. You can finish after.'), ('drop', 'I can’t wash the parts?', 'Bring a clean set for each pump.')]))
 + gk('No bottle warmer? No problem.', 'Cold milk is fine if he likes it. Toss what’s left 2 hours after a feed.', 'bottle')
 + EXPLORE)
P['feed-formula'] = (head(2, FSEG)
 + opening('FEEDING AWAY · FORMULA', 'His next bottle comes too.', 'A little prep at home, and milk won’t have to plan your outing.', 'feed')
 + card('Pack for one extra feed.', ag((0, 2, 'Under 2 months, ready-to-feed is the safest on the go.'), (2, 99, 'Two ways to bring his next bottle.')), ftiles([('Ready-to-feed', 'Pour into a clean bottle.'), ('Powdered', 'Safe water first, then powder as directed.')]))
 + card('When he’s hungry…', 'Clean hands, a clean bottle, and follow the label.', link('Preparing his formula safely'), 'bottle')
 + card('Once it’s mixed, watch the clock.', '', '<div class="clock"><div><b>2 hrs</b><small>From mixing, at room temp</small></div><div><b>1 hr</b><small>Once a feed starts</small></div></div>'
        + para('Whichever comes first. Then toss what’s left.'))
 + gk('No bottle warmer? No problem.', 'Formula is fine cool or at room temperature if he likes it.', 'bottle')
 + EXPLORE)

P['road'] = (head()
 + opening('ROAD TRIPS', 'Longer than the GPS says.', 'The drive is part of the trip now. Leave a little extra time.', 'road')
 + card('Pick your moment to leave.', 'Feed and change him first. His nap might line up with the drive.', '', 'clock')
 + card('A four-hour drive might look like this.', 'Plan breaks around his feeds, or sooner if he needs one.', drive([
        ('car', 'On the road', 'A nap, perhaps', '9 am'), ('bottle', 'A real break', 'Out of the seat, feed &amp; change', '11 am'),
        ('car', 'Back on the road', 'A little more driving', '11:30 am'), ('house', 'You made it', 'Out of the seat again', '1:30 pm')]))
 + card('Keep the essentials within reach.', 'A feed, diapers, spare clothes and a soft toy. Hard toys can fly in a sudden stop.', link('Trip packing list') + link('Feeding on the go'))
 + hu('And if he cries?', 'Talk or sing. Pull over to do more. Never unbuckle him while moving.', 'heart')
 + card('Still asleep when you arrive?', 'Move him to a firm, flat sleep space. The car seat is for the drive.', '', 'moon')
 + nx('Staying the night?', 'Same baby, different room.', 'Make a new place feel a little like home.') + EXPLORE)

P['fly'] = (head()
 + opening('FLYING', 'His first little flight.', 'It can feel like a lot. Take it one step at a time.', 'fly')
 + ag((0, 2, gk('Flying in the first weeks?', 'Ideally, wait until 2 to 3 months. Sooner? Ask his doctor first.', 'steth')))
 + card('First, where will he sit?', 'Add him to your booking either way.', pair([('ok', 'SAFEST CHOICE', 'seat-own', 'His own seat', 'In a car seat labeled for aircraft.'), ('mid', 'OTHER OPTION', 'seat-lap', 'On your lap', 'Often free under 2, but less safe.')])
        + link('Seats, bassinets &amp; car-seat labels'))
 + card('Pack for a flight that runs late.', 'Extra feeds, diapers and outfits in your carry-on, and a shirt for you.', link('Trip packing list'), 'kit')
 + card('Now for the airport.', 'In the US, milk, formula and ice packs can go through security.', f'<div class="steps3"><div class="s">{ART["bottle"]}<b>Security</b><small>Mention his milk</small></div><span class="ar">›</span><div class="s">{ART["cart"]}<b>At the gate</b><small>Gate-check the stroller</small></div><span class="ar">›</span><div class="s">{ART["plane"]}<b>Board</b><small>Settle in</small></div></div>'
        + link('Milk &amp; baby gear at security'))
 + card('Once you’re in the air…', '', ask([('drop', 'What about his ears?'), ('heart', 'Can he stay in the carrier?'), ('kit', 'Where do I change him?')])
        + para('Nursing or a pacifier helps his ears. Out of the carrier for takeoff and landing.'))
 + mint('He’s allowed to be on that plane.', 'If he cries, comfort him as you can. Most people understand.')
 + nx('Once you land', 'Same baby, different room.', 'A feed, a reset and a safe spot to sleep.') + EXPLORE)

P['away'] = (head()
 + opening('STAYING AWAY', 'Same baby, different room.', 'Staying over somewhere? A little bit of home helps.', 'away')
 + card('First, where will he sleep?', 'Ask before you go, or bring a travel crib.', pair([('no', 'NOT FOR SLEEP', 'hotel-before', 'An adult bed or couch', 'Not even for a quick nap.'), ('ok', 'His own space', 'hotel-after', 'A bare travel crib', 'Only its own mattress and sheet.')]))
 + card('Pack a little bit of home.', 'His usual sleep sack, bedtime book and feeding supplies.', link('Trip packing list'), 'kit')
 + card('When you get there, look around.', '', photo('away-room', [('Bare play yard', 34, 64), ('Bags up high', 60, 6)])
        + elist(['Cords and medicines out of reach', 'Crib away from blinds and heaters', 'Small things off the floor', 'Stairs blocked, if he’s moving']) + para('Keep pets supervised, and share food rules kindly.'))
 + card('Then, bedtime like you usually do.', 'The same little steps. On his back, in his own bare crib.', link('New time zones and sleep'), 'moon')
 + gk('A rough night isn’t starting over.', 'New places can throw sleep off. Your rhythm comes back at home.')
 + EXPLORE)

P['abroad'] = (head()
 + opening('GOING ABROAD', '{S} needs a passport, too.', 'A few extra things to sort. Start early, then enjoy the planning.', 'abroad')
 + card('Passport to plane.', 'A little countdown to take the pressure off.', path([('passport', 'As soon as you can', 'Passport &amp; entry rules', 'And consent papers, if one parent travels.'),
        ('therm', '4–6 weeks before', 'Travel health visit', 'Vaccines and advice for the trip.'), ('kit', 'Before you go', 'The last little logistics', 'Emergency number, a clinic, insurance.'),
        ('plane', 'Departure day', 'You’re on your way', 'Documents and feeding supplies close by.')]))
 + ag((0, 6, gk('Too young for some shots.', 'Measles shots start at 6 months. Ask his doctor about your trip.', 'therm')), (6, 12, gk('Some shots might come early.', 'From 6 months, an early measles shot is advised for travel.', 'therm')), (12, 99, gk('Two measles shots before you go.', 'He needs both doses, 4 weeks apart, before the trip.', 'therm')))
 + card('His usual milk might be hard to find.', 'Using formula? Bring the kind he knows, and a way to keep milk cold.', link('Trip packing list'), 'kit')
 + card('A few things work differently there.', '', rows([('drop', agc((0, 6, 'Water'), (6, 99, 'Water &amp; food')), agc((0, 6, 'Safe water for bottles and washing.'), (6, 99, 'Safe water for bottles. Cooked food or fruit you peel.'))), ('sun', 'Sun &amp; bites', 'Shade, and netting over his crib and stroller.'), ('car', 'Getting around', 'Arrange a car seat ahead of time.'), ('therm', 'If he’s unwell', ag((0, 3, 'Keep feeding. Call a doctor for fewer wet diapers or diarrhea that keeps going.'), (3, 99, 'Keep feeding. Call a doctor for fever, fewer wet diapers or diarrhea that keeps going.')))]).replace('<b class="chev">›</b>', '')
        + link('Advice for where you’re going'))
 + act('If he gets sick, know where to go.', ag((0, 3, 'Under 3 months, any fever: go now. Also for trouble breathing or being hard to wake.'), (3, 99, 'Go now for trouble breathing, being hard to wake, or fever in a malaria area.')))
 + EXPLORE)

P['water'] = (head()
 + opening('POOL OR BEACH', 'Those very first little splashes.', 'His toes in the water, the feel of sand. A short visit is plenty.', 'water')
 + card('Make a little home base.', ag((0, 6, 'Under 6 months, keep him in the shade the whole time.'), (6, 99, 'Go early, before the strongest sun.')), photo('beach-setup', [('Shade', 6, 6), ('Sun hat', 46, 24), ('In your arms', 30, 70)])
        + para('Hot sand can burn little feet. Keep a blanket handy.'))
 + card('Stay within arm’s reach.', 'Hold him the whole time in the water. Floats don’t replace you.', link('What to pack for the water'), 'waves')
 + hu('“I thought you were watching him.”', 'With others around, name who’s watching him. Hand over clearly.', 'heartchat')
 + card('He’ll tell you when he’s had enough.', '', rows([('snow', 'Shivering or blue lips', 'Out, dry him and warm him up.'), ('sun', 'Flushed or fussy', 'Move into the shade and offer milk.'), ('heart', 'Not enjoying it', 'Call it a day.')]).replace('<b class="chev">›</b>', ''))
 + mint('Five minutes might be plenty.', 'A dry outfit, a feed and a nap. His first splash is done.')
 + nx('Going out in the sun?', 'Hot days call for a little care.', 'Keep him comfortable when it heats up.') + EXPLORE)

WSEG = ('Hot days', 'Cold days')
P['hot'] = (head(0, WSEG)
 + opening('HOT AND COLD DAYS', 'Hot days call for a little care.', 'Shade, fewer layers and cooler hours really help.', 'hot')
 + card('First, find the cooler part of the day.', 'Early or late is easier. On very hot days, keep it short or stay in.', '', 'clock')
 + card('A little shade makes a big difference.', 'Keep air moving around him.', pair([('no', 'SKIP THIS', 'shade-before', 'Blanket over stroller', 'Heat builds up underneath.'), ('ok', 'TRY THIS', 'shade-after', 'Canopy, in the shade', 'Air can still move.')]))
 + card('And sunscreen?', ag((0, 6, 'Under 6 months, shade first. If needed, a little on small spots.'), (6, 99, 'From 6 months, SPF 30+. Again every 2 hours and after a swim.')), link('Sun protection by age'), 'sun')
 + card('Check in while you’re out.', '', rows([('bottle', 'More chances to drink', agc((0, 6, 'Extra milk feeds. No water before 6&nbsp;months.'), (6, 99, 'Extra milk feeds, and sips of water with solids.'))), ('car', 'Back in the car', 'Cool it first and feel the buckles.'), ('kit', 'Milk in the heat', 'Keep it chilled, not in a hot car.')]).replace('<b class="chev">›</b>', ''))
 + act('Hot and hard to wake?', 'Call 911 and move him somewhere cool. Call his doctor for sunburn or fewer wet diapers.')
 + EXPLORE)
P['cold'] = (head(1, WSEG)
 + opening('HOT AND COLD DAYS', 'Cold days need a little extra.', 'A brisk walk is lovely. Keep him warm, but not too bundled up.', 'cold')
 + card('Bundle up for the walk.', 'One more layer than you, plus a hat. Keep his face uncovered.', cnote('heart', 'In a carrier, your coat can go over you both.'), 'shirt')
 + card('Puffy coat off in the car.', 'Warm the car first. Puffy layers squash in a crash.', pair([('no', 'SKIP THIS', 'cold-before', 'Puffy coat', 'Too much space underneath.'), ('ok', 'TRY THIS', 'cold-after', 'Blanket on top', 'Over snug, buckled straps.')]))
 + card('Cold little hands?', 'Feel his chest instead. If it’s warm, cold hands alone are fine.', '', 'heart')
 + card('Once you’re somewhere warm…', 'Take off his hat and extra layers so he doesn’t overheat.', '', 'house')
 + act('Cold and hard to wake?', 'Call 911. Call his doctor for pale, gray or blistered skin after the cold.')
 + EXPLORE)

THEME = os.environ.get('THEME', 'peach')
# Calm peach (Dec 16 pm): one guide color + white, red only for When to act — the Childcare/Health recipe.
CALM = {'#e2efe6': '#fde3d3', '#2f6a52': '#8a4a2c', '#e7effc': '#e9ecf6', '#3d5f8f': '#8a4a2c', '#fff3dc': '#f6ebe4', '#fdeef2': '#fef2ea', '#e0f1f5': '#fef2ea'}
CALMCSS = '.card.hu{background:#fde3d3!important;border:0!important}.card.hu .eyebrow{color:#8a4a2c!important}.card.hu .spot svg path,.card.hu .spot svg circle,.card.hu .spot svg rect{stroke:#8a4a2c!important}.clock div:last-child{background:#fef2ea!important}'
TEAL = {'#8a4a2c': '#1f6a60', '#fde3d3': '#d4eeea', '#fde8db': '#dcf1ed', '#f8d3bf': '#bfe3dc', '#f6cdb6': '#b6dfd7', '#e8b096': '#8cc9bd', '#b07a5c': '#5d9a90',
        '#8f6a55': '#4f7a73', '#d7a58a': '#93c4ba', '#5c3f30': '#24453f', '#c98a68': '#5fa79a', '#fef2ea': '#eef8f6', '#f7c9ae': '#bfe6de', '#fbdccb': '#d6efea',
        '#f2b998': '#a9dbd1', '#fff8f3': '#f6fcfb', '#f0c8b2': '#b7ddd5', '#f3d2c0': '#c8e7e0', '#f6c39e': '#a8d8cf', '#f6ebe4': '#e6f2f0', '#9a5636': '#2a7a6f',
        '#e2efe6': '#e7effc', '#2f6a52': '#3d5f8f', '#f8d8cc': '#f8d8cc'}
def theme(h):
    if THEME == 'peach':
        for a_, b_ in CALM.items(): h = re.sub(a_, b_, h, flags=re.I)
        return h.replace('</style>', CALMCSS + '</style>') if '</style>' in h else h
    if THEME != 'teal': return h
    for a_, b_ in TEAL.items(): h = re.sub(a_, b_, h, flags=re.I)
    return h
ORDER = list(P)
for k in ORDER:
    html = (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ahead · Outings · {k}</title>'
            f'<style>{theme(CSSO + (CALMCSS if THEME == "peach" else ""))}</style></head><body><main class="phone">' + theme(orec(g['recolor'](agepick(P[k])))) + '</main></body></html>')
    open(f'{OUT}/{k}{"-teal" if THEME == "teal" else ""}{"" if MOCKAGE == 6 else "-m" + str(int(MOCKAGE))}.html', 'w').write(html)
    open(f'{OUT}/{k}.raw.html', 'w').write(theme(orec(g['recolor'](P[k])))) if THEME == 'peach' and MOCKAGE == 6 else None
print('built', ORDER)
