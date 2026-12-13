import re
# Dec 12 (Yarden's mocks): "Gas or reflux" and "Pulling away or refusing", nursing and bottle versions.
# Writes into design-src/feeding-dec5: gas2_n/gas2_b and pa2_n_{0,1,2}/pa2_b_{0,1,2} (one file per tab: Before, At first, Mid-feed).
# Class names start with t2 so the app's shared rules can't restyle them.
from pathlib import Path
D = Path(__file__).parent; S = D.parent / 'feeding-dec5'
c = (S / 'cluster2.html').read_text(); HEAD = c[:c.index('<body')]
CH = '<svg class="t2c" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
I = {
 'pause': '<path d="M9.5 7v10M14.5 7v10"/>',
 'up': '<path d="M12 19V5M6 11l6-6 6 6"/>',
 'cycle': '<path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9"/><path d="M18.5 3v4.2h-4.2M5.5 21v-4.2h4.2"/>',
 'eye': '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/>',
 'bottle': '<path d="M10 2.5h4M10.5 2.5v2.5L8 7.5V20a1.5 1.5 0 0 0 1.5 1.5h5A1.5 1.5 0 0 0 16 20V7.5L13.5 5V2.5"/><path d="M8 11h3M8 14.5h3"/>',
 'moon': '<path d="M18 14.5A7 7 0 0 1 9.5 6a7 7 0 1 0 8.5 8.5z"/>',
 'hand': '<path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V11M11 10V5a1.5 1.5 0 0 1 3 0v6M14 10.5V6.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-.5a5.5 5.5 0 0 1-4.6-2.5L4 14.6a1.5 1.5 0 0 1 2.5-1.7L8 15"/>',
 'drop': '<path d="M12 4s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>',
 'nose': '<path d="M4 9h10a3 3 0 1 0-3-3M4 13h14a3 3 0 1 1-3 3M4 17h6"/>',
 'wave': '<path d="M3 13c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/>',
 'calm': '<circle cx="12" cy="12" r="8"/><path d="M9 14c1.5 1.5 4.5 1.5 6 0M9.5 10h.01M14.5 10h.01"/>',
 'phone': '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
}
TINT = ['#e6f5ec', '#e7effc', '#fff3dc', '#fdeee6', '#fdeef2']
def ico(k, t): return f'<span class="t2i" style="background:{t}"><svg viewBox="0 0 24 24">{I[k]}</svg></span>'
def rows(items):
    out = []
    for n, (k, b, s, *link) in enumerate(items):
        inner = f'{ico(k, TINT[[0,1,2,3,4][n % 5] if k not in ("moon",) else 1])}<div><b>{b}</b><span>{s}</span></div>'
        out.append(f'<a class="t2r t2go">{inner}{CH}</a>' if link else f'<div class="t2r">{inner}</div>')
    return '<div class="t2rows">' + '<hr>'.join(out) + '</div>'
def card(h2, body, sub=''):
    return f'<div class="t2card"><h2>{h2}</h2>{f"<p class=t2sub>{sub}</p>" if sub else ""}{body}</div>'
def gtk(title, line): return f'<div class="t2gtk"><small>Good to know</small><b>{title}</b><span>{line}</span></div>'
def help_(lines): return (f'<div class="call">{ico("phone", "#fbe4ec").replace("t2i", "i")}<div><b>When to get help</b>'
                          + ''.join(f'<span{" class=tier" if i else ""}>{l}</span>' for i, l in enumerate(lines)) + '</div></div>')

