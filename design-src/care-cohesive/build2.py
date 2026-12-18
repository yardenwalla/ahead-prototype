import json, re
img = json.load(open('imgs.json'))
L = json.load(open('hc_svgs.json'))
INK = '#17697a'
TINT = '#d6eef3'

def recolor(s):
    s = s.replace('#205c45', INK).replace('#6b561c', INK)
    s = s.replace('#e3f0e6', TINT).replace('#f6ebc4', TINT).replace('#f6ecc6', TINT)
    return s

MARKS = '<path d="M80 9l4-7M86 17l8-3M84 27l7 1" stroke-width="2.4"/>'
def art(body, marks=True):
    return (f'<svg viewBox="0 0 96 82" fill="none" stroke="{INK}" stroke-width="2.6" stroke-linecap="round" '
            f'stroke-linejoin="round" aria-hidden="true">{body}{MARKS if marks else ""}</svg>')

A = {
 'face': recolor(L[12][0]), 'heart': recolor(L[13][0]), 'drop': recolor(L[16][0]), 'tooth': recolor(L[22][0]),
 'rash': recolor(L[32][0]), 'scalp': recolor(L[33][0]), 'cal': recolor(L[41][0]), 'sun': recolor(L[44][0]),
 'shirt': art(f'<path fill="{TINT}" d="M32 14 20 21 10 36l12 6 5-6v34h38V36l5 6 12-6-10-15-12-7q-6 8-14 8t-14-8Z"/><path d="M38 16q8 7 16 0"/>'),
 'cloth': art(f'<path fill="#fff" d="M14 34 56 20l24 26-42 14Z"/><path d="M24 42l40-13M32 51l40-13"/><path fill="{TINT}" d="M70 58c-3 5-5 8-5 11a5 5 0 0 0 10 0c0-3-2-6-5-11Z"/>'),
 'file': art('<path fill="#fdeee6" d="M18 64 62 20a6.5 6.5 0 0 1 9.5 9L27.5 73.5a6.5 6.5 0 0 1-9.5-9.5Z"/><path d="M33 56l6 6M41 48l6 6M49 40l6 6"/>'),
 'tub': art(f'<path fill="{TINT}" d="M12 38h72l-6 20a12 12 0 0 1-11.5 9h-37A12 12 0 0 1 18 58Z"/><path d="M8 38h80M30 67v6M66 67v6"/><circle cx="34" cy="26" r="5" fill="#fff"/><circle cx="46" cy="20" r="3.5" fill="#fff"/><circle cx="52" cy="29" r="4" fill="#fff"/>', marks=False),
 'jar': art(f'<path fill="#fff" d="M26 38h44v28a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6Z"/><rect x="23" y="24" width="50" height="14" rx="4" fill="{TINT}"/><path d="M38 52h20M42 60h12"/>', marks=False),
 'diaper': art('<path fill="#fff" d="M14 22h68v12c0 22-14 36-34 36S14 56 14 34Z"/><path d="M14 32h68M30 52q8 5 10 15M66 52q-8 5-10 15"/>'),
}

