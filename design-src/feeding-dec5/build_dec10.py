# Dec 10 (Yarden): cohesive pass on the pumping day page and Feeding at night.
#  exday_pump_0/1 : Newborn "a day of feeds" for exclusively pumping families (switch like exday)
#  nt_a / nt_p    : Feeding at night (light compare card like the other day pages; pumping adds "Why are you still up?")
import re
ex = open('exday_0.html').read()
SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>'
MOON = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
I = {
 'clock': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',
 'cry': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M9 10h.01M15 10h.01M9 16c1.8-1.6 4.2-1.6 6 0"/></svg>',
 'parts': '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="6" ry="2.5"/><path d="M6 6v12c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6M6 12c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5"/></svg>',
 'bed': '<svg viewBox="0 0 24 24"><path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/></svg>',
 'team': '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M15 14c2.9-.4 6 1.4 6 4.5"/></svg>',
}
def row(bg, ic, t, l):
    return f'<div class="r3" style="align-items:flex-start"><span class="i" style="background:{bg}">{I[ic]}</span><div><b>{t}</b><span>{l}</span></div></div>'
pos = lambda h: 4 + (h - 6) * 92 / 24
CSS = ('<style>.tb3{display:flex;gap:6px;margin:0 0 14px}.tb3 span{flex:1;text-align:center;padding:8px 4px;border-radius:999px;background:#f6eef2;font-size:13.5px;font-weight:650;color:#8f4a68}.tb3 span.on{background:#8f2f5a;color:#fff}'
 '.brw{display:flex;align-items:center;gap:8px;margin-top:10px}.brw>b{width:54px;flex:none;font-size:13px;font-weight:650;color:#3c3440}.brw .band{flex:1;margin-top:0;height:30px;border-radius:12px}'
 '.brw .band i{width:7px;height:16px;border-radius:4px;border:0;box-shadow:none}.brw.pm .band i{background:#c98aa6}'
 '.tk2{margin-left:62px}.sky2{position:relative;height:22px;margin-left:62px}.sky2 .ic,.nsky .ic{top:0}.sky2 .ic svg,.nsky .ic svg{width:14px;height:14px;stroke:var(--fi);fill:none;stroke-width:2}'
 '.tot{background:#fdf0f4;border-radius:18px;padding:14px 12px 12px;margin-top:14px;text-align:center}.tot .big{font-family:Figtree,system-ui,sans-serif;font-weight:800;font-size:28px;color:#8f2f5a;line-height:1.1}.tot p{margin:2px 0 10px;font-size:14px;color:#4f4a55}'
 '.leg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.leg div{background:#fff;border-radius:12px;padding:7px 4px;font-size:13px;line-height:1.3}.leg b{display:flex;align-items:center;justify-content:center;gap:5px;font-size:13.5px}.leg b i{width:9px;height:9px;border-radius:3px;display:inline-block}.leg span{color:#6d6168;font-size:12.5px}'
 '</style>')