# ---- tummy pictures (drawn, so nothing to photograph) ----
BODY = '<path d="M22 6v46a48 44 0 0 0 96 0V6" fill="#f6efe9" stroke="#e2d6cc" stroke-width="2"/>'
GUT = '<path d="M42 92h52a7 7 0 0 1 0 14H40" fill="none" stroke="#d8c8d1" stroke-width="11" stroke-linecap="round"/>'
TUBE = '<path d="M64 0v34" stroke="#a5788b" stroke-width="10" stroke-linecap="round"/>'
def tummy(kind):
    if kind == 'gas':
        inside = ('<circle cx="72" cy="58" r="22" fill="#fff" stroke="#9b5577" stroke-width="3"/>'
                  '<circle cx="80" cy="52" r="7" fill="#fff" stroke="#9b5577" stroke-width="2.4"/><circle cx="66" cy="64" r="5" fill="#fff" stroke="#9b5577" stroke-width="2.4"/><circle cx="82" cy="68" r="4" fill="#fff" stroke="#9b5577" stroke-width="2.4"/>'
                  '<circle cx="52" cy="98" r="3.2" fill="#fff" stroke="#9b5577" stroke-width="1.8"/><circle cx="74" cy="100" r="3.2" fill="#fff" stroke="#9b5577" stroke-width="1.8"/>')
    else:
        inside = ('<circle cx="72" cy="58" r="22" fill="#fff" stroke="#9b5577" stroke-width="3"/>'
                  '<path d="M50.5 60a21.5 21.5 0 0 0 43 0z" fill="#efe0a2"/><circle cx="72" cy="58" r="22" fill="none" stroke="#9b5577" stroke-width="3"/>'
                  '<path d="M64 48V8M58 15l6-7 6 7" fill="none" stroke="#c99a2e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>')
    return f'<svg class="t2tum" viewBox="0 0 140 112">{BODY}{GUT}{TUBE}{inside}</svg>'

def gas(nurse):
    def tile(kind, name, what, see):
        return f'<div class="t2tile">{tummy(kind)}<b>{name}</b><span>{what}</span><p class="t2see">{see}</p></div>'
    hero = ('<div class="t2hero"><h2>What’s going on in there?</h2><div class="t2two">'
            + tile('gas', 'Gas', 'Air bubbles stuck in his&nbsp;tummy.', 'Legs pulled up, then burps and&nbsp;toots.')
            + tile('reflux', 'Reflux', 'Milk coming back up from his tummy.', 'Arching, coughing or gagging at&nbsp;feeds.')
            + '</div><p class="t2foot">Both can make him fussy, and reflux doesn’t always mean&nbsp;spit-up.</p></div>')
    def step(n, when, k, t, b, link=0):
        inner = f'{ico(k, TINT[n])}<div><small>{when}</small><b>{t}</b><span>{b}</span></div>'
        return f'<a class="t2r t2go">{inner}{CH}</a>' if link else f'<div class="t2r">{inner}</div>'
    steps = [
        step(0, 'As he drinks', 'eye', 'Check his latch', 'A deep latch lets in less&nbsp;air.', 1) if nurse else
        step(0, 'As he drinks', 'bottle', 'Slow the bottle down', 'Pace it, with a slower&nbsp;nipple.', 1),
        step(1, 'If he fusses', 'pause', 'Pause for a burp', 'Then keep going with him more&nbsp;upright.'),
        step(2, 'After the feed', 'up', 'Hold him upright', 'Against your chest for 20–30&nbsp;minutes.'),
        step(3, 'Between feeds', 'cycle', 'Bicycle his legs', 'Or give his tummy a gentle rub.')]
    comfy = card('Let’s get him more comfortable.', '<div class="t2rows">' + '<hr>'.join(steps) + '</div>')
    sleep = (f'<div class="t2safe">{ico("moon", "#fff")}<div><b>What about when he’s&nbsp;asleep?</b>'
             '<span>Flat on his back, even with reflux. Odd as it feels, it’s still&nbsp;safest.</span></div></div>')
    return ('<div class="k">Gas or reflux</div><h1>Oh, that little tummy.</h1><p class="lead">Squirmy during or after feeds? His digestive system is still figuring things&nbsp;out.</p>'
            + hero + comfy + sleep
            + gtk('Gas drops or gripe water?', 'Popular, but there’s little proof they work. Ask his pediatrician&nbsp;first.')
            + help_(['Often in pain after feeds? Call his&nbsp;pediatrician.', 'Projectile or green vomit, a swollen belly or a 100.4°F fever? Get care now. Trouble breathing? Call&nbsp;911.']))

