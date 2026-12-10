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
       label=('Often close together', 56), hrs=('About 5½ hours', 'of feeding a day, at about half an hour a&nbsp;feed'), note='<b>An example, not a schedule.</b> Follow his cues.'),
  dict(dots=[6.5, 10, 13.5, 17, 20, 22.5, 27.5], parts=[2, 2, 2, 1],
       label=('A longer stretch', 78), hrs=('Under 2 hours', 'of feeding a day, at about 15 minutes a&nbsp;feed'), note='<b>Feeds slowly spread out.</b> Often with one longer stretch at night.'),
]
TABS = ['These first weeks', 'In a month or two']
TIMER = '<svg viewBox="0 0 24 24"><path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/></svg>'
CHEV = '<svg class="chev" style="color:#c9a3b2;align-self:center" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
# Dec 10 (Yarden): every row explains why the chart's gaps feel so short; nothing repeats the main page's Day / Evening / Night switch.
ROWS = [('var(--t1)', CLOCK, 'The clock starts with the first sip.', 'Started at 9? Three hours means noon, so the gaps don’t&nbsp;stretch.', False),
        ('var(--t2)', TIMER, 'Feeds take a while early on.', 'Burps, pauses and diaper changes all add&nbsp;up.', True),
        ('var(--t3)', DROP, 'Some feeds are just snacks.', 'A small feed, then another soon after, is perfectly&nbsp;normal.', False)]
GTK = ['<div class="gtk gkb" style="margin-top:16px"><small>GOOD TO KNOW</small><b>It really is most of your day.</b><span>Eleven half-hour feeds add up to 5½ hours. It gets quicker&nbsp;soon.</span></div>',
       '<div class="gtk gkb" style="margin-top:16px"><small>GOOD TO KNOW</small><b>Your day starts to open up.</b><span>Seven 15-minute feeds take under 2 hours, down from&nbsp;5½.</span></div>']
CSS = '<style>.tb3{display:flex;gap:6px;margin:0 0 12px}.tb3 span{flex:1;text-align:center;padding:8px 4px;border-radius:999px;background:#f6eef2;font-size:13.5px;font-weight:650;color:#8f4a68}.tb3 span.on{background:#8f2f5a;color:#fff}.hrs{background:#f8f3f5;border-radius:16px;padding:12px 14px;text-align:center;margin-top:14px}.hrs small{display:block;font-size:12px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:#8f4a68}.hrs b{display:block;font-family:Nunito;font-size:26px;font-weight:800;color:var(--fi);margin:2px 0 1px}.hrs span{display:block;font-size:13.5px;color:#6d6570}</style>'
for k, st in enumerate(STATES):
    tabs = '<div class="tb3">' + ''.join(f'<span{" class=\"on\"" if i == k else ""}>{t}</span>' for i, t in enumerate(TABS)) + '</div>'
    lab, lx = st['label']
    band = (f'<div class="band" style="margin-top:40px"><span class="ic" style="left:4%">{SUN}</span><span class="ic" style="left:73%">{MOON}</span>'
            f'<span class="bunch" style="left:{lx}%">{lab}</span>' + ''.join(f'<i style="left:{pos(h):.1f}%"></i>' for h in st['dots']) + '</div>')
    # Dec 10 (Yarden): the time it all takes is the page's main point, so it replaces the per-part counts (which only repeated the dots).
    parts = f'<div class="hrs"><small>All together</small><b>{st["hrs"][0]}</b><span>{st["hrs"][1]}</span></div>'
    ticks = re.search(r'<div class="ticks">.*?</div>', base).group(0)
    rib = f'<div class="rib">{tabs}<div class="who">One possible day of feeds</div>{band}{ticks}{parts}<p class="not">{st["note"]}</p></div>'
    FLEX = ' style="flex:1"'
    rows = ''.join(f'<div class="r3" style="align-items:flex-start"><span class="i" style="background:{bg}">{svg}</span><div{FLEX if ch else ""}><b>{t}</b><span>{l}</span></div>{CHEV if ch else ""}</div>' for bg, svg, t, l, ch in ROWS)
    mo = f'<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">Why it can feel&nbsp;nonstop.</h2><div class="rows3">{rows}</div></div></div>'
    gtk = ''
    i = base.find('<div class="rib">'); j = base.find('</section>', i)
    out = base[:i] + rib + ' ' + mo + gtk + ' ' + base[j:]
    out = out.replace('</head>', CSS + '</head>', 1)
    open(f'exday_{k}.html', 'w').write(out)
print('ok')
