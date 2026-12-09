exec(open('build_wean.py').read())
PUMP=ICON['pump']
HEAD_S+='''<style>.tb3{display:flex;gap:6px;margin:12px 0 4px}.tb3 span{flex:1;text-align:center;padding:8px 4px;border-radius:999px;background:rgba(255,255,255,.65);font-size:13.5px;font-weight:650;color:#8f4a68}.tb3 span.on{background:#8f2f5a;color:#fff}
.ptk{display:flex;justify-content:space-between;align-items:flex-start}.ptk>div{width:44px;text-align:center}.ptk span{width:34px;height:34px;margin:0 auto;border-radius:11px;display:grid;place-items:center;background:#fff}.ptk svg{width:19px;height:19px;fill:none;stroke:#8f2f5a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ptk .x span{background:transparent;border:1.5px dashed rgba(143,47,90,.35)}.ptk .x svg{opacity:.35}.ptk i{display:block;font-style:normal;font-size:11.5px;font-weight:650;color:#8f4a68;margin-top:4px}.ptk .x i{color:#b9a3ad}</style>'''
def ptk(items): return '<div class="ptk">'+''.join(f'<div class="{"x" if st=="x" else ""}"><span><svg viewBox="0 0 24 24">{PUMP}</svg></span><i>{lab}</i></div>' for st,lab in items)+'</div>'
def rowp(a,b,items): return f'<div class="drw"><div><small>{a}</small><em>{b}</em></div>{ptk(items)}</div>'
P=lambda m:[('p',m)]*5
PACES=[('Gentle','Shorter pumps',[('Now','20 minutes each',P('20 min')),('A few days later','2–3 minutes less',P('17 min')),('Then','A little less again',P('14 min')),('Last','Drop the shortest ones',[('p','10 min'),('x','–'),('p','10 min'),('x','–'),('p','10 min')])],
         'Take 2–3 minutes off every pump, every few days. Once a pump is down to a few minutes, drop it.'),
       ('Steady','Fewer pumps',[('Day 1','Pumping 5 times',P('20 min')),('Day 4','Drop one',[('p','20 min'),('p','20 min'),('x','–'),('p','20 min'),('p','20 min')]),('Day 8','Drop another',[('p','20 min'),('x','–'),('x','–'),('p','20 min'),('p','20 min')]),('Every 3–5 days','One less each time',[('p','20 min'),('x','–'),('x','–'),('x','–'),('p','20 min')])],
         'Too full to drop one? Halve it for a few days first.'),
       ('Quicker','Fewer pumps, faster',[('Day 1','Pumping 5 times',P('20 min')),('Day 2','Drop one',[('p','20 min'),('p','20 min'),('x','–'),('p','20 min'),('p','20 min')]),('Day 3','Drop another',[('p','20 min'),('x','–'),('x','–'),('p','20 min'),('p','20 min')]),('Every 1–2 days','One less each time',[('p','20 min'),('x','–'),('x','–'),('x','–'),('p','20 min')])],
         'Faster can feel fuller. Slow down if you notice a sore lump.')]
def pcard(i):
    nm,sub,rws,cap=PACES[i]
    tabs=''.join(f'<span class="{"on" if j==i else ""}">{p[0]}</span>' for j,p in enumerate(PACES))
    return ('<div class="cmpc"><h2 style="margin:0;font-size:18px">Choose your pace.</h2>'
      +f'<div class="tb3">{tabs}</div>'
      +f'<div class="dax"><span><svg viewBox="0 0 24 24">{SUNI}</svg>Morning</span><span>Bedtime<svg viewBox="0 0 24 24">{BED}</svg></span></div>'
      +''.join(rowp(a,b,it) for a,b,it in rws)
      +f'<div class="dcap"><span style="margin:0;color:#3c3346;font-size:14.5px">{cap}</span></div></div>')
for i in range(3):
  for age,swap in (('f',('bottle','Mix in formula, a bottle at a time.','Not cow’s milk until he turns one.')),('c',('cup','Offer whole milk instead.','In an open or straw cup, with a meal or snack.'))):
    fpage(f'wean_p{i}_{age}.html','Weaning','Ready to stop pumping?','Pick a pace that feels right. Slower is usually more comfortable.',
      pcard(i)
      +rows('Let’s keep you comfortable.',[
        ('clock','Space the rest out evenly.','So you never go too long between pumps.'),
        ('drop','Pump just enough to feel better.','If you feel full, a few minutes takes the edge off.'),
        swap])
      +gtk('GOOD TO KNOW','Your freezer stash still counts.','Thawed milk can keep filling some bottles while you wean.')
      +UPD+CALL.format('A hard, red, painful spot in your breast, a fever, or low mood that won’t lift? Call your doctor.'))
