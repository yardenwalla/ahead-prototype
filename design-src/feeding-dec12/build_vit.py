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
    return ('<div class="t2hero vdtop"><div class="vdrow"><div class="vdtx"><small>For Leo</small><em>400 IU</em>'
            f'<b>{sub}</b></div><img class="vdph" src="{B}vd-hero.jpg"></div>'
            '<div class="vdamt"><p>How much is 400 IU?</p><div class="vdch"><div><b>1 drop</b><span>Some brands</span></div>'
            '<div><b>½ or 1 mL</b><span>Other brands</span></div></div></div>'
            f'<p class="vdkeep">{keep}</p></div>')

def ways(tiles, foot, title='Getting those drops in.', sub='', extra=''):
    t = ''.join(f'<div class="vdway"><img src="{B}{img}"><b>{n}</b><span>{line}</span></div>' for img, n, line in tiles)
    return card(title, f'<div class="t2two">{t}</div>{extra}' + (f'<p class="t2note">{foot}</p>' if foot else ''), sub=sub)

NIPPLE = ('vd-nipple.jpg', 'On your nipple', 'For drops made for this, right before he latches.')
MILK = ('vd-milk.jpg', 'In a little milk', 'About 1 oz in its own bottle, before his feed.')
FORM = ('vd-milk.jpg', 'In a little formula', 'About 1 oz in its own bottle, before his feed.')
CHEEK = ('vd-cheek.jpg', 'Inside his cheek', 'Slowly, a little at a time.')

I.update({'pin': '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
          'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
          'redo': '<path d="M5 12a7 7 0 1 0 2.1-5"/><path d="M5 4.5V8h3.5"/>',
          'cal': '<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>'})
def trick(tiles, title='One less thing to remember.'):
    t = ''.join(f'<div><span class="ib" style="background:{TINT[n]}"><svg viewBox="0 0 24 24">{I[k]}</svg></span><b>{a}</b><span>{b}</span></div>' for n, k, a, b in tiles)
    return f'<div class="tr"><small>A LITTLE TRICK</small><h2>{title}</h2><div class="tg">{t}</div></div>'
TRICK_D = trick([(3, 'pin', 'Same spot', 'Where you feed him.'), (2, 'sun', 'Same time', 'His first morning feed.'), (1, 'redo', 'Forgot one?', 'Skip it. Next one as usual.')])
TRICK_I = trick([(2, 'sun', 'Vitamin D', 'With his first morning feed.'), (3, 'cal', 'Iron', 'When his doctor says.'), (1, 'redo', 'Forgot one?', 'Skip it. Next one as usual.')], 'Make it part of your day.')

def vitd(kind):  # n: nursing, p: breast milk by bottle, f: formula
    if kind == 'f':
        lead, sub = 'Formula has some vitamin D, but not enough until he drinks about 32 oz a day.', 'Every day, for now.'
        tiles = [CHEEK, FORM]
    else:
        lead, sub = 'Your milk has almost everything he needs. Vitamin D just needs a little help.', 'Every day, starting now.'
        tiles = [CHEEK, MILK]
    return (head('Tiny drops, big job.', lead)
            + top(sub, 'Once he’s regularly drinking 32 oz of formula a day, his formula has it covered.' if kind == 'f' else 'Helps his bones grow strong. Keep it up through his first birthday.')
            + ways(tiles, 'Follow the directions on your bottle.')
            + TRICK_D)

def battery(level, label):
    h = 30 * level
    return (f'<div class="vbat"><svg viewBox="0 0 30 46"><rect x="10" y="1" width="10" height="5" rx="2" fill="#d9bccb"/>'
            f'<rect x="2" y="5" width="26" height="40" rx="7" fill="#fff" stroke="#d9bccb" stroke-width="2"/>'
            f'<rect x="6" y="{41 - h:.1f}" width="18" height="{h:.1f}" rx="4" fill="#b9839c"/></svg><b>{label}</b></div>')
ARROW = ''

def foryou(rows):
    t = ''.join(f'<div class="vdft"><span class="vdl">{l}</span><small>{k}</small><b>{t}</b><em class="vdw">{w}</em><span class="vds">{x}</span></div>' for l, k, t, w, x in rows)
    return f'<div class="t2hero vdfor"><p class="vdk">For Leo</p><div class="t2two">{t}</div></div>'

def vdi(kind):  # b: breast milk, c: breast milk + formula, f: formula
    D = ('D', 'Vitamin D', '400 IU daily', 'For strong bones.', 'Through his first birthday.' if kind == 'b' else 'Until he drinks 32 oz a day.')
    if kind == 'f':
        lead = 'His formula already covers iron. Vitamin D drops fill the one gap.'
        Fe = ('Fe', 'Iron', 'Covered', 'For his growing brain.', 'Iron-fortified formula has plenty.')
    elif kind == 'c':
        lead = 'Around four months, it’s time to ask about a little iron, too.'
        Fe = ('Fe', 'Iron', 'Ask about drops', 'For his growing brain.', 'If most feeds are breast milk.')
    else:
        lead = 'Remember those vitamin D drops? Around four months, it’s time to ask about a little iron, too.'
        Fe = ('Fe', 'Iron', 'Ask about drops', 'For his growing brain.', 'His dose depends on his weight.')
    why = ('<div class="t2card"><h2>Why iron all of a sudden?</h2><p class="t2sub">He was born with a little iron saved up for later. All that growing is starting to use it up.</p><div class="vbats">'
           + battery(1, 'At birth') + battery(.55, '2 months') + battery(.15, '4–6 months') + '</div>'
           '<div class="t2rows t2gap"><div class="t2r">' + ico('heart', TINT[3]) + '<div><b>Eventually, food takes over.</b><span>Once he’s eating enough iron-rich foods, ask his pediatrician when to stop.</span></div></div></div></div>')
    body = head('A little extra for all that growing.', lead, 'Vitamin D & iron') + foryou([D, Fe])
    if kind != 'f':
        body += why
        body += ('<div class="t2warm"><small>A little heads up</small><h2>His poop might look darker.</h2>'
                 '<p class="vdwl">Iron can make his poop darker or firmer.</p></div>')
        body += ways([CHEEK, MILK], '', extra='<div class="t2rows t2gap"><div class="t2r">' + ico('drop', TINT[2])
                     + '<div><b>Iron can be a tougher sell.</b><span>It absorbs best between feeds. If he refuses, a little milk works too.</span></div></div></div>')
        body += TRICK_I
        body += '<p class="vdnote">Born early? Follow his care team’s iron plan. Keep all supplements out of reach.</p>'
    else:
        body += ways([CHEEK, FORM], 'Follow the directions on your bottle.', title='Getting his vitamin D in.')
        body += TRICK_D
    return body

