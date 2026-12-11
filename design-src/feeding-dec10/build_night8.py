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
.hb{display:flex;gap:12px;align-items:center;padding:12px 0;border-top:1px solid #f1ebe8}.c5 h2+.hb{border-top:0;padding-top:8px}
.hb .ib{flex:none;display:grid;place-items:center}.hb>div{flex:1}.hb b{display:block;font-size:15.5px;color:#2f2430}.hb span{display:block;font-size:13.5px;color:#7d6a72;margin-top:2px;line-height:1.4}
.hb>svg{width:16px;height:16px;fill:none;stroke:#8f4a68;stroke-width:2.2;stroke-linecap:round;flex:none}
.shk{background:linear-gradient(160deg,#f9dde7,#fcebf0 60%,#fdf0ea);border-radius:24px;margin-top:16px;padding:18px 14px 16px;text-align:center}
.shk .row{display:flex;align-items:flex-end;justify-content:center;gap:6px}
.shk .sk{display:flex;flex-direction:column;align-items:center;gap:6px;width:92px}.shk .sk span{font-size:12.5px;color:#6d5a62}
.shk .ar{font-style:normal;color:#a35a7a;font-size:18px;align-self:center;margin-bottom:20px}
.shk .mn{height:52px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px}.shk .mn div{height:22px;border-radius:11px;background:#c46d92}.shk .mn small{font-size:12px;font-weight:700;color:#8f2f5a}
.shk b{display:block;font-size:17px;margin-top:14px;color:#2f2430}.shk>span{display:block;font-size:14px;color:#6d5a62;margin-top:3px;line-height:1.4}
.shk{background:#fff;border-radius:22px;margin-top:16px;padding:16px;box-shadow:0 1px 2px rgba(60,30,45,.04),0 4px 14px rgba(60,30,45,.05)}
.shk .row{display:flex;align-items:flex-start;justify-content:space-between}.shk .sa{margin-top:24px;width:20px;height:20px;fill:none;stroke:#b8708f;stroke-width:2;stroke-linecap:round;flex:none}
.shk .nr .sa{margin-top:1px}.shk .sk{text-align:center;width:88px}.shk .sk svg{width:40px;height:64px}.shk .sk span{display:block;font-size:12.5px;color:#6d5a62;margin-top:4px;line-height:1.25}
.shk .sk b{display:block;font-size:14px;color:#8f2f5a;margin-top:6px}
.shk .mbar{width:84px;margin-left:auto;margin-right:auto;height:14px;border-radius:7px;background:#f6e6ec;margin-top:4px;text-align:left}.shk .mbar i{display:block;height:100%;border-radius:7px;background:#c0739a}
.shk p{font-size:14px;color:#6d5a62;line-height:1.4;margin-top:14px;text-align:left}.shk p b{display:block;font-size:15.5px;color:#2f2430;margin-bottom:2px}
.c5 .sub{font-size:14px;color:#7d6a72;margin:2px 0 2px;line-height:1.4}
</style>'''
TCSS = '''<style>
.th{font-size:19px;line-height:1.22;letter-spacing:-.3px;color:#2f2430;margin:22px 2px 10px;font-weight:700}
.tg{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ti{background:#fff;border-radius:20px;padding:12px 12px 14px;box-shadow:0 1px 2px rgba(60,30,45,.04),0 4px 14px rgba(60,30,45,.05);display:flex;flex-direction:column}
.ti .art{height:74px;border-radius:14px;display:grid;place-items:center;margin-bottom:10px}
.ti b{display:block;font-size:15.5px;line-height:1.25;color:#2f2430}.ti span{display:block;font-size:13.5px;color:#7d6a72;margin-top:4px;line-height:1.35;flex:1}
.ti .go{display:flex;align-items:center;gap:4px;margin-top:10px;font-size:13.5px;font-weight:700;color:#8f2f5a}.ti .go svg{width:14px;height:14px;fill:none;stroke:#8f2f5a;stroke-width:2.4;stroke-linecap:round}
</style>'''
def tile_art(which, kind):
    if which == 'dream':
        moon = '<path d="M30 6a17 17 0 1 0 17 22A14 14 0 0 1 30 6z" fill="#f3d79a" stroke="#a3601f" stroke-width="2"/>'
        zz = ('<text x="44" y="16" font-family="Figtree,system-ui" font-weight="800" font-size="11" fill="#a3601f">z</text>'
              '<text x="52" y="9" font-family="Figtree,system-ui" font-weight="800" font-size="8" fill="#a3601f">z</text>')
        if kind == 'bottle':
            milk = ('<g transform="translate(76,4)"><path d="M9 0h8v5l4 5v30a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V10l4-5z" fill="#fff" stroke="#8f4a68" stroke-width="2"/>'
                    '<rect x="6.5" y="17" width="13" height="23" rx="1.5" fill="#f2b5cf"/></g>')
        else:
            milk = '<path d="M89 8c6 9 11 15 11 21a11 11 0 0 1-22 0c0-6 5-12 11-21z" fill="#f2b5cf" stroke="#8f4a68" stroke-width="2"/>'
        return '<div class="art" style="background:#fdf0d8"><svg viewBox="0 0 110 48" width="110" height="48">' + moon + zz + milk + '</svg></div>'
    if kind == 'bottle':
        b = lambda x, f: (f'<g transform="translate({x},2)"><path d="M9 0h8v5l4 5v30a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V10l4-5z" fill="#fff" stroke="#8f4a68" stroke-width="2"/>'
                          f'<rect x="6.5" y="{41-30*f:.1f}" width="13" height="{30*f:.1f}" rx="1.5" fill="#f2b5cf"/></g>')
        return '<div class="art" style="background:#e7effc"><svg viewBox="0 0 110 46" width="110" height="46">' + b(6, .9) + b(42, .6) + b(78, .3) + '</svg></div>'
    def drop(cx, k):
        h = 30 * k; w = 10 * k
        return (f'<path d="M{cx} {44-h:.1f}c{w*.6:.1f} {h*.4:.1f} {w:.1f} {h*.62:.1f} {w:.1f} {h*.8:.1f}a{w:.1f} {w:.1f} 0 0 1-{2*w:.1f} 0'
                f'c0-{h*.18:.1f} {w*.4:.1f}-{h*.4:.1f} {w:.1f}-{h*.8:.1f}z" fill="#f2b5cf" stroke="#8f4a68" stroke-width="2"/>')
    return '<div class="art" style="background:#e7effc"><svg viewBox="0 0 110 48" width="110" height="48">' + drop(18, 1) + drop(55, .78) + drop(90, .56) + '</svg></div>'
CHEV = '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
def bar(day):
    return (f'<div class="br"><i class="dy" style="flex:{day}">{SUN.replace("<svg","<svg") }</i><i class="nt" style="flex:{100-day}">{MOON}</i></div>')
def top():
    return ('<div class="nv pd"><div class="tt">Same milk. Different timing.</div>'
      '<div class="sh"><em>Right now</em>' + bar(60) + '<em>Little by little</em>' + bar(74) + '<em>As he grows</em>' + bar(90) + '</div>'
      ''
      '<div class="cap"><span>As he grows, more of his milk may move into the day. Here’s how to help it along.</span></div></div>')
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
def shrink(kind):
    labs = ['One night feed', 'A little less', 'And a little less']
    if kind == 'bottle':
        def btl(f):
            h = 52 * f
            return ('<svg viewBox="0 0 44 78" width="48" height="84"><rect x="17" y="2" width="10" height="7" rx="2" fill="#c497b0"/>'
                    '<path d="M15 9h14v5l6 6v50a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6V20l6-6z" fill="#fff" stroke="#a35a7a" stroke-width="2.2"/>'
                    f'<rect x="10.2" y="{75-h:.1f}" width="23.6" height="{h:.1f}" rx="4" fill="#f2b5cf"/></svg>')
        pics = [btl(f) for f in (.9, .6, .3)]
    else:
        def bar(m):
            return (f'<div class="mn"><div style="width:{m*7}px"></div><small>{m} min</small></div>')
        pics = [bar(m) for m in (10, 8, 6)]
    cells = ''.join(f'<div class="sk">{p}<span>{l}</span></div>' + ('<i class="ar">→</i>' if i < 2 else '') for i, (p, l) in enumerate(zip(pics, labs)))
    return ('<div class="shk"><div class="row">' + cells + '</div>'
            '<b>A little less at night.<br>A little hungrier by day.</b>'
            '<span>Each small step gives him a chance to make up that milk during the day.</span></div>')
def shrink(kind):
    arrow = '<svg class="sa" viewBox="0 0 24 24"><path d="M5 12h13M13 7l5 5-5 5"/></svg>'
    if kind == 'bottle':
        def btl(f, lab):
            h = 46 * f
            return (f'<div class="sk"><svg viewBox="0 0 44 70"><path d="M17 2h10v6l5 6v50a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V14l5-6z" fill="#fff" stroke="#8f4a68" stroke-width="2.4"/>'
                    f'<rect x="13.5" y="{66-h:.1f}" width="17" height="{h:.1f}" rx="2" fill="#f2b5cf"/></svg><span>{lab}</span></div>')
        items = [btl(.9, 'One night feed'), btl(.62, 'A little less'), btl(.34, 'And less')]
    else:
        def bar(w, m, lab):
            return f'<div class="sk"><div class="mbar"><i style="width:{w}%"></i></div><b>{m}</b><span>{lab}</span></div>'
        items = [bar(100, '10 min', 'One night feed'), bar(78, '8 min', 'A little shorter'), bar(56, '6 min', 'And shorter')]
    return ('<div class="shk"><div class="row' + ('' if kind == 'bottle' else ' nr') + '">' + arrow.join(items) + '</div>'
            '<p><b>Then go one small step at a time.</b> A little less at night means a little hungrier by day. That’s the whole idea.</p></div>')

FILL = [('sun', 'Make room for more daytime feeds.', 'If a long nap means he’s missing a feed, it’s OK to gently wake him.'),
        ('eye', 'Make the most of each feed.', 'Try feeding right after a nap, when he’s alert and less likely to doze off halfway through.'),
        ('moon', 'Offer another feed before bed.', 'Even if he ate an hour ago. If he turns it down, that’s fine.')]
READY = [('people', 'His doctor says it’s OK.', 'And he’s gaining weight steadily.'),
         ('sun', 'Daytime feeds are going strong.', 'He’s taking more by day than he used to.'),
         ('moon', 'Night feeds are getting short.', 'He wakes up but barely eats.')]
def page(kind, view='main'):
    if kind == 'bottle':
        lead = 'Wouldn’t it be nice if more of those feeds happened during the day instead?'
        fill = FILL
        cut = ('Ready to cut back at night?', [
          ('clk', 'Pick one night feed.', 'Leave the others alone for now.'),
          ('btl', 'Make it a little smaller.', 'About ½ to 1 oz less every night or two.'),
          ('moon', 'Then settle him another way.', 'Once it’s down to an ounce or two, try patting and shushing instead.'),
          ('sun', 'Let the day make up for it.', 'He may take a bit more at daytime bottles. That’s the goal.')])
        dw = 'Give him a bottle'
    else:
        lead = 'Wouldn’t it be nice if more of those feeds happened during the day instead?'
        fill = FILL
        cut = ('Ready to cut back at night?', [
          ('clk', 'Pick one night feed.', 'Leave the others alone for now.'),
          ('drop', 'Make it a little shorter.', 'A minute or two less, every night or two.'),
          ('moon', 'Then send in a stand-in.', 'A partner’s cuddle can settle him when he’s not really hungry.'),
          ('sun', 'Keep daytime feeds strong.', 'It protects your supply. If you feel full at night, express a little.')])
        dw = 'Nurse him'
    hdr = ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + CSS4 + CSS7 + CSS8 + TCSS + '</head><body><section id="P">'
      '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
      '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 9 weeks</small></div><span></span></div>')
    end = '<p class="nf">Examples, not schedules. Follow his cues.</p></section></body></html>'
    if view == 'dream':
        return (hdr + '<div class="k">FEEDING AT NIGHT</div><h1>Ever heard of a dream feed?</h1><p class="lead">One more feed as you head to bed, so his longest stretch starts when yours does.</p>'
          + dream(dw).replace('<small>SOMETHING ELSE TO TRY</small><b>Ever heard of a dream feed?</b>', '<small>HOW IT WORKS</small><b>Feed him without waking him.</b>').replace(f'<p>{dw} one more time as you head to bed, without waking him. His longest stretch then starts when yours does.</p>', '') + end)
    if view == 'wean':
        return (hdr + '<div class="k">FEEDING AT NIGHT</div><h1>Ready to drop a night feed?</h1><p class="lead">There’s no set age. Look for a few of these signs together, then go slowly.</p>'
          + '<div class="c5"><h2>Is he ready?</h2>' + rows(READY) + '</div>'
          + shrink(kind) + '<div class="c5"><h2>Here’s how.</h2>' + rows(cut[1]) + '</div>'
          + '<div class="gk2"><small>GOOD TO KNOW</small><b>Sick or teething? Just pause.</b><span>Pick it back up once he’s himself again.</span></div>' + end)
    hub = lambda ic, bg, t, d: (f'<div class="hb"><span class="ib" style="background:{bg}"><svg class="ic" viewBox="0 0 24 24">{IC[ic]}</svg></span>'
                                f'<div><b>{t}</b><span>{d}</span></div>{CHEV}</div>')
    return (hdr + f'<div class="k">FEEDING AT NIGHT</div><h1>Still on the night shift?</h1><p class="lead">{lead}</p>'
      + top()
      + '<div class="c5"><h2>How to shift more milk to the day.</h2>' + rows(fill) + '</div>'
      + (('<div class="th">Now, about those night feeds…</div><div class="tg">'
          f'<div class="ti">{tile_art("dream", kind)}<b>Ever heard of a dream feed?</b><span>Line up his longest sleep with yours.</span><div class="go">Take a look {CHEV}</div></div>'
          f'<div class="ti">{tile_art("drop", kind)}<b>When can you drop a night feed?</b><span>The signs he’s ready, and how.</span><div class="go">Take a look {CHEV}</div></div></div>')
         if view == 'tiles' else '')
      + ('' if view == 'tiles' else '<div class="c5"><h2>Now, about those night feeds…</h2>'
        + hub('moon', '#fdf0d8', 'Ever heard of a dream feed?', 'Try lining up his longest stretch of sleep with yours.')
        + hub('clk', '#e7effc', 'When can you drop a night feed?', 'How to know when he’s ready.') + '</div>')
      + '<div class="gk2"><small>GOOD TO KNOW</small><b>Even a full baby wakes up.</b><span>He can eat well all day and still need milk at night. His sleep is developing, too. You’re not doing anything wrong.</span>'
        f'<div class="lk2">See how his sleep is changing {CHEV}</div></div>' + end)
if __name__ == '__main__':
    for k in ['bottle', 'nurse']:
        for v in ['main', 'dream', 'wean', 'tiles']:
            open(f'night8_{k}' + ('' if v == 'main' else '_' + v) + '.html', 'w').write(page(k, v))
    print('ok')
