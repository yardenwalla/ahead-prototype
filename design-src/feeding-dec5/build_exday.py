# Builds exday_0 (first weeks) and exday_1 (a month or two) from exday.html
import re
base = open('exday.html').read()
SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>'
MOON = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
CLOCK = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>'
DROP = '<svg viewBox="0 0 24 24"><path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/></svg>'
UP = '<svg viewBox="0 0 24 24"><path d="M4 17l6-6 4 4 6-7"/><path d="M15 8h5v5"/></svg>'
pos = lambda h: 4 + (h - 6) * 92 / 24   # 6 am .. 6 am
STATES = [
  dict(dots=[6.5, 9, 11.5, 14, 16.3, 18.8, 20, 21.2, 24.5, 27, 29.5], parts=[3, 2, 3, 3],
       label=('Often close together', 56), note='<b>An example, not a schedule.</b> Follow his cues.'),
  dict(dots=[6.5, 10, 13.5, 17, 20, 22.5, 27.5], parts=[2, 2, 2, 1],
       label=('A longer stretch', 78), note='<b>Feeds slowly spread out.</b> Often with one longer stretch at night.'),
]
TABS = ['These first weeks', 'In a month or two']
ROWS = [('var(--t3)', CLOCK, 'The clock starts with the first sip.', 'Started at 9? Three hours means noon, so the gaps don’t&nbsp;stretch.'),
        ('var(--t2)', DROP, 'Some feeds are just snacks.', 'A small feed, then another soon after, is perfectly&nbsp;normal.'),
        ('var(--t5)', UP, 'Some days, he wants more.', 'Growth spurts can bring a few extra-hungry&nbsp;days.')]
CSS = '<style>.tb3{display:flex;gap:6px;margin:0 0 12px}.tb3 span{flex:1;text-align:center;padding:8px 4px;border-radius:999px;background:#f6eef2;font-size:13.5px;font-weight:650;color:#8f4a68}.tb3 span.on{background:#8f2f5a;color:#fff}</style>'
for k, st in enumerate(STATES):
    tabs = '<div class="tb3">' + ''.join(f'<span{" class=\"on\"" if i == k else ""}>{t}</span>' for i, t in enumerate(TABS)) + '</div>'
    lab, lx = st['label']
    band = (f'<div class="band" style="margin-top:40px"><span class="ic" style="left:4%">{SUN}</span><span class="ic" style="left:73%">{MOON}</span>'
            f'<span class="bunch" style="left:{lx}%">{lab}</span>' + ''.join(f'<i style="left:{pos(h):.1f}%"></i>' for h in st['dots']) + '</div>')
    parts = '<div class="parts">' + ''.join(f'<div><b>{n}</b><span>{p}</span></div>' for n, p in zip(st['parts'], ['Morning', 'Afternoon', 'Evening', 'Overnight'])) + '</div>'
    ticks = re.search(r'<div class="ticks">.*?</div>', base).group(0)
    rib = f'<div class="rib">{tabs}<div class="who">One possible day of feeds</div>{band}{ticks}{parts}<p class="not">{st["note"]}</p></div>'
    rows = ''.join(f'<div class="r3" style="align-items:flex-start"><span class="i" style="background:{bg}">{svg}</span><div><b>{t}</b><span>{l}</span></div></div>' for bg, svg, t, l in ROWS)
    mo = f'<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">Things nobody tells&nbsp;you.</h2><div class="rows3">{rows}</div></div></div>'
    gtk = '<div class="gtk gkb" style="margin-top:16px"><small>GOOD TO KNOW</small><b>It’s most of your day right now.</b><span>That’s normal. Let others take the&nbsp;rest.</span></div>'
    i = base.find('<div class="rib">'); j = base.find('</section>', i)
    out = base[:i] + rib + ' ' + mo + gtk + ' ' + base[j:]
    out = out.replace('</head>', CSS + '</head>', 1)
    open(f'exday_{k}.html', 'w').write(out)
print('ok')
