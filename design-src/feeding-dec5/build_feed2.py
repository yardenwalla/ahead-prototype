# Dec 11 (Yarden's mock): "A feed, start to finish" as one continuous page with a numbered rail,
# instead of swipe cards. Pills jump to a step and follow the scroll. Builds deck_feed2.html.
import re
from bs4 import BeautifulSoup
src = open('deck_feed.html').read()
soup = BeautifulSoup(src, 'lxml')
cards = [x.select('.deck > .dk')[0] for x in soup.select('section.wph')]
pic_hungry = str(cards[0].select_one('.pic'))
holds = str(cards[1].select_one('.pic'))
md3 = str(cards[2].select_one('.vis'))
burps = str(cards[2].select_one('.mini'))
pic_full = str(cards[3].select_one('.pic'))
# Yarden's tag wording
pic_hungry = pic_hungry.replace('Mouth open, turning', 'Turning, mouth open')
pic_full = re.sub(r'(<span class="tag"[^>]*><i></i>)[^<]*(</span>)', lambda m, it=iter(['Relaxed face', 'Loose, relaxed hands']): m.group(1) + next(it) + m.group(2), pic_full)
md3 = md3.replace('Slow sucks, then a <b', 'Deep sucks, then a <b')
lat = BeautifulSoup(open('deck_latch.html').read(), 'lxml')
lcards = [x.select('.deck > .dk')[0] for x in lat.select('section.wph')]
def thumb(card):
    svg = card.select_one('.vis svg')
    svg['preserveaspectratio'] = 'xMidYMid slice'
    return f'<span class="th">{svg}</span>'
nose, chin = thumb(lcards[1]), thumb(lcards[3])
CH = '<svg class="c" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
CLOCK = '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>'
DROPI = '<svg viewBox="0 0 24 24"><path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/></svg>'
CLOCKI = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>'
CHECK = '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>'
def step(i, name, title, body, bridge=None):
    b = f'<p class="br" data-next="{i + 1}"><span>{bridge}</span><svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg></p>' if bridge else ''
    return f'<div class="stp"><span class="num">{i + 1}</span><div class="eb">{name}</div><h2>{title}</h2>{body}{b}</div>'