TABS = ['These first weeks', 'As he grows']
PUMP = [
  dict(bot=[6.5, 9, 11.5, 14, 16.5, 19, 21, 23.5, 26, 28.5], pmp=[7.3, 9.8, 12.3, 14.8, 17.3, 19.8, 22, 24.5, 27, 29.3],
       ct='Bottles and pumps, around the clock.', s1=('10 pumps', 'in 24 hours'), s2=('7½ hours', 'spent on it all'),
       fn='If each bottle and pump takes about 20 minutes.',
       h2='Why it feels like a marathon.', t0='9 am · He starts feeding', t1='11 am · Next feed',
       seg=[('Bottle', '20 min', 20, 'c1'), ('Pump', '20 min', 20, 'c2'), ('Wash', '10 min', 10, 'c3'), ('Left for you', '70 min', 70, 'c4')],
       cap='Then it all starts over. Some days, even sooner.',
       gtk=('This part gets easier.', 'Feeds get quicker and the gaps get longer as he&nbsp;grows.')),
  dict(bot=[7, 10, 13, 16, 19, 22, 28], pmp=[7.8, 10.8, 13.8, 16.8, 19.8, 22.8, 25.5, 28.8],
       ct='More room between feeds.', s1=('8 pumps', 'in 24 hours'), s2=('5 hours', 'spent on it all'),
       fn='If each bottle takes about 15 minutes, each pump 20.',
       h2='Now there’s room to breathe.', t0='9 am · He starts feeding', t1='Noon · Next feed',
       seg=[('Bottle', '15 min', 15, 'c1'), ('Pump', '20 min', 20, 'c2'), ('Wash', '10 min', 10, 'c3'), ('Left for you', '2¼ hours', 135, 'c4')],
       cap='Many babies also start sleeping one longer stretch at&nbsp;night.',
       gtk=('Aim for regular, not perfect.', 'A late or interrupted pump now and then is&nbsp;fine.')),
]
CSS += ('<style>.ct{font-size:17px;font-weight:700;margin:2px 0 4px}.sts{display:flex;border-top:1px solid var(--line);margin-top:14px;padding-top:12px}'
        '.sts>div{flex:1;text-align:center}.sts>div+div{border-left:1px solid var(--line)}.sts b{display:block;font-family:Figtree,system-ui,sans-serif;font-weight:800;font-size:25px;color:#8f2f5a;line-height:1.15}'
        '.sts span{font-size:13.5px;color:#4f4a55}.fn{text-align:center;font-size:12.5px;color:#7a7179;margin:8px 0 0}'
        '.cyc{background:#fdf0f4;border-radius:26px;padding:16px;margin-top:16px}.cyc h2{margin:0 0 8px}.cyt{display:flex;justify-content:space-between;font-size:12.5px;color:#4f4a55;margin-bottom:5px}'
        '.cyb{display:flex;border-radius:12px;overflow:hidden;background:#fff;border:1px solid #f1dbe4;min-height:52px}.cyb>div{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:4px 2px;font-size:12.5px;line-height:1.2}'
        '.cyb b{font-size:13px}.cyb .c1{background:#8f2f5a;color:#fff}.cyb .c2{background:#c98aa6;color:#fff}.cyb .c3{background:#f6d9e3}.cyb .c4{background:#fff}'
        '.cyc p{font-size:14px;color:#4f4a55;margin:8px 2px 0;line-height:1.45}.fnote{text-align:center;font-size:12.5px;color:#8d8590;margin:14px 0 4px}</style>')
for k, st in enumerate(PUMP):
    tabs = '<div class="tb3">' + ''.join(f'<span{" class=\"on\"" if i == k else ""}>{t}</span>' for i, t in enumerate(TABS)) + '</div>'
    b1 = '<div class="brw"><b>Bottles</b><div class="band">' + ''.join(f'<i style="left:{pos(h):.1f}%"></i>' for h in st['bot']) + '</div></div>'
    b2 = '<div class="brw pm"><b>Pumps</b><div class="band">' + ''.join(f'<i style="left:{pos(h):.1f}%"></i>' for h in st['pmp']) + '</div></div>'
    ticks = re.search(r'<div class="ticks">.*?</div>', ex).group(0).replace('class="ticks"', 'class="ticks tk2"')
    sts = f'<div class="sts"><div><b>{st["s1"][0]}</b><span>{st["s1"][1]}</span></div><div><b>{st["s2"][0]}</b><span>{st["s2"][1]}</span></div></div><p class="fn">{st["fn"]}</p>'
    rib = f'<div class="rib">{tabs}<div class="ct">{st["ct"]}</div>{b1}{b2}{ticks}{sts}</div>'
    tot = sum(x[2] for x in st['seg'])
    segs = ''.join(f'<div class="{c}" style="' + ('flex:1' if c == 'c4' else 'flex:none;width:60px') + f'"><b>{n}</b>{t}</div>' for n, t, w, c in st['seg'])
    cyc = (f'<div class="cyc"><h2>{st["h2"]}</h2><div class="cyt"><span>{st["t0"]}</span><span>{st["t1"]}</span></div>'
           f'<div class="cyb">{segs}</div><p>{st["cap"]}</p></div>')
    mo = ('<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">Things nobody tells&nbsp;you.</h2><div class="rows3">'
          + row('var(--t2)', 'clock', 'Feed first, then pump.', 'He’ll be settled while you pump. The timing doesn’t need to be&nbsp;exact.')
          + row('var(--t4)', 'parts', 'A second set of parts saves time.', 'One set is ready while the other&nbsp;dries.')
          + row('var(--t1)', 'team', 'Split the jobs.', 'Someone else can give the bottle while you&nbsp;pump.')
          + '</div></div></div>')
    gtk = f'<div class="gtk gkb" style="margin-top:16px"><small>GOOD TO KNOW</small><b>{st["gtk"][0]}</b><span>{st["gtk"][1]}</span></div>'
    i = ex.find('<div class="k">'); j = ex.find('</section>', i)
    head = ('<div class="k">A day of feeds</div><h1 style="text-wrap:balance">Feed, pump, wash, repeat.</h1>'
            '<p class="lead">Feeding him is only part of it. No wonder the day feels&nbsp;full.</p>')
    out = ex[:i] + head + rib + cyc + mo + gtk + '<p class="fnote">Examples, not schedules. Follow his cues.</p> ' + ex[j:]
    out = out.replace('</head>', CSS + '</head>', 1)
    open(f'exday_pump_{k}.html', 'w').write(out)

