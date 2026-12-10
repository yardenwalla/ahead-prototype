# Dec 10 (Yarden): pumping day page + Feeding at night, rebuilt on the approved subpage anatomy
# (quality-bar.md §2, stage-pattern-dec4.md): eyebrow · heading · lead · ONE pink top card with the visual and a
# white caption box (cluster feeding's dot tracks) · one white card of rows · at most one trick/good-to-know · help.
# No &nbsp; and no text-wrap tricks (Dec 6 rule).
import re
nt = open('nt.html').read()
cl = open('cluster.html').read()
CLCSS = ''.join(re.findall(r'(?<![\w-])(?:\.cl|\.tlab|\.track|\.thats)(?![\w-])[^{}]*\{[^}]*\}', cl[:cl.find('<section')]))
CSS = ('<style>' + CLCSS +
       '.sw{display:flex;gap:6px;margin:0 0 14px}.sw span{flex:1;text-align:center;padding:8px 4px;border-radius:999px;background:#ffffffb3;font-size:13.5px;font-weight:650;color:#8f4a68}.sw span.on{background:var(--fi);color:#fff}'
       '.track.pm i{background:#c98aa6}.track .bar{position:absolute;top:4px;height:12px;border-radius:6px;background:#b7acd9}'
       '.tk{display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:#9c7f8c;margin:-8px 4px 12px}'
       '.sub{margin:-6px 0 6px;font-size:14.5px;color:#6d6570;line-height:1.4}'
       '.inr{margin:12px 0 0}.inr .track i{box-shadow:0 0 0 3px #fff}.inr+.rows3{border-top:1px solid var(--line)}</style>')
IC = {
 'bottle': '<svg viewBox="0 0 24 24"><path d="M10 3h4M9 6h6l-1 3v10a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V9z"/></svg>',
 'drop': '<svg viewBox="0 0 24 24"><path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/></svg>',
 'moon': '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
 'grow': '<svg viewBox="0 0 24 24"><path d="M4 17l6-6 4 4 6-7"/><path d="M15 8h5v5"/></svg>',
 'clock': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',
 'parts': '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="6" ry="2.5"/><path d="M6 6v12c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6M6 12c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5"/></svg>',
 'team': '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M15 14c2.9-.4 6 1.4 6 4.5"/></svg>',
 'doc': '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
 'baby': '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5"/><path d="M10 9h.01M14 9h.01M10.5 11.5c.9.6 2.1.6 3 0M7 20c1-2.5 3-3.5 5-3.5s4 1 5 3.5"/></svg>',
 'you': '<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="3.5"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/></svg>',
}
TINT = ['var(--t1)', 'var(--t2)', 'var(--t3)', 'var(--t4)', 'var(--t5)']
def rows(items, start=0):
    return '<div class="rows3">' + ''.join(
        f'<div class="r3" style="align-items:flex-start"><span class="i" style="background:{TINT[(start + n) % 5]}">{IC[ic]}</span><div><b>{t}</b><span>{l}</span></div></div>'
        for n, (ic, t, l) in enumerate(items)) + '</div>'
def track(dots, cls='', span=(6, 30)):
    a, b = span
    p = lambda h: 4 + (h - a) * 90 / (b - a)
    return f'<div class="track {cls}">' + ''.join(f'<i style="left:{p(h):.1f}%"></i>' for h in dots) + '</div>'
def tlab(ic, txt): return f'<div class="tlab">{IC[ic]}{txt}</div>'
def body_of(page): i = page.index('<div class="k">'); j = page.index('</section>', i); return i, j
def gtk(kind, t, l):
    if kind == 'know': return f'<div class="gtk gkb"><small>GOOD TO KNOW</small><b>{t}</b><span>{l}</span></div>'
    return f'<div class="gtk"><small>A LITTLE TRICK</small><b>{t}</b><span>{l}</span></div>'
CALL = re.search(r'<div class="call">.*?</div><svg class="chev".*?</svg></div>', nt, re.S).group(0)
LINK = '<div class="lk6">See how his sleep is changing <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>'

