# Dream feed subpage v9 (Dec 11): why it works (diagram), how to do it, one trick, honest good-to-know.
from build_day import CSS, rows
from build_night4 import CSS4
from build_night7 import CSS7
from build_night8 import CSS8
CSS9 = '''<style>
.dz{display:block;background:#fff;border-radius:22px;margin-top:16px;padding:16px 16px 14px;box-shadow:0 1px 2px rgba(60,30,45,.04),0 4px 14px rgba(60,30,45,.05)}
.dz .zt{display:block;font-size:17px;font-weight:700;color:#2f2430}
.dz .zp{display:block;position:relative;margin-top:14px}
.dz .zr{display:block;width:100%;position:relative;height:58px}
.dz .zr>small{position:absolute;top:0;left:0;font-size:12.5px;font-weight:700;color:#6d5a62}
.dz .zk{position:absolute;top:22px;left:0;right:0;height:14px;border-radius:7px;background:#f1ecf6}
.dz .zs{position:absolute;top:22px;height:14px;border-radius:7px;background:#b9c6ee}
.dz .zd{position:absolute;top:17px;width:24px;height:24px;margin-left:-12px;border-radius:50%;border:4px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.15)}
.dz .wk{background:#c0739a}.dz .fd{background:#e3a93a}
.dz .zn{position:absolute;top:42px;font-size:12px;color:#6d5a62;white-space:nowrap;transform:translateX(-50%)}.dz .zn b{display:inline;font-size:12px;color:#2f2430;margin:0}
.dz .zb{position:absolute;top:18px;bottom:22px;border-left:2px dashed #8f2f5a;opacity:.55}
.dz .za{position:relative;height:18px;font-size:12px;color:#8a7a80}.dz .za span{position:absolute;white-space:nowrap}
.dz .za .me{font-weight:700;color:#8f2f5a;transform:translateX(-50%)}
.dz p{font-size:14px;color:#6d5a62;line-height:1.4;margin-top:12px}.dz p b{display:block;font-size:15.5px;color:#2f2430;margin-bottom:2px}
</style>'''
P = lambda h: (h - 19) / 9 * 100   # 7 pm -> 4 am
def sl(a, b): return f'<div class="zs" style="left:{P(a):.1f}%;width:{P(b)-P(a):.1f}%"></div>'
def dot(h, c): return f'<div class="zd {c}" style="left:{P(h):.1f}%"></div>'
def nl(h, t, shift=0): return f'<div class="zn" style="left:calc({P(h):.1f}% + {shift}px)">{t}</div>'
def diagram():
    r1 = ('<div class="zr"><small>Without a dream feed</small><div class="zk"></div>' + sl(19, 23.5) + dot(23.5, 'wk')
          + nl(23.5, '<b>11:30</b> He’s up', 36) + '</div>')
    r2 = ('<div class="zr"><small>With a dream feed</small><div class="zk"></div>' + sl(19, 22.5) + sl(22.5, 27) + dot(22.5, 'fd') + dot(27, 'wk')
          + nl(22.5, '<b>10:30</b> Feed', -16) + nl(27, '<b>3 am</b> He’s up', -14) + '</div>')
    return ('<div class="dz"><div class="zt">Same feed, better timing.</div><div class="zp">' + r1 + r2
            + f'<div class="zb" style="left:{P(23):.1f}%"></div></div>'
            + f'<div class="za"><span style="left:0">7 pm</span><span class="me" style="left:{P(23):.1f}%">11 pm · You go to bed</span><span style="right:0">4 am</span></div>'
            + '<p><b>He was going to wake up for it anyway.</b>This way, it happens just before you fall asleep.</p></div>')
def page(kind):
    if kind == 'bottle':
        third = ('btl', 'Let him start on his own.', 'Touch the bottle to his lips. Sleepy babies often start sucking.')
        trick = ('Hand this one off.', 'Your partner does the dream feed while you get to bed early.')
    else:
        third = ('drop', 'Let him latch on his own.', 'Brush your nipple against his lips. Sleepy babies often root and latch.')
        trick = ('Make it the last thing you do.', 'Get ready for bed first, then feed him and go straight to sleep.')
    how = [('clk', 'Go in before he wakes.', 'Usually around 10 or 11 pm.'),
           ('moon', 'Keep it dark and sleepy.', 'Lights off, white noise on, no talking.'),
           third,
           ('crib', 'Burp, then straight back down.', 'Skip the diaper change unless it’s dirty.')]
    return ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + CSS4 + CSS7 + CSS8 + CSS9 + '</head><body><section id="P">'
      '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
      '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 9 weeks</small></div><span></span></div>'
      '<div class="k">FEEDING AT NIGHT</div><h1>Ever heard of a dream feed?</h1>'
      '<p class="lead">Feed him on your way to bed while he stays asleep, so his longest stretch starts when yours does.</p>'
      + diagram()
      + '<div class="c5"><h2>Here’s how.</h2>' + rows(how) + '</div>'
      + f'<div class="tr"><small>A LITTLE TRICK</small><b>{trick[0]}</b><span>{trick[1]}</span></div>'
      + '<div class="gk2"><small>GOOD TO KNOW</small><b>Not every baby takes to it.</b><span>If he wakes up fully or won’t eat, let it go. He may just not need it.</span></div>'
      + '<p class="nf">Examples, not schedules. Follow his cues.</p></section></body></html>')
if __name__ == '__main__':
    for k in ['bottle', 'nurse']:
        open(f'night8_{k}_dream.html', 'w').write(page(k))
    print('ok')