CSS3 = CSS2.replace('</style>', '''
.vdtop .vdrow{display:flex;gap:14px;align-items:stretch}.vdtx{flex:1;display:flex;flex-direction:column;justify-content:center}
.vdtop small,.vdk{display:block;font-size:11.5px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:#9b4766;margin:0}
.vdtop em{display:block;font-style:normal;font-size:44px;font-weight:800;letter-spacing:-1.2px;color:#2f2430;line-height:1;margin:6px 0 8px}
.vdtop .vdtx b{display:block;font-size:16px;color:#4a3a44;line-height:1.3}
.vdph{width:112px;height:132px;object-fit:cover;border-radius:18px;flex:none}
.vdamt{background:#fff;border-radius:16px;padding:12px;margin-top:14px}.vdamt p{margin:0 2px 10px;font-size:14px;font-weight:600;color:#2f2430}
.vdch{display:grid;grid-template-columns:1fr 1fr;gap:8px}.vdch div{background:#f8f2f4;border-radius:12px;padding:10px 8px;text-align:center}
.vdch b{display:block;font-size:17px;font-weight:700;color:#8f2f5a}.vdch span{display:block;font-size:13px;color:#6d6570;margin-top:1px}
.vdkeep{margin:14px 2px 0;font-size:14.5px;color:#5d5560;line-height:1.45}
.vdway img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px;margin-bottom:10px}
.vdway b{display:block;font-size:15.5px;color:#2f2430}.vdway span{display:block;font-size:14px;color:#6d6570;margin-top:2px;line-height:1.4}
.vdtrick{display:block}.vdtr{display:flex;gap:12px;align-items:center}.vdtr b{display:block;font-size:15.5px;color:#2f2430}.vdtr span{display:block;font-size:14px;color:#5d5560;margin-top:2px;line-height:1.4}
.vdforgot{margin-top:12px;padding-top:12px;border-top:1px solid rgba(154,116,51,.2)}.vdforgot b{display:block;font-size:15px;color:#2f2430}.vdforgot span{display:block;font-size:14px;color:#5d5560;margin-top:2px;line-height:1.4}
.vdfor .t2two{margin-top:12px}.vdft{background:#fff;border-radius:16px;padding:14px 10px}
.vdl{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#f3e2ea;color:#8f2f5a;font-size:15px;font-weight:800;margin-bottom:10px}
.vdft small{display:block;font-size:13px;color:#7d6a72}.vdft b{display:block;font-size:16.5px;font-weight:700;color:#2f2430;margin-top:1px}
.t2card h2+.t2two{margin-top:12px}.t2warm .vdwl{font-size:15px;color:#5d5560;margin:2px 0 0;line-height:1.4}.vdft .vdw{display:block;font-style:normal;font-size:13px;letter-spacing:-.1px;font-weight:600;color:#8f4a68;margin-top:2px}.vdft .vds{display:block;font-size:13.5px;color:#6d6570;margin-top:4px;line-height:1.35}
.vbats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
.vbat{background:#f8f2f4;border-radius:16px;padding:12px 6px 10px;text-align:center}.vbat svg{width:30px;height:46px;display:block;margin:0 auto 8px}
.vbat b{display:block;font-size:14px;font-weight:700;color:#2f2430}
.tr{background:#fff6e2;border-radius:20px;padding:14px 10px 14px;margin-top:14px}.tr small{font-size:11px;font-weight:800;letter-spacing:.8px;color:#9a6a1e;margin-left:4px}
.tr h2{font-size:19px;line-height:1.22;letter-spacing:-.3px;color:#2f2430;margin:4px 4px 12px}.tg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}
.tg div{background:#fff;border-radius:14px;padding:14px 4px 14px;text-align:center}.tg b{display:block;font-size:14.5px;font-weight:700;color:#2f2430;line-height:1.25}
.tg>div>span:not(.ib){display:block;font-size:13.5px;color:#7d6a72;margin-top:4px;line-height:1.3}
.ib{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;margin:0 auto 8px}.ib svg{width:19px;height:19px;fill:none;stroke:#8f4a68;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.vdnote{font-size:13.5px;color:#6d6570;margin:14px 4px 0;line-height:1.45}
</style>''')

def page(name, body):
    import build_worry
    build_worry.CSS2 = CSS3
    _page(name, body)

if __name__ == '__main__':
    for k in 'npf': page(f'vd3_{k}.html', vitd(k))
    for k in 'bcf': page(f'vdi3_{k}.html', vdi(k))
