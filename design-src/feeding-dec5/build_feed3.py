# Dec 11 evening (Yarden's two full-page mocks): "A feed, start to finish", rebuilt from scratch.
# Numbered steps, one card per step, a burp intermission, an "until next time" card and a help card.
# Photos everywhere, as in the rest of the app. Latch close-ups (assets/feeding/fw/latch-*.jpg) are Canva photos with the mother covered by a muslin cloth, since we don't show breasts.
# Builds walk_nurse.html, walk_bottle_f.html, walk_bottle_bm.html, plus nholds.html (other nursing positions).
SRC = open('deck_feed.html').read()
HEAD = SRC[:SRC.index('<section')]
IMG = 'assets/feeding/fw/'
CH = '<svg class="c" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
I = {
 'clock': '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
 'drop': '<path d="M12 4s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>',
 'pause': '<path d="M9.5 7v10M14.5 7v10"/>',
 'leak': '<path d="M9 4s3.5 4 3.5 6.8a3.5 3.5 0 0 1-7 0C5.5 8 9 4 9 4z"/><path d="M16 11s2.5 2.9 2.5 4.9a2.5 2.5 0 0 1-5 0c0-2 2.5-4.9 2.5-4.9z"/>',
 'moon': '<path d="M18 14.5A7 7 0 0 1 9.5 6a7 7 0 1 0 8.5 8.5z"/>',
 'heart': '<path d="M12 19s-7-4.3-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 1.8C19 14.7 12 19 12 19z"/>',
 'nip': '<path d="M10 4h4l1 4H9zM8 8h8v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/><path d="M8 13h8"/>',
}
TINT = {'drop': '#e7effc', 'pause': '#fff3dc', 'leak': '#e6f5ec', 'nip': '#e7effc', 'moon': '#e7effc', 'heart': '#fdeef2', 'clock': '#fff'}
def ic(k): return f'<span class="ico" style="background:{TINT[k]}"><svg viewBox="0 0 24 24">{I[k]}</svg></span>'
def tiles(items, n=3, cls=''):
    out = ''.join(f'<figure><img src="{f if '/' in f else IMG + f + '.jpg?v=2'}"><figcaption><b>{t}</b>{f"<span>{s}</span>" if s else ""}</figcaption></figure>' for f, t, s in items)
    return f'<div class="tl t{n} {cls}">{out}</div>'
def step(n, title, sub, body, cls='cd'):
    sub = f'<p class="sb">{sub}</p>' if sub else ''
    head = f'<div class="sh"><span class="num">{n}</span><h2>{title}</h2></div>'
    if cls == 'hero':
        return f'<div class="stp hero">{head}{sub}{body}</div>'
    return f'<div class="stp">{head}{sub}<div class="cd">{body}</div></div>'
def row(icon, t, s): return f'<div class="ir">{ic(icon)}<div><b>{t}</b><span>{s}</span></div></div>'
def link(t): return f'<a class="lk8"><b>{t}</b>{CH}</a>'
def wide(src, pos, labels):
    tags = ''.join(f'<span class="ptag" style="{st}"><i></i>{t}</span>' for t, st in labels)
    return f'<div class="wide"><img src="{src}" style="object-position:{pos}">{tags}</div>'
def chips(*c): return '<div class="chips">' + ''.join(f'<span>{x}</span>' for x in c) + '</div>'
def timer(lab, num, l1, l2): return (f'<div class="tm">{ic("clock")}<div><b class="tl1">{lab}</b><div class="big">{num}</div>'
                                     f'<span>{l1}</span><b class="tl2">{l2}</b></div></div>')
BOTTLE = lambda ang, c: (f'<svg viewBox="0 0 120 70"><g transform="rotate({ang} 60 35)"><rect x="34" y="24" width="52" height="22" rx="8" fill="#fbf3ea" stroke="{c}" stroke-width="2.4"/>'
                         f'<rect x="40" y="31" width="40" height="13" rx="4" fill="#f4dfc5"/><rect x="26" y="22" width="10" height="26" rx="3" fill="{c}" opacity=".85"/>'
                         f'<path d="M26 28c-6 0-11 3-12 7 1 4 6 7 12 7z" fill="#f2c6b8" stroke="{c}" stroke-width="2"/></g></svg>')

