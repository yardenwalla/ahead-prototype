# Feeding · Milk feeds · night pages v7 (Dec 11), Yarden's draft: "more milk by day, less by night".
# One page per family: nursing, bottle (formula), exclusively pumping. Same flow on each:
# top card (the pattern) -> "Let's start with the daytime." -> tonight (trick) -> why he may still wake (good to know).
from build_day import CSS, rows, IC
from build_night4 import CSS4, P
from build_night5 import CSS5, blk
IC.setdefault('sun', '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>')
IC['eye'] = '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'
IC['btl'] = '<path d="M10 2h4v3l2 3v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l2-3z"/><path d="M8 12h8"/>'
IC['clk'] = '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
IC['moon'] = '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'
IC['steady'] = '<path d="M4 17l4-4 3 3 5-6 4 4"/><path d="M4 20h16"/>'
IC['stretch'] = '<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>'
IC['drop'] = '<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>'
SUN = '<svg viewBox="0 0 24 24">' + IC['sun'] + '</svg>'
MOON = '<svg viewBox="0 0 24 24">' + IC['moon'] + '</svg>'
CSS7 = '''<style>
.nv .tt{font-size:17px;font-weight:800;letter-spacing:-.2px;color:#fff;padding:2px 2px 0}
.dn{display:grid;grid-template-columns:1fr 58px 1fr;align-items:center;margin-top:14px}
.dn .tl3{background:rgba(255,255,255,.08);border-radius:16px;padding:12px 8px;text-align:center}
.dn .tl3 svg{width:24px;height:24px;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.dn .d svg{stroke:#f4d27a}.dn .n svg{stroke:#f2b5cf}
.dn small{display:block;font-size:12px;font-weight:700;margin-top:4px}.dn .d small{color:#f4d27a}.dn .n small{color:#f2b5cf}
.dn b{display:block;font-size:16px;color:#fff;margin-top:2px}.dn span{display:block;font-size:12.5px;color:#c9cade;margin-top:2px;line-height:1.3}
.dn .ar{text-align:center;color:#c9cade;font-size:11.5px;line-height:1.25}.dn .ar svg{width:40px;height:22px;fill:none;stroke:#f2b5cf;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block;margin:0 auto}
.sp{display:grid;grid-template-columns:70px 1fr 1fr;gap:8px;align-items:center;margin-top:12px}
.sp em{font-style:normal;font-size:12.5px;font-weight:700;color:#fff;line-height:1.25}
.sp .bx{background:rgba(255,255,255,.08);border-radius:12px;padding:7px 8px 9px}
.sp .bx small{display:flex;gap:4px;align-items:center;font-size:11px;font-weight:700;color:#c9cade}.sp .bx small svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2}
.sp .bx.d small{color:#f4d27a}
.sp .dots{display:flex;gap:5px;margin-top:6px}.sp .dots i{width:11px;height:11px;border-radius:50%;background:#f4d27a}.sp .bx.n .dots i{background:#f2b5cf}
.nv .cap{padding:14px 2px 0}.nv .cap span{color:#c9cade}
.nv.pd{padding:16px}
.gk2{background:#e9effb;border-radius:20px;padding:14px 16px;margin-top:14px}.gk2 small{font-size:11px;font-weight:800;letter-spacing:.8px;color:#3d5f9e}
.gk2 b{display:block;font-size:17px;margin-top:4px}.gk2 span{display:block;font-size:14px;color:#55607a;margin-top:2px;line-height:1.4}
</style>'''
def head(lead):
    return ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + CSS4 + CSS5 + CSS7 + '</head><body><section id="P">'
      '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
      '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 9 weeks</small></div><span></span></div>'
      f'<div class="k">FEEDING AT NIGHT</div><h1>Still on the night shift?</h1><p class="lead">{lead}</p>')
TAIL = '<p class="nf">Examples, not schedules. Follow his cues.</p></section></body></html>'
card = lambda h, r, sub='': f'<div class="c5"><h2>{h}</h2>' + (f'<p class="sub">{sub}</p>' if sub else '') + rows(r) + '</div>'
trick = lambda b, s: f'<div class="tr"><small>A LITTLE TRICK</small><b>{b}</b><span>{s}</span></div>'
gk = lambda b, s: f'<div class="gk2"><small>GOOD TO KNOW</small><b>{b}</b><span>{s}</span></div>'
WAKE = gk('Not every wake is hunger.', 'His sleep matures around 4 months, so he may wake between cycles, even when he’s full.')
ARROWS = '<svg viewBox="0 0 40 22"><path d="M4 8c8-7 24-7 32 0M31 3l5 5-6 2M36 14c-8 7-24 7-32 0M9 19l-5-5 6-2"/></svg>'

