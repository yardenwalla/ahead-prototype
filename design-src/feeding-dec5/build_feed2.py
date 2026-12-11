# Dec 11 (Yarden's mocks): "A feed, start to finish" as one continuous page. v2 (her 1:44 pm mock): no rail;
# "01 / Hungry" labels, the old hand-off lines become the step titles, hairline dividers, a centered finish. Pills jump to a step and follow the scroll. Builds deck_feed2.html.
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
ROWCH = '<svg class="c" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
def step(i, name, title, sub, body):
    sub = f'<p class="sb">{sub}</p>' if sub else ''
    return f'<div class="stp"><div class="eb">0{i + 1} / {name}</div><h2>{title}</h2>{sub}{body}</div>'
def card(cls, inner): return f'<div class="cd {cls}">{inner}</div>'
def tip(t, l): return f'<div class="tp"><b>{t}</b><span>{l}</span></div>'
def link(t, sub=''):
    sub = f'<span>{sub}</span>' if sub else ''
    return f'<a class="lk7"><span class="lt"><b>{t}</b>{sub}</span>{ROWCH}</a>'
steps = [
  step(0, 'Hungry', 'He’ll ask before he cries.', '',
       pic_hungry + '<p class="tx">Stirring or smacking his lips? That’s your&nbsp;moment.</p>'
       + card('', tip('Already crying?', 'Crying is a late hunger cue. Try calming him a little before helping him&nbsp;latch.'))),
  step(1, 'Latch', 'Milk time. Let’s get comfy.', 'Find a hold that works for both of&nbsp;you.',
       holds + '<p class="tx">Bring him up to you, tummy to tummy. A pillow saves your&nbsp;back.</p>'
       '<h3>Now wait for that big yawn.</h3>'
       f'<div class="tr">{nose}<div><b>Nose to nipple.</b><span>Let him tip his head back and open&nbsp;wide.</span></div></div>'
       f'<div class="tr">{chin}<div><b>Chin first.</b><span>Bring him in close when his mouth&nbsp;opens.</span></div></div>'
       + card('bl', tip('How does it feel?', 'A gentle tug is normal. Pinching? Break the suction with a clean finger and try&nbsp;again.')
              + link('See a good latch up close') + '<hr>' + link('Still not quite right?', 'Common struggles and what&nbsp;helps.'))),
  step(2, 'Drinking', 'He’s on! Now, is he drinking?', 'Watch for a change in&nbsp;rhythm.',
       md3 + '<p class="tx">See that little pause at his chin? That’s a swallow. You might hear it,&nbsp;too.</p>'
       + card('', tip('Other side leaking?', 'Keep a burp cloth or milk catcher&nbsp;handy.') + '<hr>'
              + tip('You might be here a while.', 'Watch his swallowing and cues, not the&nbsp;clock.') + link('How long should a feed take?'))
       + '<h3>Time for a little intermission.</h3><p class="tx">Try a burp if he needs one, then offer the other&nbsp;side.</p>'
       + burps + '<p class="tx">He doesn’t have to take&nbsp;both.</p>'),
  step(3, 'Full', 'Hello, milk-drunk baby.', '',
       pic_full + '<p class="tx">He may let go or turn away. His whole little body might&nbsp;relax.</p>'
       + card('bl', tip('Dozing off already?', 'Sleepy doesn’t always mean full. Barely drinking? A diaper change may help wake&nbsp;him.')
              + link('Is he getting enough?'))),
]
done = ('<div class="fin"><span class="ck"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></span>'
        '<h2>That’s a feed!</h2><p>Next time, start with the breast you offered second (or didn’t&nbsp;use).</p></div>')
