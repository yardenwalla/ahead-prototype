import re
# Dec 12 (Yarden's mocks, trimmed): Weight gain, Low supply and Spitting up, in the same pieces as Gas or reflux.
# Writes wt2_{n,b}.html, sup2_{n,p}.html and spit2.html into design-src/feeding-dec5.
from build_tummy import S, HEAD, CSS, CH, I, TINT, ico, card, gtk, help_
I.update({
 'check': '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.6-5"/>',
 'camera': '<path d="M4 8.5h3l1.5-2h7L17 8.5h3v10H4z"/><circle cx="12" cy="13.2" r="3"/>',
 'burst': '<path d="M4 14c4-6 10-8 16-6"/><path d="M16 4.5l4 3.5-3.5 4"/>',
 'heart': '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
 'clock': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 'scale': '<path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0zM19 8l-2.5 6a3 3 0 0 0 5 0z"/>',
 'cal': '<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
 'soft': '<path d="M4 15c2-5 5-7 8-7s6 2 8 7"/><path d="M4 15h16"/>',
})
B = 'assets/feeding/'
def prow(img, t, b, link=0):
    inner = f'<img class="t2ph" src="{B}{img}"><div><b>{t}</b><span>{b}</span></div>'
    return f'<a class="t2r t2pr t2go">{inner}{CH}</a>' if link else f'<div class="t2r t2pr">{inner}</div>'
def prows(items): return '<div class="t2rows">' + '<hr>'.join(prow(*x) for x in items) + '</div>'
def head(k, h1, lead): return f'<div class="k">{k}</div><h1>{h1}</h1><p class="lead">{lead}</p>'
def linkrow(t): return f'<a class="t2link t2go"><span>{t}</span>{CH}</a>'

# ---------- Weight gain ----------
def chart(kind):
    grid = '<path d="M14 50 L126 14" /><path d="M14 74 L126 38"/><path d="M14 98 L126 62"/>'
    if kind == 'ok':
        pts = [(16, 92), (52, 80), (88, 68), (124, 56)]; col = '#3d6fb4'
    else:
        pts = [(16, 54), (52, 44), (88, 42), (124, 40)]; col = '#8f3f66'
    line = 'M' + ' L'.join(f'{x} {y}' for x, y in pts)
    dots = ''.join(f'<circle cx="{x}" cy="{y}" r="4.2" fill="{col}" stroke="#fff" stroke-width="1.6"/>' for x, y in pts)
    return (f'<svg class="t2chart" viewBox="0 0 140 108"><g fill="none" stroke="#e6dcdf" stroke-width="2" stroke-linecap="round">{grid}</g>'
            f'<path d="{line}" fill="none" stroke="{col}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>{dots}</svg>')

