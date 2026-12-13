# Dec 12 (Yarden's mocks): Vitamin D (newborn) and Vitamin D & iron (from about 3½ months), in the worry-page pieces.
# Writes vd3_{n,p,f}.html and vdi3_{b,c,f}.html into design-src/feeding-dec5.
# Sources: AAP (400 IU vitamin D a day from the first few days for breastfed and partly breastfed babies, and for formula-fed
# babies until about 32 oz/1 L a day; iron 1 mg/kg/day from 4 months for breastfed babies until iron-rich foods; formula
# babies get enough iron from iron-fortified formula). Missed dose: don't double (product labels). Iron out of reach (FDA).
from build_worry import S, HEAD, CSS2, card, ico, TINT, CH, I, page as _page
B = 'assets/feeding_new/'
I.update({'bulb': '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.2 1 2V16h5v-.1c0-.8.4-1.6 1-2A6 6 0 0 0 12 3z"/>',
          'lock': '<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'})

def head(h1, lead, k='Vitamin D'): return f'<div class="k">{k}</div><h1>{h1}</h1><p class="lead">{lead}</p>'

def bottle(letter, big=False):
    w = 'vb big' if big else 'vb'
    return (f'<svg class="{w}" viewBox="0 0 48 64"><rect x="15" y="2" width="18" height="9" rx="3" fill="#b9839c"/><rect x="12" y="10" width="24" height="7" rx="2" fill="#d4a9bd"/>'
            '<rect x="7" y="16" width="34" height="46" rx="9" fill="#e9c9d6"/><rect x="12" y="29" width="24" height="20" rx="3" fill="#fff"/>'
            f'<text x="24" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#8f2f5a" font-family="Figtree,system-ui">{letter}</text></svg>')
DROPPER = ('<svg class="vt" viewBox="0 0 60 70"><path d="M14 4h32l-8 14H22z" fill="#c9a6b6"/><rect x="24" y="18" width="12" height="9" rx="2" fill="#e0c7d2"/>'
           '<path d="M30 33c6 9 10 14 10 20a10 10 0 0 1-20 0c0-6 4-11 10-20z" fill="#e3b862"/></svg>')
SYRINGE = ('<svg class="vt" viewBox="0 0 60 70"><rect x="20" y="2" width="20" height="14" rx="7" fill="#c9a6b6"/><rect x="23" y="16" width="14" height="44" rx="5" fill="#fff" stroke="#d9bccb" stroke-width="2"/>'
           '<rect x="26" y="40" width="8" height="16" rx="2" fill="#e3b862"/><path d="M37 30h-5M37 37h-5M37 44h-5" stroke="#d9bccb" stroke-width="1.6"/></svg>')

def top(sub, keep):
    return ('<div class="t2hero vdtop"><div class="vdrow"><div><small>For Leo</small><em>400 IU</em>'
            f'<b>{sub}</b><span>Helps his little bones grow strong.</span></div>{bottle("D", True)}</div>'
            f'<p class="vdkeep">{keep}</p></div>')

AMOUNT = card('400 IU isn’t always one drop.',
              '<div class="t2two">'
              f'<div class="vdtile">{DROPPER}<b>1 drop</b><span>Some brands</span></div>'
              f'<div class="vdtile">{SYRINGE}<b>½ or 1 mL</b><span>Other brands</span></div></div>'
              '<p class="t2s2">Check your bottle for what makes 400 IU, and use the dropper it comes with.</p>')

def ways(tiles, foot, title='Getting those drops in.', sub='Depending on the brand, there are a few ways to give them.'):
    t = ''.join(f'<div class="t2tile ph"><img src="{B}{img}"><b>{n}</b><span>{line}</span></div>' for img, n, line in tiles)
    return card(title, f'<div class="t2two">{t}</div><p class="t2note">{foot}</p>', sub=sub)

NIPPLE = ('vd-nipple.jpg', 'On your nipple', 'For drops made for this, right before he latches.')
MILK = ('vd-milk.jpg', 'In a little milk', 'About 1 oz in its own bottle, before his feed.')
FORM = ('vd-milk.jpg', 'In a little formula', 'About 1 oz in its own bottle, before his feed.')
CHEEK = ('vd-cheek.jpg', 'Inside his cheek', 'Slowly, a little at a time.')