def nursing():
    top = ('<div class="nv pd"><div class="tt">Little appetite by day. Bigger appetite by night.</div>'
      '<div class="dn"><div class="tl3 d">' + SUN + '<small>During the day</small><b>Shorter feeds</b><span>Busy and distracted</span></div>'
      '<div class="ar">' + ARROWS + 'and around it goes</div>'
      '<div class="tl3 n">' + MOON + '<small>At night</small><b>More milk</b><span>Catching up</span></div></div>'
      '<div class="cap"><span>Around 4 months, lots of babies get too busy to nurse much by day, then catch up at night.</span></div></div>')
    return (head('Wouldn’t it be nice if he nursed more during the day, instead of making up for it at night?') + top
      + card('Let’s start with the daytime.', [
          ('moon', 'Feed before naps.', 'Sleepy babies are less distracted, so nap time is great for a full feed.'),
          ('eye', 'Find a quiet spot.', 'A calm, dim room helps him focus.'),
          ('clk', 'Try again a little later.', 'If he pulls away, offer again in a little while.')])
      + trick('Try a dream feed.', 'Nurse him once more as you head to bed. It may buy you a longer first stretch.')
      + WAKE + TAIL)

def bottle():
    dots = lambda n: '<div class="dots">' + '<i></i>' * n + '</div>'
    row = lambda lab, d, n: (f'<em>{lab}</em><div class="bx d"><small>' + SUN + f'Daytime</small>{dots(d)}</div>'
                             f'<div class="bx n"><small>' + MOON + f'Overnight</small>{dots(n)}</div>')
    top = ('<div class="nv pd"><div class="tt">More by day, less by night.</div>'
      '<div class="sp">' + row('These early weeks', 5, 4) + row('As he grows', 5, 2) + '</div>'
      '<div class="cap"><span>Example patterns, not bottle targets.</span></div></div>')
    return (head('Can more of his milk move into the daytime, so you can both get more sleep?') + top
      + card('Let’s start with the daytime.', [
          ('sun', 'Offer milk when he’s hungry.', 'Give him plenty of chances to drink by day.'),
          ('btl', 'Still hungry after a bottle?', 'Offer a little more, but let him decide.'),
          ('eye', 'Keep it low-key.', 'A calmer spot can help him focus on eating.')])
      + trick('Try a dream feed.', 'Offer one last bottle as you head to bed. It may buy you a longer first stretch.')
      + WAKE + TAIL)

def pumping():
    top = ('<div class="nv"><div class="kk">ONE NIGHT</div>'
      '<div class="hy"><em>Him</em><div class="tk">' + blk(20.15, 24.75, '', 'Asleep · 5 hrs') + f'<u style="left:{P(25):.1f}%"></u>' + blk(25.3, 29.85, '', 'Asleep') + '</div>'
      '<em>You</em><div class="tk">' + blk(21.8, 23.4, 'pm', 'Pump') + blk(26.6, 28.2, 'pm', 'Pump') + '</div></div>'
      '<div class="ax"><span>8 pm</span><span>1 am</span><span>6 am</span></div>'
      '<div class="cap"><b>He’s asleep. Why aren’t you?</b><span>His sleep can stretch out before your supply is ready for longer gaps.</span></div></div>')
    return (head('He’s sleeping longer, but you’re still setting an alarm. Let’s get you more sleep, too.') + top
      + card('Shift more milk to the daytime, too.', [
          ('sun', 'Offer feeds often during the day.', 'Plenty of daytime milk can help him go longer at night.'),
          ('eye', 'Help him focus.', 'A calm, low-distraction spot can help him drink well.')])
      + card('So when can I drop a night pump?', [
          ('steady', 'Steady supply first.', 'Your daily total holds up from day to day.'),
          ('stretch', 'Stretch one gap at a time.', 'Move it a little later every few nights.'),
          ('sun', 'Make up for it by day.', 'You may need the same number of pumps, just spaced differently.'),
          ('drop', 'Too full? Pump for comfort.', 'Just enough to take the edge off.')], sub='Once your supply is steady, often at 3–4 months.')
      + trick('Make the most of his first stretch.', 'Feed him, then pump, right before you go to bed. Keep spare parts and a cooler nearby.')
      + TAIL)

if __name__ == '__main__':
    for n, f in [('nurse', nursing), ('bottle', bottle), ('pump', pumping)]:
        open(f'night7_{n}.html', 'w').write(f())
    print('ok')
