# Dec 9 (Yarden): topping up felt bare. Short path + "A bottle isn't the only way" tap tiles + Good to know.
# Builds topup_0..2 from topup.html (one file per tile state).
import re
base = open('topup.html').read()
B = '<svg viewBox="0 0 24 24"><path d="M10 3h4M9 6h6l-1 3v10a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V9z"/></svg>'
T = '<svg viewBox="0 0 24 24"><path d="M5 20c0-6 3-9 7-9s7-3 7-7"/><circle cx="5" cy="20" r="1.2"/><path d="M17 4h4v4"/></svg>'
C = '<svg viewBox="0 0 24 24"><path d="M6 8h11l-1.2 10.5a2 2 0 0 1-2 1.5H9.2a2 2 0 0 1-2-1.5z"/><path d="M17 10h1.5a2 2 0 0 1 0 4H17"/></svg>'
TILES = [(B, 'var(--t2)', 'Bottle', 'Slow flow', 'The most common way.', 'A slow-flow nipple and pauses keep the pace like&nbsp;nursing.'),
         (T, 'var(--t5)', 'Tube', 'At the breast', 'A thin tube by your nipple.', 'He gets the top-up while he nurses. A lactation consultant can set it&nbsp;up.'),
         (C, 'var(--t3)', 'Cup', 'Or a spoon', 'Handy for tiny amounts.', 'Often used in the first days. Go slowly and let him take each&nbsp;sip.')]
CSS = ('<style>.ftw{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}'
       '.ft3{background:#fff;border-radius:16px;padding:12px 6px 10px;text-align:center;box-shadow:0 0 0 1.5px #f1dbe4 inset}.ft3.on{box-shadow:0 0 0 2.5px #8f2f5a inset}'
       '.ft3 .tic{width:46px;height:46px;border-radius:50%;margin:0 auto;display:grid;place-items:center}.ft3 .tic svg{width:24px;height:24px;fill:none;stroke:#8f2f5a;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}'
       '.ft3 b{display:block;font-size:15px;margin-top:8px;line-height:1.2}.ft3 span.s{display:block;font-size:13px;color:#6d6168;margin-top:2px}'
       '.fcap{background:#fff;border-radius:14px;padding:12px 14px;margin-top:12px}.fcap b{display:block;font-size:15.5px}.fcap span{display:block;font-size:14px;color:#4f4a55;margin-top:2px;line-height:1.45}</style>')
for k in range(3):
    tiles = ''.join(f'<div class="ft3{" on" if i == k else ""}"><span class="tic" style="background:{bg}">{svg}</span><b>{n}</b><span class="s">{s}</span></div>' for i, (svg, bg, n, s, _, _) in enumerate(TILES))
    card = (f'<div class="cmpc" style="margin-top:16px"><h2 style="margin:0;font-size:18px">A bottle isn’t the only way.</h2><div class="ftw">{tiles}</div>'
            f'<div class="fcap"><b>{TILES[k][4]}</b><span>{TILES[k][5]}</span></div></div>')
    gtk = ('<div class="gtk gkb" style="margin-top:16px"><small>GOOD TO KNOW</small><b>The amount can change.</b>'
           '<span>His pediatrician checks his weight and tells you when to adjust the&nbsp;top-up.</span></div>')
    s = base
    i = s.index('<a class="mlk"')
    s = s[:i] + card + '\n' + gtk + '\n' + s[i:]
    s = s.replace('</head>', CSS + '</head>', 1)
    open(f'topup_{k}.html', 'w').write(s)
print('ok')