hungry = step(1, 'Catch him before the cry.', 'He’ll usually give you a little heads-up that he’s ready to&nbsp;eat.',
    tiles([('assets/feeding_new/hungry-root.png', 'Searching', ''), ('assets/feeding/cue-2.jpg', 'Sucking hands', ''), ('cue-lips', 'Smacking lips', '')])
    + '<div class="inner"><b>Already crying?</b><span>Hold him close to calm him a little. Feeding is easier once he’s&nbsp;settled.</span></div>', 'hero')
burp = lambda sub, extra: (f'<div class="inter stp"><div class="ey">A little intermission</div><h2>Time for a burp?</h2><p class="sb">{sub}</p>'
    + tiles([('assets/feeding/nb-burp.jpg', 'Shoulder', ''), ('assets/feeding/burp-sitting.jpg', 'Sitting up', ''), ('assets/feeding/burp-tummy.jpg', 'Tummy down', '')], cls='big')
    + '<p class="nt">Support his head, then gently pat his&nbsp;back.</p>'
    + '<div class="okc"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg><span>No burp after a few minutes? That’s&nbsp;okay.</span></div>' + extra + '</div>')
def help_card(sub, safety):
    return (f'<div class="hc"><a class="hrow">{ic("heart")}<div><b>Feeding not going smoothly?</b><span>{sub}</span></div>{CH}</a>'
            f'<p class="sf">{safety}</p></div>')
def nxt(title, ey, line): return f'<div class="nx"><div class="ey">{ey}</div><h2>{title}</h2><p>{line}</p></div>'

NURSE = [
  hungry,
  step(2, 'Get yourselves comfy.', 'Bring him up to you, rather than leaning down to&nbsp;him.',
    wide('assets/feeding/hold-cradle2.jpg', '50% 45%', [('Shoulders supported', 'left:10px;top:10px'), ('Tummy facing you', 'right:10px;top:44%'), ('Head &amp; body aligned', 'left:10px;bottom:10px')])
    + '<hr>' + link('Other nursing positions')),
  step(3, 'Wait for that big yawn.', '',
    tiles([('latch-line', 'Line him up', 'Nose to nipple.'), ('latch-wide', 'Open wide', 'Brush his top lip.'), ('latch-in', 'Bring him in', 'Chin first, nose clear.')])
    + '<hr><h3>How does that feel?</h3><div class="ok2">'
      f'<figure class="g"><img src="{IMG}latch-good.jpg?v=2"><figcaption><b>Comfortable pulling</b><span>Rounded cheeks. Deep latch.</span></figcaption></figure>'
      f'<figure class="r"><img src="{IMG}latch-pinch.jpg?v=2"><figcaption><b>Pinching or pain</b><span>Tight lips, a tense face.</span></figcaption></figure></div>'
    + '<p class="nt">Hurts? Slip a clean finger into the corner of his mouth to break the seal, then try&nbsp;again.</p><hr>' + link('See a good latch up close')),
  step(4, 'Found your rhythm?', 'Look for deeper sucks and little swallows. That’s milk going&nbsp;in.',
    timer('Still going?', '20–45 min', 'Many newborn feeds take this long. He’ll often get quicker as he&nbsp;grows.', 'Watch his swallows, not the clock.')
    + link('How long should a feed take?') + '<hr>'
    + row('drop', 'Slowing down already?', 'Gently squeeze your breast to help milk flow&nbsp;again.') + '<hr>'
    + row('pause', 'Pulling off or coughing?', 'Pause and let him settle. Milk may be flowing too&nbsp;quickly.') + '<hr>'
    + row('leak', 'The other side is leaking.', 'Keep a burp cloth&nbsp;handy.')),
  burp('Try one of these holds when he comes off the first breast or seems&nbsp;uncomfortable.',
       '<div class="os"><span class="ico" style="background:#fff3dc"><svg viewBox="0 0 24 24"><path d="M4 9h13l-3-3M20 15H7l3 3"/></svg></span><div><b>Then offer the other side.</b><span>He might want seconds. He doesn’t have to take&nbsp;both.</span></div></div>'),
  step(5, 'Hello, milk-drunk baby.', 'Let his cues, rather than the clock, tell you when he’s&nbsp;done.',
        tiles([('assets/feeding/fw/real-turn.jpg', 'Lets go or turns away', 'Or closes his mouth.'), ('assets/feeding/full.jpg', 'Relaxes his little body', 'Open hands, not tight&nbsp;fists.')], n=2, cls='tall')
        + '<hr><div class="soft">' + row('moon', 'Dozing off before he’s finished?', 'Try a burp or diaper change. Early babies often need&nbsp;this.') + '</div>'),
  '<div class="fin"><span><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></span><h2>That’s a feed!</h2><p>Every one gets a little easier, for both of&nbsp;you.</p></div>',
  nxt('Switch it up.', ey='Next feed', line= 'Start your next feed on the breast he took second, or the one he didn’t&nbsp;take.'),
  help_card('Sore nipples, a sleepy baby or a feed that seems to go on&nbsp;forever?',
            'Too sleepy to feed or hard to wake? Get urgent care. Can’t wake him? Call&nbsp;911.'),
]

