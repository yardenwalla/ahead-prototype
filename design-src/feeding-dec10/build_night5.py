# Feeding · night page, pumping (Dec 10 v5). Job: "He can finally sleep longer, but I still wake to pump. When can I stop?"
from build_day import CSS, rows, IC
from build_night4 import CSS4, P, N0, NS
IC['moon'] = '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'
IC['steady'] = '<path d="M4 17l4-4 3 3 5-6 4 4"/><path d="M4 20h16"/>'
IC['stretch'] = '<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>'
IC['drop'] = '<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>'
IC['up'] = '<path d="M4 16l5-5 4 4 7-7M15 8h5v5"/>'
CSS5 = '''<style>
.nv{padding:16px 16px 16px}.nv .kk{font-size:11px;font-weight:800;letter-spacing:.8px;color:#c9b8e6}
.hy{display:grid;grid-template-columns:38px 1fr;gap:10px 8px;align-items:center;margin-top:14px}
.hy em{font-style:normal;font-size:13px;font-weight:700;color:#fff}
.hy .tk{height:34px}.hy .tk i{top:6px;bottom:6px;left:0}
.hy .tk i.pm{background:#c9b8e6;color:#2f2a45}
.nv .ax{margin:6px 0 0 46px}
.nv .cap{padding:16px 0 0}
.c5 .sub{font-size:14px;color:#7d6a72;margin:0 0 2px;line-height:1.4}
</style>'''
blk = lambda a, b, c, t: f'<i class="{c}" style="left:{P(a):.1f}%;width:{P(b)-P(a):.1f}%">{t}</i>'
html = ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + CSS4 + CSS5 + '</head><body><section id="P">'
  '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
  '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 9 weeks</small></div><span></span></div>'
  '<div class="k">FEEDING AT NIGHT</div><h1>Still on the night shift?</h1><p class="lead">He’s sleeping longer. Your pump isn’t.</p>'
  '<div class="nv"><div class="kk">ONE NIGHT</div>'
  '<div class="hy"><em>Him</em><div class="tk">' + blk(20.15, 24.75, '', 'Asleep · 5 hrs') + '<u style="left:'+f'{P(25):.1f}'+'%"></u>' + blk(25.3, 29.85, '', 'Asleep') + '</div>'
  '<em>You</em><div class="tk">' + blk(21.8, 23.4, 'pm', 'Pump') + blk(26.6, 28.2, 'pm', 'Pump') + '</div></div>'
  '<div class="ax"><span>8 pm</span><span>1 am</span><span>6 am</span></div>'
  '<div class="cap"><b>He’s asleep. Why aren’t you?</b><span>His sleep can stretch out before your supply is ready for longer gaps.</span></div></div>'
  '<div class="c5"><h2>So when can I drop the night pump?</h2><p class="sub">Usually around 3–4 months. Here’s how to tell.</p>'
  + rows([('steady', 'Steady supply first.', 'Your daily total holds up from day to day.'),
          ('stretch', 'Stretch it little by little.', 'Shift or shorten it every few days.'),
          ('drop', 'Too full? Pump for comfort.', 'Just enough to take the edge off.'),
          ('up', 'Supply dipping? Add one back.', 'Slow down. You can try again later.')]) + '</div>'
  '<div class="tr"><small>A LITTLE TRICK</small><b>Make the most of his first stretch.</b><span>Pump right before bed. Spare parts and a cooler by the bed save you a trip.</span></div>'
  '<p class="nf">Examples, not schedules. Follow his cues.</p></section></body></html>')
open('night5_pump.html', 'w').write(html); print('ok')