def weight(nurse):
    hero = ('<div class="t2hero"><h2>Being small isn’t the same as growing slowly.</h2><div class="t2two">'
            f'<div class="t2tile">{chart("ok")}<b>Growing steadily</b><span>Following his growth curve.</span></div>'
            f'<div class="t2tile">{chart("slow")}<b>Slowing down</b><span>Worth a closer look with his pediatrician.</span></div></div>'
            '<p class="t2foot">It’s not just how much he weighs. It’s how his weight changes over time.</p>'
            f'<div class="t2mini">{ico("heart", "#fff")}<div><b>Arrived a little early?</b><span>His growth chart and goals may look different.</span></div></div></div>')
    help_rows = card('But he eats all the&nbsp;time.', prows([
        ('fw/g/latch-good.jpg' if nurse else 'milk-bottle.jpg', 'Getting more milk',
         'He may need help with his latch or a little extra milk.' if nurse else 'He may need a little extra milk.'),
        ('fw/g/real-turn.jpg', 'Making feeds easier', 'If drinking wears him out, a feeding specialist can help.'),
        ('formula-scoop.jpg', 'Getting more from his milk', 'Some babies need extra calories for a while.')])
        + '<p class="t2note">Only change how his milk is mixed if his care team tells you to.</p>',
        sub='Sometimes, even with frequent feeds, babies need a little extra help growing.')
    def q(n, k, t, b): return f'<div class="t2r">{ico(k, TINT[n])}<div><b>{t}</b><span>{b}</span></div></div>'
    import os
    def tq(n, k, t, b): return f'<div class="t2sq">{ico(k, TINT[n])}<b>{t}</b><span>{b}</span></div>'
    inner = ('<div class="t2three">' + tq(2, 'scale', 'His growth', 'How much to gain') + tq(1, 'bottle', 'His feeds', 'How much, how often')
             + tq(4, 'cal', 'Weigh-ins', 'When to check again') + '</div>') if os.environ.get('GOAL_ROWS') != '1' else (
             '<div class="t2rows">' + q(2, 'scale', 'His growth', 'How much should he be gaining?') + '<hr>' + q(1, 'bottle', 'His feeds', 'How much should he eat, and how often?')
             + '<hr>' + q(0, 'cal', 'His next weigh-in', 'When should you check again?') + '</div>')
    goals = ('<div class="t2card"><h2>Know what you’re aiming for.</h2>'
             '<p class="t2sub">Ask his care team to help you get clear on three things.</p>' + inner + '<p class="t2note">Often falling short of his feeds? Tell his care team rather than pushing him to finish.</p></div>')
    return (head('Worried about weight gain', 'Watching every ounce?', 'Of course you are, after all the work you put into feeding him.')
            + hero + help_rows + goals
            + help_(['Worried? Call his pediatrician, even between checkups.', 'Fewer wet diapers or too sleepy to eat? Get care now.']))

# ---------- Low supply ----------
def loop():
    drops = lambda x: ''.join(f'<path transform="translate({x + dx},{dy})" d="M0 -9c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill="#b48aa0"/>'
                              for dx, dy in [(-14, 20), (0, 20), (14, 20), (-7, 36), (7, 36)])
    return ('<svg class="t2loop" viewBox="0 0 320 120">'
            '<rect x="6" y="2" width="124" height="96" rx="18" fill="#fff"/><rect x="190" y="2" width="124" height="96" rx="18" fill="#fff"/>'
            + drops(68) + drops(252) +
            '<text x="68" y="80" text-anchor="middle" font-size="13.5" font-weight="700" fill="#2f2430">Milk leaves</text>'
            '<text x="252" y="80" text-anchor="middle" font-size="13.5" font-weight="700" fill="#2f2430">More is made</text>'
            '<g fill="none" stroke="#8f2f5a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M142 50h34M168 42l8 8-8 8"/></g>'
            '<g fill="none" stroke="#b48aa0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M252 102c-20 14-150 14-176 2M84 98l-8 6 9 5"/></g></svg>')