def bottle(bm):
    left = ('Leftover breast milk can be used within 2 hours after he finishes. Then toss&nbsp;it.' if bm
            else 'Toss leftover formula an hour after he started. Don’t save it for the next&nbsp;feed.')
    return [
      hungry,
      step(2, 'Get yourselves comfy.', 'Hold him close, with his head supported and his body slightly&nbsp;upright.',
        wide('assets/feeding_new/bottle-paced.png', '50% 45%', [('Slightly upright', 'left:10px;top:10px'), ('Face in view', 'right:10px;top:10px'), ('Head supported', 'left:10px;bottom:10px')])
        + '<hr><p class="nt">Always hold him and his bottle during a feed. Never prop the&nbsp;bottle.</p>'),
      step(3, 'Let him take the lead.', 'His own pace helps him notice when he’s&nbsp;full.',
        tiles([('assets/feeding/fw/real-offer.jpg', 'Offer', 'Brush his top lip.'), ('assets/feeding/fw/real-wait.jpg', 'Wait', 'Let him open wide.'), ('assets/feeding/newborn-bottle.jpg', 'Tilt', 'Bottle nearly horizontal.')])
        + '<hr><h3>A little tilt is all you need.</h3><div class="ok2 sv2">'
          '<figure class="g"><img src="assets/feeding_new/flow-right.png" style="object-position:40% 50%"><figcaption><b>✓ Nice and level</b></figcaption></figure>'
          '<figure class="r"><img src="assets/feeding_new/flow-steep2.png" style="object-position:45% 50%"><figcaption><b>× Too steep</b></figcaption></figure></div>'
        + '<p class="tx">Tip it just enough for milk to flow, so he can drink at his own&nbsp;pace.</p>'),
      step(4, 'Sip, pause, repeat.', 'Give him time to suck, swallow and breathe. Let him take little&nbsp;breaks.',
        timer('No rush.', '15–20 min', 'A paced bottle often takes this long. Give him time for little&nbsp;breaks.', 'Let him tell you when he’s done.')
        + link('How long should a bottle take?') + '<hr>'
        + row('pause', 'Gulping or spilling milk?', 'Lower the bottle to pause the flow. He may need a slower&nbsp;nipple.') + '<hr>'
        + row('nip', 'Working hard but barely drinking?', 'Check for a blocked nipple. He may need a faster&nbsp;flow.')),
      burp('Try one of these holds when he takes a break or starts&nbsp;squirming.', ''),
      step(5, 'Hello, milk-drunk baby.', 'Milk left in the bottle? That’s okay. No need to coax him to&nbsp;finish.',
        tiles([('assets/feeding/fw/real-turn.jpg', 'Lets go or turns away', 'Or closes his mouth.'), ('assets/feeding/full.jpg', 'Relaxes his little body', 'Open hands, not tight&nbsp;fists.')], n=2, cls='tall')
        + '<hr><div class="soft">' + row('moon', 'Dozing off before he’s finished?', 'Try a burp or diaper change. Early babies often need&nbsp;this.') + '</div>'),
      '<div class="fin"><span><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></span><h2>That’s a feed!</h2><p>Every one gets a little easier, for both of&nbsp;you.</p></div>',
      nxt('A little milk left over?', ey='After the feed', line=left),
      help_card('Gulping, fussing or taking a long time to&nbsp;finish?',
                'Too sleepy to feed or hard to wake? Get urgent care. Can’t wake him? Call&nbsp;911.'),
    ]

