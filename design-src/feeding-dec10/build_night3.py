# Feeding · night page, combined (Dec 10): live navy night card + Yarden's early-vs-now story + live wake rows.
from build_day import CSS, rows
from build_night2 import CSS2, P, AX, SVG
CSS3 = '''<style>
.nv{background:#363852;border-radius:24px;margin-top:16px;padding:16px 16px 16px;color:#fff;position:relative;overflow:hidden}
.nv .mn{width:18px;height:18px;flex:none}.nv .kh{display:flex;justify-content:space-between;align-items:center}
.nv .kk{font-size:11px;font-weight:800;letter-spacing:.8px;color:#c9b8e6}
.nv .dr .lb{color:#fff}.nv .dr .lb span{color:#f2b5cf}
.nv .tk{background:rgba(255,255,255,.1)}
.nv .tk u{background:#f2b5cf;border:3px solid #4b4d6c;box-shadow:none;width:16px;height:16px;margin:-8px 0 0 -8px}
.nv .tk i{background:#e6d7b0;color:#3a3050}
.nv .ax{color:#aeb0c8}
.nv .cap{padding:16px 0 0}.nv .cap b{color:#fff;font-size:17px}.nv .cap span{color:#c9cade}
.nv .dr{margin-top:12px}.nv .dr:first-of-type{margin-top:14px}
.wk2 .sub{font-size:14px;color:#7d6a72;margin:2px 0 2px;line-height:1.4}
.wk2{padding-bottom:14px}.wk2 .lk{margin-top:2px}
.hp2{display:flex;gap:12px;align-items:center;background:#fff;border:1.5px solid #f3d3de;border-radius:20px;padding:12px 14px;margin-top:14px}
.hp2 b{display:block;font-size:15.5px}.hp2 span{display:block;font-size:13.5px;color:#7d6a72;margin-top:1px;line-height:1.4}
</style>'''
def trk(feeds, gap=None):
    g = f'<i style="left:{P(gap[0])+3.5:.1f}%;width:{P(gap[1])-P(gap[0])-7:.1f}%">{gap[2]}</i>' if gap else ''
    return f'<div class="tk">{g}' + ''.join(f'<u style="left:{P(f):.2f}%"></u>' for f in feeds) + '</div>'
MOON = '<svg class="mn" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="#f4e6bd"/></svg>'
def page(pump):
    top = ('<div class="nv"><div class="kh"><div class="kk">ONE NIGHT, THEN AND NOW</div>' + MOON + '</div>'
      '<div class="dr"><div class="lb">Early weeks<span>4 feeds</span></div>' + trk([23, 25, 27, 29]) + '</div>'
      '<div class="dr"><div class="lb">These days<span>2 feeds</span></div>' + trk([24.5, 29.5], (24.5, 29.5, 'Longer stretch')) + AX + '</div>'
      '<div class="cap"><b>A little longer between feeds.</b><span>Stretches come and go. And it’s okay if he falls asleep feeding.</span></div></div>')
    wake = ('<div class="c5 wk2"><h2>Ready to retire the alarm?</h2><p class="sub">It depends on how he’s growing.</p>'
      + rows([('up', 'Growing well at checkups?', 'With his pediatrician’s OK, let him wake you.'),
              ('clock', 'Gaining slowly or born early?', 'Ask how long he can sleep between feeds.')])
      + '<div class="lk">See how his sleep is changing ' + SVG('<path d="M9 6l6 6-6 6"/>') + '</div></div>')
    pk = ''
    if pump:
        blk = lambda a, b, c, t='': f'<i class="{c}" style="left:{P(a):.1f}%;width:{P(b)-P(a):.1f}%">{t}</i>'
        pk = ('<div class="pk"><small>IF YOU’RE PUMPING</small><h2>He’s asleep. Why aren’t you?</h2>'
          '<div class="hy"><em>Him</em><div class="tk">' + blk(22.3, 28.7, 'sl', 'Asleep · 6 hrs') + '</div>'
          '<em>You</em><div class="tk">' + blk(22.2, 23.2, 'pm', 'Pump') + blk(25.2, 26.2, 'pm', 'Pump') + blk(28.2, 29.2, 'pm', 'Pump') + '</div></div>' + AX +
          '<p class="cp">He may sleep longer before your body is ready for longer gaps between pumps.</p>'
          '<div class="in"><b>Can I drop my night pump yet?</b><span>Once your supply is steady, often around 3–4 months, stretch the gap little by little. Too full? Pump just enough for comfort.</span></div></div>')
        trick = ('Make the most of his first stretch.', 'If it fits your routine, pump right before bed, then sleep when he does.')
    else:
        trick = ('Keep nights boring.', 'Low lights, soft voices, diapers only if needed. Then back to bed, on his back.')
    return ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + CSS2 + CSS3 + '</head><body><section id="P">'
      '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
      '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 9 weeks</small></div><span></span></div>'
      '<div class="k">FEEDING AT NIGHT</div><h1>Still on the night shift?</h1><p class="lead">A longer stretch may be around the corner. Night feeds are still normal.</p>'
      + top + wake + pk +
      f'<div class="tr"><small>A LITTLE TRICK</small><b>{trick[0]}</b><span>{trick[1]}</span></div>'
      '<div class="hp2"><span class="ib" style="background:#fdeef2">' + SVG('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>') + '</span>'
      '<div><b>When to get help</b><span>Very sleepy and feeding poorly? Get care right away. Can’t wake him? Call 911.</span></div></div>'
      '</section></body></html>')
open('night3_nurse.html', 'w').write(page(False)); open('night3_pump.html', 'w').write(page(True)); print('ok')