A['diaper'] = art('<path fill="#fff" d="M16 28h64v8c0 20-14 32-32 32S16 56 16 36Z"/><path d="M16 36h64"/><path d="M30 52q8 3 10 14M66 52q-8 3-10 14"/><rect x="22" y="31" width="8" height="5" rx="1.5" fill="'+TINT+'"/><rect x="66" y="31" width="8" height="5" rx="1.5" fill="'+TINT+'"/>')
A['eye'] = art('<path fill="#fff" d="M10 42q34-34 68 0-34 34-68 0Z"/><circle cx="44" cy="42" r="12" fill="'+TINT+'"/><circle cx="44" cy="42" r="4.5" fill="'+INK+'"/>')
A['yelloweye'] = art('<path fill="#fbefc4" d="M10 42q34-34 68 0-34 34-68 0Z"/><circle cx="44" cy="42" r="12" fill="#fff"/><circle cx="44" cy="42" r="4.5" fill="'+INK+'"/>', marks=False)
A['yellowface'] = art('<circle cx="44" cy="42" r="28" fill="#f8e7a6"/><circle cx="35" cy="38" r="2.6" fill="'+INK+'"/><circle cx="53" cy="38" r="2.6" fill="'+INK+'"/><path d="M36 53q8 5 16 0"/>', marks=False)
A['spots'] = art('<circle cx="44" cy="42" r="28" fill="#fdeee6"/><circle cx="35" cy="38" r="2.6" fill="'+INK+'"/><circle cx="53" cy="38" r="2.6" fill="'+INK+'"/><path d="M36 53q8 5 16 0"/><circle cx="27" cy="48" r="2" fill="#d9826b" stroke="none"/><circle cx="31" cy="54" r="1.8" fill="#d9826b" stroke="none"/><circle cx="60" cy="49" r="2" fill="#d9826b" stroke="none"/><circle cx="57" cy="55" r="1.8" fill="#d9826b" stroke="none"/>', marks=False)
A['cheeks'] = art('<circle cx="44" cy="42" r="28" fill="#fff"/><circle cx="35" cy="38" r="2.6" fill="'+INK+'"/><circle cx="53" cy="38" r="2.6" fill="'+INK+'"/><path d="M38 53q6 4 12 0"/><ellipse cx="28" cy="49" rx="6" ry="4" fill="#f6cbbb" stroke="none"/><ellipse cx="60" cy="49" rx="6" ry="4" fill="#f6cbbb" stroke="none"/>', marks=False)
A['head'] = art('<path fill="#fdeee6" d="M18 50a26 26 0 0 1 52 0v6a26 22 0 0 1-52 0Z"/><path d="M30 32q6-8 14-4 8-4 14 4"/><path d="M36 22l-2-4M46 18v-4M56 22l2-4M28 28l-3-2M62 28l3-2" stroke-width="2.2"/><circle cx="36" cy="52" r="2.4" fill="'+INK+'"/><circle cx="52" cy="52" r="2.4" fill="'+INK+'"/>', marks=False)
A['foot'] = art('<path fill="#fdeee6" d="M40 70c-12 0-18-10-16-24 2-12 6-22 16-22s14 10 13 22c0 8 2 12 2 16 0 5-5 8-15 8Z"/><circle cx="30" cy="16" r="4" fill="#fff"/><circle cx="40" cy="12" r="4.4" fill="#fff"/><circle cx="50" cy="14" r="4" fill="#fff"/><circle cx="58" cy="19" r="3.4" fill="#fff"/><path d="M33 44l4 3M37 54l5 2M44 38l3 4" stroke-width="2"/>', marks=False)
A['cloth'] = art('<g transform="rotate(-10 46 42)"><rect x="18" y="18" width="56" height="48" rx="7" fill="#fff"/><rect x="24" y="24" width="44" height="36" rx="4" stroke-dasharray="4 4" stroke-width="2"/><path fill="'+TINT+'" d="M52 66 74 44v15a7 7 0 0 1-7 7Z"/></g><path fill="'+TINT+'" d="M82 52c-3 5-5 8-5 11a5 5 0 0 0 10 0c0-3-2-6-5-11Z"/>', marks=False)

A['magnify'] = art('<circle cx="40" cy="36" r="20" fill="'+TINT+'"/><path d="M55 51l16 16" stroke-width="6"/><path d="M30 30q4-6 10-6"/>', marks=False)
A['comb'] = art('<path fill="#fff" d="M16 28h64a4 4 0 0 1 4 4v8H12v-8a4 4 0 0 1 4-4Z"/><path d="M18 40v18M26 40v18M34 40v18M42 40v18M50 40v18M58 40v18M66 40v18M74 40v18"/>', marks=False)
A['bib'] = art('<path fill="#fff" d="M28 14q20 16 40 0l8 12c-5 6-7 13-7 21a21 21 0 0 1-42 0c0-8-2-15-7-21Z"/><path d="M36 24q12 9 24 0"/><path fill="'+TINT+'" d="M38 50h20v4a10 10 0 0 1-20 0Z"/>', marks=False)
A['tube'] = art('<path fill="#fff" d="M14 32h50l10 6v10l-10 6H14Z"/><rect x="74" y="36" width="10" height="14" rx="2" fill="'+TINT+'"/><path d="M20 32v22M26 40h28M26 47h20"/>', marks=False)
A['window'] = art('<rect x="18" y="14" width="56" height="56" rx="6" fill="#fff"/><circle cx="58" cy="30" r="8" fill="#fbe8a6"/><path d="M46 14v56M18 42h56"/>', marks=False)

