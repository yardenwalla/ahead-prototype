import json, re, runpy
ns = runpy.run_path('/home/claude/ec3/build2.py')
P, img, css, EXTRA = ns['P'], ns['img'], ns['css'], ns['EXTRA']
REPO = '/home/claude/ahead-prototype'
CAT = 'Daily rhythm'
ASSET = {'h_newborn': 'assets/care/cl-newborn.jpg', 'h_early': 'assets/care/show-dress.jpg', 'h_wriggle': 'assets/care/cl-drool.jpg',
         'h_older': 'assets/care/cohesive/lunch.jpg', 'diaper': 'assets/care/show-diaper.jpg', 'tub': 'assets/care/show-tub.jpg',
         'teether2': 'assets/care/tile-teether.jpg', 'gumrub2': 'assets/care/gm-2.jpg', 'table': 'assets/care/wg-2.jpg',
         'floor': 'assets/care/wg-4.jpg', 'uprighttub': 'assets/care/cohesive/tub-sit.jpg', 'bigtub': 'assets/care/bigtub-sit.jpg',
         'paste': 'assets/care/show-paste.jpg'}
rev = {v: ASSET[k] for k, v in img.items() if k in ASSET}

def pron(h):
    # tokenise text only (not tags)
    def fix(t):
        t = re.sub(r'\bHe’s\b', '{S’s}', t); t = re.sub(r'\bhe’s\b', '{s’s}', t)
        t = re.sub(r'\bHe\b', '{S}', t); t = re.sub(r'\bhe\b', '{s}', t)
        t = re.sub(r'\bHis\b', '{P}', t); t = re.sub(r'\bhis\b', '{p}', t); t = re.sub(r'\bhim\b', '{o}', t)
        for a, b in [('Does {s} need', '{Do|Does} {s} need'), ('Does {s} look', '{Do|Does} {s} look'),
                     ('Is {s} teething', '{Are|Is} {s} teething'), ('{s} needs', '{s} {need|needs}'), ('{s} sits', '{s} {sit|sits}')]:
            t = t.replace(a, b)
        return t
    return re.sub(r'>([^<]+)<', lambda m: '>' + fix(m.group(1)) + '<', h)

DATA = {}
for v, sid in enumerate(['newborn', 'early', 'wriggle', 'older']):
    body = P[sid].split('</nav>', 1)[1]
    for uri, path in rev.items():
        body = body.replace(uri, path)
    assert 'data:image' not in body, sid
    def route(m):
        r = m.group(2)
        r = {'@sun': f'd:t:sun:{v}', '@look': f'd:look:{v}'}.get(r, r)
        return f'<a class="{m.group(1)}" role="button" tabindex="0" onclick="openPage(\'chg:{CAT}:{r}\')"'
    body = re.sub(r'<a class="([a-z ]+)" href="#" data-go="([^"]+)"', route, body)
    assert 'href="#"' not in body, (sid, re.findall(r'.{60}href="#".{60}', body)[:2])
    DATA['s' + str(v)] = pron(body)

open(f'{REPO}/js/care-cohesive-data.js', 'w').write(
    '/* Ahead · Everyday care, Dec 16 (cohesive): the four stage pages, generated from the approved 390px mock '
    '(Health/Childcare components, Everyday care blue). Edit in the mock generator, then re-export. */\n'
    'window.ECX_DATA=' + json.dumps(DATA, ensure_ascii=False) + ';\n')

extra = EXTRA.split('#main{background')[0]  # drop the board/body rules
extra_rules = [l for l in EXTRA.splitlines() if l.startswith('#main .ecx')]
open(f'{REPO}/css/care-cohesive.css', 'w').write(
    '/* Ahead · Everyday care, Dec 16 (cohesive): Childcare\'s approved stylesheet, scoped to .ecx, in Everyday care blue */\n'
    + css + '\n' + '\n'.join(extra_rules)
    + "\n#main div.ecx.ecx{width:auto;max-width:none;margin:0 -4px!important;padding:0!important}"
    + "\n#main .ecx .feature .link{border-top-width:0;padding-top:0;margin-top:10px}"
    + "\n#main .ecx .feature .link+.link{border-top-width:1px;border-top-style:solid;padding-top:10px;margin-top:10px}"
    + "\n#main .ecx a[role=button]{cursor:pointer;text-decoration:none}"
    + "\n#main .ecx .seg a{cursor:pointer}"
    + "\n#main .ecx .tabs a{cursor:pointer;position:relative}"
    + "\n#main .ecx .tabs a.is-now:not(.active)::after{content:'';position:absolute;top:3px;right:4px;width:6px;height:6px;border-radius:50%;background:#17697a}"
    + "\n#main .ecx .ec-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\n")
print({k: len(v) for k, v in DATA.items()})
