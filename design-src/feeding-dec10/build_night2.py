# Feeding · Milk feeds · night page, Yarden's direction (Dec 10): nursing + pumping variants.
from build_day import CSS, rows
CSS2 = '''<style>
.k{color:#9b4766}
.cd{background:#fff;border-radius:22px;padding:16px 16px 14px;margin-top:14px;box-shadow:0 1px 2px rgba(60,30,45,.04),0 4px 14px rgba(60,30,45,.05)}
.cd h2{font-size:19px;line-height:1.22;letter-spacing:-.3px;color:#2f2430}
.cd p{font-size:14px;color:#7d6a72;line-height:1.4;margin-top:4px}
.dr{margin-top:14px}.dr .lb{display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:#2f2430;margin-bottom:6px}.dr .lb span{font-weight:600;color:#8f2f5a}
.tk{position:relative;height:30px;border-radius:15px;background:linear-gradient(90deg,#eef0f8,#e3e6f3 50%,#eef0f8)}
.tk u{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#8f4a68;border:2.5px solid #fff;box-shadow:0 0 0 1px #e9c6d3}
.tk i{position:absolute;top:7px;bottom:7px;border-radius:8px;background:#f6dbe4;font-style:normal;font-size:11.5px;font-weight:700;color:#8f2f5a;display:grid;place-items:center;white-space:nowrap}
.ax{position:relative;height:16px;font-size:12px;color:#7d6a72;margin-top:6px}.ax span{position:absolute;transform:translateX(-50%)}.ax span:first-child{transform:none}.ax span:last-child{transform:none;right:0}
.nt2{font-size:13px;color:#8d8590;margin-top:12px;line-height:1.4}.nt2 b{color:#2f2430;font-weight:700}
.lk{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1ebe8;margin-top:14px;padding-top:12px;font-size:15px;font-weight:600;color:#8f2f5a}
.lk svg{width:16px;height:16px;fill:none;stroke:#8f4a68;stroke-width:2.2;stroke-linecap:round}
.al{display:flex;gap:12px;align-items:flex-start}
.pk{background:linear-gradient(160deg,#f9dde7,#fcebf0 60%,#fdf0ea);border-radius:24px;margin-top:14px;padding:16px 16px 14px}
.pk small{font-size:11px;font-weight:800;letter-spacing:.8px;color:#9b4766}.pk h2{font-size:19px;letter-spacing:-.3px;margin-top:4px}
.hy{display:grid;grid-template-columns:36px 1fr;gap:8px 10px;align-items:center;margin-top:12px}
.hy em{font-style:normal;font-size:12.5px;font-weight:700;color:#6d5a62}
.hy .tk{background:rgba(255,255,255,.75);height:34px;border-radius:12px}
.hy .tk i{top:6px;bottom:6px}.hy .tk i.sl{background:#8f4a68;color:#fff}.hy .tk i.pm{background:#b8708f;color:#fff;font-size:10.5px}
.pk .ax{margin-left:46px}
.pk .cp{font-size:14px;color:#6d5a62;line-height:1.4;margin-top:10px}
.in{background:#fff;border-radius:16px;padding:12px 14px;margin-top:12px}.in b{display:block;font-size:15.5px}.in span{display:block;font-size:13.5px;color:#7d6a72;margin-top:2px;line-height:1.4}
.tr{background:#fff6e3;border-radius:20px;padding:14px 16px;margin-top:14px}.tr small{font-size:11px;font-weight:800;letter-spacing:.8px;color:#a3601f}
.tr b{display:block;font-size:17px;margin-top:4px}.tr span{display:block;font-size:14px;color:#6d5a62;margin-top:2px;line-height:1.4}
.hp{display:flex;gap:12px;align-items:center;background:#fff;border:1.5px solid #f3d3de;border-radius:20px;padding:12px 14px;margin-top:14px}
.hp b{display:block;font-size:15.5px}.hp span{display:block;font-size:13.5px;color:#7d6a72;margin-top:1px;line-height:1.4}
.hp .chev{width:16px;height:16px;fill:none;stroke:#8f4a68;stroke-width:2.2;stroke-linecap:round;flex:none;margin-left:auto}
</style>'''
N0, NS = 22, 8          # 10 pm → 6 am
P = lambda h: (h - N0) / NS * 100
def track(feeds, gap=None):
    g = ''
    if gap:
        a, b, t = gap
        g = f'<i style="left:{P(a)+3:.1f}%;width:{P(b)-P(a)-6:.1f}%">{t}</i>'
    return f'<div class="tk">{g}' + ''.join(f'<u style="left:{P(f):.2f}%"></u>' for f in feeds) + '</div>'
AX = '<div class="ax"><span>10 pm</span><span style="left:50%">2 am</span><span>6 am</span></div>'
SVG = lambda p: f'<svg viewBox="0 0 24 24">{p}</svg>'
CHEV = '<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'

def page(pump):
    top = ('<div class="cd"><h2>A little longer between feeds.</h2>'
      '<div class="dr"><div class="lb">Early weeks<span>4 feeds</span></div>' + track([23, 25, 27, 29]) + '</div>'
      '<div class="dr"><div class="lb">As he grows<span>2 feeds</span></div>' + track([24.5, 29.5], (24.5, 29.5, 'Longer stretch')) + AX + '</div>'
      '<p class="nt2"><b>Examples, not a schedule.</b> Stretches come and go.</p></div>')
    alarm = ('<div class="cd"><div class="al"><span class="ib" style="background:#e7effc">' + SVG('<circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 1.5M5 4 3 6M19 4l2 2"/>') + '</span>'
      '<div><h2>You can retire the alarm.</h2><p>Once he’s gaining well and his pediatrician says it’s OK, let him wake you for feeds.</p></div></div>'
      '<div class="lk">See how his sleep is changing ' + SVG('<path d="M9 6l6 6-6 6"/>') + '</div></div>')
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
    return ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + CSS2 + '</head><body><section id="P">'
      '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
      '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 9 weeks</small></div><span></span></div>'
      '<div class="k">FEEDING AT NIGHT</div><h1>Still on the night shift?</h1><p class="lead">A longer stretch may be around the corner. Night feeds are still normal.</p>'
      + top + alarm + pk +
      f'<div class="tr"><small>A LITTLE TRICK</small><b>{trick[0]}</b><span>{trick[1]}</span></div>'
      '<div class="hp"><span class="ib" style="background:#fdeef2">' + SVG('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>') + '</span>'
      '<div><b>When to get help</b><span>Too sleepy to feed? Get care right away.</span></div>' + CHEV + '</div>'
      '</section></body></html>')
if __name__=='__main__': open('night2_nurse.html', 'w').write(page(False))
if __name__=='__main__': open('night2_pump.html', 'w').write(page(True))
print('ok')