# ---------- Pumping day ----------
TABS = ['These first weeks', 'As he grows']
ST = [dict(bot=[6.5, 9, 11.5, 14, 16.5, 19, 21, 23.5, 26, 28.5], pmp=[7.3, 9.8, 12.3, 14.8, 17.3, 19.8, 22, 24.5, 27, 29.3],
           cap=('About 7½ hours a day.', 'That’s if each bottle and each pump takes about 20 minutes, plus washing up.')),
      dict(bot=[7, 10, 13, 16, 19, 22, 28], pmp=[7.8, 10.8, 13.8, 16.8, 19.8, 22.8, 25.5, 28.8],
           cap=('Closer to 5 hours a day.', 'Bottles get quicker, and many babies sleep one longer stretch at night.'))]
for k, st in enumerate(ST):
    sw = '<div class="sw">' + ''.join(f'<span{" class=\"on\"" if i == k else ""}>{t}</span>' for i, t in enumerate(TABS)) + '</div>'
    top = ('<div class="cl">' + sw + tlab('bottle', 'Bottles') + track(st['bot']) + tlab('drop', 'Pumps') + track(st['pmp'], 'pm')
           + '<div class="tk"><span>6 am</span><span>Noon</span><span>6 pm</span><span>Midnight</span><span>6 am</span></div>'
           + f'<div class="thats"><b>{st["cap"][0]}</b><span>{st["cap"][1]}</span></div></div>')
    card = ('<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">A few ways to get time back.</h2>'
            + rows([('clock', 'Feed him first, then pump.', 'He’ll be settled while you pump. The exact time can slide a little.'),
                    ('parts', 'Get a second set of parts.', 'One set is ready while the other dries.'),
                    ('team', 'Hand off a bottle.', 'Someone else feeds him while you pump.')]) + '</div></div>')
    know = gtk('know', 'Aim for regular, not perfect.', 'A late pump here and there is fine.')
    head = ('<div class="k">A day of feeds</div><h1>Feed, pump, wash, repeat, all day long.</h1>'
            '<p class="lead">It’s a lot. Here’s what a day can look like.</p>')
    i, j = body_of(nt)
    out = nt[:i] + head + top + card + know + ' ' + nt[j:]
    out = out.replace('<b>Feeding · Milk feeds</b>', '<b>Feeding · Newborn</b>').replace('</head>', CSS + '</head>', 1)
    open(f'exday_pump_{k}.html', 'w').write(out)

# ---------- Feeding at night ----------
i, j = body_of(nt)
head = nt[i:nt.index('<div class="nk"')]
top = ('<div class="cl">' + tlab('moon', 'Early weeks') + track([22.3, 24.5, 26.8, 29], span=(22, 30))
       + tlab('grow', 'As he grows') + track([22.3, 26.6], span=(22, 30))
       + '<div class="tk"><span>10 pm</span><span>2 am</span><span>6 am</span></div>'
       + '<div class="thats"><b>Longer stretches come and go.</b><span>Night feeds are still normal, and it’s okay if he falls asleep feeding.</span></div></div>')
alarm = ('<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">You can retire the alarm.</h2>'
         + rows([('moon', 'Back to birth weight and growing?', 'With his pediatrician’s OK, let him wake you for feeds.'),
                 ('doc', 'Born early or gaining slowly?', 'Ask his pediatrician how long he can go at night.')], 1)
         + LINK + '</div></div>')
pump = ('<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">He’s asleep. Why aren’t you?</h2>'
        '<p class="sub">His nights can stretch before your body is ready for longer gaps.</p>'
        '<div class="inr">' + tlab('baby', 'Him') + '<div class="track"><span class="bar" style="left:6%;right:30%"></span></div>'
        + tlab('you', 'You') + track([22.5, 25.5, 28.5], 'pm', span=(22, 30))
        + '<div class="tk"><span>10 pm</span><span>2 am</span><span>6 am</span></div></div>'
        + rows([('drop', 'Can I drop my night pump yet?', 'Once your supply is steady, stretch the gap a little at a time.')], 2)
        + '</div></div>')
nurse_trick = gtk('trick', 'Keep nights boring.', 'Low lights, soft voices, diapers only if needed. Then back to bed, on his back.')
pump_trick = gtk('trick', 'Make the most of his first stretch.', 'If it fits your routine, pump right before bed.')
for name, extra, trick in (('nt_a', '', nurse_trick), ('nt_p', pump, pump_trick)):
    out = nt[:i] + head + top + alarm + extra + trick + CALL + '\n' + nt[j:]
    out = out.replace('</head>', CSS + '</head>', 1)
    open(f'{name}.html', 'w').write(out)
print('ok')
