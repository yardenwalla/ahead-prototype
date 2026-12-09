exec(open('build_ff.py').read())
SUNR='<path d="M3.5 18h17"/><path d="M7 18a5 5 0 0 1 10 0" fill="#f7d9a8"/><path d="M12 6.5v2.5M6.3 9.8l1.6 1.6M17.7 9.8l-1.6 1.6"/>'
SUN='<circle cx="12" cy="12" r="4.2" fill="#f7d9a8"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>'
SUNS='<path d="M7 15a5 5 0 0 1 10 0z" fill="#f4c6cf"/><path d="M3.5 15h17M6.5 18.5h11M9.5 21.5h5"/>'
MOON='<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'
HEAD_S+='''<style>
.dp{display:grid;grid-template-columns:62px 44px 1fr;align-items:center;gap:10px;padding:12px 0}.dp+.dp{border-top:1px solid rgba(143,47,90,.14)}
.dp .pt{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px;font-weight:650;color:#6d6470}
.dp .pt span{width:44px;height:44px;box-shadow:0 2px 8px rgba(143,47,90,.08);border-radius:12px;display:grid;place-items:center}.dp .pt svg{stroke:#6e3550!important}
.dp svg{width:26px;height:26px;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.dp .mk{box-shadow:0 2px 8px rgba(143,47,90,.08);width:44px;height:44px;border-radius:12px;background:#fff;display:grid;place-items:center}.dp .mk svg{stroke:#6e3550}
.dp .ml{display:flex;align-items:center;gap:12px;background:#fff;border:1.5px solid #8f2f5a;border-radius:16px;padding:8px 12px 8px 8px}
.dp .ml.gh{background:#fff;border-style:dashed}
.dp .ml .bi{width:44px;height:44px;border-radius:12px;background:var(--t3);display:grid;place-items:center;flex:none}.dp .ml svg{stroke:#6e3550}.dp .ml b{display:block;font-size:15px;color:#8f2f5a}.dp .ml small{display:block;font-size:13px;color:#5d5560;margin-top:1px}
.dp .mu{font-size:14.5px;color:#5d5560}
.dnite{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.7);border-radius:12px;padding:10px 12px;margin-top:6px;font-size:14px;color:#3c3346}.dnite svg{width:20px;height:20px;stroke:#8f2f5a;fill:none;stroke-width:1.8;flex:none}
.dnot{font-size:13.5px;color:#5d5560;margin:12px 2px 0}
</style>'''
def part(ic,bg,st,lab,right):
    return (f'<div class="dp"><div class="pt"><span style="background:{bg}"><svg viewBox="0 0 24 24" style="stroke:{st}">{ic}</svg></span>{lab}</div>'
            f'<div class="mk"><svg viewBox="0 0 24 24"><path d="M9.5 2.5h5M10 2.5v3l-2.2 3.2V20a1.5 1.5 0 0 0 1.5 1.5h5.4a1.5 1.5 0 0 0 1.5-1.5V8.7L14 5.5v-3" fill="#fff"/><path d="M7.8 13c1.5-.8 2.9.8 4.2 0s2.7-.8 4.2 0V20a1.5 1.5 0 0 1-1.5 1.5H9.3A1.5 1.5 0 0 1 7.8 20z" fill="#fffaf6"/></svg></div>{right}</div>')
