# Newborn "A day of feeds" (Yarden's Dec 10 mock): nursing/bottle version (exday_0, exday_1)
# and an exclusively-pumping version (exday_p0, exday_p1). Tabs: These first weeks / As he grows.
# Replaces build_exday.py's output. Numbers are illustrative examples (see comments) and need a
# lactation consultant's check before launch.
import re
base = open('exday.html').read()
head = base[:base.find('<section')]

SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>'
MOON = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
CLOCK = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>'
DROP = '<svg viewBox="0 0 24 24"><path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/></svg>'
UP = '<svg viewBox="0 0 24 24"><path d="M4 17l6-6 4 4 6-7"/><path d="M15 8h5v5"/></svg>'
BOTTLE = '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v3l-2 3v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V9l-2-3V3"/></svg>'
SPARK = '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>'
BABY = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M9 14c.8 1 1.8 1.5 3 1.5s2.2-.5 3-1.5M9.5 10.5h0M14.5 10.5h0"/></svg>'
STACK = '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>'
BED = '<svg viewBox="0 0 24 24"><path d="M3 18V8M21 18v-6M3 14h18M3 12h6V9H5"/></svg>'
TWO = '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="16" cy="9" r="2.5"/><path d="M3.5 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5M14 14.3c.6-.2 1.3-.3 2-.3 2.3 0 4 1.6 4.5 4"/></svg>'
INFO = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h0"/></svg>'
CHEV = '<svg class="chev" style="color:#c9a3b2;align-self:center" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
TINT = ['var(--t1)', 'var(--t2)', 'var(--t3)', 'var(--t4)', 'var(--t5)']

CSS = '''<style>
.tb3{display:flex;gap:6px;margin:0 0 14px}.tb3 span{flex:1;text-align:center;padding:9px 4px;border-radius:999px;background:#f6eef2;font-size:14px;font-weight:650;color:#8f4a68}.tb3 span.on{background:#8f2f5a;color:#fff}
.dddcard{background:#fff;border:1px solid var(--line);border-radius:26px;padding:16px 16px 16px;margin-top:18px}
.dddcard h3{font-size:19px;font-weight:700;margin:2px 2px 0;color:var(--ink)}
.ddicons{position:relative;height:22px;margin-top:10px}.ddicons span{position:absolute;transform:translateX(-50%)}.ddicons svg{width:18px;height:18px;stroke:var(--fi);fill:none;stroke-width:1.8;stroke-linecap:round}
.ddbar{position:relative;height:38px;border-radius:14px;margin-top:4px;background:linear-gradient(90deg,#fff3dc 0%,#fde9d6 45%,#f9d3df 62%,#d9d2ee 78%,#cfd6ef 100%)}
.ddbar i{position:absolute;top:50%;width:6px;height:20px;border-radius:3px;background:var(--fi);transform:translate(-50%,-50%)}
.ddbar.pu i{background:#7f9ccf}.ddbar.sm{height:24px;border-radius:10px}.ddbar.sm i{height:12px;width:5px}
.ddlanes{display:grid;grid-template-columns:62px 1fr;row-gap:8px;align-items:center;margin-top:4px}.ddlanes b{font-size:13.5px;font-weight:700;color:var(--ink)}
.ticks{position:relative;height:16px;margin-top:8px;font-size:12px;font-weight:600;color:#8d8590}
.ticks span{position:absolute;transform:translateX(-50%);white-space:nowrap}
.ticks span:first-child{transform:none;left:0!important}.ticks span:last-child{transform:none;left:auto!important;right:0}
.ddtwo{display:grid;grid-template-columns:1fr 1px 1fr;align-items:center;margin-top:16px;padding-top:14px;border-top:1px solid var(--line);text-align:center}
.ddtwo>i{height:44px;background:var(--line)}.ddtwo b{display:block;font-family:Nunito;font-weight:800;font-size:28px;color:var(--fi);line-height:1.1}.ddtwo span{font-size:13.5px;color:#4f4a55}
.ddex{font-size:12.5px;color:#6c6875;text-align:center;margin-top:10px}
.ddtot{background:#fdeef2;border-radius:18px;padding:12px 12px 12px;margin-top:14px;text-align:center}
.ddtot b{display:block;font-family:Nunito;font-weight:800;font-size:28px;color:var(--fi);line-height:1.1}.ddtot>span{font-size:13.5px;color:#4f4a55}
.ddleg{display:grid;grid-template-columns:repeat(3,1fr);margin-top:10px;text-align:left}.ddleg div{display:flex;gap:5px;padding:0 4px;border-left:1px solid #f2d6e0}.ddleg div:first-child{border-left:0}
.ddleg em{flex:none;width:11px;height:11px;border-radius:3px;margin-top:3px}.ddleg b{display:block;font-family:Figtree;font-size:13px;font-weight:700;color:var(--ink);line-height:1.25}.ddleg span{display:block;font-size:11.5px;color:#6c6875;white-space:nowrap}
.ddpk{background:#fdeef2;border-radius:24px;padding:16px;margin-top:16px}.ddpk h3{font-size:19px;font-weight:700;margin:0 0 10px;color:var(--ink)}
.ddgap{display:flex;justify-content:space-between;font-size:12.5px;color:#4f4a55;margin-bottom:6px}
.ddseg{display:flex;height:58px;border-radius:14px;overflow:hidden;background:#fff;border:1px solid #f2d6e0}
.ddseg div{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;font-size:13.5px;line-height:1.2;color:var(--ink);font-weight:700;padding:0 4px}
.ddseg div span{font-weight:500;font-size:12.5px;color:#4f4a55}.ddseg .sa2{background:#b07a93;color:#fff}.ddseg .sa2 span{color:#f7e6ee}.ddseg .sa{background:var(--fi);color:#fff}.ddseg .sa span{color:#f7e6ee}.ddseg .sb{background:#f9d6e1}
.ddpk p{font-size:14px;color:#4f4a55;margin:10px 2px 0}
.ddtrio{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ddtrio div{background:#fff;border-radius:14px;padding:10px 8px;display:flex;gap:8px;align-items:center}
.ddtrio svg{flex:none;width:22px;height:22px;stroke:var(--fi);fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.ddtrio b{display:block;font-size:14px;font-weight:700;color:var(--ink)}.ddtrio span{font-size:12.5px;color:#4f4a55}
.ddchip{display:inline-flex;gap:6px;align-items:center;background:#fdeef2;border-radius:999px;padding:5px 11px;font-size:12.5px;color:#6b3550;margin-top:8px}.ddchip svg{width:14px;height:14px;stroke:var(--fi);fill:none;stroke-width:1.8}
.ddfine{font-size:12px;color:#8d8590;text-align:center;margin:16px 8px 0}
</style>'''