def trick(line, forgot):
    return (f'<div class="t2safe vdtrick"><div class="vdtr">{ico("bulb", "#fff")}<div><b>One less thing to remember.</b><span>{line}</span></div></div>'
            f'<div class="vdforgot"><b>Forgot yesterday?</b><span>{forgot}</span></div></div>')

def vitd(kind):  # n: nursing, p: breast milk by bottle, f: formula
    if kind == 'f':
        lead, sub = 'Formula has some vitamin D, but not enough until he drinks about 32 oz a day.', 'Every day, until he drinks about 32 oz of formula a day.'
        tiles = [CHEEK, FORM]
    else:
        lead, sub = 'Your milk has almost everything he needs. Vitamin D just needs a little help.', 'Every day, from his first days.'
        tiles = [NIPPLE, MILK] if kind == 'n' else [CHEEK, MILK]
    return (head('Tiny drops, big job.', lead)
            + top(sub, 'Keep it up through his first birthday. Then ask his pediatrician what he needs.')
            + AMOUNT + ways(tiles, 'Or slowly, inside his cheek. Follow the directions on your bottle.' if kind == 'n' else 'Follow the directions on your bottle.')
            + trick('Keep the drops where you feed him, and give them at his first morning feed.', 'It happens! Just carry on today. No need to give him double.'))

def battery(level, label):
    h = 56 * level
    return (f'<div class="vbat"><svg viewBox="0 0 70 84"><rect x="25" y="2" width="20" height="8" rx="3" fill="#c9a6b6"/>'
            f'<rect x="5" y="9" width="60" height="72" rx="14" fill="#fff" stroke="#c9a6b6" stroke-width="3.5"/>'
            f'<rect x="12" y="{74 - h:.1f}" width="46" height="{h:.1f}" rx="8" fill="#b9839c"/></svg><b>{label}</b></div>')
ARROW = '<svg class="vba" viewBox="0 0 24 14"><path d="M2 7h18M15 2l5 5-5 5"/></svg>'

def foryou(rows):
    r = '<hr>'.join(f'<div class="t2r vdr"><span class="vdi">{bottle(l)}</span><div><small>{k}</small><b>{t}</b><span>{s}</span></div></div>' for l, k, t, s in rows)
    return f'<div class="t2card"><p class="vdk">For Leo</p><div class="t2rows">{r}</div></div>'

def vdi(kind):  # b: breast milk, c: breast milk + formula, f: formula
    D = ('D', 'Vitamin D · Strong bones', '400 IU daily', 'Keep giving his drops through his first birthday.' if kind == 'b' else 'Until he drinks about 32 oz of formula a day.')
    if kind == 'f':
        lead = 'His formula already covers iron. Vitamin D drops fill the one gap.'
        Fe = ('Fe', 'Iron · Brain development', 'Covered by his formula', 'Iron-fortified formula has plenty, even in smaller amounts.')
    elif kind == 'c':
        lead = 'Around four months, it’s time to ask about a little iron, too.'
        Fe = ('Fe', 'Iron · Brain development', 'Ask about iron drops', 'Often needed if most of his feeds are breast milk. His dose depends on his weight.')
    else:
        lead = 'Remember those vitamin D drops? Around four months, it’s time to ask about a little iron, too.'
        Fe = ('Fe', 'Iron · Brain development', 'Ask about iron drops', 'Unlike vitamin D, his dose depends on his weight. Ask his pediatrician how much.')
    why = ('<div class="t2hero"><h2>Why iron all of a sudden?</h2><div class="vbats">'
           + battery(1, 'At birth') + ARROW + battery(.55, '2 months') + ARROW + battery(.18, '4–6 months') + '</div>'
           '<p class="t2foot">He was born with a little iron saved up. As he grows, it starts running low.</p>'
           '<div class="t2why"><b>Eventually, food can take over.</b><span>Once he eats enough iron-rich foods, his pediatrician will say when to stop the drops.</span></div></div>')
    body = head('A little extra for all that growing.', lead, 'Vitamin D & iron') + foryou([D, Fe])
    if kind != 'f':
        body += why + ways([CHEEK, MILK], 'Use each bottle’s own dropper. Ask your pharmacist before mixing iron into milk.')
        body += ('<div class="t2warm"><small>A little heads up</small><h2>His poop might look darker.</h2>'
                 '<p class="t2foot2">Iron can do that, and sometimes makes poop harder. If he seems uncomfortable, ask his pediatrician before changing the dose.</p></div>')
        body += trick('Vitamin D at the first morning feed. Iron when his pediatrician says.', 'It happens! Don’t double up to make up for it.')
        body += '<p class="vdnote">Born early? He may need iron sooner or in a different amount. Follow his care team’s plan. Keep all supplements safely out of reach.</p>'
    else:
        body += ways([CHEEK, FORM], 'Follow the directions on your bottle.', title='Getting his vitamin D in.')
        body += trick('Keep the drops where you feed him, and give them at his first morning feed.', 'It happens! Just carry on today. No need to give him double.')
    return body