meal=lambda t,s,gh=False:f'<div class="ml{" gh" if gh else ""}"><span class="bi"><svg viewBox="0 0 24 24"><path d="M8 11c.5-2.2 2.2-3.5 4-3.5s3.5 1.3 4 3.5" fill="#f3c79a"/><path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z" fill="#fff"/><path d="M15 6.5l3.5-4"/></svg></span><div><b>{t}</b><small>{s}</small></div></div>'
MILK2='<path d="M9.5 2.5h5M10 2.5v3l-2.2 3.2V20a1.5 1.5 0 0 0 1.5 1.5h5.4a1.5 1.5 0 0 0 1.5-1.5V8.7L14 5.5v-3"/><path d="M8 13h8"/>'
BOWL2='<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M15 7.5l3.5-4"/>'
HEAD_S+="""<style>
.dax{display:flex;justify-content:space-between;align-items:center;margin:14px 2px 0;font-size:12px;font-weight:650;color:#8f4a68}
.dax span{display:flex;align-items:center;gap:4px}.dax svg{width:15px;height:15px;fill:none;stroke:#8f4a68;stroke-width:2;stroke-linecap:round}
.drw{padding:12px 0}.drw>div:first-child{display:flex;gap:8px;align-items:baseline;margin-bottom:8px}.drw+.drw{border-top:1px solid rgba(143,47,90,.14)}
.drw small{display:inline;font-size:13px;font-weight:750;color:#8f4a68}.drw em{display:inline;font-style:normal;font-size:12.5px;color:#6d6470;margin-top:1px}
.dtk{display:flex;justify-content:space-between;align-items:center}
.dtk span{flex:none;padding:0!important;margin:0!important;box-sizing:border-box;width:34px!important;height:34px;border-radius:11px;display:grid;place-items:center;background:#fff}
.dtk svg{width:19px;height:19px;fill:none;stroke:#8f2f5a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.dtk span.b{width:40px!important;height:40px;border-radius:13px;background:#8f2f5a;box-shadow:0 3px 10px rgba(143,47,90,.25)}.dtk span.b svg{stroke:#fff;width:22px;height:22px}
.dcap{background:#fff;border-radius:14px;padding:11px 14px;margin-top:12px}.dcap b{display:block;font-size:15px;color:#2a2430}.dcap span{display:block;font-size:13.5px;color:#5d5560;margin-top:2px}
</style>"""
DROP='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>'
def dtk(seq,mk=None): return '<div class="dtk">'+''.join(f'<span class="{"b" if c=="b" else ""}"><svg viewBox="0 0 24 24">{BOWL2 if c=="b" else (mk or MILK2)}</svg></span>' for c in seq)+'</div>'
SUNI='<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>'
card=('<div class="cmpc"><h2 style="margin:0;font-size:18px">Little meals slot in between his milk.</h2>'
  +f'<div class="dax"><span><svg viewBox="0 0 24 24">{SUNI}</svg>Morning</span><span>Evening<svg viewBox="0 0 24 24">{MOON}</svg></span></div>'
  +f'<div class="drw"><div><small>First tastes</small><em>One meal</em></div>{dtk("mbmmmmm")}</div>'
  +f'<div class="drw"><div><small>As he learns</small><em>Two meals</em></div>{dtk("mbmmbmm")}</div>'
  +f'<div class="drw"><div><small>Around 8 months</small><em>Two to three</em></div>{dtk("mbmbmbm")}</div>'
  +'<div class="dcap"><span style="margin:0;color:#3c3346;font-size:14.5px">Night feeds stay as they are, and every day will look a little different.</span></div></div>')
fpage('ff_day5.html','A day with solids','So where do meals fit?','No need to reinvent his day. Just find a little moment for food.',
  card
  +rows('Find his little sweet spot.',[
    ('bottle','Too hungry?','Offer some milk first, so he’s not frustrated.'),
    ('heart','Just had a big feed?','Give his tummy a little time.'),
    ('leaf','Happy and curious?','Perfect. Pull up his high chair.')],
    sub='Somewhere between hungry and full is a lovely time to explore food.')
  +gtk('GOOD TO KNOW','Breakfast person or dinner person?','Whenever works for you both is fine. Aim for 2–3 little meals by around 8 months.'))

card_n=('<div class="cmpc"><h2 style="margin:0;font-size:18px">Little meals slot in between nursing.</h2>'
  +f'<div class="dax"><span><svg viewBox="0 0 24 24">{SUNI}</svg>Morning</span><span>Evening<svg viewBox="0 0 24 24">{MOON}</svg></span></div>'
  +f'<div class="drw"><div><small>First tastes</small><em>One meal</em></div>{dtk("mmbmmmmm",DROP)}</div>'
  +f'<div class="drw"><div><small>As he learns</small><em>Two meals</em></div>{dtk("mmbmmbmm",DROP)}</div>'
  +f'<div class="drw"><div><small>Around 8 months</small><em>Two to three</em></div>{dtk("mbmmbmbm",DROP)}</div>'
  +'<div class="dcap"><span style="margin:0;color:#3c3346;font-size:14.5px">Keep nursing as often as he asks. Night feeds stay as they are.</span></div></div>')
fpage('ff_day5_n.html','A day with solids','So where do meals fit?','No need to reinvent his day. Just find a little moment for food.',
  card_n
  +rows('Find his little sweet spot.',[
    ('drop','Too hungry?','Nurse first, so he’s not frustrated.'),
    ('heart','Just had a big feed?','Give his tummy a little time.'),
    ('leaf','Happy and curious?','Perfect. Pull up his high chair.')],
    sub='Somewhere between hungry and full is a lovely time to explore food.')
  +gtk('GOOD TO KNOW','Breakfast person or dinner person?','Whenever works for you both is fine. Aim for 2–3 little meals by around 8 months.'))