A['chat'] = recolor(L[10][0])
A['yelloweye'] = recolor(L[4][0])
A['onesie'] = art('<path fill="'+TINT+'" d="M36 12q12 9 24 0l16 8-6 14-7-3v19q0 9-7 13l-4 3H44l-4-3q-7-4-7-13V31l-7 3-6-14Z"/><path d="M40 13q8 7 16 0"/><circle cx="43" cy="62" r="1.8" fill="'+INK+'" stroke="none"/><circle cx="53" cy="62" r="1.8" fill="'+INK+'" stroke="none"/>')
A['cloth'] = art('<path fill="#fff" d="M14 34h58v30a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6Z"/><path fill="'+TINT+'" d="M14 34 26 18h54l-8 16Z"/><path d="M14 60h58" stroke-dasharray="3 5"/><path fill="'+TINT+'" d="M84 44c-3 5-5 8-5 11a5 5 0 0 0 10 0c0-3-2-6-5-11Z"/>', marks=False)
A['diaper'] = art('<path fill="#fff" d="M14 24h68l-3 10C73 52 62 66 48 66S23 52 17 34Z"/><path d="M16 32h64"/><path d="M30 46q8 4 10 16M66 46q-8 4-10 16"/><rect x="19" y="26" width="9" height="6" rx="2" fill="'+TINT+'"/><rect x="68" y="26" width="9" height="6" rx="2" fill="'+TINT+'"/>', marks=False)
A['nails'] = art('<path fill="#fdeee6" d="M26 72V40a8 8 0 0 1 16 0v-8a8 8 0 0 1 16 0v6a8 8 0 0 1 16 0v18c0 10-8 16-18 16Z"/><path fill="#fff" d="M29 38a5 5 0 0 1 10 0v2H29ZM45 30a5 5 0 0 1 10 0v2H45ZM61 36a5 5 0 0 1 10 0v2H61Z"/>')

A['cloth'] = art('<path fill="'+TINT+'" d="M12 42h66l-7 20a9 9 0 0 1-8.5 6h-35A9 9 0 0 1 19 62Z"/><path d="M8 42h74"/><path fill="#fff" d="M48 26h22v30l-5.5-3-5.5 3-5.5-3-5.5 3Z"/><path d="M48 34h22"/>')
A['diaper'] = art('<path fill="'+TINT+'" d="M18 24 8 20v12l10 3ZM78 24l10-4v12l-10 3Z"/><path fill="#fff" d="M18 24h60c0 20-12 42-30 42S18 44 18 24Z"/><path d="M24 31h48" stroke-dasharray="3 5"/>', marks=False)
A['nails'] = art('<path fill="#fdeee6" d="M16 62 60 18a7 7 0 0 1 10 10L26 72a7 7 0 0 1-10-10Z"/><path d="M30 56l5 5M38 48l5 5M46 40l5 5M54 32l5 5"/>')

SPARK = f'<svg class="spark" viewBox="0 0 30 30" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round"><path d="M5 12 8 3M13 15l8-7m-3 16 9-2"/></svg>'