# ---------- Feeding at night ----------
nt = open('nt.html').read()
i = nt.index('<div class="nk"'); j = nt.index('<div class="mo"', i)
def nband(dots):
    p = lambda h: 4 + (h - 22) * 92 / 8
    return '<div class="band">' + ''.join(f'<i style="left:{p(h):.1f}%"></i>' for h in dots) + '</div>'
EXCSS = ''.join(re.findall(r'(?:\.rib|\.band|\.ticks|\.not|\.ic)(?![\w-])[^{}]*\{[^}]*\}', ex))
NCSS = ('<style>'+EXCSS+'.nsky .ic svg{width:14px;height:14px;stroke:var(--fi);fill:none;stroke-width:2}.nsky .ic{top:0}'+'.nrw{display:flex;align-items:center;gap:8px;margin-top:10px}.nrw>b{width:62px;flex:none;font-size:13px;font-weight:650;color:#3c3440;line-height:1.25}'
        '.nrw .band{flex:1;margin-top:0;height:34px;border-radius:12px;background:linear-gradient(90deg,#f9d3df 0%,#d9d2ee 45%,#cfd6ef 80%,#fde9d6 100%)}'
        '.ntk{margin-left:70px}.nsky{position:relative;height:20px;margin-left:70px}.nsky .ic{top:0}'
        '.pmc{background:#fdf0f4;border-radius:26px;padding:18px 16px 16px;margin-top:16px}.pmc small{font-size:12px;font-weight:700;letter-spacing:.8px;color:#8f2f5a}.pmc h2{margin:4px 0 10px}'
        '.hy{display:flex;align-items:center;gap:8px;margin-top:8px}.hy>b{width:40px;flex:none;font-size:13px;font-weight:650}.hy .tr{flex:1;position:relative;height:26px;background:#fff;border-radius:10px}'
        '.hy .slp{position:absolute;top:0;height:100%;border-radius:10px;background:#b7acd9;color:#fff;font-size:12.5px;font-weight:650;display:grid;place-items:center}'
        '.hy .pp{position:absolute;top:3px;bottom:3px;width:26px;margin-left:-13px;border-radius:8px;background:#c98aa6}'
        '.pmc .ptk{margin-left:48px}.pmc p.pl{font-size:14px;color:#4f4a55;margin:12px 2px 0;line-height:1.45}'
        '.pmq{background:#fff;border-radius:16px;padding:12px 14px;margin-top:12px}.pmq b{display:block;font-size:15.5px}.pmq span{display:block;font-size:14px;color:#4f4a55;margin-top:2px;line-height:1.45}</style>')