pos = lambda h: 4 + (h - 6) * 92 / 24   # 6 am .. 6 am, in % across the bar
TICKS = '<div class="ticks"><span style="left:0">6 am</span><span style="left:27%">Noon</span><span style="left:50%">6 pm</span><span style="left:73%">Midnight</span><span>6 am</span></div>'
ICONS = f'<div class="ddicons"><span style="left:{pos(7):.0f}%">{SUN}</span><span style="left:{pos(23.5):.0f}%">{MOON}</span></div>'
TABS = ['These first weeks', 'As he grows']

def tabs(k):
    return '<div class="tb3">' + ''.join(f'<span{" class=\"on\"" if i == k else ""}>{t}</span>' for i, t in enumerate(TABS)) + '</div>'

def bar(hours, cls=''):
    return f'<div class="ddbar {cls}">' + ''.join(f'<i style="left:{pos(h):.1f}%"></i>' for h in hours) + '</div>'

def rows(title, items):
    out = ''
    for n, (svg, t, l, chev) in enumerate(items):
        out += (f'<div class="r3" style="align-items:flex-start"><span class="i" style="background:{TINT[n % 5]}">{svg}</span>'
                f'<div{" style=\"flex:1\"" if chev else ""}><b>{t}</b><span>{l}</span></div>{CHEV if chev else ""}</div>')
    return f'<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">{title}</h2><div class="rows3">{out}</div></div></div>'

def gtk(t, l):
    return f'<div class="gtk gkb" style="margin-top:16px"><small>GOOD TO KNOW</small><b>{t}</b><span>{l}</span></div>'