def supply(nurse):
    def tile(k, t): return f'<div class="t2sq">{ico(k, "#fbf1f4")}<b>{t}</b></div>'
    tiles = [tile('soft', 'Softer breasts'), tile('clock', 'Shorter feeds'), tile('drop', 'Less leaking')] if nurse else \
            [tile('soft', 'Softer breasts'), tile('drop', 'Less leaking'), tile('clock', 'Fewer letdown tingles')]
    calm = card('These changes don’t always mean less milk.', '<div class="t2three">' + ''.join(tiles) + '</div>'
                + ('<p class="t2s2">Your body may be settling in, and he may be getting better at nursing.</p>' if nurse else
                   '<p class="t2s2">Your body may be settling into a rhythm. What you pump over the whole day tells you more.</p>')
                + linkrow('How to tell he’s getting enough'))
    why = ('<div class="t2hero"><h2>Here’s why that doesn’t always mean low supply.</h2>' + loop()
           + '<p class="t2foot">The more often milk leaves, the more your body gets the message to make.</p></div>')
    rows = [('fw/g/hold-cradle2.jpg', 'Nurse more often', 'Feed on cue, including those extra-hungry stretches.'),
            ('fw/g/latch-good.jpg', 'Make feeds count', 'Check his latch, then offer the second side.', 1),
            ('sup-pump.jpg', 'Add a little pumping', 'After a bottle replaces a feed, or after a few feeds.')] if nurse else \
           [('sup-pump.jpg', 'Pump more often', 'Aim for 8 or more sessions a day while you build.'),
            ('pump-2.jpg', 'Make each session count', 'Check your flange fit, then finish by hand.', 1),
            ('g-night.jpg', 'Keep a night session', 'Long gaps early on can slow supply.')]
    helpc = card('If you do want to build supply, start here.', prows(rows)
                 + f'<div class="t2tip">{ico("clock", "#fbf1f4")}<div><b>Give it a few days.</b><span>Supply changes aren’t instant. If you’re worried about his intake, ask sooner.</span></div></div>')
    cookies = (f'<div class="t2gtk t2gph"><img src="{B}sup-cookies.jpg"><div><small>Good to know</small><b>Lactation cookies?</b>'
               '<span>Enjoy them if you like — just don’t count on them to raise supply.</span></div></div>')
    return (head('Worried about your supply', 'Am I making enough milk?', 'Hard not to wonder, especially when things start to feel different.')
            + calm + why + helpc + cookies
            + help_(['Already doing all this? A lactation consultant can help figure out what’s holding supply back.',
                     'Worried about his weight? Call his pediatrician. Fewer wet diapers or very sleepy? Get care now.']))

# ---------- Spitting up ----------
def flow(kind):
    if kind == 'drib':
        art = ('<path d="M30 34c10 0 16 4 18 10" fill="none" stroke="#6f9a7e" stroke-width="3" stroke-linecap="round"/>'
               '<path d="M50 48c3 4 4 7 4 9a4 4 0 0 1-8 0c0-2 1-5 4-9z" fill="#cfe0d4"/><path d="M52 66c2 3 3 5 3 6.5a3 3 0 0 1-6 0c0-1.5 1-3.5 3-6.5z" fill="#cfe0d4"/>')
        col = '#6f9a7e'
    else:
        art = ('<path d="M30 34c30-14 70-10 96 18" fill="none" stroke="#b05a78" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9"/>'
               '<path d="M30 34c30-14 70-10 96 18" fill="none" stroke="#e8c3d0" stroke-width="7" stroke-linecap="round" opacity=".7"/>'
               '<path d="M126 52l-3-10M126 52l-10-1" fill="none" stroke="#b05a78" stroke-width="3" stroke-linecap="round"/>')
        col = '#b05a78'
    face = f'<circle cx="18" cy="34" r="14" fill="#fff" stroke="{col}" stroke-width="2.4"/><circle cx="22" cy="30" r="1.8" fill="{col}"/><path d="M24 38h6" stroke="{col}" stroke-width="2.4" stroke-linecap="round"/>'
    return f'<svg class="t2flow" viewBox="0 0 140 80">{art}{face}</svg>'