CSS = ('<style>'
 '.lead{margin-bottom:6px}'
 '.stp{margin-top:22px}.sh{display:flex;align-items:center;gap:10px}'
 '.num{width:26px;height:26px;border-radius:50%;background:#f3dde4;color:#8f2f5a;font-size:13.5px;font-weight:700;display:grid;place-items:center;flex:none}'
 'h2{font-size:20px;line-height:1.25;margin:0}.sb{font-size:15px;color:#5d5560;line-height:1.45;margin:6px 0 0}'
 '.cd{background:#fff;border-radius:20px;padding:14px;margin-top:12px;box-shadow:0 1px 2px rgba(60,40,50,.04)}'
 '.hero{background:#f6e1e7;border-radius:22px;padding:16px 14px 14px;margin-top:16px}.hero .num{background:#8f2f5a;color:#fff}'
 '.hero .tl{margin-top:14px}'
 '.tl{display:grid;gap:8px}.t3{grid-template-columns:repeat(3,1fr)}.t2{grid-template-columns:repeat(2,1fr)}'
 '.tl figure{margin:0}.tl img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block;background:#f6e1e7}'
 '.tl figcaption{margin-top:7px;font-size:14px;line-height:1.3}.tl figcaption b{display:block;font-weight:650}.tl figcaption span{display:block;color:#6c6875;margin-top:2px}'
 '.tl.ctr figcaption{text-align:center}'
 '.inner{border-top:1px solid rgba(143,47,90,.16);padding:14px 0 0;margin-top:16px}.inner b,.os b{display:block;font-size:15.5px}.inner span,.os>div>span{display:block;font-size:14.5px;color:#5d5560;margin-top:3px;line-height:1.45}'
 '.wide img{width:100%;aspect-ratio:2/1;object-fit:cover;border-radius:14px;display:block}'
 '.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.chips span{background:#f5efe9;border-radius:8px;padding:5px 9px;font-size:13px;color:#4f4a55}'
 'hr{border:0!important;border-top:1px solid #f0e8e4!important;height:0!important;background:none!important;margin:12px 0!important}'
 '.lk8{display:flex;align-items:center;justify-content:space-between;text-decoration:none;color:#8f2f5a}.lk8 b{font-size:14.5px;font-weight:650}'
 '.c{width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}'
 'h3{font-size:15.5px;margin:0 0 10px}'
 '.ok2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ok2 figure{margin:0;border-radius:14px;padding:8px 8px 10px}'
 '.ok2 .g{background:#e8f0e6}.ok2 .r{background:#f8e5e8}.ok2 img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;display:block}'
 '.ok2 figcaption{margin-top:8px;font-size:13.5px;line-height:1.35}.ok2 figcaption b{display:block;font-weight:650}.ok2 .g b{color:#3f6b4a}.ok2 .r b{color:#a3344f}.ok2 figcaption span{display:block;color:#6c6875}'
 '.ok2.sv2 figcaption{text-align:center}'
 '.nt,.tx{font-size:14.5px;color:#5d5560;line-height:1.45;margin:10px 0 0}.tx{font-size:15px;color:#4f4a55}'
 '.fn{font-size:13px;color:#7a7480;line-height:1.4;margin:10px 0 4px}'
 '.tm{display:flex;gap:12px;padding:2px 0 0}.tm .ico{background:#fdeee6}'
 '.tm .tl1{font-size:14.5px}.tm .big{font-size:24px;font-weight:700;color:#8f2f5a;margin:2px 0 4px}.tm>div>span{display:block;font-size:14px;color:#5d5560;line-height:1.45}.tm .tl2{display:block;font-size:14px;margin-top:6px}'
 '.ico{width:34px;height:34px;border-radius:50%;background:#f7e6ec;display:grid;place-items:center;flex:none}'
 '.ico svg{width:18px;height:18px;fill:none;stroke:#8f2f5a;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}'
 '.ir{display:flex;gap:12px;align-items:flex-start}.ir b{display:block;font-size:15.5px}.ir>div>span{display:block;font-size:14.5px;color:#5d5560;margin-top:2px;line-height:1.45}'
 '.inter{background:#fbf1e1;border-radius:22px;padding:16px 14px;margin-top:24px}.inter hr{border-top-color:#f0e2cc!important}'
 '.ey{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#a8702a}.inter h2{margin-top:6px}.inter .tl{margin-top:12px}'
 '.nx{background:#e8ecf7;border-radius:22px;padding:16px 16px 18px;margin-top:24px}.nx .ey{color:#4a5f93}.nx h2{margin-top:6px}.nx p{font-size:15px;color:#4f4a55;line-height:1.45;margin:6px 0 0}'
 '.hc{background:#fff;border:1.5px solid #f0c9d6;border-radius:20px;padding:14px 16px;margin:14px 0 8px}.hc .ico{width:38px;height:38px;border-radius:12px}.hc .ico svg{width:20px;height:20px;stroke:#a3465f}'
 '.hrow{display:flex;gap:12px;align-items:center;text-decoration:none;color:inherit}.hrow>div{flex:1}.hrow b{display:block;font-size:16px}.hrow>div>span{display:block;font-size:14.5px;color:#5d5560;margin-top:2px;line-height:1.4}.hrow .c{color:#8f2f5a}'
 '.sf{font-size:13px;color:#6c6875;line-height:1.45;margin:12px 0 0;padding-top:12px;border-top:1px solid #f0e8e4}'
 '.hold4{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}.hold4 figure{margin:0;background:#fff;border-radius:18px;padding:8px 8px 12px}'
 '.hold4 img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px;display:block}.hold4 b{display:block;font-size:15px;margin:8px 2px 0}.hold4 span{display:block;font-size:14px;color:#5d5560;line-height:1.4;margin:2px 2px 0}'
 '.tl.big img{aspect-ratio:1/1;border-radius:14px}.tl.ctr figcaption b{font-size:14px}.nt.cen{text-align:center;margin-top:14px}'
 '.okc{display:flex;align-items:center;gap:6px;margin:10px 0 0;font-size:13.5px;color:#6a5a3a}'
 '.okc svg{width:14px;height:14px;fill:none;stroke:#a8702a;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;flex:none}'
 '.os{display:flex;gap:12px;align-items:center;border-top:1px solid #efdcbc;padding:14px 0 0;margin-top:16px}.os .ico svg{stroke:#8f2f5a}'
 '.tl.tall img{aspect-ratio:4/5;border-radius:14px}'
 '.fist{font-size:13.5px;color:#6c6875;margin:12px 0 0;text-align:center}'
 '.tm+.lk8{margin-top:14px}.tm{margin-bottom:2px}'
 '.jp{position:sticky;top:0;z-index:5;display:flex;gap:4px;background:#f7f2ec;padding:8px 0;margin:12px 0 0}'
 '.jp span{flex:1 1 auto;text-align:center;padding:8px 6px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px #ebe3dd;font-size:12.5px;font-weight:600;color:#5d5560;cursor:pointer;white-space:nowrap}'
 '.jp span.on{background:#8f2f5a;color:#fff;box-shadow:none}'
 'h1,h2,.tl figcaption span,.ok2 figcaption span{text-wrap:balance}.sb,.lead,.tx,.nt,.inner span,.os span,.ir span,.nx p,.hrow span,.sf,.tm span{text-wrap:pretty}'
 '.soft{margin:0}'
 '.fin{text-align:center;padding:34px 10px 10px}.fin span{width:52px;height:52px;border-radius:50%;background:#e6f2e9;display:grid;place-items:center;margin:0 auto 12px}'
 '.fin span svg{width:26px;height:26px;fill:none;stroke:#3f7a54;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.fin h2{font-size:22px}.fin p{font-size:15px;color:#5d5560;margin:6px 0 0}'
 '.open{margin-top:16px}.open img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:22px;display:block}'
 '.wide{position:relative}.ptag{position:absolute;background:rgba(255,255,255,.94);border-radius:99px;padding:5px 10px 5px 8px;font-size:12.5px;font-weight:650;color:#2e2a38;display:flex;align-items:center;gap:6px;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.10)}'
 '.ptag i{width:7px;height:7px;border-radius:50%;background:#8f2f5a;box-shadow:0 0 0 2.5px #f6d0de}'
 '</style>')
