# Milk feeds "Feeding at night" (Yarden's Dec 10 mock). Rewrites nt.html in place:
# a two-lane night chart (newborn weeks vs as he grows), a pumping card (dropped for families
# who don't pump, see DROP in feed-v3.js), wake-or-let-him-sleep rows, a trick, the help card.
import re
src = open('nt_v1.html').read()   # the approved Dec 7 page, kept as the source
head = src[:src.find('<section')]
MOON = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
SUNUP = '<svg viewBox="0 0 24 24"><path d="M4 18h16M7 18a5 5 0 0 1 10 0M12 6v3M5.6 10.6l1.8 1.4M18.4 10.6l-1.8 1.4"/></svg>'
CLOCK = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>'
CSS = '''<style>
.nzcz{background:#fff;border:1px solid var(--line);border-radius:26px;padding:16px;margin-top:18px}
.nzcz h3,.nzpz h3{font-size:19px;font-weight:700;color:var(--ink);margin:0 0 6px}
.nzlz{display:grid;grid-template-columns:78px 1fr;row-gap:10px;align-items:center}
.nzlz>b{font-size:13.5px;font-weight:700;color:var(--ink);line-height:1.2}
.nzbz{position:relative;height:32px;border-radius:12px;background:linear-gradient(90deg,#fff3dc 0%,#f9d3df 50%,#d9d2ee 100%)}
.nzbz i{position:absolute;top:50%;width:13px;height:13px;border-radius:50%;background:var(--fi);border:2.5px solid #fff;transform:translate(-50%,-50%);box-shadow:0 1px 3px #0000002a}
.nzkz{position:relative;height:16px;margin:8px 0 0 78px;font-size:12px;font-weight:600;color:#8d8590}.nzkz span{position:absolute;transform:translateX(-50%);white-space:nowrap}
.nzkz span:first-child{transform:none}.nzkz span:last-child{transform:none;left:auto!important;right:0}
.nziz{position:relative;height:20px;margin:6px 0 2px 78px}.nziz span{position:absolute;transform:translateX(-50%)}.nziz svg{width:17px;height:17px;stroke:var(--fi);fill:none;stroke-width:1.8;stroke-linecap:round}
.nzxz{font-size:12.5px;color:#6c6875;text-align:center;margin-top:10px}
.nzpz{background:#fdeef2;border-radius:24px;padding:16px;margin-top:16px}
.nzpz>small{display:block;font-size:12px;font-weight:800;letter-spacing:.8px;color:var(--fi);margin-bottom:4px}
.nzwz{display:grid;grid-template-columns:40px 1fr;row-gap:8px;align-items:center;margin-top:8px}
.nzwz>b{font-size:14px;font-weight:700;color:var(--ink)}
.nzrz{position:relative;height:26px;border-radius:13px;background:#fff}
.nzrz .z{position:absolute;top:0;bottom:0;border-radius:13px;background:#9db2d8;color:#fff;font-size:12.5px;font-weight:700;display:grid;place-items:center}
.nzrz .u{position:absolute;top:3px;bottom:3px;width:11%;border-radius:8px;background:#b45c84}
.nzqz{position:relative;height:30px;margin-left:40px}.nzqz span{position:absolute;transform:translateX(-50%);font-size:12px;font-weight:700;color:var(--fi);white-space:nowrap;text-align:center;line-height:1.2}
.nzpz p{font-size:14px;color:#4f4a55;margin:6px 2px 0}
.nzdz{background:#fff;border-radius:16px;padding:12px 14px;margin-top:12px}.nzdz b{display:block;font-size:15px;color:var(--ink)}.nzdz span{display:block;font-size:13.5px;color:#4f4a55;margin-top:2px}
</style>'''
x = lambda h: (h - 22) / 8 * 100          # 10 pm .. 6 am in %
xi = lambda h: 4 + x(h) * 0.92             # dots kept inside the rounded bar
dots = lambda hs: '<div class="nzbz">' + ''.join(f'<i style="left:{xi(h):.1f}%"></i>' for h in hs) + '</div>'
ticks = '<div class="nzkz"><span style="left:0">10 pm</span><span style="left:50%">2 am</span><span>6 am</span></div>'

chart = (f'<div class="nzcz"><h3>A little longer between feeds.</h3>'
         f'<div class="nziz"><span style="left:6%">{MOON}</span><span style="left:94%">{SUNUP}</span></div>'
         f'<div class="nzlz"><b>Newborn weeks</b>{dots([22.4, 24.2, 26.2, 28.2, 29.7])}<b>As he grows</b>{dots([22.4, 26.1, 29.7])}</div>'
         f'{ticks}<p class="nzxz">Examples, not a schedule.</p></div>')
# Pumping: he sleeps 10 pm–4:30 am; you still pump around 10 pm, 1 am and 4 am.
pump = (f'<div class="nzpz"><small>IF YOU’RE PUMPING</small><h3>He’s sleeping. Why are you still&nbsp;up?</h3>'
        '<div class="nzwz" style="margin-top:4px"><span></span><div class="nzkz" style="margin:0"><span style="left:0">10 pm</span><span style="left:50%">2 am</span><span>6 am</span></div>'
        f'<b>Him</b><div class="nzrz"><div class="z" style="left:0;width:{x(28.5):.0f}%">Asleep</div></div>'
        f'<b>You</b><div class="nzrz">' + ''.join(f'<div class="u" style="left:{max(0, x(h) - 5.5):.0f}%"></div>' for h in [22.3, 25, 28]) + '</div></div>'
        f'<div class="nzqz"><span style="left:{x(25):.0f}%">↑<br>Still pumping</span></div>'
        '<p>He may be ready to sleep longer before your body is ready for longer gaps between&nbsp;pumps.</p>'
        '<div class="nzdz"><b>Can I drop my night pump yet?</b><span>Once your supply is steady, you can usually stretch the gap little by little. Watch for fullness or a drop in milk, and ask a lactation consultant if you’re&nbsp;unsure.</span></div></div>')

sec = src[src.find('<section'):]
i = sec.find(' <p class="lead">'); j = sec.find(' <div class="mo"')
sec = sec[:i] + ' <p class="lead">A longer stretch might be around the corner. Night feeds are still&nbsp;normal.</p>\n ' + chart + '\n ' + pump + '\n' + sec[j:]
# Wake rows: Yarden's heading; keep "born early" and the pediatrician's OK.
sec = re.sub(r'<h2 style="margin-bottom:2px">Finally asleep\. Do I wake him\?</h2><p class="wzs">.*?</p>',
             '<h2 style="margin-bottom:2px">Wake him, or let him&nbsp;sleep?</h2>', sec, count=1)
sec = sec.replace('<b>Growing well at checkups?</b><span>With his pediatrician’s OK, let him sleep until he wakes hungry.</span>',
                  '<b>Gaining well at checkups?</b><span>With his pediatrician’s OK, let him wake you when he’s&nbsp;hungry.</span>')
sec = sec.replace('<b>Gaining slowly or born early?</b><span>Ask his pediatrician how long he can go at&nbsp;night.</span>',
                  '<b>Gaining slowly or born early?</b><span>Keep waking him for feeds as his pediatrician&nbsp;advised.</span>')
# Put the "keep waking" row first, as in the mock.
m = re.search(r'(<div class="r3">.*?Gaining well at checkups.*?</div></div>)\s*(<div class="r3">.*?Gaining slowly or born early.*?</div></div>)', sec, re.S)
sec = sec.replace(m.group(0), m.group(2) + '\n  ' + m.group(1))
open('nt.html', 'w').write(head.replace('</head>', CSS + '</head>', 1) + sec)
print('ok')