SUNRISE = '<svg viewBox="0 0 24 24"><path d="M4 18h16M7 18a5 5 0 0 1 10 0M12 6v3M5.6 10.6l1.4 1.4M18.4 10.6 17 12"/></svg>'
cmp_ = ('<div class="rib"><h2 style="margin:0 0 10px;font-size:18px">A little longer between&nbsp;feeds.</h2>'
        '<div class="nrw"><b>Early weeks</b>' + nband([22.3, 24.5, 26.8, 29]) + '</div>'
        '<div class="nrw"><b>As he grows</b>' + nband([22.3, 26.5]) + '</div>'
        '<div class="ticks ntk"><span style="left:4%">10 pm</span><span style="left:50%">2 am</span><span style="left:96%">6 am</span></div>'
        '<p class="not"><b>Examples, not a schedule.</b> Longer stretches come and&nbsp;go.</p></div>')
def tp(h): return 4 + (h - 22) * 92 / 8
pmc = ('<div class="pmc"><small>IF YOU’RE PUMPING</small><h2>He’s asleep. Why aren’t&nbsp;you?</h2>'
       f'<div class="hy"><b>Him</b><div class="tr"><div class="slp" style="left:{tp(22.3):.0f}%;right:{100-tp(27.5):.0f}%">Asleep</div></div></div>'
       '<div class="hy"><b>You</b><div class="tr">' + ''.join(f'<i class="pp" style="left:{tp(h):.0f}%"></i>' for h in [22.6, 25.5, 28.5]) + '</div></div>'
       '<div class="ticks ptk"><span style="left:4%">10 pm</span><span style="left:50%">2 am</span><span style="left:96%">6 am</span></div>'
       '<p class="pl">He may sleep longer before your body is ready for longer gaps between&nbsp;pumps.</p>'
       '<div class="pmq"><b>Can I drop my night pump yet?</b><span>Once your supply is steady, stretch the gap little by little. Too full? Pump for&nbsp;comfort.</span></div></div>')
base = nt[:i] + cmp_ + '\n ' + nt[j:]
base = base.replace('<p class="lead">Some babies are sleeping a little longer. Others are still regulars at the midnight milk bar.</p>',
                    '<p class="lead">A longer stretch may be around the corner. Night feeds are still&nbsp;normal.</p>')
base = re.sub(r'<p class="wzs">.*?</p>', '', base, count=1)
base = base.replace('Low lights, soft voices, a diaper change only if needed. Then back down on his back, in his own firm, flat space.', 'Low lights, soft voices, diapers only if needed. Then back to bed, on his&nbsp;back.')
base = base.replace('Finally asleep. Do I wake him?', 'Wake him, or let him&nbsp;sleep?')
base = base.replace('</head>', NCSS + '</head>', 1)
open('nt_a.html', 'w').write(base)
k0 = base.index('<div class="mo"', base.index('<div class="rib">'))
p = base[:k0] + pmc + '\n ' + base[k0:]
p = re.sub(r'<div class="gtk"><small>A LITTLE TRICK</small><b>Keep nights boring\.</b><span>.*?</span></div>',
           '<div class="gtk"><small>A LITTLE TRICK</small><b>Make the most of his first&nbsp;stretch.</b><span>If it fits your routine, pump right before&nbsp;bed.</span></div>', p, count=1)
open('nt_p.html', 'w').write(p)
print('ok', 'lead replaced' if 'around the corner' in base else 'LEAD NOT FOUND')

# Dec 10 (Yarden): by Milk feeds most babies are past "wake him?". One short answer instead of two rows.
def wake_short(h):
    a = h.rfind('<div class="mo"', 0, h.index('Wake him, or let him'))
    b = h.index('<div class="gtk"', a)
    h = h[:a] + h[b:]
    ALARM = '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 2M5 4 3 6M19 4l2 2"/></svg>'
    card = ('<div class="mo" style="margin-top:16px"><div class="mi"><div class="rows3">'
            '<div class="r3" style="align-items:flex-start"><span class="i" style="background:#ece9f7">' + ALARM + '</span><div><b>You can retire the alarm.</b>'
            '<span>Gaining well? With his pediatrician’s OK, let him wake&nbsp;you.</span></div></div></div>'
            '<div class="lk6">See how his sleep is changing <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div></div></div>')
    at = h.index('<div class="pmc">') if '<div class="pmc">' in h else h.index('<div class="gtk"')
    return h[:at] + card + '\n ' + h[at:]
for f in ('nt_a.html', 'nt_p.html'):
    h = open(f).read(); open(f, 'w').write(wake_short(h))