def spit():
    hero = ('<div class="t2hero"><h2>A little milk goes a long&nbsp;way.</h2><div class="t2two">'
            f'<div class="t2tile ph"><img src="{B}spit-spoon.jpg"><b>Milk in a spoon</b><span>Just a teaspoon.</span></div>'
            f'<div class="t2tile ph"><img src="{B}spit-shirt.jpg"><b>Milk on your shirt</b><span>Looks like way more.</span></div></div>'
            '<p class="t2same">Same amount of milk. Really.</p>'
            '<div class="t2why"><b>Why does it come up so&nbsp;easily?</b><span>The little muscle that keeps milk in his tummy is still&nbsp;developing.</span></div></div>')
    look = card('Look at him, not the&nbsp;puddle.', '<div class="t2two">'
                f'<div class="t2tone ok">{ico("drop", "#fff")}<b>Spit-up</b><span>Dribbles out easily, often with a burp.</span><em>Usually fine.</em></div>'
                f'<div class="t2tone bad">{ico("burst", "#fff")}<b>Forceful vomit</b><span>Milk shoots out with real force.</span><em>Call his pediatrician.</em></div></div>'
                '<p class="t2s2">Comfortable, feeding well and gaining? Spit-up is usually nothing to worry&nbsp;about.</p>' + linkrow('Fussy at feeds, too? See gas or reflux'))
    again = card('Do I need to feed him&nbsp;again?', prows([
        ('spit-happy.jpg', 'Happy as can be.', 'Clean him up and carry on.'),
        ('fw/g/hungry-root.jpg', 'Still hungry.', 'Let him settle, then offer more milk.')]),
        sub='Not just because he spit up. Follow his cues.')
    def t3(img, t, b): return f'<div class="t2p3"><img src="{B}{img}"><b>{t}</b><span>{b}</span></div>'
    less = ('<div class="t2card"><h2>A little less laundry next&nbsp;time.</h2><div class="t2three">'
            + t3('fw/g/burp-sitting.jpg', 'Pause for a burp.', 'Whenever he slows down.') + t3('fw/g/real-turn.jpg', 'Let him stop.', 'He doesn’t have to finish.')
            + t3('nb-burp.jpg', 'Hold him upright.', 'For 10–15 minutes after.') + '</div>'
            '</div>' + f'<div class="t2safe">{ico("moon", "#fff")}<div><b>What about when he’s asleep?</b><span>Flat on his back, even if he spits up. It’s still safest.</span></div></div>')
    link = ('<div class="t2card t2one"><a class="t2r t2go">' + ico('wave', TINT[3])
            + '<div><b>Fussy or arching at feeds, too?</b><span>It could be gas or&nbsp;reflux.</span></div>' + CH + '</a></div>')
    return (head('Spitting up', 'Did it all come back up?', 'It probably looks like more milk than it really&nbsp;is.')
            + hero + look + again + less
            + gtk('The burp cloth won’t last&nbsp;forever.', 'Spit-up often peaks around 4 months. Most babies outgrow it by age&nbsp;1.')
            + help_(['Forceful vomiting, or not gaining? Call his pediatrician.', 'Green or bloody vomit? Get care now.']))


# ---------- Poop looks different ----------
def diaper(col, tex=''):
    blob = {'': f'<path d="M30 40c4-9 30-11 40-6 9 4 8 14-2 17-12 4-34 3-38-2-2-3-2-6 0-9z" fill="{col}"/>',
            'seedy': f'<path d="M30 40c4-9 30-11 40-6 9 4 8 14-2 17-12 4-34 3-38-2-2-3-2-6 0-9z" fill="{col}"/>'
                     + ''.join(f'<circle cx="{x}" cy="{y}" r="1.6" fill="#fff" opacity=".75"/>' for x, y in [(38, 40), (48, 38), (58, 41), (44, 47), (55, 48), (64, 44)]),
            'pebble': ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}"/>' for x, y, r in [(38, 44, 6), (51, 40, 6.5), (63, 45, 6), (47, 51, 5), (59, 52, 4.5)])}[tex]
    return ('<svg class="t2dia" viewBox="0 0 100 72"><path d="M6 6h88l-8 42c-4 14-18 20-36 20S18 62 14 48z" fill="#f3efe9" stroke="#ddd6cd" stroke-width="2.2"/>'
            f'<path d="M20 18h60l-4 30c-3 8-12 12-26 12s-23-4-26-12z" fill="#fff" stroke="#e6e0d8" stroke-width="1.6"/>{blob}</svg>')