ROUTES = {}
ROUTES.update({
 'How to change a diaper':'d:h:diapers:0','Caring for his belly button':'d:cord','Does he need a full bath?':'d:p:sponge',
 'What about lotion?':'d:h:skin:0','How to dress him':'d:t:clothes:0','How to trim his nails':'d:t:nails:0',
 'Is that poop color normal?':'d:look:0:poop','Why is his skin peeling?':'d:rash:peeling','Does he look a little yellow?':'d:look:0:yellow',
 'His first tub bath, step by step':'d:p:tub','What are these little spots?':'d:rash:acne','Why is his scalp so flaky?':'d:rash:cradle',
 'No poop for days. Is that okay?':'d:look:1:poop','Sun protection by age':'@sun',
 'What helps with teething':'d:p:teething','No teeth yet? Wipe his gums':'d:p:gums','First tooth already? Start brushing':'d:p:brush',
 'Changing a wriggler':'d:h:diapers:2','Is that rash from all the drool?':'d:rash:drool','Why are his cheeks so dry?':'d:rash:eczema',
 'Is his new poop normal?':'d:look:2:poop','Cleaning up after meals':'d:h:skin:3','Moving to the big tub':'d:p:bigtub',
 'How to brush his first teeth':'d:p:brush','Why is his poop so different?':'d:look:3:poop','Is a little diaper rash normal?':'d:rash:diaper',
 'Why is his skin so dry?':'d:rash:eczema','Is that normal?':'@look',
 'You’re getting the hang of it.|next':'s:1','Is he teething already?|next':'s:2','He’s wearing his lunch.|next':'s:3','Hello, toddler.|next':'d:after1'})

STAGES = [('newborn', 'Newborn', '2 weeks'), ('early', '1–3 months', '2 months'),
          ('wriggle', '4–5 months', '5 months'), ('older', '6–12 months', '9 months')]

def header(sid, age):
    tabs = ''.join(f'<a class="{"active" if k == sid else ""}" href="#{k}">{lab}</a>' for k, lab, _ in STAGES)
    return (f'<div class="brand"><span class="logo">ahead<i>.</i></span><span class="avatar">T</span></div>'
            f'<div class="head"><span class="back">‹</span><strong>Everyday care</strong><small>Theo · {age}</small></div>'
            f'<div class="seg"><a class="active" href="#{sid}">By age</a><a href="#how">Show me how</a></div>'
            f'<nav class="tabs">{tabs}</nav>')

def hero(eb, h1, p, key, pos='50% 40%'):
    return (f'<section class="hero"><div class="herocopy"><div class="eyebrow">{eb}</div><h1>{h1}</h1><p>{p}</p></div>'
            f'<img class="heroimage" src="{img[key]}" style="object-position:{pos}" alt="">{SPARK}</section>')

def go(t):
    r = ROUTES.get(t)
    return f' data-go="{r}"' if r else ''

def link(t, href='#'):
    return f'<a class="link" href="{href}"{go(t)}><span>{t}</span><b>›</b></a>'

def card(h2, inner, corner=None):
    c = f'<div class="corner">{A[corner]}</div>' if corner else ''
    return f'<section class="card"><h2>{h2}</h2>{c}{inner}</section>'

def photo(key, labs, alt=''):
    l = ''.join(f'<span class="lab" style="{st}">{t}</span>' for t, st in labs)
    return f'<div class="photo"><img src="{img[key]}" alt="{alt}">{l}</div>'

def tiles(items):
    out = ''
    for key, b, sm in items:
        pic = (f'<img src="{img[key]}" alt="">' if key else '<div class="ph">Photo to come</div>')
        out += f'<div class="t">{pic}<b>{b}</b><small>{sm}</small></div>'
    return f'<div class="tiles">{out}</div>'

def rows(items):
    out = ''
    for i, (ic, b, sm) in enumerate(items):
        out += (f'<a class="r" href="#"{go(b)}><span class="ic c{i % 3}">{A[ic]}</span><span class="t"><b>{b}</b>'
                f'<small>{sm}</small></span><span class="chev">›</span></a>')
    return f'<div class="rows">{out}</div>'