def page(k, eyebrow, h1, lead, body):
    sec = (f'<section class="wph" id="E">\n <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>\n'
           f' <div class="k">{eyebrow}</div>\n <h1>{h1}</h1>\n <p class="lead">{lead}</p>\n {body}\n'
           ' <p class="ddfine">Examples, not schedules. Follow his&nbsp;cues.</p>\n</section>')
    return head.replace('</head>', CSS + '</head>', 1) + sec + '</div></body></html>'

# ---------- Nursing / bottle (nursing words; bottle families get SWAPs in feed-v3.js) ----------
# Copy pass Dec 10 (Yarden): read top to bottom as one story. Why it feels like a marathon: each feed eats most of
# the gap, so little time is left before it starts over. No question answered with a question.
# First weeks: 10 feeds x 30 min = 5 hours. As he grows: 7 feeds x 15 min = 1¾ hours (KidsHealth: 5–10 min a side once skilled).
def gapcard(title, start, end, segs, note):
    seg = ''.join(f'<div class="{c}" style="flex:{w}">{t}<span>{m}</span></div>' for c, t, m, w in segs)
    return f'<div class="ddpk"><h3>{title}</h3><div class="ddgap"><span>{start}</span><span>{end}</span></div><div class="ddseg">{seg}</div><p>{note}</p></div>'

NURSE = [
    dict(h3='Milk, around the clock.', feeds=[6.5, 8.8, 11.2, 13.6, 16, 18.2, 20.2, 22.6, 1.5 + 24, 4 + 24],
         n='10 feeds', t='5 hours', ex='If each feed takes about 30 minutes.',
         gap=('Why it feels like a marathon.', '9 am · He starts feeding', '11 am · Next feed',
              [('sa', 'Nurse', '30 min', 25), ('sb', 'Change &amp; settle', '20 min', 17), ('', 'Left for you', '70 min', 58)],
              'About an hour before he’s hungry again and it all starts over. Some days, even&nbsp;less.'),
         g=('This part gets easier.', 'Feeds get quicker and the gaps get longer as he grows. You will get your day&nbsp;back.')),
    dict(h3='More room between feeds.', feeds=[6.5, 9.8, 13, 16.2, 19.2, 22, 3 + 24],
         n='7 feeds', t='1¾ hours', ex='If each feed takes about 15 minutes.',
         gap=('Now there’s room to breathe.', '9 am · He starts feeding', 'Noon · Next feed',
              [('sa', 'Nurse', '15 min', 14), ('sb', 'Burp &amp; play', '15 min', 14), ('', 'Left for you', '2½ hours', 72)],
              'Many babies also start sleeping one longer stretch at&nbsp;night.'),
         g=('Some days will still feel nonstop.', 'Growth spurts and fussy evenings can bring back close-together feeds for a few&nbsp;days.')),
]
for k, st in enumerate(NURSE):
    body = (f'<div class="dddcard">{tabs(k)}<h3>{st["h3"]}</h3>{ICONS}{bar(st["feeds"])}{TICKS}'
            f'<div class="ddtwo"><div><b>{st["n"]}</b><span>in 24 hours</span></div><i></i><div><b>{st["t"]}</b><span>spent nursing</span></div></div>'
            f'<p class="ddex">{st["ex"]}</p></div>'
            + gapcard(*st['gap'])
            + rows('A few things nobody tells&nbsp;you.', [
                (CLOCK, 'Count from the start.', 'The two hours begin when he starts feeding, not when he&nbsp;finishes.', False),
                (DROP, 'Some feeds are just snacks.', 'After a short feed, he may want more soon. That’s&nbsp;normal.', False),
                (UP, 'He gets quicker.', 'As nursing gets easier for him, feeds often get&nbsp;shorter.', True)])
            + gtk(*st['g']))
    open(f'exday_{k}.html', 'w').write(page(k, 'A day of feeds', 'Didn’t we just do this?', 'Newborns feed often, and each feed takes a while. No wonder the day feels like one long&nbsp;feed.', body))