def poop(breastfed):
    def sw(col, name, tex=''): return f'<div class="t2sw">{diaper(col, tex)}<b>{name}</b></div>'
    ok = ('<div class="t2box"><p class="t2lab ok">' + ico('check', '#e7effc') + 'Usually fine</p><div class="t2three">'
          + sw('#c9a43f', 'Mustard') + sw('#7b8045', 'Green') + sw('#a9825a', 'Tan or brown') + '</div>'
          + ('<p class="t2s2">Breast milk tends to make it yellow. Green is common&nbsp;too.</p>' if breastfed else
             '<p class="t2s2">Formula tends to make it tan or brown. Green is common&nbsp;too.</p>') + '</div>')
    call = ('<div class="t2box"><p class="t2lab bad">' + ico('phone', '#fbeef2') + 'Call his pediatrician promptly</p><div class="t2three">'
            + sw('#e6e1d4', 'White or pale') + sw('#a8463c', 'Red or bloody') + sw('#2f2a26', 'Black*') + '</div>'
            '<p class="t2s2">*Black, sticky poop is normal in the first few days. After that, call his pediatrician.</p></div>')
    hero = ('<div class="t2hero"><h2>Let’s start with the color.</h2>' + ok + call
            + f'<div class="t2mini">{ico("camera", "#fff")}<div><span>Not sure about a color? Snap a photo to show his&nbsp;pediatrician.</span></div></div></div>')
    runny = card('Now, about that runny texture.', '<div class="t2two">'
                 f'<div class="t2tone ok">{diaper("#c9a43f", "seedy")}<b>Soft or seedy</b><span>Loose or pasty? That’s expected.</span></div>'
                 f'<div class="t2tone bad">{diaper("#8a6a45", "pebble")}<b>Hard or pebbly</b><span>That can mean he’s constipated.</span></div></div>'
                 '<div class="t2rows t2gap"><div class="t2r">' + ico('drop', TINT[1])
                 + '<div><b>Suddenly much more watery?</b><span>Going more often too? It could be diarrhea, so call his pediatrician.</span></div></div></div>',
                 sub='He’s on an all-liquid diet, after&nbsp;all.')
    # Two matching tiles: same parts in the same order (diapers drawn to the count, bold amount, when).
    dia = '<svg viewBox="0 0 24 24"><path d="M3.5 6.5h17l-1.6 7.2c-.8 3.4-3.8 5.8-6.9 5.8s-6.1-2.4-6.9-5.8z"/><path d="M8.5 6.5v3.5M15.5 6.5v3.5"/></svg>'
    def nt(n, amount, when, faded=0):
        icons = ''.join(f'<i{" class=f" if k >= n - faded else ""}>{dia}</i>' for k in range(n))
        return f'<div class="t2nt"><div class="t2dd">{icons}</div><b>{amount}</b><span>{when}</span></div>'
    first = nt(3, '3+ a day', 'First weeks') if breastfed else nt(1, '1+ a day', 'First weeks')
    later = nt(3, 'Every few days', 'After 6 weeks', faded=2)
    often = card('Another dirty diaper already?!',
                 '<div class="t2two">' + first + later + '</div><p class="t2s2 t2ctr">Some babies slow down, some don’t. Soft is what counts.</p>'
                 '<div class="t2rows t2gap"><div class="t2r">' + ico('clock', TINT[2]) + '<div><b>Not much poop early on?</b><span>He may need more milk. Call his pediatrician.</span></div></div></div>'
                 + linkrow('Is he getting enough?'),
                 sub='Milk going in gets things moving.')
    effort = ('<div class="t2card"><h2>So much effort for a little poop.</h2>'
              '<p class="t2sub">Grunting and going red don’t necessarily mean he’s constipated.</p><div class="t2rows">'
              + '<div class="t2r">' + ico('heart', TINT[4]) + '<div><b>He’s still learning.</b><span>Pushing while relaxing his bottom takes practice. Soft poop means it’s working.</span></div></div><hr>'
              + '<div class="t2r">' + ico('soft', TINT[1]) + '<div><b>Actually constipated?</b><span>Check with his pediatrician. Gently bicycling his legs can help.</span></div></div></div></div>'
              f'<div class="t2safe">{ico("drop", "#fff")}<div><b>Water or juice to help?</b><span>Not unless his doctor says so. The same goes for laxatives.</span></div></div>')
    return (head('Poop looks different', 'Well, that’s a new&nbsp;color.', 'Who knew you’d study poop this closely?')
            + hero + runny + often + effort
            + help_(['White, red or black poop? Call his pediatrician.', 'Diarrhea and fewer wet diapers? Get care now.']))