TOP = '<div class="k">A feed, start to finish</div><h1>He’s hungry. Now what?</h1><p class="lead">Let’s go through a feed&nbsp;together.</p>'
def pills(*labels): return '<div class="jp">' + ''.join(f'<span{" class=\"on\"" if i == 0 else ""}>{l}</span>' for i, l in enumerate(labels)) + '</div>'
def page(name, parts, top=TOP, jp='', hero=''):
    out = HEAD.replace('</head>', CSS + '</head>', 1) + f'<section class="wph w3">{top}{hero}{jp}{"".join(parts)}</section></div></body></html>'
    open(name, 'w').write(out); print('ok', name, len(out))
page('walk_nurse.html', NURSE, hero='<div class="open"><img src="assets/feeding/cradle-real.jpg" style="object-position:50% 60%"></div>', jp=pills('Cues', 'Set up', 'Latch', 'Drinking', 'Burp', 'Full'))
page('walk_bottle_f.html', bottle(False), hero='<div class="open"><img src="assets/feeding/nb-pause.jpg" style="object-position:50% 55%"></div>', jp=pills('Cues', 'Set up', 'Start', 'Drinking', 'Burp', 'Full'))
page('walk_bottle_bm.html', bottle(True), hero='<div class="open"><img src="assets/feeding/nb-pause.jpg" style="object-position:50% 55%"></div>', jp=pills('Cues', 'Set up', 'Start', 'Drinking', 'Burp', 'Full'))
HOLDS = [('hold-cradle2', 'Cradle', 'His head rests in the bend of your&nbsp;arm.'),
         ('hold-crosscradle', 'Cross-cradle', 'Your other hand guides his head. Handy while&nbsp;learning.'),
         ('hold-laidback2', 'Laid-back', 'Lean back and let him lie tummy-down on&nbsp;you.'),
         ('hold-sidelying', 'Side-lying', 'Lie facing each other. Dozing off? Move him to his own bed&nbsp;after.')]
page('nholds.html', ['<div class="hold4">' + ''.join(f'<figure><img src="assets/feeding/{f}.jpg"><b>{t}</b><span>{s}</span></figure>' for f, t, s in HOLDS) + '</div>'],
     top='<div class="k">Nursing positions</div><h1>Find the hold that fits.</h1><p class="lead">Any hold works if he’s close and comfortable. Try a few and see what feels&nbsp;best.</p>')
# Guard (Dec 11): a bad edit once glued two sentences together ("...pat hisSupport his head... back.nbsp;back.").
import re as _re
from bs4 import BeautifulSoup as _BS
for _f in ('walk_nurse.html', 'walk_bottle_f.html', 'walk_bottle_bm.html', 'nholds.html'):
    _t = _BS(open(_f).read(), 'lxml').select_one('section').get_text(' ', strip=True)
    _bad = _re.findall(r'nbsp|[a-z][A-Z][a-z]|[a-z]\.[a-z]', _t)
    assert not _bad, f'{_f}: garbled text {_bad}'