# ---------- Exclusively pumping ----------
# First weeks: 10 bottles x 20 min (200) + 10 pumps x 20 min (200) + washing 50 min = 7½ hours.
# As he grows: 7 bottles x 15 min (105) + 8 pumps x 20 min (160) + washing 40 min = about 5 hours.
# Marathon card: one 2-hour gap = bottle 20, then burp & settle 30 (burping follows his feed), then pump & wash 25, leaving 45 minutes (Yarden).
PUMP = [
    dict(bottles=[6.5, 8.8, 11.2, 13.6, 16, 18.2, 20.2, 22.6, 25.5, 28], pumps=[7.6, 10, 12.4, 14.8, 17.1, 19.3, 21.4, 23.8, 26.6, 29.1],
         tot='7½ hours', leg=[('#884866', '10 bottles', '20 min each'), ('#7f9ccf', '10 pumps', '20 min each'), ('#f1b74e', 'Washing', '50 min')],
         gap=('Why it feels like a marathon.', '9 am · He starts feeding', '11 am · Next feed',
              [('sa', 'Bottle', '20 min', 17), ('sb', 'Burp &amp; settle', '30 min', 25), ('sa2', 'Pump &amp; wash', '25 min', 21), ('', 'Left for you', '45 min', 37)],
              'That’s all the time you have before he’s hungry again and it all starts&nbsp;over.')),
    dict(bottles=[6.5, 9.8, 13, 16.2, 19.2, 22, 27], pumps=[7.4, 10.4, 13.6, 16.8, 19.8, 22.8, 25, 28.4],
         tot='About 5 hours', leg=[('#884866', '7 bottles', '15 min each'), ('#7f9ccf', '8 pumps', '20 min each'), ('#f1b74e', 'Washing', '40 min')],
         gap=('Now there’s room to breathe.', '9 am · He starts feeding', 'Noon · Next feed',
              [('sa', 'Bottle', '15 min', 13), ('sb', 'Burp &amp; play', '20 min', 17), ('sa2', 'Pump &amp; wash', '25 min', 21), ('', 'Left for you', '2 hours', 49)],
              'Many babies also start sleeping one longer stretch at&nbsp;night.')),
]
GTK_P = ('Aim for regular, not perfect.', 'A late or interrupted pump now and then is fine. What counts is pumping&nbsp;regularly.')
for k, st in enumerate(PUMP):
    leg = ''.join(f'<div><em style="background:{c}"></em><p style="margin:0"><b>{a}</b><span>{b}</span></p></div>' for c, a, b in st['leg'])
    body = (f'<div class="dddcard">{tabs(k)}{ICONS.replace("class=\"ddicons\"", "class=\"ddicons\" style=\"margin-left:62px\"")}'
            f'<div class="ddlanes"><b>Bottles</b>{bar(st["bottles"], "sm")}<b>Pumps</b>{bar(st["pumps"], "sm pu")}</div>'
            f'<div style="margin-left:62px">{TICKS}</div>'
            f'<div class="ddtot"><b>{st["tot"]}</b><span>of feeding, pumping and washing a&nbsp;day.</span><div class="ddleg">{leg}</div></div></div>'
            + gapcard(*st['gap'])
            + rows('When he and the pump both need&nbsp;you.', [
                (CLOCK, 'Feed him first, then pump.', 'If both are due at once, he comes first. Pumping a little late is&nbsp;fine.', False),
                (BABY, 'If he fusses while you pump.', 'If you’re nearly done, talk to him or offer a pacifier. If he needs you, pause, set your milk upright and go to&nbsp;him.', False)]
                )[:-12] + f'<span class="ddchip">{INFO}You can finish the pump once he’s&nbsp;settled.</span></div></div>'
            + rows('A few ways to get time&nbsp;back.', [
                (STACK, 'Get a second set of pump parts.', 'Then you’re never waiting for the last set to wash and&nbsp;dry.', False),
                (BED, 'Keep him close while you pump.', 'A bassinet or safe play space nearby works. Your voice may be enough to settle&nbsp;him.', False),
                (TWO, 'Split the jobs.', 'If someone else is around, they can feed him while you&nbsp;pump.', False)])
            + gtk(*GTK_P))
    open(f'exday_p{k}.html', 'w').write(page(k, 'A day of feeds · Exclusively pumping', 'Feed. Pump. Wash. Repeat.', 'When you pump, every feed comes with a second job. His feed ends, but your work keeps&nbsp;going.', body))
print('ok')