CSS3 = CSS2.replace('</style>', '''
.vdtop .vdrow{display:flex;gap:12px;align-items:center}.vdtop .vdrow>div{flex:1}
.vdtop small{display:block;font-size:11.5px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:#9b4766}
.vdtop em{display:block;font-style:normal;font-size:40px;font-weight:800;letter-spacing:-1px;color:#2f2430;line-height:1.05;margin:4px 0 6px}
.vdtop b{display:block;font-size:16px;color:#4a3a44;line-height:1.3}.vdtop .vdrow span{display:block;font-size:14.5px;color:#6d6570;margin-top:4px;line-height:1.4}
.vb{width:48px;height:64px;flex:none}.vb.big{width:78px;height:104px}
.vdkeep{margin:14px 2px 0;padding-top:12px;border-top:1px solid rgba(143,47,90,.14);font-size:14.5px;color:#5d5560;line-height:1.45}
.vdtile{background:#f8f2f4;border-radius:16px;padding:14px 8px 12px;text-align:center}.vt{width:56px;height:64px;display:block;margin:0 auto 8px}
.vdtile b{display:block;font-size:18px;font-weight:700;color:#2f2430}.vdtile span{display:block;font-size:13.5px;color:#6d6570;margin-top:2px}
.vdtrick{display:block}.vdtr{display:flex;gap:12px;align-items:center}.vdtr b{display:block;font-size:15.5px;color:#2f2430}.vdtr span{display:block;font-size:14px;color:#5d5560;margin-top:2px;line-height:1.4}
.vdforgot{margin-top:12px;padding-top:12px;border-top:1px solid rgba(154,116,51,.2)}.vdforgot b{display:block;font-size:15px;color:#2f2430}.vdforgot span{display:block;font-size:14px;color:#5d5560;margin-top:2px;line-height:1.4}
.vdk{font-size:11.5px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:#9b4766;margin:0 0 4px}
.vdr{align-items:center}.vdi{width:52px;height:52px;border-radius:14px;background:#f8eef2;display:grid;place-items:center;flex:none}.vdi .vb{width:30px;height:40px}
.vdr small{display:block;font-size:12.5px;color:#7d6a72}.vdr b{font-size:17px!important}
.vbats{display:grid;grid-template-columns:1fr 22px 1fr 22px 1fr;align-items:center;gap:4px;margin-top:10px}
.vbat{text-align:center}.vbat svg{width:58px;height:70px;display:block;margin:0 auto 6px}.vbat b{display:block;font-size:14px;font-weight:700;color:#6d4a5c}
.vba{width:22px;height:14px;fill:none;stroke:#b9839c;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;margin-bottom:22px}
.vdnote{font-size:13.5px;color:#6d6570;margin:14px 4px 0;line-height:1.45}
</style>''')

def page(name, body):
    import build_worry
    build_worry.CSS2 = CSS3
    _page(name, body)

if __name__ == '__main__':
    for k in 'npf': page(f'vd3_{k}.html', vitd(k))
    for k in 'bcf': page(f'vdi3_{k}.html', vdi(k))