def nomarks(svg):
    return re.sub(r'<path d="M[0-9 l.-]+(?:M[0-9 l.-]+)*"(?: stroke-width="[0-9.]+")?/>(?=</svg>)', '', svg)

def prompts(qs):
    return '<div class="prompts">' + ''.join(
        f'<a class="prompt" href="#"{go(q)}><span class="qicon c{i}">{nomarks(A[ic])}</span><span class="bubble">{q}</span></a>'
        for i, (ic, q) in enumerate(qs)) + '</div>'

def feature(icon, h2, p, l=None):
    ll = link(l) if l else ''  # Dec 17: a divided row, like Sleep and Childcare
    return (f'<section class="card mint feature"><div class="spot">{A[icon]}</div><div class="copy">'
            f'<div class="eyebrow">GOOD TO KNOW</div><h2>{h2}</h2><p>{p}</p>{ll}</div></section>')

def nxt(sm, strong, p):
    return f'<a class="next" href="#"{go(strong + "|next")}><small>{sm}</small><strong>{strong}</strong><p>{p}</p><b>›</b></a>'

P = {}
P['newborn'] = (header('newborn', '2 weeks')
 + hero('NEWBORN', 'They really do just send you home with a baby.',
        'Let’s get him clean, dry and cozy. You’ll be doing these little things a lot.', 'h_newborn', '50% 30%')
 + card('First up, a fresh diaper.',
        '<p>Set everything out before you lay him down.</p>'
        + photo('diaper', [('Wipes within reach', 'right:10px;top:10px'), ('A hand on him', 'left:10px;bottom:10px'),
                           ('Diaper below the cord', 'right:10px;bottom:10px')])
        + '<p class="after">Wipe front to back, and keep that little cord stump clean and dry.</p>'
        + link('How to change a diaper') + link('Caring for his belly button'))
 + card('While he’s undressed…',
        '<p>Wipe his face, ears and the folds where milk hides. Pat dry.</p>'
        + rows([('tub', 'Does he need a full bath?', '<em>Not every day!</em> A few sponge baths a week until his cord heals.'),
                ('jar', 'What about lotion?', 'Usually not. A dab of fragrance-free cream for dry patches.')]),
        corner='cloth')
 + card('And back into something cozy.',
        '<p>One more light layer than you. Feel his chest, not his hands.</p>'
        + link('How to dress him'), corner='onesie')
 + feature('nails', 'Tiny nails, sharp edges.', 'Try filing them while he’s asleep.', 'How to trim his nails')
 + card('And while you’re changing him…',
        '<p>You may notice things you’ve never seen before.</p>'
        + prompts([('diaper', 'Is that poop color normal?'), ('foot', 'Why is his skin peeling?'),
                   ('yelloweye', 'Does he look a little yellow?')]) + link('Is that normal?'), corner='chat')
 + nxt('Next · 1–3 months', 'You’re getting the hang of it.', 'A little tub, and a few new surprises.'))

P['early'] = (header('early', '2 months')
 + hero('1–3 MONTHS', 'You’re getting the hang of it.',
        'Those little routines are getting familiar. But he’s still finding new ways to surprise you.', 'h_early', '50% 45%')
 + card('Hello, little tub.',
        '<p>Once his belly button has healed, he’s ready for a bath in water.</p>'
        + photo('tub', [('Shallow, warm water', 'left:10px;top:10px'), ('A hand under his head', 'left:10px;bottom:10px')])
        + '<p class="after">A few a week are plenty. <b>One hand on him, always,</b> and never leave him alone in water.</p>'
        + link('His first tub bath, step by step'))
 + card('And you’re noticing new things.',
        '<p>Little bumps, flaky patches and a quieter diaper.</p>'
        + prompts([('magnify', 'What are these little spots?'), ('comb', 'Why is his scalp so flaky?'),
                   ('diaper', 'No poop for days. Is that okay?')]) + link('Is that normal?'), corner='chat')
 + feature('heart', 'It’s not something you did.', 'Baby acne and cradle cap don’t mean he needs more washing.')
 + card('Heading out together?',
        '<p>Keep him in the shade, with a hat and light long sleeves.</p>' + link('Sun protection by age'),
        corner='sun')
 + nxt('Next · 4–5 months', 'Is he teething already?', 'A very wet chin and a more wiggly little baby.'))