steps = [
  step(0, 'Hungry', 'He’ll ask before he cries.',
       pic_hungry + '<p class="tx">He might start stirring, smacking his lips or turning his head to look for milk. That’s your&nbsp;moment.</p>'
       '<div class="cd"><b>Already crying?</b><span>He’s really hungry now. Try calming him a little before helping him&nbsp;latch.</span></div>',
       'Milk time. Let’s get comfy.'),
  step(1, 'Latch', 'Find a hold that works for you.',
       holds + '<p class="tx">Bring him up to you with his body facing yours. A pillow can save you from hunching&nbsp;over.</p>'
       '<h3>Now wait for that big yawn.</h3>'
       f'<div class="tr">{nose}<div><b>Nose to nipple.</b><span>Let him tip his head back and open&nbsp;wide.</span></div></div>'
       f'<div class="tr">{chin}<div><b>Chin first.</b><span>Bring him in close when his mouth opens&nbsp;wide.</span></div></div>'
       '<div class="cd bl"><b>How does it feel?</b><span>A gentle tug is normal. If it pinches or hurts, break the suction with a clean finger and try&nbsp;again.</span>'
       f'<a class="lk7">See a good latch up close{CH}</a><hr><b class="sm">Still not quite right?</b><a class="lk7">Common struggles and what helps{CH}</a></div>',
       'He’s on! Now, is he drinking?'),
  step(2, 'Drinking', 'Watch for a change in rhythm.',
       md3 + '<p class="tx">See that little pause at his chin? That’s a swallow. You might hear it,&nbsp;too.</p>'
       '<div class="cd rows">'
       f'<div class="rw"><span class="ri" style="background:#fdf0d6">{DROPI}</span><div><b>Other side leaking?</b><span>Keep a burp cloth or milk catcher&nbsp;handy.</span></div></div>'
       f'<div class="rw"><span class="ri" style="background:#eceefa">{CLOCKI}</span><div><b>You might be here a while.</b><span>Newborn feeds take time. Watch his swallows and cues, not the&nbsp;clock.</span><a class="lk7">How long should a feed take?{CH}</a></div></div></div>'
       '<h3>Time for a little intermission.</h3><p class="tx">When he finishes the first side, try a burp if he needs one, then offer the other&nbsp;breast.</p>'
       + burps + '<p class="tx">He doesn’t have to take both sides every&nbsp;time.</p>',
       'And how do you know he’s done?'),
  step(3, 'Full', 'Hello, milk-drunk baby.',
       pic_full + '<p class="tx">He may let go, turn away or close his mouth. His whole little body might&nbsp;relax.</p>'
       f'<div class="cd bl"><b>Dozing off already?</b><span>Sleepy doesn’t always mean full. If he’s barely been drinking, try waking him with a diaper&nbsp;change.</span><a class="lk7">Is he getting enough?{CH}</a></div>'
       f'<div class="cd gr"><b class="ih">{CHECK}That’s a feed!</b><span>Next time, start with the breast you offered second (or didn’t&nbsp;use).</span></div>'),
]
pills = '<div class="jp">' + ''.join(f'<span>{n}</span>' for n in ['Hungry', 'Latch', 'Drinking', 'Full']) + '</div>'
CSS = ('<style>'
 '.jp{position:sticky;top:0;z-index:5;display:flex;gap:4px;background:#ebe4dd;border-radius:999px;padding:4px;margin:14px 0 18px}'
 '.jp span{flex:1;text-align:center;padding:9px 2px;border-radius:999px;background:#fff;font-size:14px;font-weight:600;color:#5d5560}.jp span.on{background:#8f2f5a;color:#fff}'
 '.rail{position:relative}.stp{position:relative;padding:0 0 34px 44px}'
 '.stp:before{content:"";position:absolute;left:12px;top:30px;bottom:6px;width:2px;background:#e6d3db;border-radius:2px}.stp:last-child:before{display:none}'
 '.stp .num{position:absolute;left:0;top:0;width:26px;height:26px;border-radius:50%;background:#8f2f5a;color:#fff;font-weight:700;font-size:13px;display:grid;place-items:center}'
 '.stp .eb{font-size:12.5px;font-weight:700;letter-spacing:.06em;color:#8f2f5a;text-transform:uppercase;line-height:26px}'
 '.stp h2{font-size:20px;margin:6px 0 12px}.stp h3{font-size:17px;margin:18px 0 8px}'
 '.stp .pic,.stp .vis{border-radius:18px;overflow:hidden}'
 '.stp .tx{font-size:15px;color:#4f4a55;line-height:1.5;margin:12px 0 0}'
 '.stp .cd{background:#fff;border-radius:16px;padding:13px 14px;margin-top:12px}.stp .cd.bl{background:#eceefa}.stp .cd.gr{background:#e6efe6}'
 '.stp .cd b{display:block;font-size:15.5px}.stp .cd span{display:block;font-size:14.5px;color:#5d5560;margin-top:3px;line-height:1.45}'
 '.stp .cd b.ih{display:flex;align-items:center;gap:8px}.stp .cd .ic{width:20px;height:20px;flex:none;fill:none;stroke:#8f2f5a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.stp .cd.gr .ic{stroke:#4f7a5a}'
 '.stp .cd hr{border:0;border-top:1px solid #d9dcf0;margin:12px 0}.stp .cd b.sm{font-size:15px}'
 '.stp .lk7{display:inline-flex;align-items:center;gap:3px;margin-top:8px;font-size:14.5px;font-weight:600;color:#8f2f5a;text-decoration:none}.stp .lk7 .c{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}'
 '.stp .tr{display:flex;gap:12px;align-items:center;margin-top:10px}.stp .tr b{display:block;font-size:15.5px}.stp .tr span{display:block;font-size:14.5px;color:#5d5560;line-height:1.4}'
 '.stp .th{width:92px;height:60px;border-radius:14px;overflow:hidden;flex:none;background:#fbe9ee}.stp .th svg{width:100%;height:100%;display:block}'
 '.stp .br{margin:18px 0 0;font-size:15.5px;font-weight:650;color:#8f2f5a;cursor:pointer}'
 '.rail{margin-top:4px}.stp{padding:0 0 36px 38px!important}.stp:before{left:11px!important;top:28px!important;bottom:8px!important;background:#eadbe1!important}'
 '.stp .num{width:24px!important;height:24px!important;font-size:12.5px!important}.stp .eb{line-height:24px!important;font-size:12px!important}'
 '.stp h2{font-size:21px!important;margin:4px 0 14px!important;line-height:1.25}'
 '.stp .pic{border-radius:20px}.stp .pic.holds{background:none!important;padding:0!important;border-radius:0!important;gap:8px}.stp .pic.holds>*{border-radius:16px;overflow:hidden}'
 '.stp .vis{background:none!important;padding:0!important;border-radius:0!important;min-height:0!important}.stp .md3>div:not(.ar){background:#fff!important;border:1px solid #f0e2e8}'
 '.stp .tx{margin:14px 0 0!important}'
 '.stp .cd{margin-top:14px!important;padding:14px 16px!important;border-radius:18px!important}'
 '.stp .cd.rows{padding:4px 16px!important}.stp .rw{display:flex;gap:12px;align-items:flex-start;padding:12px 0}.stp .rw+.rw{border-top:1px solid #f0e8ec}'
 '.stp .ri{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;flex:none}.stp .ri svg{width:18px;height:18px;fill:none;stroke:#8f2f5a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
 '.stp .rw b{display:block;font-size:15.5px}.stp .rw span{display:block;font-size:14.5px;color:#5d5560;line-height:1.45;margin-top:2px}'
 '.stp h3{font-size:17px!important;margin:22px 0 4px!important}'
 '.stp .mini{margin-top:12px!important}'
 '.stp .br{display:flex!important;align-items:center;justify-content:space-between;gap:10px;margin:22px 0 0!important;padding:13px 16px;border-radius:16px;background:#f6e7ed;font-size:15px!important}'
 '.stp .br svg{width:18px;height:18px;flex:none;fill:none;stroke:#8f2f5a;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
 '.jp{margin:16px 0 22px!important;box-shadow:0 6px 12px -10px rgba(60,40,50,.35)}'
 '</style>')
sec = soup.select('section.wph')[0]
head = src[:src.index('<section')]
k = str(sec.select_one('.k')); h1 = str(sec.select_one('h1'))
lead = '<p class="lead">Let’s go through a feed together, from his first little clues to his last&nbsp;sip.</p>'
out = head.replace('</head>', CSS + '</head>', 1) + f'<section class="wph">{k}{h1}{lead}{pills}<div class="rail">{"".join(steps)}</div></section></div></body></html>'
open('deck_feed2.html', 'w').write(out)
print('ok', len(out))