pills = '<div class="jp">' + ''.join(f'<span>{n}</span>' for n in ['Hungry', 'Latch', 'Drinking', 'Full']) + '</div>'
CSS = ('<style>'
 '.jp{position:sticky;top:0;z-index:5;display:flex;gap:6px;background:var(--bg,#f7f2ec);padding:8px 0;margin:10px 0 6px}'
 '.jp span{flex:1;text-align:center;padding:9px 2px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px #ebe3dd;font-size:14px;font-weight:600;color:#5d5560}.jp span.on{background:#8f2f5a;color:#fff;box-shadow:none}'
 '.stp{padding:22px 0 26px}.stp+.stp{border-top:1px solid #e8e0da}'
 '.stp .eb{font-size:12px;font-weight:700;letter-spacing:.08em;color:#8f2f5a;text-transform:uppercase}'
 '.stp h2{font-size:24px;line-height:1.2;margin:6px 0 0}.stp .sb{font-size:15px;color:#5d5560;margin:8px 0 0}'
 '.stp h3{font-size:17px;margin:22px 0 0}'
 '.stp .pic,.stp .vis{margin-top:14px}.stp .pic{border-radius:20px}'
 '.stp .pic.holds{background:none!important;padding:0!important;border-radius:0!important;gap:8px}.stp .pic.holds>*{border-radius:16px;overflow:hidden}'
 '.stp .vis{border-radius:20px;min-height:0!important}'
 '.stp .mini{margin-top:12px!important}'
 '.stp .tx{font-size:15px;color:#4f4a55;line-height:1.5;margin:12px 0 0}'
 '.stp .cd{background:#fff;border-radius:18px;padding:4px 16px;margin-top:14px;box-shadow:inset 0 0 0 1px #eee6e0}.stp .cd.bl{background:#eceefa;box-shadow:none}'
 '.stp .cd hr{border:0;border-top:1px solid #e4e0ea;margin:0}.stp .cd:not(.bl) hr{border-color:#f0e8ec}'
 '.stp .tp{padding:12px 0 10px}.stp .tp b{display:block;font-size:16px}.stp .tp span{display:block;font-size:14.5px;color:#5d5560;margin-top:3px;line-height:1.45}'
 '.stp .lk7{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 0 12px;text-decoration:none;color:#8f2f5a}'
 '.stp .lk7 .lt b{display:block;font-size:14.5px;font-weight:650;color:#8f2f5a}.stp .lk7 .lt span{display:block;font-size:14.5px;color:#5d5560;margin-top:2px}'
 '.stp hr+.lk7{padding-top:12px}'
 '.stp .lk7 .c{width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}'
 '.stp .tr{display:flex;gap:14px;align-items:center;margin-top:12px}.stp .tr b{display:block;font-size:16px}.stp .tr span{display:block;font-size:14.5px;color:#5d5560;line-height:1.4;margin-top:2px}'
 '.stp .th{width:92px;height:62px;border-radius:14px;overflow:hidden;flex:none;background:#fbe9ee}.stp .th svg{width:100%;height:100%;display:block}'
 '.fin{text-align:center;padding:30px 12px 12px;border-top:1px solid #e8e0da}.fin .ck{width:46px;height:46px;border-radius:50%;background:#e4efe5;display:grid;place-items:center;margin:0 auto 12px}'
 '.fin .ck svg{width:22px;height:22px;fill:none;stroke:#4f7a5a;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.fin h2{font-size:26px;margin:0}.fin p{font-size:15px;color:#5d5560;margin:8px 0 0;line-height:1.45}'
 '</style>')
sec = soup.select('section.wph')[0]
head_html = src[:src.index('<section')]
k = str(sec.select_one('.k')); h1 = str(sec.select_one('h1'))
lead = '<p class="lead">Let’s go through a feed together, from his first little clues to his last&nbsp;sip.</p>'
out = head_html.replace('</head>', CSS + '</head>', 1) + f'<section class="wph">{k}{h1}{lead}{pills}<div class="rail">{"".join(steps)}{done}</div></section></div></body></html>'
open('deck_feed2.html', 'w').write(out)
print('ok', len(out))