P['wriggle'] = (header('wriggle', '5 months')
 + hero('4–5 MONTHS', 'Is he teething already?',
        'Drool everywhere. Fingers in his mouth. Hard not to wonder when that first tooth is coming.', 'h_wriggle', '50% 40%')
 + card('Check his gums, not just the drool.',
        '<p>Drool and chewing start early. Sore, swollen gums are the better clue.</p>'
        + tiles([('teether2', 'Something cool', 'Chilled, not frozen.'),
                 ('gumrub2', 'A gum rub', 'With a clean finger.')])
        + '<p class="after"><b>Fever?</b> Don’t assume it’s teething.</p>'
        + link('What helps with teething') + link('No teeth yet? Wipe his gums') + link('First tooth already? Start brushing'))  # Dec 18: no corner drawing, the card has photos
 + feature('drop', 'And that wet little chin.', 'Pat drool away, don’t rub. A thin layer of petroleum jelly protects his skin.')
 + card('Then there’s all that rolling.',
        '<p>That first roll can catch you mid-change.</p>'
        + tiles([('table', 'On the table', 'Keep a hand on him.'),
                 ('floor', 'Or try the floor', 'Nowhere to fall from.')])
        + link('Changing a wriggler'))
 + card('A few new surprises, too.',
        '<p>Things you might spot around now.</p>'
        + prompts([('bib', 'Is that rash from all the drool?'), ('jar', 'Why are his cheeks so dry?'),
                   ('diaper', 'Is his new poop normal?')]) + link('Is that normal?'), corner='chat')
 + nxt('Next · 6–12 months', 'He’s wearing his lunch.', 'A new kind of mess, and a few new routines.'))

P['older'] = (header('older', '9 months')
 + hero('6–12 MONTHS', 'He’s wearing his lunch.',
        'Food in his hair, under his chin, somehow in his socks. A bit more to clean up these days.', 'h_older', '50% 35%')
 + card('Start with a damp cloth.',
        '<p>Wipe his hands, face and neck folds. Most meals don’t need a bath.</p>'
        + link('Cleaning up after meals'), corner='cloth')
 + card('Some days call for a bath.',
        '<p>Sitting steadily? Bath time can grow up, too.</p>'
        + tiles([('uprighttub', 'Little tub, sitting up', 'Using its sitting side.'),
                 ('bigtub', 'Then, the big tub', 'Shallow, no bath seat.')])
        + '<p class="after"><b>Never leave him alone in water.</b></p>'
        + link('Moving to the big tub'))
 + card('Then, one new thing before bed.',
        '<p>Brush that first tooth morning and night.</p>'
        + photo('paste', [('A rice-grain smear', 'left:44%;top:14%')])
        + '<p class="after">That’s all the fluoride toothpaste he needs.</p>'
        + link('How to brush his first teeth'))
 + feature('cal', 'A dentist already?', 'Yes! Go within six months of his first tooth, and by his first birthday.')
 + card('Heading out in the sun?',
        '<p>Shade and a hat first. From 6 months, add sunscreen to bare skin, again every 2 hours.</p>' + link('Sun protection by age'),
        corner='sun')
 + card('Spotting something new?',
        '<p>Solids bring a few new surprises.</p>'
        + prompts([('diaper', 'Why is his poop so different?'), ('tube', 'Is a little diaper rash normal?'),
                   ('jar', 'Why is his skin so dry?')]) + link('Is that normal?'), corner='chat')
 + nxt('Next · after his first birthday', 'Hello, toddler.', 'Look how far you’ve both come.'))

