# Feeding · Milk feeds · night pages v8 (Dec 11), Yarden's mock "Same milk. Different timing."
# Bottle + nursing versions. Flow: the shift (top) -> fill him up by day and at bedtime -> dream feed -> cutting back at night -> why he may still wake.
from build_day import CSS, rows, IC
from build_night4 import CSS4
from build_night7 import CSS7, SUN, MOON, IC as _IC
CSS8 = '''<style>
.sh{display:grid;grid-template-columns:96px 1fr;gap:10px 10px;align-items:center;margin-top:14px}
.sh em{font-style:normal;font-size:13.5px;font-weight:700;color:#fff}
.sh .br{display:flex;height:30px;border-radius:10px;overflow:hidden}
.sh .br i{display:grid;place-items:center}.sh .br i svg{width:15px;height:15px;fill:none;stroke-width:1.9;stroke-linecap:round}
.sh .br .dy{background:#f6e3a6}.sh .br .dy svg{stroke:#8a6a12}.sh .br .nt{background:#c9b2ef}.sh .br .nt svg{stroke:#4b3a78}
.lg8{display:flex;gap:14px;justify-content:center;font-size:12px;color:#c9cade;margin-top:12px}.lg8 span{display:flex;gap:6px;align-items:center}.lg8 em{width:12px;height:12px;border-radius:3px}
.df{background:#fff6e3;border-radius:20px;padding:14px 16px 16px;margin-top:14px}.df small{font-size:11px;font-weight:800;letter-spacing:.8px;color:#a3601f}
.df b{display:block;font-size:17px;margin-top:4px}.df p{font-size:14px;color:#6d5a62;margin-top:3px;line-height:1.4}
.tlx{position:relative;height:66px;margin:12px 4px 4px}
.tlx .tr8{position:absolute;top:18px;left:0;right:0;height:16px;border-radius:8px;background:#ece4f7}
.tlx .sl{position:absolute;top:18px;height:16px;border-radius:8px;background:#b9c6ee}
.tlx .pin{position:absolute;top:13px;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:#8f2f5a;border:4px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.15)}
.tlx .l{position:absolute;font-size:12px;color:#6d5a62;white-space:nowrap}.tlx .l b{display:inline;font-size:12.5px;color:#8f2f5a;margin:0}
.df .hn{font-weight:700;color:#2f2430;margin-top:10px}
.stp{margin-top:6px}.stp div{display:flex;gap:10px;align-items:flex-start;padding:6px 0}.stp i{flex:none;width:22px;height:22px;border-radius:50%;background:#f3dcb0;color:#7a4a10;font:800 12px/22px Figtree,system-ui;text-align:center;font-style:normal}
.stp span{font-size:14px;color:#6d5a62;line-height:1.4}.stp b{display:inline;font-size:14px;color:#2f2430;margin:0}
.lk2{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1ebe8;margin-top:12px;padding-top:12px;font-size:15px;font-weight:600;color:#8f2f5a}
.lk2 svg{width:16px;height:16px;fill:none;stroke:#8f4a68;stroke-width:2.2;stroke-linecap:round}
.gk2 .lk2{border-color:#d3def4;color:#3d5f9e}.gk2 .lk2 svg{stroke:#3d5f9e}
.c5 .sub{font-size:14px;color:#7d6a72;margin:2px 0 2px;line-height:1.4}
</style>'''
CHEV = '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
def bar(day):
    return (f'<div class="br"><i class="dy" style="flex:{day}">{SUN.replace("<svg","<svg") }</i><i class="nt" style="flex:{100-day}">{MOON}</i></div>')
def top():
    return ('<div class="nv pd"><div class="tt">Same milk. Different timing.</div>'
      '<div class="sh"><em>Right now</em>' + bar(60) + '<em>Little by little</em>' + bar(74) + '<em>As he grows</em>' + bar(90) + '</div>'
      ''
      '<div class="cap"><span>Little by little, more of his milk moves into the day.</span></div></div>')