TABS = ['Before', 'At first', 'Mid-feed']
def pull(nurse, tab):
    hero = ('<div class="t2hero"><h2>Does he still seem hungry?</h2><div class="t2two">'
            '<div class="t2tile ph"><img src="assets/feeding/pa-calm.jpg"><b>Calm, looks away</b><span>He may be full or need a&nbsp;breather.</span></div>'
            '<div class="t2tile ph"><img src="assets/feeding/pa-upset.jpg"><b>Upset, still hungry</b><span>Something may be making it hard to&nbsp;eat.</span></div></div></div>')
    STATES = [
        ('Maybe he’s too upset to start.', 'Crying is a late hunger cue. It’s hard to eat mid-cry.',
         [('calm', 'Calm him first', 'Hold him close, sway and shush until he&nbsp;settles.'),
          ('hand', 'Catch the early cues', 'Rooting or hands to mouth? That’s the moment to offer.')]),
        ('Maybe the milk is coming too fast.', 'A rush of milk at the start can make him gulp and pull&nbsp;away.',
         [('drop', 'Lean back a little', 'Gravity slows a fast letdown, so he can keep&nbsp;up.', 1),
          ('pause', 'Let the first rush pass', 'Unlatch, catch the spray in a cloth, then try&nbsp;again.')] if nurse else
         [('bottle', 'Try a slower nipple', 'Gulping or spilling? The flow may be too&nbsp;fast.', 1),
          ('pause', 'Pace the feed', 'Hold the bottle more level and pause every few&nbsp;sips.')]),
        ('Maybe he just needs a little intermission.', 'A trapped burp or a change in milk flow can interrupt a perfectly good&nbsp;feed.',
         [('hand', 'Start with a burp', 'Hold him upright and pat his&nbsp;back.'),
          ('drop', 'Keep the milk coming', 'Gently squeeze your breast to keep milk&nbsp;flowing.') if nurse else
          ('bottle', 'Check the nipple', 'Make sure milk is flowing and the hole isn’t&nbsp;blocked.')]),
    ]
    h3, sub, rs = STATES[tab]
    seg = '<div class="t2seg">' + ''.join(f'<span{" class=on" if i == tab else ""}>{t}</span>' for i, t in enumerate(TABS)) + '</div>'
    when = card('When does it all go sideways?', seg + f'<h3>{h3}</h3><p class="t2s2">{sub}</p>' + rows(rs)
                + '<p class="t2end">Calmer and hungry again? Give it another&nbsp;go.</p>',
                sub='What happens just before he pulls away can tell you a&nbsp;lot.')
    luck = card('Still no luck?', rows([
        ('nose', 'A little stuffy', 'Before feeds, clear his nose with saline drops and gentle&nbsp;suction.'),
        ('wave', 'Arching or squirming', 'His tummy may be bothering&nbsp;him.', 1)]))
    return ('<div class="k">Pulling away or refusing</div><h1>Hungry, but won’t eat?</h1><p class="lead">He seems to want milk but keeps pulling away? Let’s see what’s getting in the&nbsp;way.</p>'
            + hero + when + luck
            + gtk('You can both take a break.', 'If he’s getting upset, pause instead of pushing more milk. Offer again once he’s&nbsp;calm.')
            + help_(['Every feed a struggle? ' + ('A lactation consultant can watch&nbsp;one.' if nurse else 'Ask his pediatrician to watch&nbsp;one.'),
                     'Fewer wet diapers or too sleepy to eat? Get care now. Can’t wake him? Call&nbsp;911.']))