CSS2 = CSS.replace('</style>', '''
.t2ph{width:64px;height:64px;border-radius:14px;object-fit:cover;flex:none}
.t2chart{display:block;width:100%;height:auto;margin:2px 0 8px}
.t2mini{display:flex;gap:12px;align-items:center;margin:14px 4px 0;padding-top:14px;border-top:1px solid rgba(143,47,90,.14)}
.t2mini b{display:block;font-size:15px;color:#2f2430}.t2mini>div>span{display:block;font-size:14px;color:#5d5560;margin-top:1px;line-height:1.4}
.t2warm{background:#fbf1e1;border-radius:22px;padding:16px;margin-top:14px}.t2warm small{display:block;font-size:11px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:#9a7433;margin-bottom:4px}
.t2warm h2{font-size:20px;line-height:1.22;letter-spacing:-.3px;color:#2f2430;margin:0 0 4px}
.t2three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}
.t2q,.t2sq{background:#fff;border-radius:16px;padding:12px 8px;text-align:center;display:flex;flex-direction:column;align-items:center}
.t2sq{background:#fbf6f7}.t2q .t2i,.t2sq .t2i{margin-bottom:8px}
.t2q b,.t2sq b{display:block;font-size:14.5px;color:#2f2430;line-height:1.25}.t2sq>span:not(.t2i){display:block;font-size:13.5px;color:#6d6570;margin-top:3px;line-height:1.3}.t2q>span:not(.t2i){display:block;font-size:14px;color:#6d6570;margin-top:3px;line-height:1.3}
.t2foot2{font-size:14px;color:#5d5560;margin:12px 2px 0;line-height:1.4}
.t2link{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid #f0e8e4;text-decoration:none;font-size:15px;font-weight:600;color:#8f2f5a}
.t2loop{display:block;width:100%;height:auto;margin:4px 0 0}
.t2tip{display:flex;gap:10px;align-items:center;margin-top:14px;padding-top:12px;border-top:1px solid #f0e8e4}.t2tip>span:last-child{font-size:13.5px;color:#6d6570;line-height:1.4}.t2tip>div b{display:block;font-size:15px;color:#2f2430}.t2tip>div span{display:block;font-size:14px;color:#6d6570;margin-top:1px;line-height:1.4}
.t2tip.w{background:#fff;border:0;border-radius:14px;padding:10px 12px}
.t2gph{display:flex;gap:12px;align-items:center}.t2gph img{width:76px;height:76px;border-radius:14px;object-fit:cover;flex:none}
.t2same{text-align:center;font-size:15.5px;font-weight:700;color:#8f2f5a;margin:12px 0 0}
.t2why{margin:12px 4px 0;padding-top:12px;border-top:1px solid rgba(143,47,90,.14)}.t2why b{display:block;font-size:15px;color:#2f2430}.t2why span{display:block;font-size:14px;color:#5d5560;margin-top:2px;line-height:1.4}
.t2tone{border-radius:16px;padding:10px 12px 12px}.t2tone.ok{background:#e7effc}.t2tone.bad{background:#fbeef2}
.t2flow{display:block;width:100%;height:auto;margin-bottom:6px}
.t2tone b{display:block;font-size:15px}.t2tone.ok b,.t2tone.ok em{color:#2f5d9e}.t2tone.bad b,.t2tone.bad em{color:#8f2f5a}
.t2tone .t2i{margin-bottom:8px}.t2tone>span:not(.t2i){display:block;font-size:13.5px;color:#5d5560;margin-top:2px;line-height:1.35}.t2tone em{display:block;font-style:normal;font-size:13.5px;font-weight:700;margin-top:10px;padding-top:9px;border-top:1px solid rgba(47,36,48,.12)}
.t2p3 img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;margin-bottom:8px}.t2p3 b{display:block;font-size:14.5px;color:#2f2430}.t2p3 span{display:block;font-size:14px;color:#6d6570;margin-top:2px;line-height:1.3}
.t2one{padding:14px 16px}
.t2box{background:#fff;border-radius:16px;padding:12px;margin-top:10px}.t2box:first-of-type{margin-top:0}
.t2lab{display:flex;align-items:center;gap:8px;font-size:15.5px;font-weight:700;margin:0 0 2px}.t2lab.ok{color:#2f5d9e}.t2lab.bad{color:#8f2f5a}.t2lab .t2i{width:28px;height:28px}
.t2sw{text-align:center}.t2dia{display:block;width:100%;height:auto;margin-bottom:4px}.t2sw b{font-size:14px;font-weight:600;color:#2f2430;line-height:1.25;display:block}
.t2tone .t2dia{width:70%;margin:0 0 8px}
.t2gap{margin-top:14px;padding-top:14px;border-top:1px solid #f0e8e4}.t2gap2{margin-top:14px}
.t2num{background:#f6f1ec;border-radius:16px;padding:12px 14px;margin-top:12px}.t2num small{display:block;font-size:11px;font-weight:800;letter-spacing:.7px;text-transform:uppercase;color:#8d8590}
.t2num>div{display:flex;gap:14px;align-items:center;margin-top:6px}.t2num em{font-style:normal;font-size:30px;font-weight:700;color:#8f2f5a;letter-spacing:-.5px}
.t2num b{display:block;font-size:15.5px;color:#2f2430}.t2num>div span{display:block;font-size:14px;color:#6d6570;line-height:1.4}
.t2num p{font-size:13.5px;color:#6d6570;margin:10px 0 0;padding-top:10px;border-top:1px solid #e9e0d8;line-height:1.4}
.t2plain{font-size:14.5px;color:#4f4a55;line-height:1.45}
.t2mini>div>span{display:block;font-size:14px;color:#5d5560;line-height:1.4}
.t2q b,.t2sq b,.t2p3 span,.t2q>span{text-wrap:balance}.t2tone>span:not(.t2i){text-wrap:pretty}
.t2three+.t2s2,.t2two+.t2s2{margin-top:12px}
.t2r.t2pr{align-items:center}
.t2nt{background:#f8f2f4;border-radius:16px;padding:14px 10px 12px;text-align:center}
.t2dd{display:flex;justify-content:center;gap:4px;height:28px;margin-bottom:8px}.t2dd i{display:block;width:28px;height:28px}
.t2dd svg{width:28px;height:28px;fill:#fff;stroke:#8f2f5a;stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round}.t2dd i.f svg{stroke:#d9bccb;fill:none;stroke-dasharray:2 2.2}
.t2nt b{display:block;font-size:17px;font-weight:700;color:#8f2f5a}.t2nt span{display:block;font-size:13.5px;color:#6d6570;margin-top:2px}
.t2ctr{text-align:center}
.t2ban{display:block;width:100%;aspect-ratio:2/1;object-fit:cover;border-radius:16px;margin-top:4px}
</style>''')
def page(name, body):
    body = re.sub(r'<(h1|h2|h3|b)([^>]*)>(.*?)</\1>', lambda m: f'<{m[1]}{m[2]}>' + m[3].replace('&nbsp;', ' ') + f'</{m[1]}>', body)
    (S / name).write_text(HEAD.replace('</head>', CSS2 + '</head>', 1) + f'<body><section class="wph" id="T">{body}</section></body></html>')
    print('ok', name)
if __name__ == '__main__':
    page('wt2_n.html', weight(True)); page('wt2_b.html', weight(False))
    page('sup2_n.html', supply(True)); page('sup2_p.html', supply(False))
    page('spit2.html', spit())
    page('poop2_n.html', poop(True)); page('poop2_f.html', poop(False))