def dream(what):
    P = lambda h: (h - 19) / 7 * 100   # 7 pm → 2 am
    return ('<div class="df"><small>SOMETHING ELSE TO TRY</small><b>Ever heard of a dream feed?</b>'
      f'<p>{what} one more time as you head to bed, without waking him. His longest stretch then starts when yours does.</p>'
      '<div class="tlx"><div class="tr8"></div>'
      f'<div class="sl" style="left:0;width:{P(21.6):.1f}%"></div><div class="sl" style="left:{P(22.4):.1f}%;right:0;opacity:.55"></div>'
      f'<div class="pin" style="left:{P(22):.1f}%"></div>'
      '<div class="l" style="left:0;top:0">7 pm · His bedtime</div>'
      f'<div class="l" style="left:{P(22):.1f}%;top:44px;transform:translateX(-50%)"><b>10 pm · Dream feed</b>, your bedtime</div></div>'
      '<div class="stp">' + ''.join(f'<div><i>{i+1}</i><span><b>{t}</b> {d}</span></div>' for i, (t, d) in enumerate([
          ('Keep it dark and quiet.', 'No talking, no lights.'),
          ('Feed him while he’s drowsy.', 'Many babies drink without fully waking.'),
          ('Put him straight back down.', 'Skip the diaper change unless it’s needed.')])) + '</div>'
      '<p class="hn">Some swear by it. Others see no difference.</p></div>')
def page(kind):
    if kind == 'bottle':
        lead = 'Wouldn’t it be nice if he drank some of that milk during the day instead?'
        fill = [('sun', 'Offer full feeds by day.', 'The more he drinks by day, the less he needs at night.'),
                ('moon', 'One last little feed.', 'Offer a bottle before bed, even if he just ate.')]
        cut = ('Ready to cut back at night?', [
          ('clk', 'Pick one night feed.', 'Leave the others alone for now.'),
          ('btl', 'Make it a little smaller.', 'About ½ to 1 oz less every night or two.'),
          ('moon', 'Then settle him another way.', 'Once it’s down to an ounce or two, try patting and shushing instead.'),
          ('sun', 'Let the day make up for it.', 'He may take a bit more at daytime bottles. That’s the goal.')])
        dw = 'Give him a bottle'
    else:
        lead = 'Wouldn’t it be nice if more of his nursing happened during the day instead?'
        fill = [('sun', 'Feed before naps.', 'Sleepy babies are less distracted, so nap time is great for a full feed.'),
                ('moon', 'One last little feed.', 'Offer again before bed, even if he just fed.')]
        cut = ('Ready to cut back at night?', [
          ('clk', 'Pick one night feed.', 'Leave the others alone for now.'),
          ('drop', 'Make it a little shorter.', 'A minute or two less, every night or two.'),
          ('moon', 'Then send in a stand-in.', 'A partner’s cuddle can settle him when he’s not really hungry.'),
          ('sun', 'Keep daytime feeds strong.', 'It protects your supply. If you feel full at night, express a little.')])
        dw = 'Nurse him'
    return ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + CSS4 + CSS7 + CSS8 + '</head><body><section id="P">'
      '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
      '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 9 weeks</small></div><span></span></div>'
      f'<div class="k">FEEDING AT NIGHT</div><h1>Still on the night shift?</h1><p class="lead">{lead}</p>'
      + top()
      + '<div class="c5"><h2>Fill him up before the night.</h2>' + rows(fill) + '</div>'
      + dream(dw)
      + f'<div class="c5"><h2>{cut[0]}</h2><p class="sub">Once his doctor says he’s ready, go one small step at a time. Sick or teething? Just pause.</p>' + rows(cut[1]) +
        f'<div class="lk2">When can we start night weaning? {CHEV}</div></div>'
      + '<div class="gk2"><small>GOOD TO KNOW</small><b>Even a full baby wakes up.</b><span>His sleep is still developing. You’re not doing anything wrong.</span>'
        f'<div class="lk2">See how his sleep is changing {CHEV}</div></div>'
      + '<p class="nf">Examples, not schedules. Follow his cues.</p></section></body></html>')
if __name__ == '__main__':
    open('night8_bottle.html', 'w').write(page('bottle')); open('night8_nurse.html', 'w').write(page('nurse')); print('ok')