CSS = '''<style>
.k+h1{font-size:25px;line-height:1.18}
.t2hero{background:linear-gradient(160deg,#f9dde7,#fcebf0 60%,#fdf0ea);border-radius:22px;padding:16px 12px 14px;margin-top:16px}
.t2hero h2,.t2card h2{font-size:20px;line-height:1.22;letter-spacing:-.3px;color:#2f2430;margin:0 4px 12px}
.t2two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
.t2tile{background:#fff;border-radius:16px;padding:10px 10px 12px}
.t2tile .t2tum{display:block;width:100%;height:auto;margin:0 0 6px}
.t2tile img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:11px;margin-bottom:8px}
.t2tile b{display:block;font-size:15px;color:#2f2430;line-height:1.25}.t2tile span{display:block;font-size:13.5px;color:#6d5a62;margin-top:2px;line-height:1.35}
.t2tile small{display:block;font-size:10.5px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:#8d8590;margin-top:10px}
.t2tile p{font-size:13.5px;color:#2f2430;margin:2px 0 0;line-height:1.35}
.t2foot{margin:12px 4px 0;font-size:14px;color:#5d5560;line-height:1.4}.t2tile:not(.ph) span{min-height:2.7em}.t2tile p.t2see{border-top:1px solid #f3e6eb;padding-top:8px;margin-top:8px;color:#6d5a62}
.t2r small{display:block;font-size:11px;font-weight:800;letter-spacing:.7px;text-transform:uppercase;color:#9b5577;margin-bottom:1px}
.t2safe{display:flex;gap:12px;align-items:center;background:#fff3dc;border-radius:20px;padding:14px 16px;margin-top:14px}.t2safe b{display:block;font-size:15.5px;color:#2f2430}.t2safe>div>span{display:block;font-size:14px;color:#5d5560;margin-top:2px;line-height:1.4}
.t2card{background:#fff;border-radius:22px;padding:16px;margin-top:14px;box-shadow:0 1px 2px rgba(60,30,45,.04),0 4px 14px rgba(60,30,45,.05)}
.t2card h2{margin:0 0 4px}.t2sub{font-size:14.5px;color:#6d6570;margin:0 0 12px;line-height:1.4}
.t2card h3{font-size:17px;line-height:1.25;color:#2f2430;margin:16px 0 0}.t2s2{font-size:14px;color:#6d6570;margin:4px 0 4px;line-height:1.4}
.t2rows{margin-top:10px}.t2rows hr{border:0!important;border-top:1px solid #f0e8e4!important;height:0!important;margin:12px 0!important;background:none!important}
.t2r{display:flex;gap:12px;align-items:flex-start;text-decoration:none;color:inherit}.t2r>div{flex:1}
.t2r b{display:block;font-size:15.5px;color:#2f2430}.t2r>div>span{display:block;font-size:14px;color:#6d6570;margin-top:2px;line-height:1.4}
.t2i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;flex:none}
.t2i>svg{width:19px!important;height:19px!important;fill:none;stroke:#8f2f5a;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.t2c{width:16px;height:16px;flex:none;align-self:center;fill:none;stroke:#8f2f5a;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.t2note{font-size:13.5px;color:#6d6570;margin:14px 0 0;padding-top:12px;border-top:1px solid #f0e8e4;line-height:1.45}.t2note b{color:#2f2430}
.t2seg{display:grid;grid-template-columns:repeat(3,1fr);background:#f8eef1;border-radius:14px;padding:4px;gap:2px}
.t2seg span{text-align:center;font-size:14.5px;font-weight:600;color:#8f2f5a;padding:9px 0;border-radius:11px;cursor:pointer}.t2seg span.on{background:#8f2f5a;color:#fff}
.t2end{font-size:13.5px;color:#6d6570;margin:14px 0 0;padding-top:12px;border-top:1px solid #f0e8e4}
.t2gtk{background:#e8ecf7;border-radius:20px;padding:14px 16px;margin-top:14px}.t2gtk small{display:block;font-size:11px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:#4a5f93}
.t2gtk b{display:block;font-size:17px;color:#2f2430;margin-top:4px}.t2gtk span{display:block;font-size:14px;color:#5d5560;margin-top:2px;line-height:1.4}
.call{margin-top:14px}.call .tier{display:block;margin-top:2px}
.t2tile span,.t2tile p{text-wrap:pretty}.lead,.t2r>div>span,.t2foot span,.t2gtk span,.t2sub,.t2s2,.call span{text-wrap:pretty}
</style>'''
def page(name, body):
    body = re.sub(r'<(h1|h2|h3|b)([^>]*)>(.*?)</\1>', lambda m: f'<{m[1]}{m[2]}>' + m[3].replace('&nbsp;', ' ') + f'</{m[1]}>', body)
    (S / name).write_text(HEAD.replace('</head>', CSS + '</head>', 1) + f'<body><section class="wph" id="T">{body}</section></body></html>')
    print('ok', name)
if __name__ == '__main__':
    page('gas2_n.html', gas(True)); page('gas2_b.html', gas(False))
    for i in range(3):
        page(f'pa2_n_{i}.html', pull(True, i)); page(f'pa2_b_{i}.html', pull(False, i))