# Childcare's approved stylesheet, recoloured to Everyday care blue
css = open('/home/claude/proto/css/childcare-cohesive.css').read().replace('.ccx', '.ecx')
COL = {'#6b561c': INK, '#6e5a1f': '#1a6d7e', '#7a6526': '#24798a', '#f6ecc6': '#d9f1f5', '#f6ebc4': '#d6eef3',
       '#f7eecd': '#e2eff4', '#efe0a8': '#cde3eb', '#57502f': '#3f5d64', '#e3d3a0': '#c9dde5', '#fffaf0': '#fbfdfe',
       '#57471a': '#24576b', '#b8a774': '#8fb2bf', '#efe2b0': '#d6e8ee', '#9a8650': '#5d8797', '#cdb977': '#9fc0cc',
       '#a8935a': '#5fb2c2', '#8a7a4a': '#557985', '#f9eee1': '#eef6f8', '#5d5a50': '#55605f', '#eadcae': '#cfe0e6'}
for a, b in COL.items():
    css = css.replace(a, b)
EXTRA = """
body{margin:0;background:#eae7e2;font-family:Figtree,Inter,Arial,sans-serif;color:#191c20;-webkit-font-smoothing:antialiased}
.board{display:grid;grid-template-columns:repeat(4,390px);gap:24px;justify-content:center;padding:18px;align-items:start}
.boardlabel{font:750 20px Inter;color:#17697a;margin:0 0 9px 4px;letter-spacing:-.4px}
#main{background:#f8f5ef;padding:12px 20px 22px}
#main .ecx .eyebrow{font-size:12px;font-weight:700}
#main .ecx .hero .eyebrow{font-size:12px}
#main .ecx a{color:inherit;text-decoration:none}
#main .ecx .brand{padding:0 4px;margin-bottom:4px}
#main .ecx .head{margin:6px 0 12px}
#main .ecx .seg a.active{background:#1a6d7e;color:#fff;border-radius:22px}
#main .ecx .seg a{color:#1a6d7e}
#main .ecx .tabs a{font-size:12.5px}
#main .ecx .link{color:#1a6d7e}
#main .ecx p.after{margin-top:10px}
#main .ecx .photo{margin-bottom:0}
#main .ecx .photo img{aspect-ratio:16/10}
#main .ecx .tiles{margin-top:12px;clear:both}
#main .ecx .photo,#main .ecx p.after{clear:both}
#main .ecx .tiles .t img,#main .ecx .tiles .ph{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block}
#main .ecx .tiles .ph{background:#dfe3e2;display:grid;place-items:center;font-size:12px;color:#6a706e}
#main .ecx .rows{margin-top:6px;clear:both}
#main .ecx .rows .r small em{font-style:normal;font-weight:700;color:#191c20}
#main .ecx .c0{background:#d6eef3}
#main .ecx .qicon svg{width:36px;height:31px}
#main .ecx .rows .ic svg{width:32px;height:30px}
#main .ecx .flink{display:block;margin-top:6px;font:700 14px Inter,sans-serif;color:#1a6d7e}
#main .ecx .celebrate{margin-bottom:12px}
#main .ecx .celebrate p{margin-top:3px}
#main .ecx .feature .copy p{font-size:14px}
"""
board = ''.join(f'<article id="{sid}"><div class="boardlabel">{lab}</div><div id="main"><div class="ecx">{P[sid]}</div></div></article>'
                for sid, lab, _ in STAGES)
import base64
FONT=''.join("@font-face{font-family:Figtree;font-weight:%s;src:url(data:font/woff2;base64,%s) format('woff2')}"%(w,base64.b64encode(open('/home/claude/fontdl/package/files/figtree-latin-%s-normal.woff2'%w,'rb').read()).decode()) for w in ['400','500','600','700'])
html = (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Ahead · Everyday care · stages v5</title>'
        f'<style>{FONT}{css}{EXTRA}</style></head><body><div class="board">{board}</div></body></html>')
html = html.replace('<div id="main">', '<div class="main" id="main">')
open('Everyday care stages v5.html', 'w').write(html)
print(len(html) // 1024, 'KB')
